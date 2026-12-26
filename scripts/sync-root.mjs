import {readdirSync,existsSync,readFileSync,copyFileSync,mkdirSync,unlinkSync} from 'node:fs';
import {join,dirname} from 'node:path';
import assert from 'node:assert/strict';

const urls = folder => new Set([...readFileSync(join(folder,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname));
const previous=urls('.');
const next=urls('dist');
assert(next.size>=124);
// Only retire old product HTML when its exact permanent redirect leads to a built page.
const moved=[];
const rules=new Map([...readFileSync('dist/_redirects','utf8').matchAll(/^(\/produk\/[a-z0-9-]+\/) +(\/[a-z0-9-]+\/) +301$/gm)].map(m=>[m[1],m[2]]));
for(const url of previous){
  if(next.has(url))continue;
  assert(next.has(rules.get(url)),'Rute hilang '+url);
  moved.push(join('.',url,'index.html'));
}
for(const url of next) assert(existsSync(join('dist',url,'index.html')),url);
for(const key of ['_headers','_redirects','robots.txt','llms.txt','llms-full.txt','blogs/rss.xml','order/index.html','search.json','logo-amc.webp','logo-amc.png']){
  assert(existsSync(join('dist',key)),key);
  if(key.startsWith('logo-amc')) assert.deepEqual(readFileSync(key),readFileSync(join('dist',key)));
}
const list=folder=>readdirSync(folder,{withFileTypes:true}).flatMap(entry=>{
  assert(!entry.isSymbolicLink(),entry.name);
  const path=join(folder,entry.name);
  return entry.isDirectory()?list(path):[path];
});
const files=list('dist').map(path=>path.slice(5));
for(const path of files){
  assert(!/^(\.|src\/|tests\/|scripts\/|node_modules\/|package|README)/.test(path),path);
  mkdirSync(dirname(path),{recursive:true});
  const src=join('dist',path);
  if(!existsSync(path)||!readFileSync(path).equals(readFileSync(src))) copyFileSync(src,path);
  assert(readFileSync(path).equals(readFileSync(src)),path);
}
for(const old of [...moved,...list('_astro'),'amc-seasonal.js','amc-seasonal.css']){
  if(!files.includes(old)&&existsSync(old)) unlinkSync(old);
}
console.log(next.size+' URL sitemap terjaga. '+files.length+' berkas dist identik di root.');
