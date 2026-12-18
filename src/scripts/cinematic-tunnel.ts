import {scene,reduced,clamp} from './motion-core';
import {skyRenderer} from './sky-renderer';

const track=document.querySelector<HTMLElement>('#dunia-baru')!;
const stage=document.querySelector<HTMLElement>('#cinematic-pin-stage')!;
const canvas=document.querySelector<HTMLCanvasElement>('#cinematic-canvas')!;
const atmosphere=stage.querySelector<HTMLElement>('.atmosphere')!;
const banks=stage.querySelectorAll<HTMLElement>('.cloud-bank');
const controls=stage.querySelector<HTMLElement>('.flight-nav')!;
const buttons=[...controls.querySelectorAll('button')];
const stops=[...stage.querySelectorAll<HTMLElement>('[data-stop]')];
const roomy=matchMedia('(min-height: 620px) and (min-width: 350px)');
const positions=[0,.125,.25,.375,.5,.625,.75,.96];
let current=-1;
let render:ReturnType<typeof skyRenderer>=null;
let tried=false;

function prepareRenderer(){
  if(reduced.matches || tried || document.hidden || !track.classList.contains('pinned')) return;
  tried=true;
  try{render=skyRenderer(canvas)}catch{render=null}
  canvas.hidden=!render;
  stage.dataset.renderer=render?'webgl2':'css';
}

let idle=0, scheduled=0;
const prepare=new IntersectionObserver(([entry])=>{
  if(reduced.matches || !entry.isIntersecting) return;
  prepare.disconnect();
  stage.querySelectorAll('img').forEach(image=>{image.loading='eager'});
  // Compile the shaders near the approach. Only the visible stage draws frames.
  if(window.requestIdleCallback) idle=window.requestIdleCallback(prepareRenderer,{timeout:300});
  else scheduled=requestAnimationFrame(prepareRenderer);
},{rootMargin:'1350px'});
function approach(){
  prepare.disconnect();
  if(idle) window.cancelIdleCallback(idle);
  cancelAnimationFrame(scheduled);
  idle=scheduled=0;
  if(!reduced.matches && !tried) prepare.observe(track);
}
approach();
reduced.addEventListener('change',approach);

function select(index:number){
  if(index===current) return;
  if(stops[current]?.contains(document.activeElement)){
    buttons[Math.max(0,Math.min(index-1,buttons.length-1))].focus({preventScroll:true});
  }
  current=index;
  stops.forEach((item,i)=>item.hidden=i!==index);
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i+1===index)));
}
function activate(){
  const pinned=roomy.matches&&!reduced.matches;
  track.classList.toggle('pinned',pinned);
  canvas.hidden=!pinned||!render;
  stage.dataset.renderer=pinned && render?'webgl2':'css';
  controls.hidden=false;
  if(!pinned){
    select(1);
    atmosphere.removeAttribute('style');
    for(const node of [...stops,...banks]) node.style.removeProperty('transform');
  }
}
activate();
const wake=scene(track,stage,(p,x,y,dt)=>{
  if(!track.classList.contains('pinned')) return;
  prepareRenderer();
  if(render) render(p,x,y,dt);
  else banks.forEach((layer,i)=>{
    const zoom=1+p*(i?1.8:.6);
    layer.style.transform='translate3d('+(x*32+Math.sin(p*10+i)*7)+'%, '+(p*22-y*10)+'%,0) scale('+zoom+')';
  });
  atmosphere.style.setProperty('--entry',String(clamp(1-p*12)));
  atmosphere.style.setProperty('--exit',String(clamp(1-(1-p)*12)));

  const index=positions.reduce((best,stop,i)=>Math.abs(stop-p)<Math.abs(positions[best]-p)?i:best,0);
  select(index);
  const span=p>.75 ? .105 : .0625;
  const distance=clamp(Math.abs(p-positions[index])/span);
  const shift=index===7&&p>.96?0:Math.sign(p-positions[index])*distance**3;
  const node=stops[index];
  node.style.transform='translate3d('+(-x*8)+'px,'+(shift*26-y*8)+'px,0) scale('+(1+shift*.11)+')';
  node.querySelectorAll<HTMLElement>('.flight-arc').forEach((arc,i)=>{
    const amount=shift>0?shift:shift*.32;
    arc.style.transform='translate3d('+(-x*24)+'px,'+((i?1:-1)*amount*42-y*20)+'px,0) scale('+(1+amount*.19)+')';
  });
  stage.dataset.progress=p.toFixed(4);
});
for(const media of [roomy,reduced]) media.addEventListener('change',()=>{
  activate();
  stage.querySelectorAll<HTMLElement>('.flight-arc').forEach(arc=>arc.style.removeProperty('transform'));
  wake();
});
buttons.forEach((button,i)=>button.addEventListener('click',()=>{
  if(!track.classList.contains('pinned')) return select(i+1);
  const top=window.scrollY+track.getBoundingClientRect().top;
  window.scrollTo({top:top+positions[i+1]*(track.offsetHeight-stage.offsetHeight),behavior:'smooth'});
}));
canvas.addEventListener('webglcontextlost',event=>{
  event.preventDefault();
  canvas.hidden=true;
  render=null;
  stage.dataset.renderer='css';
  wake();
});
canvas.addEventListener('webglcontextrestored',()=>{tried=false;wake()});
