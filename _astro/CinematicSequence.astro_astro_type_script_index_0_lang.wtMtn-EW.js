import{s as Z,r as O,c as D}from"./motion-core.Wsm3leAW.js";const B=`#version 300 es
out vec2 uv;
void main(){
  uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`,$=`#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D field;
void main(){
  float n=0.;
  float weight=.45;
  vec2 p=uv;
  for(int i=0;i<7;i++){
    vec2 q=fract(p*8.);
    vec2 st=(floor(p*8.)+q*q*(3.-2.*q)+.5)/8.;
    n+=texture(field,st).r*weight;
    p=p*2.+vec2(.125,.25);
    weight*=.56;
  }
  color=vec4(n,n,n,1.);
}`,ee=`#version 300 es
precision highp float;
uniform sampler2D field;
uniform vec2 aspect;
uniform vec2 cursor;
uniform float progress;
uniform float night;
in vec2 uv;
out vec4 color;

void main(){
  float climb=smoothstep(.76,1.,progress);
  float flight=progress*7.5+climb*1.4;
  vec2 ray=(uv-vec2(.5,.62+.04*sin(progress*6.28)))*aspect;
  vec2 sun=(uv-vec2(.67-.12*progress,.81+.04*sin(flight)))*aspect-cursor*.028;
  float halo=exp(-length(sun)*5.);
  float elevation=clamp(uv.y*.84+progress*.28,0.,1.);
  vec3 day=mix(vec3(.87,.957,1.),vec3(.73,.902,.992),smoothstep(0.,.3,elevation));
  day=mix(day,vec3(.22,.741,.973),smoothstep(.23,.65,elevation));
  day=mix(day,vec3(.008,.518,.78),smoothstep(.57,1.,elevation));
  vec3 dusk=mix(vec3(.059,.227,.40),vec3(.047,.165,.302),smoothstep(0.,.54,elevation));
  dusk=mix(dusk,vec3(.031,.094,.176),smoothstep(.35,1.,elevation));
  vec3 atmosphere=mix(day,dusk,night);
  vec3 light=mix(vec3(1.,.985,.86),vec3(.22,.74,.97),night);
  vec3 rgb=atmosphere+light*halo*.48;

  // Intersect an upward-looking ray with evenly spaced horizontal banks.
  // World coordinates stay fixed when a slice passes behind the camera.
  for(int i=5;i>=0;i--){
    float depth=float(i)+1.-fract(flight);
    float bank=float(i)+floor(flight);
    vec2 plane=ray*(depth+.32)+cursor*.135;
    plane+=vec2(.25*sin(bank*2.4),.13*cos(bank*1.25));
    vec2 st=plane*.139+vec2(.217,.389)*bank;
    float n=texture(field,st).r;
    float edge=length(plane*vec2(.86,1.))-.78-climb*.35;
    float cloud=smoothstep(.44,.68,n+clamp(edge*.39,-.47,.14));
    float opacity=smoothstep(.14,1.15,depth)*(1.-smoothstep(1.2,5.6,depth));
    float lit=texture(field,st+vec2(.009,.016)).r;
    float rim=clamp(.37+(n-lit)*3.7+(1.-cloud)*.64-plane.y*.14,0.,1.);
    vec3 white=mix(vec3(.46,.71,.94),vec3(1.,1.,.99),rim+.11);
    vec3 blue=mix(vec3(.021,.093,.18),vec3(.19,.52,.83),rim*rim);
    vec3 vapor=mix(white,blue,night);
    vapor=mix(vapor,atmosphere,smoothstep(1.,6.,depth)*.64);
    rgb=mix(rgb,vapor,cloud*opacity*(.94-.26*climb));
  }
  float angle=atan(sun.y,sun.x);
  float shaft=texture(field,vec2(angle*.63662,.32+progress*.24)).r;
  float beams=pow(shaft,3.)*smoothstep(-.04,.25,-sun.y)*exp(-length(sun)*1.9);
  rgb+=light*(beams*.82+halo*.26+smoothstep(.93,1.,halo)*.42)*(1.-night*.4);
  color=vec4(rgb,1.);
}`,te=`#version 300 es
uniform vec2 cursor;
uniform float progress;
uniform float night;
uniform float dpr;
out float alpha;
float hash(float x){return fract(sin(x*78.233)*43758.5453);}
void main(){
  float id=float(gl_VertexID)+1.;
  float z=fract(hash(id)+progress*(.32+hash(id+72.)*1.9));
  vec2 offset=vec2(hash(id*3.7),hash(id*5.2))-.5;
  vec2 p=offset*(.55+z*z*1.25)-cursor*.12*z;
  p.y+=.07-z*.14;
  gl_Position=vec4(2.*p,0.,1.);
  gl_PointSize=dpr*(1.7+z*z*3.);
  alpha=sin(z*3.14159)*(.49+.51*night);
}`,oe=`#version 300 es
precision mediump float;
in float alpha;
out vec4 color;
void main(){color=vec4(.92,.98,1.,alpha*(1.-smoothstep(.05,.5,length(gl_PointCoord-.5))));}`;function re(t){const e=t.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,powerPreference:"low-power"});if(!e)return null;function r(o,E){const h=e.createProgram();for(const[R,p]of[[e.VERTEX_SHADER,o],[e.FRAGMENT_SHADER,E]]){const a=e.createShader(R);e.shaderSource(a,p),e.compileShader(a),e.attachShader(h,a),e.deleteShader(a)}return e.linkProgram(h),h}const m=r(B,ee),s=r(te,oe),b=r(B,$);for(const o of[m,s,b])if(!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(o)||"Sky shader");function S(o,E){const h=e.createTexture();return e.bindTexture(e.TEXTURE_2D,h),e.texImage2D(e.TEXTURE_2D,0,e.R8,o,o,0,e.RED,e.UNSIGNED_BYTE,E),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),h}const i=new Uint8Array(64);let g=427;for(let o=0;o<i.length;o++)g=Math.imul(g,1664525)+1013904223>>>0,i[o]=g>>>24;const c=S(8,i),l=S(512,null),f=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,f),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,l,0),e.bindTexture(e.TEXTURE_2D,c),e.viewport(0,0,512,512),e.useProgram(b),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(f),e.deleteTexture(c),e.deleteProgram(b),e.bindTexture(e.TEXTURE_2D,l),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA);const H=o=>({progress:e.getUniformLocation(o,"progress"),cursor:e.getUniformLocation(o,"cursor"),night:e.getUniformLocation(o,"night")}),j=[{pipe:m,...H(m)},{pipe:s,...H(s)}],J=e.getUniformLocation(m,"aspect"),Q=e.getUniformLocation(s,"dpr");let y=1,k=0,T=0,L=0;return(o,E,h,R)=>{R>0&&(L++,R>22?(k++,T=0):T++,L===24&&(k>=3&&(y=Math.max(.52,y-.16)),T>=144&&(y=Math.min(1,y+.08),T=0),L=k=0));const p=t.clientWidth,a=t.clientHeight;if(!p||!a)return;const _=y*Math.min(devicePixelRatio,1.25,Math.sqrt(54e4/(p*a))),q=Math.round(p*_),P=Math.round(a*_);(t.width!==q||t.height!==P)&&(t.width=q,t.height=P,e.viewport(0,0,q,P));const X=+(document.documentElement.dataset.theme==="dark");for(const x of j)e.useProgram(x.pipe),e.uniform1f(x.progress,o),e.uniform1f(x.night,X),e.uniform2f(x.cursor,E,-h),x.pipe===m?(e.uniform2f(J,Math.sqrt(p/a),Math.sqrt(a/p)),e.drawArrays(e.TRIANGLES,0,3)):(e.enable(e.BLEND),e.uniform1f(Q,_),e.drawArrays(e.POINTS,0,X?310:115),e.disable(e.BLEND))}}const u=document.querySelector("#dunia-baru"),n=document.querySelector("#cinematic-pin-stage"),v=document.querySelector("#cinematic-canvas"),U=n.querySelector(".atmosphere"),G=n.querySelectorAll(".cloud-bank"),V=n.querySelector(".flight-nav"),A=[...V.querySelectorAll("button")],M=[...n.querySelectorAll("[data-stop]")],W=matchMedia("(min-height: 620px) and (min-width: 350px)"),w=[0,.125,.25,.375,.5,.625,.75,.96];let I=-1,d=null,F=!1;function N(){if(!(F||document.hidden||!u.classList.contains("pinned"))){F=!0;try{d=re(v)}catch{d=null}v.hidden=!d,n.dataset.renderer=d?"webgl2":"css"}}const Y=new IntersectionObserver(([t])=>{t.isIntersecting&&(Y.disconnect(),n.querySelectorAll("img").forEach(e=>{e.loading="eager"}),window.requestIdleCallback?window.requestIdleCallback(N,{timeout:300}):requestAnimationFrame(N))},{rootMargin:"1350px"});Y.observe(u);function z(t){t!==I&&(M[I]?.contains(document.activeElement)&&A[Math.max(0,Math.min(t-1,A.length-1))].focus({preventScroll:!0}),I=t,M.forEach((e,r)=>e.hidden=r!==t),A.forEach((e,r)=>e.setAttribute("aria-pressed",String(r+1===t))))}function K(){const t=W.matches&&!O.matches;if(u.classList.toggle("pinned",t),v.hidden=!t||!d,V.hidden=!1,!t){z(1),U.removeAttribute("style");for(const e of[...M,...G])e.style.removeProperty("transform")}}K();const C=Z(u,n,(t,e,r,m)=>{if(!u.classList.contains("pinned"))return;N(),d?d(t,e,r,m):G.forEach((c,l)=>{const f=1+t*(l?1.8:.6);c.style.transform="translate3d("+(e*32+Math.sin(t*10+l)*7)+"%, "+(t*22-r*10)+"%,0) scale("+f+")"}),U.style.setProperty("--entry",String(D(1-t*12))),U.style.setProperty("--exit",String(D(1-(1-t)*12)));const s=w.reduce((c,l,f)=>Math.abs(l-t)<Math.abs(w[c]-t)?f:c,0);z(s);const b=t>.75?.105:.0625,S=D(Math.abs(t-w[s])/b),i=s===7&&t>.96?0:Math.sign(t-w[s])*S**3,g=M[s];g.style.transform="translate3d("+-e*8+"px,"+(i*26-r*8)+"px,0) scale("+(1+i*.11)+")",g.querySelectorAll(".flight-arc").forEach((c,l)=>{const f=i>0?i:i*.32;c.style.transform="translate3d("+-e*24+"px,"+((l?1:-1)*f*42-r*20)+"px,0) scale("+(1+f*.19)+")"}),n.dataset.progress=t.toFixed(4)});for(const t of[W,O])t.addEventListener("change",()=>{K(),n.querySelectorAll(".flight-arc").forEach(e=>e.style.removeProperty("transform")),C()});A.forEach((t,e)=>t.addEventListener("click",()=>{if(!u.classList.contains("pinned"))return z(e+1);const r=window.scrollY+u.getBoundingClientRect().top;window.scrollTo({top:r+w[e+1]*(u.offsetHeight-n.offsetHeight),behavior:"smooth"})}));v.addEventListener("webglcontextlost",t=>{t.preventDefault(),v.hidden=!0,d=null,n.dataset.renderer="css",C()});v.addEventListener("webglcontextrestored",()=>{F=!1,C()});
