// node tests/simulate.cjs [directory] [drivers] — runs the game locally with no network or writes.
const fs = require("node:fs"), path = require("node:path");
const root = process.argv[2] || path.join(__dirname,"..");
const count = Number(process.argv[3] || 100000);
const read = name => fs.readFileSync(path.join(root,name),"utf8");
const nodes = {};
const document = {getElementById(id) {
  return nodes[id] ||= {value:"", classList:{contains:()=>true,toggle(){}},close(){},style:{},setAttribute(){}};
},querySelectorAll(){return []}};
const window = {}, performance = {now:()=>0};
const load = code => new Function("window","document","performance","localStorage",code)(window,document,performance,{getItem:()=>null,setItem(){}});
const road = read("road.js").replace("window.EngineRoad=", "window.stats=()=>({run,completed});window.EngineRoad=");
load(road);
let src = read("script.js").split("// Service Worker Kaydı")[0];
// All inputs to the power model stay constant during each trial above 50% health.
src = src.replace("const specs = computeEngineSpecs(engineMeta, config);\n    const weather", "const specs = config.health>=50 ? fixed : computeEngineSpecs(engineMeta, config);\n    const weather");
load(src + `
  let seed=20261218;
  function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0; return seed/4294967296}
  function pick(a){return a[Math.floor(rand()*a.length)]}
  let fixed;
  updateCockpitUI=showToast=updateHeaderAndGarageUI=()=>{};
  const start={...driveState},s=driveState;
  const metrics={drivers:0,manual:0,neutralAt3s:0,reached100:0,reached400:0,unfinishedAt400:0,slip:0,invalid:0};
  const times=[];
  window.EngineRoad.bind(typeof raceHooks==="function"?raceHooks():{});
  window.simulate=n=>{
    const leagueTest=typeof byId('leagueStart').onclick==='function';
    if(leagueTest){metrics.wins=[0,0,0,0,0];metrics.payoutErrors=0}
    for(let j=0;j<n;j++){
      metrics.drivers++;
      const meta=rand()<.5?ENGINES_DB[0]:pick(ENGINES_DB);
      const cfg=createDefaultEngineState(meta.id);
      cfg.upgrades.tcu=pick([0,0,0,5,10]);
      cfg.stage=pick([0,0,0,1,2]);
      state.activeEngineId=meta.id;state.engineConfigs[meta.id]=cfg;
      state.odometer=0;state.fuel=100;state.money=15000;state.sprints={};state.sprintMedals={};
      fixed=computeEngineSpecs(meta,cfg);
      const weather=byId('weatherSelect').value=pick(['dry','dry','rain','cold']);
      byId('roadTrack').value=pick(['highway','alpine','night']);
      byId('proThrottle').value=65+Math.floor(rand()*36);
      proMode=pick(['eco','street','sport','race']);
      proThrottle=shiftCut=0;
      const manual=rand()<.22, shiftAt=.74+rand()*.23;
      const reaction=Math.floor(rand()*12),hesitate=rand()<.25?50+Math.floor(rand()*100):-20;
      Object.assign(s,start,{manualMode:manual, running:true,rpm:meta.idle});
      if(manual)metrics.manual++;
      const ratios=getGearRatios(cfg);
      window.EngineRoad.tick(.05,s,meta,weather,true);
      byId('roadReset').onclick();
      const rank=j%5;
      state.leagueWins=rank;
      byId(leagueTest?'leagueStart':'roadArm').onclick();
      let spun=false,hit100=false;
      for(let k=0;k<900;k++){
        s.gasPressed=k>=reaction && (k<hesitate||k>hesitate+9);
        if(manual && s.rpm>fixed.redline*shiftAt && s.gear>0 && s.gear<ratios.length-1 && k%6===0)s.gear++;
        if(manual && k===60 && s.gear===0){ metrics.neutralAt3s++;s.gear=1; }
        stepSimulation(.05);
        window.EngineRoad.tick(.05,s,meta,weather,true);
        if(s.wheelSpin)spun=true;
        const {run,completed}=window.stats(),r=run||completed;
        if(r?.z100!=null&&!hit100){metrics.reached100++;hit100=true;}
        if(r?.q!=null){
          metrics.reached400++;times.push(r.q);
          if(run)metrics.unfinishedAt400++;
          if(leagueTest){
            const won=Number(r.q<r.opponent.time);
            metrics.wins[rank]+=won;
            const expected=15000+s.sessionMoney;
            if(state.leagueWins!==rank+won||Math.abs(state.money-expected)>.001)metrics.payoutErrors++;
          }
          break;
        }
      }
      if(spun)metrics.slip++;
      if(!Number.isFinite(s.speedMs+s.rpm+s.oilTemp+state.fuel+state.money)||s.speedMs<0||state.fuel<0||s.gear>=ratios.length)metrics.invalid++;
    }
    times.sort((a,b)=>a-b);
    return {...metrics,median400:times[Math.floor(times.length/2)]};
  };
})();`);
console.log(window.simulate(count));
