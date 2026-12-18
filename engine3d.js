/* Procedural WebGL motor laboratory, no external dependencies. */
(function(){
"use strict";
const I=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
function M(a,b){let c=Array(16).fill(0);for(let j=0;j<4;j++)for(let i=0;i<4;i++)for(let k=0;k<4;k++)c[j*4+i]+=a[k*4+i]*b[j*4+k];return c}
function T(x,y,z){let m=I();m[12]=x;m[13]=y;m[14]=z;return m}
function S(x,y,z){let m=I();m[0]=x;m[5]=y;m[10]=z;return m}
function R(a,k){let m=I(),c=Math.cos(a),s=Math.sin(a);if(k===0){m[5]=c;m[6]=s;m[9]=-s;m[10]=c}else if(k===1){m[0]=c;m[2]=-s;m[8]=s;m[10]=c}else{m[0]=c;m[1]=s;m[4]=-s;m[5]=c}return m}
function P(a){let f=1/Math.tan(.28),n=.1,d=100;return [f/a,0,0,0,0,f,0,0,0,0,(d+n)/(n-d),-1,0,0,2*d*n/(n-d),0]}
function mesh(cyl){let a=[];function tri(p,q,r,n){for(let v of [p,q,r])a.push(...v,...n)}
if(!cyl){for(let k=0;k<3;k++)for(let s of [-1,1]){let n=[0,0,0];n[k]=s;let p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>{let v=[0,0,0];v[k]=s*.5;v[(k+1)%3]=x*.5;v[(k+2)%3]=y*.5;return v});tri(p[0],p[1],p[2],n);tri(p[0],p[2],p[3],n)}}
else for(let i=0;i<24;i++){let t=i*Math.PI/12,b=(i+1)*Math.PI/12,p=[.5*Math.cos(t),-.5,.5*Math.sin(t)],q=[.5*Math.cos(b),-.5,.5*Math.sin(b)],r=[q[0],.5,q[2]],s=[p[0],.5,p[2]],n=[Math.cos((t+b)/2),0,Math.sin((t+b)/2)];tri(p,q,r,n);tri(p,r,s,n);tri([0,.5,0],s,r,[0,1,0]);tri([0,-.5,0],q,p,[0,-1,0])}return new Float32Array(a)}
class EnginePro3D{
constructor(id){this.canvas=document.getElementById(id);this.gl=this.canvas.getContext("webgl",{antialias:true,alpha:true});if(!this.gl)throw Error("No WebGL");this.flow=true;this.fluidTime=0;this.rotY=-.54;this.rotX=.27;this.zoom=1;this.exploded=false;this.phase=.76;this.split=0;this.init();let p=null,x=0,y=0;this.canvas.addEventListener("pointerdown",e=>{p=e.pointerId;x=e.clientX;y=e.clientY;this.canvas.setPointerCapture(p)});this.canvas.addEventListener("pointermove",e=>{if(p!==e.pointerId)return;this.rotY+=(e.clientX-x)*.012;this.rotX=Math.max(-1.2,Math.min(1.2,this.rotX+(e.clientY-y)*.012));x=e.clientX;y=e.clientY});for(let n of ["pointerup","pointercancel","lostpointercapture"])this.canvas.addEventListener(n,()=>p=null);this.canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();this.lost=true});this.canvas.addEventListener("webglcontextrestored",()=>{this.init();this.lost=false})}
init(){
  const g=this.gl;
  // Batch all boxes and round parts into two calls when instancing is available.
  this.ext=g.getExtension("ANGLE_instanced_arrays");
  const shader=(type,src)=>{
    const s=g.createShader(type);
    g.shaderSource(s,src); g.compileShader(s);
    if(!g.getShaderParameter(s,g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(s));
    return s;
  };
  const p=g.createProgram();
  g.attachShader(p,shader(g.VERTEX_SHADER,`
    attribute vec3 a,n;
    attribute mat4 model;
    attribute vec3 paint;
    uniform mat4 view,projection;
    varying vec3 normal,color;
    void main(){
      mat3 basis=mat3(model);
      vec3 inv=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
      normal=normalize(mat3(view)*basis*(n/inv));
      color=paint;
      gl_Position=projection*view*model*vec4(a,1.);
    }`));
  g.attachShader(p,shader(g.FRAGMENT_SHADER,`
    precision mediump float;
    varying vec3 normal,color;
    void main(){
      vec3 n=normalize(normal);
      float key=max(dot(n,normalize(vec3(-.45,.8,.7))),0.);
      float edge=max(dot(n,normalize(vec3(.8,.4,-.7))),0.);
      float gloss=pow(max(0.,dot(n,normalize(vec3(-.3,.55,1.)))),24.);
      float strip=smoothstep(.93,.99,abs(dot(n,normalize(vec3(.1,.2,1.)))));
      vec3 light=vec3(.36,.39,.45)+vec3(.76,.74,.69)*key+vec3(.36,.56,.8)*edge;
      float rim=pow(1.-clamp(abs(n.z),0.,1.),2.);
      vec3 reflected=mix(vec3(.23,.46,.75),vec3(1.,.38,.13),smoothstep(-.75,.8,n.x));
      float chrome=smoothstep(.1,.67,color.b);
      vec3 finish=color*light+vec3(.6*gloss+.16*strip)+max(color-1.,0.);
      gl_FragColor=vec4(finish+reflected*rim*(.16+.56*chrome),1.);
    }`));
  g.linkProgram(p);
  if(!g.getProgramParameter(p,g.LINK_STATUS)) throw Error(g.getProgramInfoLog(p));
  g.useProgram(p); this.p=p;
  this.loc={};
  for(const k of ["view","projection"])this.loc[k]=g.getUniformLocation(p,k);
  for(const k of ["a","n","model","paint"])this.loc[k]=g.getAttribLocation(p,k);
  this.meshes=[false,true].map(c=>{
    const d=mesh(c),b=g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);
    return {b,count:d.length/6,instances:g.createBuffer(),data:new Float32Array(19*1024),size:0};
  });
  g.enable(g.DEPTH_TEST);
}
flush(k){
  const g=this.gl,ext=this.ext,L=this.loc;
  const attr=(i,n,stride,off)=>{
    g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,stride,off);
  };
  g.bindBuffer(g.ARRAY_BUFFER,k.b);
  attr(L.a,3,24,0); attr(L.n,3,24,12);
  if(ext){
    g.bindBuffer(g.ARRAY_BUFFER,k.instances);
    g.bufferData(g.ARRAY_BUFFER,k.data.subarray(0,k.size),g.DYNAMIC_DRAW);
    for(let i=0;i<4;i++){
      attr(L.model+i,4,76,i*16);ext.vertexAttribDivisorANGLE(L.model+i,1);
    }
    attr(L.paint,3,76,64);ext.vertexAttribDivisorANGLE(L.paint,1);
    ext.drawArraysInstancedANGLE(g.TRIANGLES,0,k.count,k.size/19);
  }else{
    for(let j=0;j<k.size;j+=19){
      for(let i=0;i<4;i++)g.vertexAttrib4fv(L.model+i,k.data.subarray(j+i*4,j+i*4+4));
      g.vertexAttrib3fv(L.paint,k.data.subarray(j+16,j+19));
      g.drawArrays(g.TRIANGLES,0,k.count);
    }
  }
  k.size=0;
}
part(x,y,z,w,h,d,col,cyl=false,angle=0,axis=2){
  const k=this.meshes[+cyl];
  let m=R(angle,axis);
  for(let i=0;i<3;i++){m[i]*=w;m[i+4]*=h;m[i+8]*=d;}
  m[12]=x;m[13]=y;m[14]=z;
  if(this.bank)m=M(this.bank,m);
  k.data.set(m,k.size);k.data.set(col,k.size+16);k.size+=19;
}
render(rpm,water,running,meta,cfg,dt=.016,oil=86,load=0,boost=0){
  const g=this.gl,c=this.canvas,w=c.clientWidth,h=c.clientHeight;
  if(this.lost||!w||!h)return;
  const d=Math.min(devicePixelRatio||1,2);
  if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){
    c.width=Math.round(w*d);c.height=Math.round(h*d);
  }
  g.viewport(0,0,c.width,c.height);g.clearColor(0,0,0,0);
  g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.useProgram(this.p);
  const pi=Math.PI,tau=2*pi,cos=Math.cos,sin=Math.sin;
  const clamp=v=>Math.max(0,Math.min(1,v));
  const hot=(col,t)=>col.map((v,i)=>v+([1.45,.18,.025][i]-v)*clamp(t));
  // Slow motion keeps the four-stroke cycle legible at high revs.
  this.phase=(this.phase+Math.min(6,rpm/60*.065)*tau*dt)%(2*tau);
  if(running)this.fluidTime=(this.fluidTime+dt*(.19+rpm/11000))%100;
  this.split+=(Number(this.exploded)-this.split)*Math.min(1,dt*7);
  const e=this.split,phi=this.phase,flat=/Flat|Boxer/.test(meta.layout);
  const banks=flat||/^[VW]/.test(meta.layout)?2:1,n=meta.cyl/banks;
  const length=n*.52+.14,end=length/2,base=-.42;
  const aspect=w/h,span=Math.max(2.5+e*.94,(length+1.25)/aspect,flat?3.6:0);
  const view=M(T(0,-.02-e*.17,-span*1.95/this.zoom),M(R(this.rotX,0),R(this.rotY,1)));
  g.uniformMatrix4fv(this.loc.view,false,view);
  g.uniformMatrix4fv(this.loc.projection,false,P(aspect));
  const steel=[.5,.59,.7],dark=[.13,.18,.25],silver=[.81,.87,.93],black=[.055,.073,.095];
  const brass=[.86,.51,.21],red=[.92,.24,.065],blue=[.05,.66,1.24],amber=[1.28,.58,.035];
  const head=hot(steel,(water-95)/27),bearing=hot(brass,(oil-107)/34);
  const exhaust=hot([.42,.29,.22],load*.69+(water-95)/35);
  const p=(...a)=>this.part(...a);
  const axle=(x,y,z,len,dia,col)=>p(x,y,z,dia,len,dia,col,true,pi/2);
  const pulley=(x,y,z,r,a)=>{
    axle(x,y,z,.09,r*2,black);axle(x+.025,y,z,.066,r*1.77,steel);
    axle(x+.06,y,z,.04,r*.56,brass);
    for(let i=0;i<6;i++){
      let t=a+i*tau/6;
      axle(x+.063,y+cos(t)*r*.59,z+sin(t)*r*.59,.018,r*.31,dark);
    }
  };
  const sump=base-.43-e*.26;
  p(0,sump,0,length,.21,.69,dark);p(0,sump+.119,0,length+.1,.046,.76,steel);
  p(0,sump-.13,0,length*.83,.05,.56,black);
  for(let i=0;i<4;i++)p(0,sump-.066+i*.043,.35,length*.93,.017,.04,steel);
  for(const side of [-1,1]){
    p(side*(end-.04),base-.17,0,.09,.28,.45,dark);
    axle(side*end,base,0,.12,.245,steel);
  }
  axle(0,base,0,length+.24,.118,silver);
  axle(-end-.05,base,0,.115,.74,steel);axle(-end-.12,base,0,.05,.65,dark);
  pulley(end+.1,base,0,.155,phi);
  const order=n===4?[0,3,1,2]:n===6?[0,4,2,5,1,3]:n===5?[0,1,4,3,2]:null;
  for(let b=0;b<banks;b++){
    const tilt=banks===1?0:(b?1:-1)*(flat?pi/2:pi/5);
    this.bank=M(M(T(0,base,0),R(tilt,0)),T(0,-base,0));
    const cap=.59+e*.35,cam=cap+.23+e*.16;
    p(0,.13,-.235,length,.7,.08,dark);
    p(0,cap,0,length,.105,.52,head);
    p(0,cap+.066,0,length+.02,.025,.53,black);
    p(0,cam+.135+e*.25,0,length,.08,.48,cfg.stage?red:dark);
    p(0,cam+.19+e*.25,0,length*.92,.04,.32,steel);
    axle(0,.38,-.46,length,.16,exhaust);
    // Intake plenum, fuel rail, coil cover and oil filler.
    axle(0,.68+e*.35,-.5,length,.21,dark);
    axle(0,cap+.12,-.25,length,.048,brass);
    p(0,cam+.219+e*.25,0,length*.63,.035,.187,dark);
    p(-end+.23,cam+.24+e*.25,0,.18,.08,.18,black,true);
    p(-end+.23,cam+.287+e*.25,0,.13,.014,.13,brass,true);
    for(const side of [-1,1]){
      axle(0,cam,side*.13,length+.12,.066,silver);
      pulley(end+.1,cam,side*.13,.127,phi/2);
      // Tangent runs of the timing belt connect the crank and cam pulleys.
      const dy=cam-base,dz=.102*side;
      p(end+.1,(cam+base)/2,side*.206,.07,Math.hypot(dy,dz),.026,black,false,Math.atan2(dz,dy),0);
    }
    p(end+.1,cam+.127,0,.07,.022,.26,black);
    for(let i=0;i<n;i++){
      const x=(i-(n-1)/2)*.52+(banks===2?(b-.5)*.064:0);
      const t=(phi+((order?order[i]:i)*banks+b)*2*tau/meta.cyl)%(2*tau);
      const r=.186,rod=.532,pin=base+r*cos(t),z=r*sin(t);
      const piston=pin+Math.sqrt(rod*rod-z*z);
      // The big end follows the crank pin, the small end follows the wrist pin.
      for(let side of [-1,1]){
        p(x+side*.115,base+.043*cos(t),.043*sin(t),.072,.37,.155,steel,false,t,0);
        axle(x+side*.115,base-.10*cos(t),-.10*sin(t),.078,.22,dark);
      }
      axle(x,pin,z,.2,.111,bearing);
      p(x,(pin+piston)/2,z/2,.09,rod,.071,bearing,false,-Math.asin(z/rod),0);
      axle(x,pin,z,.113,.17,silver);
      const crown=hot(cfg.upgrades.piston?brass:silver,(oil-110)/38+load*.16);
      p(x,piston+.035,0,.39,.22,.39,crown,true);
      for(const j of [0,1,2])p(x,piston+.114-j*.033,0,.399,.014,.399,black,true);
      axle(x,piston,0,.405,.073,steel);
      p(x,.68+e*.35,-.34,.155,.32,.155,steel,true,pi/2,0);
      p(x,cam+.24+e*.25,0,.12,.015,.09,red);
      if(!tilt)p(x,sump+.13,.35,.055,.056,.055,silver,true);
      // Cut-away cylinder walls, injector and exhaust runner.
      p(x-.223,.18,0,.028,.62,.41,head);
      p(x,cap+.063,0,.063,.236,.063,brass,true);
      p(x,.47+e*.2,-.338,.116,.36,.116,exhaust,true,1.05,0);
      for(const side of [-1,1]){
        const cycle=side<0?pi*1.5:pi*2.5;
        const lift=Math.max(0,cos((t-cycle)/2)-Math.SQRT1_2)/.293;
        const y=cap-.079-.066*lift,cz=.129*side,angle=(t-cycle)/2;
        p(x,(cam+y)/2-.03,cz,.035,cam-y-.035,.035,silver,true);
        p(x,y,cz,.126,.025,.126,side<0?exhaust:steel,true);
        axle(x,cam-.037*cos(angle),cz-.037*sin(angle),.102,.128,bearing);
      }
      if(running && t<1.75 && e<.65){
        const gap=cap-.06-piston-.145;
        const flame=(1-t/1.75)*(.52+.48*load);
        p(x,piston+.145+gap/2,0,.32,gap,.32,[1.05+flame,.18+flame,.04],true);
        for(const side of [-1,1]){
          p(x+side*.192,piston+.145+gap/2,.09,.015,gap,.18,[.5+flame,.16+.36*flame,.08]);
        }
        p(x,piston+.145+gap/2,.161,.13*flame,gap*.95,.024,[1.9,1.24,.34],true);
      }
      for(const side of [-1,1])p(x+.18,cam+.224+e*.25,side*.125,.043,.028,.043,silver,true);
    }
    this.bank=null;
  }
  if(meta.asp!=="NA"||cfg.upgrades.turbo||cfg.upgrades.twin_turbo||cfg.upgrades.hybrid_turbo){
    const x=-end-.185,y=.26,z=.16;
    p(x,y,-.15,.42,.58,.42,exhaust,true,pi/2,0);
    p(x,y,z,.57,.28,.57,hot(steel,(water-100)/25+boost*.21),true,pi/2,0);
    p(x,y,z+.15,.413,.04,.413,black,true,pi/2,0);
    p(x,y+.28,z,.16,.34,.16,steel,true);
    for(let i=0;i<9;i++){
      const t=i*tau/9+phi*2;
      p(x+.102*cos(t),y+.102*sin(t),z+.18,.148,.033,.03,silver,false,t+.46);
    }
    p(x,y,z+.19,.11,.052,.11,brass,true,pi/2,0);
  }
  if(this.flow){
    // Schematic closed circuits on the cutaway. Markers stop with the pump.
    const circuit=(x1,x2,y1,y2,z,col,rate)=>{
      const dx=x2-x1,dy=y2-y1,perimeter=2*(dx+dy);
      for(const y of [y1,y2])axle((x1+x2)/2,y,z,dx,.026,col);
      for(const x of [x1,x2])p(x,(y1+y2)/2,z,.026,dy,.026,col,true);
      for(let j=0;j<7;j++){
        let f=((this.fluidTime*rate+j/7)%1)*perimeter;
        const x=x1+Math.min(dx,f)-Math.min(dx,Math.max(0,f-dx-dy));
        const y=y1+Math.min(dy,Math.max(0,f-dx))-Math.max(0,f-2*dx-dy);
        p(x,y,z,.049,.049,.049,[1.32,1.32,1.32],true);
      }
    };
    circuit(-end+.06,end+.02,.405,.591+e*.35,.315,blue,.8);
    circuit(-end,end-.05,sump,base-.11,.392,amber,.6);
    for(const [x,y,z,color] of [[end+.02,.41,.315,blue],[-end,base-.11,.392,amber]]){
      p(x,y,z,.125,.09,.125,steel,true,pi/2,0);
      p(x,y,z+.05,.084,.025,.084,color,true,pi/2,0);
    }
  }
  this.meshes.forEach(k=>this.flush(k));
}
}
window.EnginePro3D=EnginePro3D;
})();
