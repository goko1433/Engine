// Procedural soundscape and original 96 BPM score. The audio clock drives the sequencer.
(() => {
"use strict";
class DriveSound {
  constructor(ctx,prefs){
    this.ctx=ctx;
    const limiter=ctx.createDynamicsCompressor();
    limiter.threshold.value=-12;limiter.ratio.value=6;
    limiter.connect(ctx.destination);
    const bus=(out,level=0)=>{
      const g=ctx.createGain();g.gain.value=level;g.connect(out);return g;
    };
    this.main=bus(limiter);
    this.motor=bus(this.main);this.road=bus(this.main);this.music=bus(this.main);
    this.levels(prefs);
    this.buffer=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
    const data=this.buffer.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=2*Math.random()-1;
    const layer=(type,hz,q)=>{
      const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=bus(this.road);
      src.buffer=this.buffer;src.loop=true;
      f.type=type;f.frequency.value=hz;f.Q.value=q;
      src.connect(f);f.connect(g);src.start(0,Math.random());
      return {level:g.gain,hz:f.frequency};
    };
    this.wind=layer("lowpass",320,.6);
    this.wet=layer("highpass",3200,.3);
    this.tire=layer("bandpass",880,4);
    this.next=0;this.beat=0;
  }
  levels(p){
    for(const k of ["motor","road","music"])
      this[k].gain.setTargetAtTime(p[k+"Vol"]/100,this.ctx.currentTime,.025);
    this.score=p.musicVol>0;
  }
  enable(on){
    this.main.gain.setTargetAtTime(on?1:0,this.ctx.currentTime,.02);
    this.next=this.ctx.currentTime+.03;
  }
  note(out,at,f,duration,amp,type="sine",end=0){
    const ctx=this.ctx,g=ctx.createGain(),o=ctx.createOscillator();
    o.type=type;o.frequency.setValueAtTime(f,at);
    if(end)o.frequency.exponentialRampToValueAtTime(end,at+duration*.7);
    g.gain.setValueAtTime(0,at);
    g.gain.linearRampToValueAtTime(amp,at+Math.min(.013,duration/5));
    g.gain.exponentialRampToValueAtTime(.0001,at+duration);
    o.connect(g);g.connect(out);o.start(at);o.stop(at+duration+.01);
  }
  cue(finish){
    const t=this.ctx.currentTime;
    (finish?[523.25,659.26,783.99,1046.5]:[440,880]).forEach((f,i)=>
      this.note(this.road,t+i*.095,f,.34,.115,"triangle"));
  }
  loop(time){
    if(!this.score)return;
    const step=60/96/4;
    if(this.next<time)this.next=time+.01;
    while(this.next<time+.18){
      const t=this.next,b=this.beat%16,bar=Math.floor(this.beat/16)%8;
      const root=[38,34,41,36,38,34,33,36][bar];
      const freq=n=>440*Math.pow(2,(root+n-69)/12);
      const third=bar===0||bar===4||bar===6?3:4;
      const sound=(n,len,a,w)=>this.note(this.music,t,freq(n),len*step,a,w);
      if(b%4===0)this.note(this.music,t,136,.22,.32,"sine",42);
      if(b%4===2||b===15)sound(b===15?7:0,2.4,.22,"triangle");
      if(!b)for(const n of [12,12+third,19,26])sound(n,19,.049,"sine");
      if(b%2===0){
        const n=[24,31,36,24+third,31,38,36,31][b/2];
        sound(n+(bar===7&&b===12?2:0),3,.068,"triangle");
      }
      if(b%4===2||b%8===4){
        const src=this.ctx.createBufferSource(),g=this.ctx.createGain();
        const f=this.ctx.createBiquadFilter();f.type="highpass";f.frequency.value=b%4?5600:1500;
        src.buffer=this.buffer;src.connect(f);f.connect(g);g.connect(this.music);
        g.gain.setValueAtTime(b%4?.035:.105,t);g.gain.exponentialRampToValueAtTime(.0001,t+.14);
        src.start(t);src.stop(t+.15);
      }
      this.beat++;this.next+=step;
    }
  }
  update(s,weather,cut){
    const t=this.ctx.currentTime,v=Math.min(1,s.speedMs/70);
    this.loop(t);
    this.wind.hz.setTargetAtTime(130+780*v,t,.12);
    this.wind.level.setTargetAtTime(v*.41,t,.09);
    this.wet.level.setTargetAtTime(weather==="rain"?.021+.035*v:0,t,.12);
    this.tire.level.setTargetAtTime(s.wheelSpin?.32:s.brakePressed?v*.25:0,t,.06);
    this.tire.hz.setTargetAtTime(680+610*v+45*Math.sin(t*28),t,.03);
    if(s.running&&s.gear>1&&s.gear!==this.gear&&this.gear){
      this.note(this.motor,t,155,.115,cut?.19:.14,"triangle",54);
    }
    this.gear=s.gear;
  }
}
window.DriveSound=DriveSound;
})();
