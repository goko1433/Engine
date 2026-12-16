/* Perspective road. World distances are in metres, speeds in m/s. */
(function(){
"use strict";
const $=id=>document.getElementById(id);
let path=0,elapsed=0,lastSpeed=0,run=null,completed=null,lastDraw=0,engineId="";
const fmt=v=>v==null?"—":v.toFixed(2)+" sn";
function draw(weather){
  const el=$("roadCanvas"),w=el.clientWidth,h=el.clientHeight;
  if(!w||!h)return;
  const d=Math.min(devicePixelRatio||1,2);
  if(el.width!==Math.round(w*d)||el.height!==Math.round(h*d)){
    el.width=Math.round(w*d);el.height=Math.round(h*d);
  }
  const c=el.getContext("2d");
  c.setTransform(d,0,0,d,0,0);
  const type=$("roadTrack").value,night=type==="night",alpine=type==="alpine";
  const rain=weather==="rain",cold=weather==="cold",hy=h*.445;
  const sin=Math.sin,cos=Math.cos;
  function poly(color,...points){
    c.fillStyle=color;c.beginPath();
    for(const a of points)c.lineTo(...a);
    c.closePath();c.fill();
  }
  function line(color,width,...points){
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();
    for(const a of points)c.lineTo(...a);
    c.stroke();
  }
  function rect(color,x,y,a,b){c.fillStyle=color;c.fillRect(x,y,a,b)}
  function gradient(y,hh,...colors){
    const g=c.createLinearGradient(0,y,0,y+hh);
    colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));
    rect(g,0,y,w,hh);
  }
  gradient(0,hy,...(night?["#081027","#222951","#925479"]:rain?["#2e4159","#72889e","#bbc3ce"]:
    cold?["#275086","#81bfea","#deeeff"]:["#215386","#719dd2","#ffb788","#ffe2b6"]));
  if(!rain){
    const x=w*(.69+.06*sin(path/600)),y=hy*.72;
    const glow=c.createRadialGradient(x,y,0,x,y,hy*.66);
    glow.addColorStop(0,night?"#eeeefe99":"#ffefa2");
    glow.addColorStop(1,"#ffb77500");
    rect(glow,0,0,w,hy);
    c.fillStyle="#fffbdf";c.beginPath();c.arc(x,y,hy*.086,0,7);c.fill();
  }
  for(let i=0;i<3;i++){
    const pts=[[0,hy+1]];
    for(let j=0;j<=112;j++){
      const f=j/112,theta=f*16+path/(600-i*140)+i*3;
      const y=hy-h*(.11-i*.034+Math.abs(f-.5)*(alpine?.62:.19))*(.7+.21*sin(theta)+.12*cos(theta*2.3)+.065*sin(theta*9));
      pts.push([w*f,y]);
    }
    poly((night?["#473656","#272842","#1b2336"]:rain?["#758895","#5b7283","#324a5b"]:["#98889a","#576883","#314965"])[i],...pts,[w,hy+1]);
  }
  if(!alpine){
    for(let i=0;i<76;i++){
      const x=(i*71-path*.038%w+w)%w,b=w*(.008+.02*(1+sin(i*31))*.5);
      const hh=h*(.03+.15*Math.pow(sin(i*17),8));
      rect(night?"#111b2a":"#314155",x,hy-hh,b,hh+1);
      for(let j=1;j<hh/4;j++)if(sin(i*j)>.12)rect(night?"#ffd57a":"#ecbea38a",x+2,hy-j*4,b*.52,1);
    }
  }
  gradient(hy,h-hy,night?"#151b28":"#32454d",night?"#131724":"#25322c");
  const bend=sin(path/(alpine?115:340))*(alpine?.24:.073);
  // Project lane offsets about a curved perspective centreline.
  function at(z,lane){
    return [w*(.5+bend*(1-z)**2+.112*z*lane),hy+z*(h-hy)];
  }
  function strip(color,a,b,z1,z2,steps=1){
    const left=[],right=[];
    for(let i=0;i<=steps;i++){
      const z=z1+(z2-z1)*i/steps;
      left.push(at(z,a));right.unshift(at(z,b));
    }
    poly(color,...left,...right);
  }
  const asphalt=c.createLinearGradient(0,hy,0,h);
  asphalt.addColorStop(0,night?"#333148":rain?"#a1afbf":"#777788");
  asphalt.addColorStop(.38,night?"#1d2234":"#424853");
  asphalt.addColorStop(1,"#1c232e");
  strip(asphalt,-5.8,5.8,0,1,30);
  for(const side of [-1,1]){
    strip("#ffffffcc",side*5.23,side*5.32,0,1,26);
    strip("#ffffff20",side*5.4,side*5.8,0,1,26);
    for(const lane of [1.76,5.66]){
      for(let m=180-(path%12);m>-6;m-=12){
        const z1=Math.min(1,5/Math.max(5,m)),z2=Math.min(1,5/Math.max(5,m+5));
        strip(lane>5?"#ef964b":"#f2f5fb",lane*side,(lane+.105)*side,z1,z2,4);
      }
    }
    for(let m=200-(path%10);m>=4;m-=10){
      const z=5/m,[x,y]=at(z,side*6.25),s=z*w*.1;
      rect("#202937",x-s*.06,y-s*.9,s*.125,s*.97);
      rect("#ffcaa1",x-s*.06,y-s*.85,s*.12,s*.21);
    }
    for(let j=0;j<2;j++){
      const pts=[];
      for(let i=0;i<=25;i++){
        const z=i/25,[x,y]=at(z,side*6.26);
        pts.push([x,y-z*w*(.048+j*.03)]);
      }
      line(j?"#c3cbd3":"#768899",Math.max(1,w*.005),...pts);
    }
    for(let m=257-path%30;m>4;m-=30){
      const z=5/m,[x,y]=at(z,side*6.6),s=z*Math.min(w*.59,h*.98);
      if(alpine){
        for(let j=0;j<3;j++)poly("#122f34",[x-s*.18,y-j*s*.2],[x,y-s*(.5+j*.2)],[x+s*.18,y-j*s*.2]);
      }else{
        line("#202b3b",Math.max(.8,s*.017),[x,y],[x,y-s*.92],[x-side*s*.07,y-s],[x-side*s*.26,y-s]);
        line(night?"#ffdf98":"#dde5eb",Math.max(1,s*.024),[x-side*s*.26,y-s],[x-side*s*.16,y-s]);
      }
    }
  }
  // Passing traffic stays in the adjacent lanes.
  if(!alpine){
    for(const side of [-1,1]){
      for(let i=0;i<3;i++){
        const m=((i*90+(side<0?18:29)+elapsed*(side<0?26:19)-path)%270+270)%270;
        if(m<2||m>150)continue;
        const z=5/m,[x,y]=at(z,side*3.55),s=w*z*.2;
        const paint=["#bec8d3","#a82e22","#266088"][(i+(side<0?1:0))%3];
        rect("#11182499",x-.56*s,y-.1*s,1.12*s,s*.13);
        for(const a of [-.45,.29])rect("#11151a",x+a*s,y-.22*s,.16*s,.22*s);
        poly(paint,[x-.49*s,y-.08*s],[x-.49*s,y-.43*s],[x-.32*s,y-.69*s],[x+.32*s,y-.69*s],[x+.49*s,y-.43*s],[x+.49*s,y-.08*s]);
        poly("#172435",[x-.38*s,y-.44*s],[x-.29*s,y-.65*s],[x+.29*s,y-.65*s],[x+.38*s,y-.44*s]);
        rect("#272934",x-.46*s,y-.15*s,.92*s,.07*s);
        rect("#f0e7cd",x-.13*s,y-.25*s,.26*s,.08*s);
        for(const a of [-.46,.19])rect("#ff373e",x+a*s,y-.37*s,.27*s,Math.max(.9,.075*s));
      }
    }
  }
  if(night){
    const glow=c.createRadialGradient(w/2,h,0,w/2,h,h*.56);
    glow.addColorStop(0,"#fff9dc73");glow.addColorStop(1,"#fff6b000");rect(glow,0,hy,w,h-hy);
  }
  if(rain)for(let i=0;i<95;i++){
    const x=(i*97+elapsed*32)%w,y=(i*163+elapsed*330+path)%h;
    line("#dfedff63",.8,[x,y],[x-3,y+10]);
  }
}
function bind(){
  $("testOpen").onclick=()=>$("testDialog").showModal();
  $("testClose").onclick=()=>$("testDialog").close();
  $("roadArm").onclick=()=>{
    run={armed:true,ready:lastSpeed<.3,t:0,dist:0,z100:null,z200:null,q:null};
    completed=null;show();$("testDialog").close();
  };
  $("roadReset").onclick=()=>{run=completed=null;show()};
  $("roadTrack").onchange=()=>{path=elapsed=0;run=completed=null;show()};
  show();
}
function show(){
  const r=run||completed;
  $("roadStatus").textContent=!r?"Dururken testi hazırla ve kalkış için gaz ver.":r.armed?"Hazır · Dur ve kalkış yap":run?"Ölçüm sürüyor":"Test bitti";
  $("testLabel").textContent=!run?(completed?"Sonuçlar":"Hız testi"):run.armed?(run.ready?"Hazır":"Dur ve kalk"):run.z100?fmt(run.z100):run.t.toFixed(1)+" sn";
  $("testOpen").classList.toggle("active",!!run);
  for(const [id,key] of [["road100","z100"],["road200","z200"],["road400","q"]])$(id).textContent=fmt(r?.[key]);
}
function tick(dt,s,meta,weather,active){
  if(!active){
    if(run){completed=run.armed?null:run;run=null;show()}
    lastSpeed=0;return;
  }
  if(meta.id!==engineId){engineId=meta.id;run=completed=null;lastSpeed=path=elapsed=0;show()}
  const v=s.speedMs,prev=lastSpeed;
  path+=v*dt;elapsed+=dt;lastSpeed=v;
  if(run){
    if(run.armed){
      if(v<.3)run.ready=true;
      if(run.ready&&v>=.3){run.armed=false;show()}
    }else{
      const old=run.dist;
      run.dist+=(prev+v)*.5*dt;run.t+=dt;
      for(const [k,limit] of [["z100",100/3.6],["z200",200/3.6]]){
        if(run[k]==null&&v>=limit&&prev<limit)run[k]=run.t-dt+dt*(limit-prev)/Math.max(.001,v-prev);
      }
      if(run.q==null&&run.dist>=400)run.q=run.t-dt+dt*(400-old)/Math.max(.001,run.dist-old);
      if((run.q!=null&&run.z200!=null)||run.t>120||(run.t>3&&v<.3)){completed=run;run=null;show()}
    }
  }
  if(performance.now()-lastDraw>31){
    lastDraw=performance.now();draw(weather);
    $("roadG").textContent=((v-prev)/Math.max(.001,dt)/9.81).toFixed(2)+" G";
    if(run)show();
  }
}
window.EngineRoad={bind,tick};
})();
