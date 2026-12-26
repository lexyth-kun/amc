import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {JSDOM} from 'jsdom';
import {createHash} from 'node:crypto';

const site='https://almuthi.id';
const group='https://chat.whatsapp.com/I9SnGv2ytfgEJFVUPP4hrf';
const get=(path)=>readFileSync(join('dist',path),'utf8');
const xml=(path)=>new JSDOM(get(path),{contentType:'application/xml'}).window.document;
const pages=[...xml('sitemap.xml').querySelectorAll('url > loc')].map(loc=>loc.textContent);
for(const [,image] of get('sitemap.xml').matchAll(/<image:loc>([^<]+)/g))assert(image.startsWith(site+'/')&&existsSync(join('dist',new URL(image).pathname)),image);
// Tanpa 404.html, Cloudflare Pages menjawab alamat salah dengan beranda berstatus 200.
assert(get('404.html').includes('content="noindex"'));
const routes=JSON.parse(readFileSync('src/data/product-paths.json'));
assert.equal(pages.length,12+72+Object.keys(routes).length);
assert(pages.includes(site+'/harga/'));
assert.equal(new Set(pages).size,pages.length);
assert(pages.includes(site+'/prompts/'));
assert(pages.includes(site+'/paket-tim/'));
for(const file of ['llms.txt','llms-full.txt'])assert(get(file).includes(site+'/paket-tim/'));
const retired=/27[ -]?74[ -]?830[ -]?4118/;
const whatsapp='https://wa.me/628197642010';
const icons=new Set([...get('sky/icons.svg').matchAll(/id="([^"]+)"/g)].map(match=>match[1]));
assert.equal(get('blogs/rss.xml').split(whatsapp).length-1,72);
assert.equal(xml('blogs/rss.xml').querySelectorAll('item').length,72);
const directory=JSON.parse(get('search.json'));
const products=JSON.parse(readFileSync('src/data/products.json'));
const byPath=new Map(products.map(p=>['/'+routes[p.slug]+'/',p]));
assert.equal(byPath.size,products.length);
// Pages counts rules after the first wildcard against the dynamic rule limit.
const redirects=get('_redirects').split('\n').filter(line=>line && !line.startsWith('#'));
const wildcard=redirects.findIndex(line=>line.split(/\s/)[0].includes('*'));
const rules=new Set(wildcard<0?redirects:redirects.slice(0,wildcard));
for(const [path,p] of byPath){
  assert(pages.includes(site+path),path);
  if(!p.inline)for(const suffix of ['','/','/index.html']){
    assert(rules.has('/produk/'+p.slug+suffix+' '+path+' 301'),p.slug+suffix);
  }
  if(p.plans.some(v=>!v.soldOut)){
    assert.equal(directory.products.find(item=>item.slug===p.slug)?.href,path);
    for(const file of ['llms.txt','llms-full.txt'])assert(get(file).includes('('+site+path+')'),path);
  }
}
const active=products.filter(p=>p.plans.some(v=>!v.soldOut));
assert.equal(active.length,directory.products.length);
assert.equal(directory.posts.length,72);
assert(directory.resources.some(item=>item.href==='/prompts/'));
assert(!pages.some(url=>url.includes('404')));
assert(directory.resources.some(item=>item.href==='/paket-tim/'));
for(const file of ['llms.txt','llms-full.txt','blogs/rss.xml','search.json','sitemap.xml']){
  assert.doesNotMatch(get(file),retired);
  assert.doesNotMatch(get(file),/flash sale|\b1[12]\.1[12]\b|MENUNGGU ULASAN|amc-preloader|amc-seasonal|2\.000\+ ulasan|500\.000\+\+/i);
}
const ids=new Map(),fragments=[];
for(const url of pages){
  const path=new URL(url).pathname;
  const html=get(path+'index.html');
  assert.doesNotMatch(html,/flash sale|\b1[12]\.1[12]\b|MENUNGGU ULASAN|amc-preloader|amc-seasonal|2\.000\+ ulasan|aggregateRating|500\.000\+\+/i);
  assert.doesNotMatch(html,retired);
  const dom=new JSDOM(html,{url});
  const doc=dom.window.document;
  assert.equal(doc.querySelectorAll('h1').length,1,path);
  assert(doc.title && doc.querySelector('meta[name=description]').content);
  assert.equal(doc.querySelector('link[rel=canonical]').href,url);
  assert.equal(doc.querySelector('meta[property="og:url"]').content,url);
  const cover=new URL(doc.querySelector('meta[property="og:image"]').content);
  assert.equal(cover.origin,site);
  assert(existsSync(join('dist',cover.pathname)),path+' og:image');
  assert.equal(doc.querySelector('link[rel=icon][type="image/x-icon"]').href,site+'/favicon.ico');
  assert.equal(doc.querySelector('link[rel=icon][type="image/webp"]').href,site+'/logo-amc.webp');
  assert.equal(doc.querySelector('link[rel=apple-touch-icon]').href,site+'/logo-amc.png');
  const data=JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent);
  assert.equal(data['@context'],'https://schema.org');
  const graph=data['@graph'];
  const points=graph.find(item=>item['@type']==='Organization').contactPoint;
  for(const link of [whatsapp,'https://wa.me/6285117120101','https://t.me/AMC_Bluebot','https://t.me/almuthi_creative']){
    assert(points.some(item=>item.url===link),link);
    assert(doc.querySelector('a[href="'+link+'"]'),link);
  }
  assert.equal(points.find(item=>item.url===whatsapp)?.telephone,'+62 819-764-2010');
  if(byPath.has(path)){
    for(const offer of graph.find(item=>item['@type']==='Product').offers||[]){
      assert.match(offer.validFrom,/^\d{4}-\d{2}-\d{2}$/,path);
      assert.match(offer.priceValidUntil,/^\d{4}-\d{2}-\d{2}$/,path);
      assert(offer.validFrom<offer.priceValidUntil&&offer.priceValidUntil>new Date().toISOString().slice(0,10),path);
      assert.equal(offer.itemCondition,'https://schema.org/NewCondition');
      assert.equal(offer.hasMerchantReturnPolicy.applicableCountry,'ID');
      assert.equal(offer.shippingDetails.shippingDestination.addressCountry,'ID');
    }
  }
  if(/^\/blogs\/.+/.test(path)){
    assert(graph.some(item=>item['@type']==='BlogPosting'));
    const panels=doc.querySelectorAll('article .prompt-retention');
    assert.equal(panels.length,1,path);
    for(const href of ['/prompts/',group,'https://t.me/infoamc0'])assert(panels[0].querySelector('a[href="'+href+'"]'),path);
  }
  for(const section of ['.sheet','footer','#drawer']){
    assert(doc.querySelector(section+' a[href="/paket-tim/"]'),path);
  }
  if(path==='/paket-tim/'){
    for(const type of ['WebPage','FAQPage'])assert(graph.some(item=>item['@type']===type));
    assert(!doc.querySelector('script:not([src]):not([type="application/ld+json"]), style, [style], [onclick]'));
    for(const use of doc.querySelectorAll('use'))assert(icons.has(use.getAttribute('href').split('#')[1]));
    const plans=active.flatMap(p=>p.plans);
    const rows=[...doc.querySelectorAll('.team-row')];
    assert(rows.length>=7);
    for(const row of rows){
      const plan=plans.find(p=>p.sku===row.dataset.sku);
      assert.equal(Number(row.dataset.regular),plan.regular);
      assert.equal(row.querySelector('b').textContent,'Rp'+plan.regular.toLocaleString('id-ID'));
    }
    const presets=doc.querySelectorAll('[data-preset]');
    assert.equal(presets.length,4);
    for(const button of presets){
      const skus=button.dataset.preset.split(',');
      assert(skus.every(sku=>rows.some(row=>row.dataset.sku===sku)));
      const total=skus.reduce((sum,sku)=>sum+plans.find(p=>p.sku===sku).regular,0);
      assert.equal(button.querySelector('b').textContent,'Rp'+total.toLocaleString('id-ID'));
    }
    const consult=new URL(doc.querySelector('#team-consult').href);
    assert.equal(consult.origin+consult.pathname,'https://wa.me/6285117120101');
    assert(consult.searchParams.get('text').includes(doc.querySelector('.team-total strong').textContent));
  }
  if(path==='/prompts/'){
    for(const type of ['CollectionPage','FAQPage'])assert(graph.some(item=>item['@type']===type));
    assert(!doc.querySelector('script:not([src]):not([type="application/ld+json"]), style, [style], [onclick]'));
    assert.equal(doc.querySelectorAll('.prompt-item').length,20);
    assert.equal(doc.querySelectorAll('a[download]').length,5);
    for(const link of doc.querySelectorAll('a[download]')){
      const file=link.getAttribute('href');
      assert.match(file,/^\/skills\/amc-[a-z0-9-]+\.md$/);
      assert.equal(link.closest('article').querySelector('pre').textContent,get(file),file);
      assert.doesNotMatch(get(file),retired);
      for(const target of ['llms.txt','llms-full.txt']){
        assert(get(target).includes(site+'/prompts/'));
        assert(get(target).includes(site+file));
      }
    }
    for(const use of doc.querySelectorAll('use'))assert(icons.has(use.getAttribute('href').split('#')[1]));
    const picks=doc.querySelectorAll('.prompt-picks a');
    assert.equal(picks.length,5);
    for(const card of picks){
      const plan=active.flatMap(p=>p.plans).find(v=>v.sku===card.dataset.sku);
      assert.equal(card.querySelector('b').textContent,'Rp'+plan.regular.toLocaleString('id-ID'));
    }
  }
  if(byPath.has(path)){
    const product=byPath.get(path);
    const schema=graph.find(item=>item['@type']==='Product');
    assert.equal(schema.url,url);
    assert.equal(graph.find(item=>item['@type']==='BreadcrumbList').itemListElement.at(-1).item,url);
    for(const offer of schema.offers||[])assert.equal(offer.url,url);
    const entry=directory.products.find(item=>item.slug===product.slug);
    if(entry){
      const buy=doc.querySelector('main .intro a.btn');
      assert.equal(buy.href,entry.order,path);
      assert.match(buy.href,/^https:\/\/order\.almuthi\.id\/(?:aplikasi|topup|buzzer)(?:\/[a-z0-9-]+)?$/);
    }
    assert.deepEqual((schema.offers||[]).map(item=>[item.sku,item.price,item.availability]),product.plans.map(v=>[v.sku,v.price,'https://schema.org/'+(v.soldOut?'OutOfStock':'InStock')]));
    if(product.pillar!=='buzzer'){
      const faq=graph.find(item=>item['@type']==='FAQPage');
      const shown=[...doc.querySelectorAll('.guide details')].map(el=>[el.querySelector('summary').textContent.trim(),el.querySelector('p').textContent]);
      assert.deepEqual(faq.mainEntity.map(q=>[q.name,q.acceptedAnswer.text]),shown,path+' FAQ harus sama dengan yang tampil');
    }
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
console.log('PASS',pages.length,'URLs, 72 RSS entries, JSON-LD, SEO, internal links, public contacts, product offers and original logos');
