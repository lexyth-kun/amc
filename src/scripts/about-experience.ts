import {initFounderHologram} from './founder-hologram';
import {initAboutFluidParticles} from './about-particles';
import {computeReviewDeckFlipState,waveIndexToScrollProgress} from '../utils/about-interactive';
import {scene,reduced,revealSections,whenEnabled} from './motion-core';

whenEnabled(initAboutFluidParticles);
whenEnabled(initFounderHologram);
revealSections();

const track=document.querySelector<HTMLElement>('#ulasan-layanan')!;
const stage=document.querySelector<HTMLElement>('#review-deck-stage')!;
const filters=stage.querySelector<HTMLElement>('.filters')!;
const buttons=filters.querySelectorAll('button');
const cards=stage.querySelectorAll<HTMLElement>('.review-flip');
let pinned=false;

function update(p:number){
  const {cards:flips,activeWaveIndex}=computeReviewDeckFlipState(p);
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===activeWaveIndex)));
  cards.forEach((card,i)=>{
    const flip=flips[i];
    card.style.transform=pinned?
      'translateZ('+flip.liftPx+'px) rotateY('+flip.angleDeg+'deg)':'none';
    card.querySelectorAll('figure').forEach((face,index)=>{
      face.style.visibility=index===flip.visibleWaveIndex?'visible':'hidden';
    });
  });
}

track.classList.add('interactive');
filters.hidden=false;
function layout(){
  track.classList.remove('pinned');
  pinned=!reduced.matches && stage.offsetHeight+70<=window.innerHeight;
  track.classList.toggle('pinned',pinned);
  update(0);
}
layout();
const wake=scene(track,stage,p=>{if(pinned) update(p)});
buttons.forEach((button,i)=>button.onclick=()=>{
  const p=waveIndexToScrollProgress(i as 0|1|2);
  if(!pinned) return update(p);
  const top=window.scrollY+track.getBoundingClientRect().top;
  window.scrollTo({top:top+(track.offsetHeight-stage.offsetHeight)*p,behavior:'smooth'});
});
reduced.addEventListener('change',()=>{layout();wake()});
let width=innerWidth;
window.addEventListener('resize',()=>{
  if(width===innerWidth && matchMedia('(pointer:coarse)').matches) return;
  width=innerWidth;
  layout();wake();
});
document.fonts.ready.then(()=>{layout();wake()});
