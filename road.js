/* Perspective road. World distances are in metres, speeds in m/s. */
(function(){
"use strict";
const $=id=>document.getElementById(id);
let path=0,elapsed=0,lastSpeed=0,run=null,completed=null,lastDraw=0,lastHud=0;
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
  const type=$("roadTrack").value,bridge=type==="bridge",night=type==="night",alpine=type==="alpine";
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
  if(!bridge){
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
  }
  if(bridge){
    // The far shore moves slowly. Reflections move separately from the deck.
    const sx=w*(.765+.045*sin(path/520)),sy=hy*.72;
    gradient(0,hy,...(rain?["#18293e","#516886","#b3a5af"]:cold?["#1c3868","#91abdd","#e3faff"]:["#241f50","#734584","#e57371","#ffb066","#ffda90"]));
    const sun=c.createRadialGradient(sx,sy,1,sx,sy,hy*.83);
    sun.addColorStop(0,"#fff8ae");sun.addColorStop(.34,"#ffc66691");sun.addColorStop(1,"#ff666600");
    if(!rain){
      rect(sun,0,0,w,hy);
      c.fillStyle="#fff4c6";c.beginPath();c.arc(sx,sy,hy*.132,0,7);c.fill();
      for(let i=0;i<48;i++)rect("#ffe5ed65",w*(.5+.49*sin(i*123)),hy*(.23+.21*cos(i*9)),1.2,1.2);
    }
    for(let i=0;i<28;i++){
      const x=w*((i*.159+elapsed*.001)%1.28-.15),y=hy*(.46+.24*sin(i*99));
      poly(rain?"#b2b8d819":"#ffcfaf33",[x,y],[x+w*.079,y-hy*.015],[x+w*(.15+.07*cos(i)),y+1],[x+w*.054,y+hy*.009]);
    }
    for(let j=0;j<3;j++){
      const pts=[[0,hy+1]];
      for(let i=0;i<=100;i++){
        const f=i/100,t=f*10+j*3+path/800;
        pts.push([f*w,hy*(.81+j*.07+.043*sin(t)+.023*sin(t*2.7)+.01*cos(t*19))]);
      }
      poly(["#69446490","#583352b0","#292441"][j],...pts,[w,hy+1]);
    }
    for(let i=0;i<120;i++){
      const x=(w*(i*.618%1)-path*.022%w+w)%w,hh=hy*(.03+.075*Math.abs(sin(i*7)));
      rect("#342b48",x,hy-hh,w*.016,hh+1);
      if(i%3)rect("#ffba6a",x,hy-hh*.6,1.4,1.2);
    }
    // Domes and minarets above the waterfront.
    const mx=w*(.155-.046*sin(path/500)),u=Math.min(hy*.145,w*.053);
    for(const j of [-1,1,0]){
      const x=mx+j*u*.68,y=hy-u*(j?.83:1.18),r=u*(j?.38:.62);
      c.fillStyle="#302740";c.beginPath();c.arc(x,y,r,Math.PI,Math.PI*2);c.fill();
      rect("#302740",x-r,y-.5,r*2,hy-y+1);
      for(let k=-1;k<=1;k++)rect("#ffae69",x+k*r*.52,y+.08*u,.055*u,.15*u);
    }
    for(const j of [-1.34,-.94,.94,1.34]){
      const x=mx+j*u,y=hy-u*(Math.abs(j)>1?1.93:2.3);
      rect("#2c233c",x-.05*u,y,.1*u,hy-y);
      poly("#2c233c",[x-.06*u,y+1],[x,y-u*.49],[x+.06*u,y+1]);
      for(const z of [.04,.38])rect("#2c233c",x-.09*u,y+z*u,.18*u,.09*u);
    }
    gradient(hy,h-hy,"#c0757d","#47365e","#152339","#0e1424");
    for(let i=0;i<135;i++){
      const t=(i*.613+elapsed*.034)%1,y=hy+t*(h-hy);
      rect("#ffd0af40",(i*381+elapsed*4)%w,y,w*.055*(.3+t),.8);
      if(!rain)rect("#ffda8880",sx+sin(i*7+elapsed)*w*(.015+t*.12),y,w*.045*(.4+t),1.15);
    }
    const bx=(w*.87+elapsed*3)%(w*1.3)-w*.1,by=hy*1.12;
    poly("#232338",[bx-u,by],[bx+u,by],[bx+.76*u,by+.23*u],[bx-.72*u,by+.23*u]);
    rect("#ffcb91",bx-.59*u,by-.18*u,1.22*u,u*.18);
    rect("#362c46",bx-.17*u,by-.43*u,u*.25,u*.25);
  }
  const bend=bridge?0:sin(path/(alpine?115:340))*(alpine?.24:.073);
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
  asphalt.addColorStop(0,bridge?"#a26974":night?"#333148":rain?"#a1afbf":"#777788");
  asphalt.addColorStop(.38,bridge?"#44384f":night?"#1d2234":"#424853");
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
  if(bridge){
    // Twin pylons on a periodic viaduct. Project every suspender from its road distance.
    const offset=18-path%112;
    for(let n=2;n>=-1;n--){
      const m=offset+n*112;
      if(m+112<5)continue;
      for(const side of [-1,1]){
        let old;
        for(let j=0;j<=28;j++){
          const dz=m+4*j;
          if(dz<4)continue;
          const z=5/dz,[x,y]=at(z,side*6.3);
          const top=y-z*w*(.235+1.05*(2*j/28-1)**2);
          if(j%2===0)line("#292237",Math.max(.62,1.7*z),[x,y],[x,top]);
          if(old)line("#302238",Math.max(1.1,w*z*.025),old,[x,top]);
          old=[x,top];
          rect("#ffb66c",x-1,top-1,2,2);
        }
      }
      if(m<4)continue;
      const z=5/m,[x,y]=at(z,0),s=w*z,yy=y-1.28*s;
      for(const side of [-1,1]){
        const a=x+side*.707*s;
        rect("#211c32",a-s*.057,yy-.05*s,.114*s,s*1.52);
        rect("#763949",a-side*s*.05,yy-.046*s,.022*s,1.345*s);
        rect("#ff765b",a-side*s*.041,yy,.011*s,s*1.27);
        rect("#ff4040",a-s*.014,yy-.075*s,.028*s,s*.023);
      }
      for(const k of [0,.48]){
        rect("#2d2239",x-.68*s,yy+s*k,1.36*s,.09*s);
        rect("#c25459",x-.66*s,yy+s*(k+.073),1.32*s,.012*s);
      }
    }
  }
  if(rain||bridge||night){
    for(const side of [-1,1]){
      strip(bridge?"#ff835438":"#99caff28",side*4.94,side*5.2,.01,1,20);
      for(let i=0;i<26;i++){
        const z=5/(5+((i*4+100-path%100)%100)),[x,y]=at(z,side*5.14);
        const a=z*w*(rain?.142:.085);
        const glow=c.createRadialGradient(x,y,0,x,y,a);
        glow.addColorStop(0,bridge?"#ff893d97":"#84caff88");glow.addColorStop(1,"#ee796400");
        rect(glow,x-a,y-a,a*2,a*2);
      }
    }
  }
  // Passing traffic stays in the adjacent lanes.
  if(!alpine&&!run?.sprint){
    for(const side of [-1,1]){
      for(let i=0;i<3;i++){
        const m=((i*90+(side<0?12:19)+elapsed*(side<0?26:19)-path)%270+270)%270;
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
  if(run?.sprint){
    const left=400-run.dist;
    if(left<130&&left>4){
      for(let j=0;j<2;j++)for(let i=-9;i<9;i++)
        strip((i+j)%2?"#f8eee6":"#111929",i*.58,(i+1)*.58,5/(left+j*.55),5/(left+j*.55+.55));
    }
    const ahead=rival(run)-run.dist;
    // Slightly elevated chase view keeps the adjacent rival visible when level.
    if(ahead>-7){
      const z=5/(10+ahead),[x,y]=at(z,-3.55),s=w*z*.21;
      c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=.83;
      rect("#07131d",-.54,-.135,1.08,.13);
      poly(run.opponent?.paint||"#54ecff",[-.52,-.09],[-.5,-.44],[-.34,-.52],[-.21,-.69],[.21,-.69],[.34,-.52],[.5,-.44],[.52,-.09]);
      poly("#162c46",[-.32,-.47],[-.2,-.66],[.2,-.66],[.32,-.47]);
      rect("#0f344b",-.49,-.39,.98,.15);
      rect("#ff3762",-.47,-.365,.94,.037);
      rect("#162433",-.43,-.18,.86,.105);
      rect("#f1ffff",-.13,-.27,.26,.085);
      c.restore();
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
const league=[
  {name:"Poyraz",time:18.50,bonus:2000,paint:"#5bdecc",shape:1.62},
  {name:"Şimşek",time:16.25,bonus:4000,paint:"#ffb559",shape:1.46},
  {name:"Bora",time:14.80,bonus:7500,paint:"#7eafff",shape:1.56},
  {name:"Volkan",time:12.80,bonus:12500,paint:"#ff7286",shape:1.40},
  {name:"Kasırga",time:12.20,bonus:20000,paint:"#c799ff",shape:1.50}
].map((opponent,index)=>({...opponent,index}));
function opponent(){
  return league[Math.min(league.length-1,hooks.rank?.()||0)];
}
function showLeague(busy){
  const rank=hooks.rank?.()||0, next=opponent(),done=rank>=league.length;
  $("leagueBox").hidden=!!run;
  if(run)return;
  $("leagueBox").style.color=next.paint;
  $("leagueStage").textContent=done?"SPRİNT LİGİ • ŞAMPİYON":"SPRİNT LİGİ  ·  "+(rank+1)+" / 5";
  $("leagueTarget").textContent=next.name+"  ·  "+fmt(next.time);
  $("leagueBonus").textContent=done?"5 rakibi de geçtin":"Galibiyet  +"+next.bonus.toLocaleString("tr-TR")+" ₺";
  $("leagueStart").textContent=done?"Finali tekrar oyna":next.name+" ile yarış";
  $("leagueStart").disabled=busy;
  const bars=$("leagueBar").children||[];
  for(let i=0;i<bars.length;i++)bars[i].className=i<rank?"won":i===rank?"next":"";
}
let hooks={},scene="",noticeUntil=0;
function record(){return hooks.record?.(scene)}
function bind(api={}){
  hooks=api;
  $("testOpen").onclick=()=>{$("testDialog").showModal();show()};
  $("testClose").onclick=()=>$("testDialog").close();
  function arm(sprint,opponent=null){
    if(run || (lastSpeed>.01&&!completed))return;
    if(completed)hooks.reset?.();
    lastSpeed=path=elapsed=0;
    run={sprint,opponent,armed:true,t:0,dist:0,z100:null,z200:null,q:null,trace:[0],best:record()};
    completed=null;noticeUntil=0;show();$("testDialog").close();
  }
  $("leagueStart").onclick=()=>arm(true,opponent());
  $("roadArm").onclick=()=>arm(true);
  $("longRun").onclick=()=>arm(false);
  $("roadReset").onclick=()=>{run=completed=null;noticeUntil=0;show()};
  $("wide").onclick=()=>{
    const big=document.querySelector(".cockpit").classList.toggle("wide");
    $("wide").setAttribute("aria-pressed",big);
    $("wide").setAttribute("aria-label",big?"Motoru göster":"Yolu genişlet");
  };
  show();
}
function rival(r){
  // Distance samples every 100 ms, with an interpolated final segment.
  if(r.opponent)return 400*Math.pow(Math.min(1,r.t/r.opponent.time),r.opponent.shape);
  if(!r.best?.trace?.length)return 400*Math.pow(Math.min(1,r.t/18),1.47);
  const a=r.best.trace,i=Math.floor(r.t*10);
  if(r.t>=r.best.time)return 400;
  if(i>=a.length-1)return a.at(-1)+(400-a.at(-1))*(r.t-i/10)/Math.max(.001,r.best.time-i/10);
  return a[i]+(a[i+1]-a[i])*(r.t*10-i);
}
function show(){
  const r=run||completed, sprint=r?.sprint!==false, best=record();
  const busy=(lastSpeed>.01&&!completed)||!!run;
  if($("testDialog").open)showLeague(busy);
  $("rolling").hidden=!r?.rolling;
  if(r?.rolling)$("rolling").textContent="100–200  ·  "+fmt(r.rolling)+"    /    Rekor  "+fmt(r.splitBest);
  $("roadArm").textContent=completed?"Serbest · 400 m":"Serbest sprint";
  $("roadArm").disabled=$("longRun").disabled=busy;
  $("roadReset").hidden=!r;
  $("roadReset").textContent=run?"Ölçümü iptal et":"Sonucu gizle";
  $("testTitle").textContent=r?.opponent?"400 m • "+r.opponent.name:sprint?"400 m sprint":"0–200 km/sa testi";
  $("raceName").textContent=($("roadTrack").selectedOptions?.[0]?.text||"Pist")+" / "+($("weatherSelect").selectedOptions?.[0]?.text||"");
  $("raceBest").textContent=r?.opponent?"Rakibin süresi  "+fmt(r.opponent.time):best?"400 m rekorun   "+fmt(best.time):"Serbest sprint  ·  18,00 sn";
  $("roadStatus").textContent=run?(r.armed?"Hazır. Kalkış için gaz ver.":"Ölçüm sürüyor."):
    (r?.summary||(best?"Aynı motor, pist ve hava koşullarında kendi rekoruna karşı yarış.":"İlk yarışı bitir, sonra kendi rekorunla yarış. Her motorda ilk finiş ve 20, 16, 12 saniye hedefleri için 750’şer ₺ kazan."))+
    (!completed&&lastSpeed>.01?" Yeni kalkış için frenle dur.":"");
  $("roadTrack").disabled=$("weatherSelect").disabled=!!run;
  $("testLabel").textContent=!run?(completed?"Sonuç":"Yarış"):run.armed?"Hazır":run.t.toFixed(1)+" sn";
  $("testOpen").classList.toggle("active",!!run);
  $("road100").textContent=fmt(r?.z100);
  $("middleStat").textContent=sprint?"Çıkış hızı":"0–200 km/h";
  $("road200").textContent=sprint?(r?.q?Math.round(r.exit)+" km/h":"—"):fmt(r?.z200);
  $("road400").textContent=fmt(r?.q);
  $("raceHud").hidden=!run&&elapsed>=noticeUntil;
  $("raceProgress").hidden=!sprint||!run;
  if(run){
    const gap=Math.round(r.dist-rival(r));
    $("raceProgress").value=r.dist;
    $("raceLeft").textContent=r.armed?"Gaz ver":sprint?Math.ceil(400-r.dist)+" m":"0–200";
    $("raceDelta").textContent=r.armed?(r.opponent?r.opponent.name+" · "+fmt(r.opponent.time):sprint?"400 m sprint":"Hız testi"):sprint?
      (gap===0?"Başa baş":Math.abs(gap)+" m "+(gap>0?"öndesin":"geridesin")):fmt(r.z100);
  }
}
function finish(r,success){
  hooks.stop?.();
  run=null;completed=r;noticeUntil=elapsed+4;
  let msg="Test yarım kaldı";
  if(success){
    if(r.sprint){
      const pb=!r.best||r.q<r.best.time;
      const delta=r.q-(r.opponent?.time??r.best?.time??18);
      const reward=hooks.finish?.(scene,r,pb)||0;
      msg=(pb?"Yeni rekor":delta>0?"Geride":"Berabere")+(reward?"  +"+reward+" ₺":"");
      r.summary=(r.best?"Önceki rekoruna":"18 sn hedefine")+" göre "+Math.abs(delta).toFixed(2)+" sn "+(delta<=0?"hızlısın.":"yavaşsın.")+(reward?" Sprint ödülü +"+reward+" ₺.":"");
      if(r.opponent){
        const win=delta<0;
        msg=win?"Kazandın":delta===0?"Berabere":"Rakip kazandı";
        if(reward)msg+=" +"+reward+" ₺";
        r.summary=msg+". "+r.opponent.name+" ile fark "+Math.abs(delta).toFixed(2)+" sn."+(pb?" Yeni kişisel rekor!":"");
      }
    }else{
      msg="Hız testi bitti";r.summary=msg;
      r.rolling=r.z200-r.z100;
      r.splitBest=hooks.split?.(r.rolling)||r.rolling;
    }
  }else r.summary=msg+".";
  $("raceLeft").textContent=msg;
  $("raceDelta").textContent=success?fmt(r.sprint?r.q:r.z200):"";
  show();
}
function tick(dt,s,meta,weather,active){
  if(!active){
    if(run){run=null;completed=null;noticeUntil=0;show()}
    lastSpeed=0;return;
  }
  const key=[meta.id,$("roadTrack").value,weather].join("/");
  if(key!==scene){
    scene=key;run=completed=null;path=elapsed=noticeUntil=0;lastSpeed=s.speedMs;show();
  }
  const v=s.speedMs,prev=lastSpeed;
  path+=(v+prev)*dt/2;elapsed+=dt;lastSpeed=v;
  if(run&&dt>0){
    const r=run;
    if(r.armed && v>.01){r.armed=false;hooks.signal?.("start")}
    if(!r.armed){
      const old=r.dist;
      r.dist+=(prev+v)*.5*dt;r.t+=dt;
      for(const [k,limit] of [["z100",100/3.6],["z200",200/3.6]]){
        if(r[k]==null&&v>=limit&&prev<limit){
          r[k]=r.t-dt+dt*(limit-prev)/Math.max(.001,v-prev);
          if(k==="z100")hooks.hundred?.(r[k]);
        }
      }
      if(r.sprint&&r.t>=r.trace.length/10){
        const fraction=(r.trace.length/10-r.t+dt)/dt;
        const dist=old+(r.dist-old)*fraction;
        if(dist<400)r.trace.push(Math.round(dist*100)/100);
      }
      if(r.q==null&&r.dist>=400){
        const f=(400-old)/Math.max(.001,r.dist-old);
        r.q=r.t-dt+dt*f;
        r.exit=(prev+(v-prev)*f)*3.6;
      }
      if(r.sprint?r.q!=null:r.z200!=null)finish(r,true);
      else if(r.t>120||(r.t>2&&v<.01))finish(r,false);
    }
  }
  if(performance.now()-lastDraw>16){
    lastDraw=performance.now();draw(weather);
    $("roadG").textContent=((v-prev)/Math.max(.001,dt)/9.81).toFixed(2)+" G";
    if(lastDraw-lastHud>=65&&(run||!$("raceHud").hidden||($("testDialog").open&&$("roadArm").disabled!==((v>.01&&!completed)||!!run)))){
      lastHud=lastDraw;show();
    }
  }
}
window.EngineRoad={bind,tick,launch:()=>!!(run?.armed&&run.sprint)};
})();
