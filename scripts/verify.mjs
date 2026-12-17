import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {JSDOM} from 'jsdom';
import {createHash} from 'node:crypto';

const site='https://amc.web.id';
const group='https://chat.whatsapp.com/I9SnGv2ytfgEJFVUPP4hrf';
const get=(path)=>readFileSync(join('dist',path),'utf8');
const xml=(path)=>new JSDOM(get(path),{contentType:'application/xml'}).window.document;
const pages=[...xml('sitemap.xml').querySelectorAll('loc')].map(loc=>loc.textContent);
assert.equal(new Set(pages).size,118);
assert.equal(xml('blogs/rss.xml').querySelectorAll('item').length,68);
const directory=JSON.parse(get('search.json'));
const products=JSON.parse(readFileSync('src/data/products.json'));
const active=products.filter(p=>p.plans.length);
assert.equal(active.length,directory.products.length);
assert.equal(directory.posts.length,68);
for(const file of ['llms.txt','llms-full.txt','blogs/rss.xml','search.json','sitemap.xml']){
  assert.doesNotMatch(get(file),/flash sale|\b1[12]\.1[12]\b|MENUNGGU ULASAN|amc-preloader|amc-seasonal|2\.000\+ ulasan|500\.000\+\+/i);
}
const ids=new Map(),fragments=[];
for(const url of pages){
  const path=new URL(url).pathname;
  const html=get(path+'index.html');
  assert.doesNotMatch(html,/flash sale|\b1[12]\.1[12]\b|MENUNGGU ULASAN|amc-preloader|amc-seasonal|2\.000\+ ulasan|aggregateRating|500\.000\+\+/i);
  const dom=new JSDOM(html,{url});
  const doc=dom.window.document;
  assert.equal(doc.querySelectorAll('h1').length,1,path);
  assert(doc.title && doc.querySelector('meta[name=description]').content);
  assert.equal(doc.querySelector('link[rel=canonical]').href,url);
  assert.equal(doc.querySelector('meta[property="og:url"]').content,url);
  assert.equal(doc.querySelector('meta[property="og:image"]').content,site+'/logo-amc.png');
  assert.equal(doc.querySelector('link[rel=icon]').href,site+'/logo-amc.webp');
  assert.equal(doc.querySelector('link[rel=apple-touch-icon]').href,site+'/logo-amc.png');
  const data=JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent);
  assert.equal(data['@context'],'https://schema.org');
  const graph=data['@graph'];
  const points=graph.find(item=>item['@type']==='Organization').contactPoint;
  for(const link of ['https://wa.me/27748304118','https://wa.me/6285117120101','https://t.me/AMC_Bluebot','https://t.me/almuthi_creative']){
    assert(points.some(item=>item.url===link),link);
    assert(doc.querySelector('a[href="'+link+'"]'),link);
  }
  if(/^\/blogs\/.+/.test(path))assert(graph.some(item=>item['@type']==='BlogPosting'));
  if(/^\/produk\/.+/.test(path)){
    const product=products.find(p=>p.slug===path.split('/')[2]);
    const schema=graph.find(item=>item['@type']==='Product');
    assert(schema);
    assert.deepEqual((schema.offers||[]).map(item=>[item.sku,item.price]),product.plans.map(v=>[v.sku,v.price]));
  }
  const keys=[...doc.querySelectorAll('[id]')].map(el=>el.id);
  assert.equal(new Set(keys).size,keys.length,'ID ganda '+path);
  ids.set(path,new Set(keys));
  for(const el of doc.querySelectorAll('[src],[href]')){
    const target=new URL(el.getAttribute('src')||el.getAttribute('href'),url);
    if(target.hostname==='chat.whatsapp.com')assert.equal(target.href,group);
    if(target.origin!==site)continue;
    if(target.hash && target.pathname.endsWith('/'))fragments.push([path,target.pathname,target.hash.slice(1)]);
    const dest=target.pathname.endsWith('/')?target.pathname+'index.html':target.pathname;
    assert(existsSync(join('dist',dest)),path+' -> '+dest);
  }
  for(const button of doc.querySelectorAll('[data-product]')){
    const p=directory.products.find(p=>p.slug===button.dataset.product);
    assert(p,path+' -> '+button.dataset.product);
    assert(p.plans[Number(button.dataset.index||0)]);
  }
  dom.window.close();
}
for(const [src,dest,hash] of fragments)assert(ids.get(dest)?.has(hash),src+' -> '+dest+'#'+hash);
for(const [filename,sha] of [['logo-amc.png','b358f7bde052c739ed70469afd8748b68f445dea'],['logo-amc.webp','902f906f571b61fb59f19af74afc8109eeb0cf8a']]){
  assert.equal(createHash('sha1').update(readFileSync('dist/'+filename)).digest('hex'),sha);
}
console.log('PASS',pages.length,'URLs, 68 RSS entries, JSON-LD, SEO, internal links, public contacts, product offers and original logos');
