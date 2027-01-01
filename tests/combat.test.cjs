// 在 atlas 目录运行 node tests/combat.test.cjs。直接使用图鉴与浏览器共用的数据和规则。
const assert=require("node:assert/strict");
global.window={};
for (const path of ["data","offense","defense","control","support","profiles","traits","battle","combat"]) require("../"+path+".js");
const C=window.COMBAT;
function lineup(){
  return {units:[
    {root:"水",weapon:"长剑",kit:["快刺","重斩","掩护","悬刃诀"]},
    {root:"火",species:"wolf",kit:["火弹","快刺","衔焰牙","掩护"]},
    {root:"土",weapon:"长剑",kit:["悬刃诀","快刺","重斩","岩障"]},
    {root:"水",species:"wolf",kit:["水弹","托舟","掩护","快刺"]}
  ]};
}
function play(state,cmds){
  return C.resolve(state,cmds.map(x=>{
    if(!x)return null;
    const [name,target,guess]=x.split(" ");
    return {name,target:target===undefined?undefined:+target,guess:guess===undefined?undefined:isNaN(+guess)?guess:+guess};
  }));
}
const seven=[
["快刺 2","火弹 3","布刃","托舟 2"],
["重斩 2","火弹 3","布刃","掩护"],
["夺引 2 0","快刺 3","重斩 0","快刺 1"],
["夺引 2 1","吐纳","发刃 1","水弹 1"],
["发刃 2","快刺 2","吐纳","掩护"],
["吐纳","衔焰牙 2","快刺 0","吐纳"],
["重斩 2","掩护","重斩 0","水弹 0"]];
function replay7(){
 let s=C.create(lineup());
 for(const [i,turn] of seven.entries()){
   const ans=play(s,turn);s=ans.state;
   assert.deepEqual(s.units.map(u=>[u.hp,u.mp]),window.DUEL.rounds[i].state, "七合推演 "+(i+1));
 }
}
function replay4(){
 let s=C.create({units:[
  {root:"木",weapon:"镰刀",kit:["回镰","飞石","气冲","掩护"]},
  {root:"木",species:"wolf",kit:["追风","循迹扑杀","撕咬","掩护"]},
  {root:"水",weapon:"长剑",kit:["重斩","快刺","气冲","掩护"]},
  {root:"土",species:"turtle",kit:["岩障","掩护","飞岩","振甲"]}]});
 const turns=[
  [["飞石 2","追风","重斩 0","飞岩 1"],[[490,7],[364,5],[510,5],[465,4]]],
  [["气冲 3","循迹扑杀 2","气冲 0","掩护"],[[430,5],[364,4],[510,3],[398,3]]],
  [["气冲 2","撕咬 2","吐纳","岩障 2"],[[430,3],[364,3],[481,7],[398,1]]],
  [["吐纳","掩护","重斩 0","吐纳"],[[430,7],[312,2],[481,4],[398,5]]]
 ];
 for(const [cmd,hp] of turns){
  const ans=play(s,cmd);s=ans.state;assert.deepEqual(s.units.map(u=>[u.hp,u.mp]),hp,cmd.join("，"));
 }
}

function bench(cmds,prepare=()=>{}){
  const config=lineup();config.free=true;
  for(let i=0;i<4;i++){
    const name=cmds[i]?.split(" ")[0];
    if(!name)continue;
    const s=[...C.byName.values()].find(x=>C.forms(x).some(m=>m.name===name));
    if(s.weapon)config.units[i].weapon=s.weapon;
    if(!C.core.includes(s.name))config.units[i].kit=[...new Set([s.name,...config.units[i].kit])].slice(0,4);
  }
  const state=C.create(config);prepare(state,state.units);
  const before=JSON.stringify(state);
  const answer=play(state,cmds);
  assert.equal(JSON.stringify(state),before,"结算不得改写开合状态");
  return answer.state;
}
function cases(){
  let s;
  s=bench(["快刺 2","吐纳","重斩 0","吐纳"]);
  assert.deepEqual(s.units.map(x=>x.hp),[460,420,510,420]);
  s=bench(["重斩 2","吐纳","断诀 0","吐纳"]);
  assert.equal(s.units[2].hp,500);
  s=bench(["重斩 2","定心","断诀 0","吐纳"]);
  assert.equal(s.units[2].hp,460);
  s=bench(["守势","掩护","重斩 0","快刺 0"]);
  assert.deepEqual(s.units.map(x=>x.hp),[540,368,540,420]);
  s=bench(["吐纳","掩护","拦江 0","快刺 0"]);
  assert.equal(s.units[0].hp,540-70-33);assert.equal(s.units[1].hp,420);
  s=bench(["吐纳","掩护","重斩 0","吐纳"],(_,u)=>u[1].stats[5]=110);
  assert.equal(s.units[1].hp,383);
  s=bench(["回镰 2","吐纳","守势","吐纳"],(_,u)=>u[2].hp=135);
  assert.equal(s.units[2].hp,105);assert.equal(s.units[3].hp,394);
  s=bench(["回镰 2","吐纳","错步","吐纳"],(_,u)=>u[2].hp=135);
  assert.equal(s.units[2].hp,135);assert.equal(s.units[3].hp,420);
  s=bench(["重斩 2","吐纳","重斩 0","吐纳"],(_,u)=>{u[0].hp=u[2].hp=80});
  assert(s.outcome.includes("平局"));
  s=bench(["重斩 3","吐纳","吐纳","撕咬 0"],(_,u)=>u[3].hp=1);
  assert.equal(s.units[0].hp,496);assert.equal(s.units[3].hp,0);
  assert(C.options(s,2).every(q=>q.targets.every(k=>k!==3)));
  assert(C.options(s,3).every(q=>q.reason==="已退场"));
  assert.equal(s.units[3].last.hurt,0);
  s=play(s,["吐纳","吐纳","吐纳",null]).state;
  assert.deepEqual(s.units[3].last,{});
  s=bench(["吐纳","吐纳","耗神 0","吐纳"]);
  assert(!s.units[0].flags.滞灵);
  s=bench(["重斩 2","吐纳","耗神 0","吐纳"]);
  assert.equal(C.options(s,0).find(o=>o.m.name==="重斩").cost,4);
  s=bench(["重斩 2","吐纳","回音禁 0","吐纳"],(_,u)=>u[0].last.name="重斩");
  assert.equal(C.options(s,0).find(o=>o.m.name==="重斩").reason,"禁复");
  s=bench(["重斩 2","吐纳","断诀 0","吐纳"],(_,u)=>u[0].flags.劲=true);
  assert.equal(s.units[2].hp,500);
  s=bench(["吐纳","渡灵","断诀 0","惊鸣"],(_,u)=>u[0].mp=0);
  assert.equal(s.units[0].mp,5);assert.equal(s.units[1].mp,3);
  s=bench(["火弹 2","引雾","水弹 0","吐纳"]);
  assert.equal(s.units[0].hp,480);assert.equal(s.units[2].hp,480);assert(s.fog);
  s=play(s,["火弹 2","吐纳","水弹 0","吐纳"]).state;
  assert.equal(s.units[0].hp,450);assert.equal(s.units[2].hp,450);assert(!s.fog);
  s=bench(["火弹 2","吐纳","回岚 0","吐纳"]);
  assert.equal(s.units[2].hp,540);assert(s.fog);
  s=bench(["衔焰牙 2","吐纳","守势","吐纳"]);
  assert.equal(s.units[2].flags.灼伤,undefined);
  s=bench(["衔焰牙 2","吐纳","洗尘","吐纳"],(_,u)=>u[2].flags.灼伤=true);
  assert.equal(s.units[2].hp,510);assert(s.units[2].flags.灼伤);
  s=bench(["锁舟 2","吐纳","守势","解结 2"]);
  assert(!s.units[2].flags.受缚);
  s=bench(["锁舟 2","吐纳","守势","吐纳"]);
  assert(s.units[2].flags.受缚);
  s=bench(["锁舟 2","吐纳","守势","吐纳"],(_,u)=>u[2].flags.闭脉=true);
  assert(!s.units[2].flags.受缚);
  s=bench(["夺引 2 1","夺引 2 1","发刃 1","吐纳"],(_,u)=>u[2].blade={turns:1});
  assert(s.units[1].blade.stolen);assert(!s.units[0].blade);assert.equal(s.units[1].hp,420);
  assert(C.options(s,2).find(o=>o.m.name==="夺引").reason);
  s=bench(["听锋 2 0","吐纳","重斩 0","吐纳"]);
  assert.equal(s.units[0].hp,520);assert.equal(s.units[2].hp,510);
  s=bench(["气冲 2","吐纳","识招 0 气冲","吐纳"]);
  assert.equal(s.units[2].hp,540);
  s=bench(["开碑 2","裂爪 2","固守","吐纳"]);
  assert.equal(s.units[2].hp,440);
  s=bench(["火弹 2","吐纳","避锋","吐纳"]);
  assert.equal(s.units[2].hp,540);
  s=bench(["气冲 2","吐纳","归弦","重斩 0"]);
  assert.equal(s.units[0].hp,451);
  s=bench(["断诀 3","吐纳","归弦","重斩 0"]);
  assert(s.units[3].flags.劲);assert.equal(s.units[0].hp,451);
  s=bench(["燃印 2","吐纳","归元","吐纳"],(_,u)=>u[2].hp=20);
  assert.equal(s.units[2].hp,0);assert(s.outcome.includes("甲方"));
  assert.throws(()=>bench(["重斩 2","吐纳","吐纳","吐纳"],(_,u)=>u[0].mp=1),/灵力不足/);
  assert.throws(()=>bench(["重斩 0","吐纳","吐纳","吐纳"]),/指定目标/);
  assert.throws(()=>bench(["重斩 2","吐纳","吐纳","吐纳"],(_,u)=>u[0].flags.闭脉=true),/闭脉/);
  s=C.create(lineup());
  for(let i=0;i<12;i++)s=play(s,Array(4).fill("守势")).state;
  assert(s.outcome.includes("未分胜负"));assert.throws(()=>play(s,[]),/已结束/);
}
// 在具备必要前置条件的局面里，把每种用法交给双方各试一次。
function allForms(){
  const modes=[...C.byName.values()].flatMap(s=>C.forms(s).map(m=>({s,m})));
  assert.equal(modes.length,145);
  for(const {s,m} of modes){
    const cfg=lineup();cfg.free=true;
    for(const i of [0,2]){
      if(s.weapon)cfg.units[i].weapon=s.weapon;
      if(!C.core.includes(s.name))cfg.units[i].kit=[...new Set([s.name,...cfg.units[i].kit])].slice(0,4);
    }
    const state=C.create(cfg);
    state.fog=true;
    for(const i of [0,2]){
      const u=state.units[i];
      if(["发刃","归鞘","截引"].includes(m.name))u.blade={turns:2,stolen:false};
      if(m.name==="夺引")state.units[i+1].blade={turns:2,stolen:false};
      if(m.name==="游蛇步")state.units[i+1].flags.受缚=true;
      if(m.name==="发箭")u.aim=i^2;
      if(m.name==="守孤城")state.units[i+1].hp=0;
      if(m.name==="振作")state.units[i+1].hp=25;
    }
    const commands=state.units.map((u,i)=>{
      if(!u.hp)return null;
      if(i%2)return {name:"搏击",target:i===1?2:0};
      const o=C.options(state,i).find(q=>q.m.name===m.name);
      assert.equal(o.reason,"",m.name);
      const target=o.targets[0];
      return {name:m.name,target,guess:C.guesses(state,i,m.name,target)[0]};
    });
    const result=C.resolve(state,commands);
    assert(!/undefined|NaN|null/.test(result.events.map(e=>e.text).join("")),m.name);
    for(const u of result.state.units){
      assert(Number.isInteger(u.hp)&&u.hp>=0&&u.hp<=u.maxHp,m.name);
      assert(Number.isInteger(u.mp)&&u.mp>=0&&u.mp<=u.maxMp,m.name);
    }
    for(const [a,b] of [[0,2],[1,3]]){
      assert.equal(result.state.units[a].hp,result.state.units[b].hp,m.name);
      assert.equal(result.state.units[a].mp,result.state.units[b].mp,m.name);
    }
  }
}
replay7();
replay4();
cases();
allForms();
console.log("通过：七合与四合逐项复算、结算边界及 145 式对称试打。");
