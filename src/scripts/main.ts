import {reduced} from './motion-core';
import {formatRupiah as rp} from '../utils/format';
const el = <T extends HTMLElement=HTMLElement>(selector:string)=>document.querySelector<T>(selector)!;
const all = (selector:string)=>Array.from(document.querySelectorAll<HTMLElement>(selector));
const root = document.documentElement;
const setIcon=(node:HTMLElement,name:string)=>node.querySelector('use')!.setAttribute('href','/sky/icons.svg#'+name);
const theme = el('#theme');
function paintTheme() {
  const dark = root.dataset.theme === 'dark';
  setIcon(theme,dark?'Sun':'Moon');
  theme.setAttribute('aria-label',dark?'Aktifkan mode terang':'Aktifkan mode gelap');
  el<HTMLMetaElement>('meta[name=theme-color]').content=dark?'#08182d':'#dff4ff';
}
paintTheme();
theme.onclick=()=>{
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  paintTheme();
  try { localStorage.setItem('amc-theme',root.dataset.theme); } catch { /* Private browsing */ }
};

const menu=el<HTMLDetailsElement>('.menu');
const drawer=el<HTMLDialogElement>('#drawer');
const hamburger=el('#hamburger');
hamburger.onclick=()=>{ drawer.showModal(); hamburger.setAttribute('aria-expanded','true'); };
drawer.onclose=()=>hamburger.setAttribute('aria-expanded','false');
document.addEventListener('click',event=>{
  if (!(event.target instanceof Element)) return;
  if (!menu.contains(event.target)) menu.open=false;
  const dialog=event.target.closest('dialog');
  if (dialog && event.target.closest('.close, a')) dialog.close();
  if (event.target===dialog && dialog) {
    const box=dialog.getBoundingClientRect();
    if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom) dialog.close();
  }
});

// Both search and preview use the same small public snapshot. No HTML is parsed from data.
type Entry={name:string;href:string;logo:string;category:string};
type Product=Entry & {slug:string;order:string;plans:[string,number,string,number][]};
type Directory={products:Product[];posts:Entry[];resources?:(Entry & {keywords:string})[]};
let pending:Promise<Directory>|undefined;
function directory():Promise<Directory>{
  return pending ??= fetch('/search.json').then(r=>{
    if(!r.ok) throw new Error('Katalog tidak tersedia');
    return r.json();
  }).catch(error=>{ pending=undefined; throw error; });
}
const spot=el<HTMLDialogElement>('#spotlight');
const input=el<HTMLInputElement>('#query');
const results=el('#results');
const count=el('#count');
const preview=el<HTMLDialogElement>('#preview');
const variant=el<HTMLSelectElement>('#variant');
function showFailure(){
  results.replaceChildren();
  const link=document.createElement('a');
  link.href='/produk/'; link.textContent='Buka katalog produk';
  results.append(link);
  count.textContent='Pencarian belum tersedia. Silakan coba lagi.';
  if(!spot.open) spot.showModal();
}
function showProduct(p:Product,index:number) {
  if(spot.open) spot.close();
  el('#preview-title').textContent=p.name;
  el('#preview small').textContent=p.category+' · Mulai '+rp(p.plans[0][1]);
  el<HTMLImageElement>('#preview img').src=p.logo;
  el<HTMLAnchorElement>('#detail').href=p.href;
  el<HTMLAnchorElement>('#buy').href=p.order;
  variant.replaceChildren(...p.plans.map(([name,price],i)=>new Option(name+' · '+rp(price),String(i))));
  variant.selectedIndex=index;
  function update(){
    const [name,price,warranty,regular]=p.plans[variant.selectedIndex];
    el('#package').textContent=name;
    el('#amount').textContent=rp(price);
    el('#saving').textContent=regular>price?'Promo NET · Harga reguler '+rp(regular):'';
    el('#warranty').textContent=warranty;
  }
  variant.onchange=update;
  update();
  preview.showModal();
  preview.scrollTop=0;
}
for (const trigger of all('[data-product]')) trigger.onclick=async()=>{
  try {
    const p=(await directory()).products.find(item=>item.slug===trigger.dataset.product);
    if(p) showProduct(p,Number(trigger.dataset.index||0));
    else showFailure();
  } catch { showFailure(); }
};
const normalize=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
let selected=0;
function select(index:number) {
  const items=all('#results > *');
  if(!items.length)return;
  selected=(index+items.length)%items.length;
  items.forEach((node,i)=>node.classList.toggle('current',i===selected));
  items[selected].scrollIntoView({block:'nearest',behavior:'instant'});
}
async function search(){
  try {
    const data=await directory();
    if(!spot.open)return;
    const query=normalize(input.value);
    const matches=(str:string)=>query.split(' ').every(word=>normalize(str).includes(word));
    const found=data.products.flatMap(p=>{
      const title=p.name+' '+p.slug+' '+(p.slug==='game-mlbb'?'mlbb':'');
      const index=matches(title)?0:p.plans.findIndex(([name])=>matches(title+' '+name));
      return index<0?[]:[{p,index}];
    });
    const posts=data.posts.filter(p=>matches(p.name+' '+p.category));
    results.replaceChildren();
    for(const {p,index} of query?found:found.slice(0,5)) {
      const button=document.createElement('button');
      button.onclick=()=>showProduct(p,index);
      addResult(button,p,p.plans[index][0]+' · '+rp(p.plans[index][1]));
    }
    for(const entry of data.resources ?? []){
      if(!matches(entry.name+' '+entry.keywords)) continue;
      const link=document.createElement('a');
      link.href=entry.href;
      addResult(link,entry,entry.category);
    }
    for(const post of query?posts:posts.slice(0,3)){
      const a=document.createElement('a');
      a.href=post.href;
      addResult(a,post,'Artikel · '+post.category);
    }
    count.textContent=!query?'Pilihan produk, prompt dan artikel':results.children.length?results.children.length+' hasil':'Tidak ada hasil. Coba nama lain.';
    results.scrollTop=0;
    select(0);
  } catch { showFailure(); }
}
function addResult(node:HTMLElement,p:Entry,info:string){
  const img=new Image(40,40);
  img.src=p.logo;img.alt='';
  const text=document.createElement('span');
  const meta=document.createElement('small');
  meta.textContent=info;
  text.append(p.name,meta);
  node.append(img,text);
  results.append(node);
}
function openSearch(){
  drawer.close();preview.close();menu.open=false;
  input.value='';results.replaceChildren();count.textContent='Mencari…';
  if(!spot.open)spot.showModal();
  input.focus(); void search();
}
all('[data-search]').forEach(button=>button.onclick=openSearch);
input.oninput=search;
input.onkeydown=e=>{
  if(e.key==='Enter') { e.preventDefault(); all('#results > *')[selected]?.click(); }
  if(['ArrowUp','ArrowDown'].includes(e.key)) { e.preventDefault(); select(selected+(e.key==='ArrowUp'?-1:1)); }
};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.open){menu.open=false; el('.menu summary').focus();}
  if((e.key==='/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement)) ||
    ((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){ e.preventDefault();openSearch(); }
});

const catalog=el('.catalog');
if(catalog){
  const full=catalog.dataset.full==='yes';
  const buttons=all('[data-filter]');
  function filter(id:string){
    let shown=0;
    for(const card of all('[data-pillar]')){
      const match=id==='all'||card.dataset.pillar===id;
      card.hidden=!match||(!full&&shown>=8);
      if(!card.hidden)shown++;
    }
    for(const extra of all('[data-extra]'))extra.hidden=id!=='all'&&extra.dataset.extra!==id;
    for(const btn of buttons)btn.setAttribute('aria-pressed',String(btn.dataset.filter===id));
    el('#filter-status').textContent='Menampilkan '+shown+' produk';
    if(!full)el<HTMLAnchorElement>('#browse').href=id==='all'?'/produk/':'/produk/?filter='+id+'#katalog';
  }
  buttons.forEach(btn=>btn.onclick=()=>filter(btn.dataset.filter!));
  const initial=new URLSearchParams(location.search).get('filter');
  if(initial&&buttons.some(b=>b.dataset.filter===initial))filter(initial);
  function expandExtra(){
    const extra=document.getElementById(location.hash.slice(1));
    if(extra instanceof HTMLDetailsElement && extra.hasAttribute('data-extra')){
      filter('all');extra.open=true;extra.scrollIntoView({block:'center'});
    }
  }
  if(full){expandExtra();window.addEventListener('hashchange',expandExtra);}
}
const topics=all('[data-topic]');
topics.forEach(btn=>btn.onclick=()=>{
  topics.forEach(t=>t.setAttribute('aria-pressed',String(t===btn)));
  for(const post of all('[data-category]'))post.hidden=btn.dataset.topic!=='all'&&post.dataset.category!==btn.dataset.topic;
});

const pause=el('#pause');
if(pause)pause.onclick=()=>{
  const paused=root.classList.toggle('paused');
  pause.setAttribute('aria-pressed',String(paused));
  pause.setAttribute('aria-label',paused?'Lanjutkan animasi':'Jeda animasi');
  setIcon(pause,paused?'Play':'Pause');
};
const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('idle',!e.isIntersecting)));
all('.hero,.rails').forEach(node=>observer.observe(node));
// Keep the calculator on native form cursors and CSS scroll progress without style attributes.
const nativeControls = !!document.querySelector('.team-builder');
const progress=el('#progress');
let frame=0;
function scrollUpdate(){
  if(frame)return;
  frame=requestAnimationFrame(()=>{
    const max=root.scrollHeight-innerHeight;
    root.classList.toggle('scrolled',scrollY>30);
    if(!nativeControls) progress.style.transform='scaleX('+(max>0?scrollY/max:0)+')';
    frame=0;
  });
}
scrollUpdate();window.addEventListener('scroll',scrollUpdate,{passive:true});
new ResizeObserver(scrollUpdate).observe(document.body);
const fine=matchMedia('(pointer:fine) and (hover:hover) and (min-width:1025px) and (prefers-reduced-motion:no-preference)');
const dot=el('#dot'), ring=el('#ring'), floats=el('.floats');
let x=0,y=0,rx=0,ry=0,raf=0;
function follow(){
  rx+=(x-rx)*.22;ry+=(y-ry)*.22;
  dot.style.transform='translate3d('+x+'px,'+y+'px,0)';
  ring.style.transform='translate3d('+rx+'px,'+ry+'px,0)';
  raf=Math.abs(x-rx)+Math.abs(y-ry)>.25?requestAnimationFrame(follow):0;
}
const hide=()=>root.classList.remove('cursor');
document.addEventListener('pointerleave',hide);
window.addEventListener('blur',hide);
fine.addEventListener('change',hide);
reduced.addEventListener('change',()=>{
  if(!reduced.matches) return;
  cancelAnimationFrame(raf);
  raf=0;
  hide();
  floats?.style.removeProperty('transform');
});
document.addEventListener('pointermove',e=>{
  if(nativeControls||reduced.matches||!fine.matches||e.pointerType!=='mouse'||!(e.target instanceof Element)||e.target.closest('dialog,input,select'))return hide();
  x=e.clientX;y=e.clientY;
  if(!root.classList.contains('cursor')){rx=x;ry=y;root.classList.add('cursor');}
  root.classList.toggle('hot',!!e.target.closest('button,a,summary'));
  if(!raf)raf=requestAnimationFrame(follow);
  if(floats&&!root.classList.contains('paused')&&scrollY<innerHeight){
    floats.style.transform='translate3d('+(x/innerWidth-.5)*14+'px,'+(y/innerHeight-.5)*10+'px,0)';
  }
  const card=e.target.closest<HTMLElement>('.product');
  if(card){
    const box=card.getBoundingClientRect();
    card.style.setProperty('--x',x-box.left+'px');card.style.setProperty('--y',y-box.top+'px');
  }
},{passive:true});
