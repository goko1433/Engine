// Exercise race boundaries with deterministic speed inputs, without rendering.
const fs=require("node:fs"), path=require("node:path"),assert=require("node:assert/strict");
const nodes={},window={},document={
  getElementById(id){
    return nodes[id]??={value:"dry",classList:{toggle(){}},style:{},close(){},setAttribute(){}};
  },querySelectorAll(){return []}
};
function load(src){
  new Function("document","window","performance","localStorage",src)(document,window,{now:()=>0},{getItem:()=>null,setItem(){}});
}
const read=file=>fs.readFileSync(path.join(__dirname,"..",file),"utf8");
load(read("road.js").replace("window.EngineRoad=","window.readRace=()=>({run,completed});window.EngineRoad="));
load(read("script.js").split("// Service Worker Kaydı")[0]+`
  updateHeaderAndGarageUI=()=>{};
  window.EngineRoad.bind(raceHooks());
  window.state=state;
})();`);
const {state,EngineRoad:road,readRace}=window;
const tick=v=>road.tick(.05,{speedMs:v},{id:state.activeEngineId},"dry",true);
tick(0);nodes.longRun.onclick();
for(let k=1;k<=225;k++)tick(k*.25);
assert(Math.abs(state.bestRolling-100/3.6/5)<1e-6);
assert.equal(readRace().completed.rolling,state.bestRolling);
const totals=[2000,4000,7500,12500,20000];
function sprint(accel){
  tick(0);
  nodes.leagueStart.onclick();
  assert(road.launch());
  for(let k=1;k<=600&&readRace().run;k++)tick(accel*.05*k);
  return readRace().completed;
}
sprint(2);
assert.equal(state.leagueWins||0,0);
assert.equal(state.money,15750); // first finish pays 750 even after a league loss
for(let i=0;i<5;i++){
  const before=state.money;
  const result=sprint(7);
  assert(result.q<result.opponent.time);
  assert.equal(state.leagueWins,i+1);
  // The first sub-12 run also earns unclaimed per-engine sprint bonuses.
  assert.equal(state.money-before,totals[i]+(i===0?2250:0));
}
const championBalance=state.money;
sprint(7);
assert.equal(state.money,championBalance);
assert.equal(state.leagueWins,5);
tick(0);nodes.roadArm.onclick();
assert(readRace().run.best.trace.length>50);
nodes.roadReset.onclick();
assert(!readRace().run);
console.log("PASS: rolling split, loss, 5 promotions, payouts, replay, ghost and cancel");
