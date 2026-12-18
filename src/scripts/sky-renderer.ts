// Bake a tileable density field once. Each slice samples its slope toward
// the sun, so the light follows the cloud silhouette through the ascent.
const triangle = `#version 300 es
out vec2 uv;
void main(){
  uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`;
const bake = `#version 300 es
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
}`;

const sky = `#version 300 es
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
}`;

const motes = `#version 300 es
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
}`;
const sparkle = `#version 300 es
precision mediump float;
in float alpha;
out vec4 color;
void main(){color=vec4(.92,.98,1.,alpha*(1.-smoothstep(.05,.5,length(gl_PointCoord-.5))));}`;

export function skyRenderer(canvas:HTMLCanvasElement){
  const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,depth:false,powerPreference:'low-power'});
  if(!gl) return null;
  function program(vertex:string,fragment:string){
    const pipe=gl!.createProgram()!;
    for(const [type,source] of [[gl!.VERTEX_SHADER,vertex],[gl!.FRAGMENT_SHADER,fragment]] as const){
      const shader=gl!.createShader(type)!;
      gl!.shaderSource(shader,source);
      gl!.compileShader(shader);
      gl!.attachShader(pipe,shader);
      gl!.deleteShader(shader);
    }
    gl!.linkProgram(pipe);
    return pipe;
  }
  const clouds=program(triangle,sky), particles=program(motes,sparkle);
  const noise=program(triangle,bake);
  for(const pipe of [clouds,particles,noise]){
    if(!gl.getProgramParameter(pipe,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pipe)||'Sky shader');
  }
  function texture(size:number,data:Uint8Array|null){
    const tex=gl!.createTexture();
    gl!.bindTexture(gl!.TEXTURE_2D,tex);
    gl!.texImage2D(gl!.TEXTURE_2D,0,gl!.R8,size,size,0,gl!.RED,gl!.UNSIGNED_BYTE,data);
    gl!.texParameteri(gl!.TEXTURE_2D,gl!.TEXTURE_MIN_FILTER,gl!.LINEAR);
    return tex;
  }
  const random=new Uint8Array(8*8);
  let seed=427;
  for(let i=0;i<random.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    random[i]=seed>>>24;
  }
  const base=texture(8,random), density=texture(512,null);
  const buffer=gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER,buffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,density,0);
  gl.bindTexture(gl.TEXTURE_2D,base);
  gl.viewport(0,0,512,512);
  gl.useProgram(noise);
  gl.drawArrays(gl.TRIANGLES,0,3);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  gl.deleteFramebuffer(buffer);
  gl.deleteTexture(base);
  gl.deleteProgram(noise);
  gl.bindTexture(gl.TEXTURE_2D,density);
  gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);

  const locations=(pipe:WebGLProgram)=>({
    progress:gl.getUniformLocation(pipe,'progress'),cursor:gl.getUniformLocation(pipe,'cursor'),
    night:gl.getUniformLocation(pipe,'night')
  });
  const passes=[{pipe:clouds,...locations(clouds)},{pipe:particles,...locations(particles)}];
  const aspect=gl.getUniformLocation(clouds,'aspect'),pixelRatio=gl.getUniformLocation(particles,'dpr');
  // Clouds tolerate a lower resolution than text. Leave the DOM at native
  // resolution and adjust the drawing buffer only after sustained pressure.
  let quality=navigator.hardwareConcurrency<=4 || innerWidth<768 ? .8 : 1, slow=0, fast=0, samples=0;
  return (p:number,x:number,y:number,dt:number)=>{
    if(dt>0){
      samples++;
      if(dt>22){slow++;fast=0}
      else fast++;
      if(samples===24){
        if(slow>=3) quality=Math.max(.52,quality-.16);
        if(fast>=144){quality=Math.min(1,quality+.08);fast=0}
        samples=slow=0;
      }
    }
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h) return;
    const ratio=quality*Math.min(devicePixelRatio,1.25,Math.sqrt(540000/(w*h)));
    const width=Math.round(w*ratio),height=Math.round(h*ratio);
    if(canvas.width!==width||canvas.height!==height){
      canvas.width=width;canvas.height=height;
      gl.viewport(0,0,width,height);
    }
    const night=Number(document.documentElement.dataset.theme==='dark');
    for(const pass of passes){
      gl.useProgram(pass.pipe);
      gl.uniform1f(pass.progress,p);
      gl.uniform1f(pass.night,night);
      gl.uniform2f(pass.cursor,x,-y);
      if(pass.pipe===clouds){
        gl.uniform2f(aspect,Math.sqrt(w/h),Math.sqrt(h/w));
        gl.drawArrays(gl.TRIANGLES,0,3);
      }else{
        gl.enable(gl.BLEND);
        gl.uniform1f(pixelRatio,ratio);
        gl.drawArrays(gl.POINTS,0,night?310:115);
        gl.disable(gl.BLEND);
      }
    }
  };
}
