import {scene, reduced, revealSections} from './motion-core';

const hero=document.querySelector<HTMLElement>('#hero-scene')!;
const copy=hero.querySelector<HTMLElement>('.hero-copy')!;
const clouds=hero.querySelectorAll<HTMLElement>('.sky i');
const tiles=hero.querySelectorAll<HTMLElement>('.tile');
const stars=hero.querySelector<HTMLElement>('.stars')!;
const orbits=hero.querySelector<HTMLElement>('.orbits')!;
function position(p:number,x:number,y:number){
  const mobile=innerWidth<701;
  copy.style.translate='0 '+(-p*(mobile?28:60))+'px';
  stars.style.translate=x*30+'px '+(y*22+p*95)+'px';
  orbits.style.scale=String(1-.12*p);
  clouds.forEach((cloud,i)=>{
    cloud.style.translate=((i?1:-1)*p*85-x*20)+'px '+(p*95-y*14)+'px';
    cloud.style.scale=String(1+p*.28);
  });
  tiles.forEach((tile,i)=>{
    const depth=[.7,1,.53][i%3];
    const direction=i<3?-1:1;
    tile.style.translate=(direction*p*depth*(mobile?32:118)+x*depth*11)+'px '+(p*depth*50+y*depth*8)+'px';
    tile.style.rotate=(direction*p*depth*18)+'deg';
    tile.style.scale=String(1+p*depth*.28);
  });
}
scene(hero,hero,position);
reduced.addEventListener('change',()=>position(0,0,0));
revealSections();
