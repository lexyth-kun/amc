// All scene owners share the state resolved in the head, including OS defaults.
const osMotion = matchMedia('(prefers-reduced-motion: reduce)');
class MotionPreference extends EventTarget {
  get matches() {
    const value = document.documentElement.dataset.amcSeasonalFx;
    return value ? value === 'off' : osMotion.matches;
  }
}
export const reduced = new MotionPreference();
let last = reduced.matches;
function syncMotion() {
  if (last === reduced.matches) return;
  last = reduced.matches;
  reduced.dispatchEvent(new Event('change'));
}
window.addEventListener('amc:seasonal-change', syncMotion);
osMotion.addEventListener('change', syncMotion);

// Do not allocate canvas textures on a cold start with effects disabled.
export function whenEnabled(init: () => void) {
  if (!reduced.matches) return init();
  reduced.addEventListener('change', init, { once: true });
}
export const clamp = (x:number) => Math.min(1, Math.max(0,x));

// Each scene sleeps between gestures. A sticky stage is measured against its
// untransformed track so browser restoration and reverse scrolling agree.
export function scene(track:HTMLElement, stage:HTMLElement,
  paint:(progress:number, x:number, y:number, dt:number)=>void) {
  let visible=false, frame=0, last=0, fresh=true;
  let x=0, y=0, tx=0, ty=0, progress=0;
  function draw(now:number) {
    frame=0;
    if(reduced.matches) return;
    const rect=track.getBoundingClientRect();
    const travel=track===stage ? rect.height : rect.height-stage.offsetHeight;
    const target=clamp(-rect.top/Math.max(1,travel));
    const dt=last ? now-last : 0;
    last=now;
    const amount=1-Math.exp(-Math.min(65,dt||16)/62);
    progress=fresh ? target : progress+(target-progress)*amount;
    fresh=false;
    if(Math.abs(target-progress)<.0002) progress=target;
    x+=(tx-x)*amount;
    y+=(ty-y)*amount;
    paint(progress,x,y,dt);
    if(progress!==target || Math.abs(tx-x)+Math.abs(ty-y)>.001) wake();
    else last=0;
  }
  function wake(){
    if(visible && !document.hidden && !reduced.matches && !frame) frame=requestAnimationFrame(draw);
  }
  function reset(){
    cancelAnimationFrame(frame);
    frame=last=0;
    if(reduced.matches) x=y=tx=ty=0;
    fresh=true;
    wake();
  }
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    reset();
  }).observe(stage);
  stage.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||reduced.matches) return;
    const r=stage.getBoundingClientRect();
    tx=(e.clientX-r.left)/r.width-.5;
    ty=(e.clientY-r.top)/r.height-.5;
    wake();
  });
  stage.addEventListener('pointerleave',()=>{tx=ty=0;wake()});
  document.addEventListener('visibilitychange',reset);
  reduced.addEventListener('change',reset);
  window.addEventListener('scroll',wake,{passive:true});
  new ResizeObserver(wake).observe(document.body);
  new MutationObserver(wake).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  return wake;
}

export function revealSections(){
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting,boundingClientRect} of entries){
      if(!isIntersecting) continue;
      observer.unobserve(target);
      if(reduced.matches || boundingClientRect.top<0) continue;
      const parts=target.querySelectorAll('h2, .tri > *, .duo > *, .products > :not([hidden]), .pricelist, .story, details, .more');
      parts.forEach((part,i)=>{
        const anim=part.animate([{translate:'0 24px',opacity:.55},{translate:'0 0',opacity:1}],
          {duration:510,delay:Math.min(i,5)*52,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'});
        const stop=()=>anim.cancel();
        reduced.addEventListener('change',stop,{once:true});
        anim.onfinish=()=>reduced.removeEventListener('change',stop);
      });
    }
  },{rootMargin:'0px 0px -4%'});
  document.querySelectorAll('main > .section').forEach(section=>observer.observe(section));
}
