import {createServer} from 'node:http';
import {readFileSync,statSync} from 'node:fs';
import {extname,join,resolve} from 'node:path';

const root=resolve('dist');
const redirects=new Map([...readFileSync(join(root,'_redirects'),'utf8').matchAll(/^(\/produk\/\S+) +(\/\S+) +301$/gm)].map(m=>[m[1],m[2]]));
const csp=readFileSync(join(root,'_headers'),'utf8').match(/Content-Security-Policy: (.*)/)[1];
const mime={'.md':'text/markdown; charset=utf-8','.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.xml':'application/xml','.json':'application/json','.txt':'text/plain','.jpg':'image/jpeg'};
createServer((req,res)=>{
  const {pathname:path,search}=new URL(req.url,'http://localhost');
  if(redirects.has(path)){
    res.writeHead(301,{Location:redirects.get(path)+search}).end();return;
  }
  if(path==='/order'||path.startsWith('/order/')){
    res.writeHead(301,{Location:'https://order.almuthi.id/'}).end();return;
  }
  let file=join(root,path);
  if(!file.startsWith(root+'/') && file!==root){res.writeHead(403).end();return;}
  try{
    if(statSync(file).isDirectory()) file=join(file,'index.html');
    const data=readFileSync(file);
    res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Content-Security-Policy':csp,'X-Content-Type-Options':'nosniff'});
    res.end(data);
  }catch{res.writeHead(404).end();}
}).listen(4321,'127.0.0.1',()=>console.log('AMC preview http://127.0.0.1:4321'));
