import {advanceOverscrollCharge,decayOverscrollCharge,isAtDocumentBottom,shouldTriggerNextPage} from '../utils/next-page-scroll';
import {reduced} from './motion-core';

const gate=document.querySelector<HTMLAnchorElement>('#next-page-gate')!;
let charge=0, last=0, frame=0, navigating=false;
let touchY:number|undefined;
reduced.addEventListener('change',()=>{
  cancelAnimationFrame(frame);
  frame=0;
  paint(0);
});
function bottom(){
  return !reduced.matches && !document.querySelector('dialog[open]') &&
    isAtDocumentBottom(scrollY,innerHeight,document.documentElement.scrollHeight,4);
}
function paint(value:number){
  charge=value;
  gate.style.setProperty('--charge',String(value));
}
function decay(now:number){
  frame=0;
  if(!bottom()) return paint(0);
  if(now>last){
    paint(decayOverscrollCharge(charge,(now-last)/1000,.9));
    last=now;
  }
  if(charge>0) frame=requestAnimationFrame(decay);
}
function enter(){
  if(navigating) return;
  navigating=true;
  cancelAnimationFrame(frame);
  paint(1);
  gate.animate([{translate:'0 0'},{translate:'0 -30px',opacity:.35}],{duration:300,easing:'ease-in',fill:'forwards'})
    .finished.then(()=>location.assign(gate.href));
}
gate.addEventListener('click',e=>{
  if(e.button||e.ctrlKey||e.shiftKey||e.altKey||e.metaKey||reduced.matches) return;
  e.preventDefault();
  enter();
});
function push(delta:number, distance:number){
  if(navigating||!bottom()) return;
  paint(advanceOverscrollCharge(charge,delta,distance));
  if(shouldTriggerNextPage(charge)) return enter();
  last=performance.now()+320;
  if(!frame) frame=requestAnimationFrame(decay);
}
window.addEventListener('wheel',e=>{
  if(!e.ctrlKey && Math.abs(e.deltaY)>Math.abs(e.deltaX)) push(e.deltaY*(e.deltaMode===1?16:1),440);
},{passive:true});
window.addEventListener('touchstart',e=>{
  touchY=bottom()&&e.touches.length===1?e.touches[0].clientY:undefined;
},{passive:true});
window.addEventListener('touchmove',e=>{
  if(touchY===undefined||e.touches.length!==1) return;
  push(touchY-e.touches[0].clientY,215);
  touchY=e.touches[0].clientY;
},{passive:true});
window.addEventListener('pageshow',()=>{
  navigating=false;
  gate.getAnimations().forEach(a=>a.cancel());
  paint(0);
});
