// Memberi tahu Bing, Yandex, dan mesin pencari IndexNow lain bahwa halaman berubah. Jalankan setelah rilis:
//   npm run indexnow            (semua URL sitemap live)
//   npm run indexnow -- /harga/ (halaman tertentu)
// Kunci IndexNow memang publik; isinya harus sama dengan berkas public/<kunci>.txt.
const site='https://almuthi.id', key='a1af8309d3e9f5c0309053ae0acc6f98';
const keyLocation=site+'/'+key+'.txt';
const live=await fetch(keyLocation);
if(!live.ok||(await live.text()).trim()!==key) throw new Error('Berkas kunci belum live: '+keyLocation);
const paths=process.argv.slice(2);
const urlList=paths.length?paths.map(p=>new URL(p,site).href)
  :[...(await (await fetch(site+'/sitemap.xml')).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const res=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},
  body:JSON.stringify({host:new URL(site).host,key,keyLocation,urlList})});
console.log(res.status,urlList.length+' URL dikirim');
if(!res.ok) process.exit(1);
