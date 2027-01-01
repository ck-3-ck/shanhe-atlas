(function(){
  "use strict";
  const C=window.COMBAT;
  const {roots,species,weapons}=window.ATLAS;
  const {panel,impact}=window.TRAITS;
  const $=s=>document.querySelector(s);
  const list=(a,fn)=>a.map(fn).join("");
  const title=i=>["甲方主人","甲方灵兽","乙方主人","乙方灵兽"][i];
  const short=i=>["甲修","甲兽","乙修","乙兽"][i];
  const sample=[
    {name:"七合推演",units:[
      {root:"水",weapon:"长剑",kit:["快刺","重斩","掩护","悬刃诀"]},
      {root:"火",species:"wolf",kit:["火弹","快刺","衔焰牙","掩护"]},
      {root:"土",weapon:"长剑",kit:["悬刃诀","快刺","重斩","岩障"]},
      {root:"水",species:"wolf",kit:["水弹","托舟","掩护","快刺"]}
    ],turns:[
      [["快刺",2],["火弹",3],["布刃"],["托舟",2]],
      [["重斩",2],["火弹",3],["布刃"],["掩护"]],
      [["夺引",2,0],["快刺",3],["重斩",0],["快刺",1]],
      [["夺引",2,1],["吐纳"],["发刃",1],["水弹",1]],
      [["发刃",2],["快刺",2],["吐纳"],["掩护"]],
      [["吐纳"],["衔焰牙",2],["快刺",0],["吐纳"]],
      [["重斩",2],["掩护"],["重斩",0],["水弹",0]]
    ]},
    {name:"镰刀对长剑",units:[
      {root:"木",weapon:"镰刀",kit:["回镰","飞石","气冲","掩护"]},
      {root:"木",species:"wolf",kit:["追风","循迹扑杀","撕咬","掩护"]},
      {root:"水",weapon:"长剑",kit:["重斩","快刺","气冲","掩护"]},
      {root:"土",species:"turtle",kit:["岩障","掩护","飞岩","振甲"]}
    ],turns:[
      [["飞石",2],["追风"],["重斩",0],["飞岩",1]],
      [["气冲",3],["循迹扑杀",2],["气冲",0],["掩护"]],
      [["气冲",2],["撕咬",2],["吐纳"],["岩障",2]],
      [["吐纳"],["掩护"],["重斩",0],["吐纳"]]
    ]}
  ];
  const storageKey="shanhe.sim.1";
  const preset=n=>({units:structuredClone(sample[n].units),free:false});
  const emptyOrders=()=>[null,null,null,null];
  let session={config:preset(0),draft:null,match:null,orders:emptyOrders(),history:[]};
  try{
    const saved=sessionStorage.getItem(storageKey);
    if(saved)session=JSON.parse(saved);
  }catch{}
  let picker=null;
  function save(){
    try{sessionStorage.setItem(storageKey,JSON.stringify(session))}catch{}
  }
  const draft=()=>session.draft||session.config;
  const profile=u=>window.PROFILES[u.root+C.speciesOf(u).name];
  const weaponSkill=u=>weapons.find(w=>w.weapon===u.weapon);
  const findExample=config=>sample.find(s=>JSON.stringify(config.units)===JSON.stringify(s.units));
  const firstAttack=s=>C.forms(s).find(m=>m.power);
  const meta=m=>m.power?`${m.action} · ${m.power}`:m.action;
  const tone=m=>m.action==="物理攻击"?"physical":m.action==="术法攻击"?"arcane":"support";
  const option=(value,name,selected,disabled=false)=>`<option value="${value}" ${selected?"selected":""} ${disabled?"disabled":""}>${name}</option>`;
  const tool=(act,name,disabled=false)=>`<button class="sim-tool" data-sim="${act}" ${disabled?"disabled":""}>${name}</button>`;
  const attrs=stats=>`<span class="sim-attributes">${list(["物攻","物防","术攻","术防","身法"],(n,j)=>`<span>${n} <b>${stats[j+1]}</b></span>`)}</span>`;
  function ensureKit(u){
    const candidates=[...u.kit,...(u.species?profile(u).kit:[]),"气冲","背水","掩护","飞石","定心","断诀"];
    u.kit=[...new Set(candidates)].filter(n=>C.canLearn(u,C.byName.get(n),draft().free)).slice(0,4);
  }
  function configure(i,key,value){
    const u=draft().units[i];
    u[key]=value;
    if(u.species)u.kit=[...profile(u).kit];
    else if(key==="weapon"){
      const slot=u.kit.findIndex(n=>C.byName.get(n).weapon);
      u.kit[slot<0?3:slot]=weaponSkill(u).name;
    }
    ensureKit(u);
  }
  function identity(u,i){
    return i%2?`${profile(u).name} · ${u.root}${C.speciesOf(u).name}`:`${u.root}修 · ${u.weapon}`;
  }
  function selection(i,key,label,choices,selected){
    return `<label>${label}<select data-unit="${i}" data-config="${key}" aria-label="${title(i)}${label}">${list(choices,([v,n])=>option(v,n,v===selected))}</select></label>`;
  }
  function editUnit(u,i){
    const pet=!!u.species,stats=panel(C.speciesOf(u)),rootOptions=roots.map(r=>[r,r+"灵根"]);
    const choices=pet?species.map(s=>[s.id,s.name]):weapons.map(s=>[s.weapon,s.weapon+" · "+s.name]);
    return `<section class="sim-unit setup-unit">
      <div class="sim-line"><h3>${pet?"灵兽":"主人"}</h3><span class="sim-caption">${pet?profile(u).name+" · "+C.speciesOf(u).body.join(" / "):"气血 "+stats[0]+"  ·  灵力 8"}</span></div>
      <div class="sim-selects">${selection(i,pet?"species":"weapon",pet?"种族":"武器",choices,pet?u.species:u.weapon)}${selection(i,"root","灵根",rootOptions,u.root)}</div>
      ${pet?`<div class="pet-stats"><span>气血 <b>${stats[0]}</b></span><span>灵力 <b>6</b></span>${attrs(stats)}</div>`:""}
      <div class="sim-slots">${list(u.kit,(name,j)=>{
        const s=C.byName.get(name),m=firstAttack(s)||s;
        return `<button class="sim-slot" data-sim="pick" data-i="${i}" data-slot="${j}" aria-label="${title(i)}第${j+1}招 ${name}，更换招式"><span><b>${name}</b><span>${s.cost}灵</span></span><small data-tone="${tone(m)}">${s.modes?m.name+" · "+m.power:meta(m)}</small></button>`;
      })}</div></section>`;
  }
  function side(i,units,render){
    return `<article class="sim-side ${i?"sim-b":"sim-a"}"><header><h2><span>${i?"乙":"甲"}</span>${i?"乙方":"甲方"}</h2><span>${units[i].weapon}　/　${units[i+1].root}${C.speciesOf(units[i+1]).name}</span></header>
      ${render(units[i],i)}${render(units[i+1],i+1)}</article>`;
  }
  function head(caption,tools){
    return `<header class="sim-top"><div><div class="sim-line"><span class="vol">卷六</span><h1>战斗模拟器</h1></div><p>${caption}</p></div><div class="sim-tools">${tools}</div></header>`;
  }
  function setup(){
    const config=draft(),selected=findExample(config);
    return head("配置双方阵容，点招式格换招。每人自选四招，另有吐纳、守势、搏击。",`${session.draft?tool("return","返回当前对局"):""}<a href="?page=rules" data-route class="text-link">斗法手册 ↗</a>`)+
      `<div class="sim-prep"><div class="sim-tools"><b>示例阵容</b>${list(sample,(s,i)=>`<button data-sim="preset" data-index="${i}" aria-pressed="${s===selected}">${s.name}</button>`)}</div>
      <label class="sim-free"><input type="checkbox" data-free ${config.free?"checked":""}>自由配招 <small>忽略身体与灵根限制</small></label></div>
      <div class="sim-sides">${side(0,config.units,editUnit)}${side(2,config.units,editUnit)}</div>
      <div class="sim-dock"><div><b>双方手动操控</b><small>更换兵器会带上对应招式，切换灵兽或其灵根会载入图鉴配招。</small></div>
      <button class="sim-primary" data-sim="start">${session.draft?"以新阵容开战":"开始斗法"} <span aria-hidden="true">→</span></button></div>`;
  }
  function pickerBody(){
    const {i,j,filter,word}=picker,u=draft().units[i],current=u.kit[j];
    const terms=word.trim().split(/\s+/).filter(Boolean);
    const pool=C.selectable.filter(s=>C.canLearn(u,s,draft().free))
      .filter(s=>!filter||(filter==="武器"?s.weapon:C.forms(s).some(m=>m.action===filter)))
      .filter(s=>terms.every(t=>[s.name,s.type,s.role,s.category,s.root,s.weapon,s.effect,...s.tags,...s.fx,...C.forms(s).map(m=>m.name+m.action+m.effect)].filter(Boolean).join(" ").includes(t)))
      .sort((a,b)=>Number(!!b.weapon)-Number(!!a.weapon)||Number(b.name===current)-Number(a.name===current));
    return `<p class="pick-count">匹配 ${pool.length} 招 · ${draft().free?"自由配招":"按身体、灵根及武器筛选"}</p>
      ${list(pool,s=>{
        const m=firstAttack(s)||s;
        const used=u.kit.includes(s.name);
        return `<button data-sim="equip" class="sim-pick-result" data-skill="${s.id}" ${used?"disabled":""}>
          <span class="sim-pick-title"><b>${s.name}</b><span data-tone="${tone(m)}">${s.modes?m.name+" · ":""}${meta(m)}</span><span>${s.weapon||s.root&&s.root+"灵根"||s.category}</span>
          <strong>${used?(s.name===current?"当前招式":"已携带"):s.cost+" 灵"}</strong></span>
          <span>${s.effect}</span></button>`;
      })||'<p class="sim-nothing">没有匹配的招式，换个关键词或分类。</p>'}`;
  }
  function showPicker(i,j){
    picker={i,j,filter:"",word:""};
    const u=draft().units[i],dialog=$("#sim-dialog");
    dialog.innerHTML=`<div class="picker-top"><div class="sim-line"><h2 id="pick-title">${title(i)} · 更换${u.kit[j]}</h2>${tool("close","关闭")}</div>
      <input aria-label="查找招式" type="search" placeholder="搜索招名、效果或标签" id="pick-query" autocomplete="off">
      <div class="sim-tools">${list(["","物理攻击","术法攻击","防御","变化",...(u.weapon?["武器"]:[])],f=>`<button data-sim="pick-filter" data-kind="${f}" aria-pressed="${!f}">${f||"全部"}</button>`)}</div></div>
      <div id="sim-pick-list">${pickerBody()}</div>`;
    dialog.showModal();
    if(window.innerWidth>680)$("#pick-query").focus();
  }
  function orderFor(i,name,target,guess){
    const state=session.match,opt=C.options(state,i).find(x=>x.m.name===name);
    if(!opt||opt.reason)return null;
    const t=opt.targets.includes(target)?target:opt.targets[0];
    const choices=C.guesses(state,i,name,t);
    return {name,target:t,guess:choices.includes(guess)?guess:choices[0]};
  }
  const delta=v=>!v?"":`<em class="${v>0?"sim-up":"sim-down"}">${v>0?"+":""}${v}</em>`;
  function plan(u,i){
    const {match,orders,history}=session,order=orders[i];
    const prev=history.at(-1)?.before.units[i]||u;
    const meter=(name,field,max)=>`<div class="sim-meter ${field}"><span>${name}</span><div><i style="width:${100*u[field]/max}%"></i></div><b>${u[field]} <small>/ ${max}</small>${delta(u[field]-prev[field])}</b></div>`;
    const flags=C.states(match,i);
    const stat=`<div class="sim-line"><h3>${i%2?"灵兽":"主人"}<span>${identity(u,i)}</span></h3><small class="sim-ready">${!u.hp?"已退场":match.outcome?"":order?"已选招":"待选招"}</small></div>
      ${meter("气血","hp",u.maxHp)}${meter("灵力","mp",u.maxMp)}
      ${flags.length?`<div class="sim-flags">${list(flags,t=>`<span>${t}</span>`)}</div>`:""}`;
    if(!u.hp||match.outcome)return `<section class="sim-unit ${u.hp?"":"retired"}">${stat}</section>`;
    const opts=C.options(match,i),choice=opts.find(o=>o.m.name===order?.name);
    const m=choice?.m,targets=choice?.targets||[];
    const guesses=m?C.guesses(match,i,m.name,order.target):[];
    const targetName=k=>k===i?"自己":match.units[k].name;
    const act=(key,label,content)=>`<label>${label}<select aria-label="${title(i)}${label}" data-actor="${i}" data-order="${key}">${content}</select></label>`;
    const moveSelect=act("name","招式",option("","选择招式",!order)+list(opts,o=>option(o.m.name,`${o.m.name} · ${o.cost}灵${o.m.power?" · 威力"+o.m.power:""}${o.reason?" · "+o.reason:""}`,m===o.m,!!o.reason)));
    const targetSelect=targets.length?act("target",choice.label,list(targets,k=>option(k,targetName(k),k===order.target))):`<label>目标<span class="aim-auto">${choice?.label||"随招式确定"}</span></label>`;
    const guessSelect=guesses.length?act("guess",m.name==="识招"?"预判单攻招式":"预判原目标",list(guesses,g=>option(g,typeof g==="number"?targetName(g):g,g===order.guess))):"";
    let forecast="";
    if(m?.power){
      const aim=targets.length?[order.target]:match.units.map((_,j)=>j).filter(j=>(j<2)!==(i<2)&&match.units[j].hp);
      forecast=aim.map(k=>`${short(k)} ${impact(u.stats,match.units[k].stats,m.action,m.power).raw}`).join(" / ");
    }
    return `<section class="sim-unit sim-actor">${stat}
      <div class="sim-selects">${moveSelect}${targetSelect}</div>${guessSelect?`<div class="sim-guess">${guessSelect}</div>`:""}
      <div class="sim-intent">${m?`<span data-tone="${tone(m)}">${meta(m)}</span> ${m.effect}${forecast?`<div class="sim-estimate">基础伤害　${forecast}</div>`:""}`:`<span>携带</span>　${u.kit.join("、")}`}</div>
      <details class="sim-examine"><summary>面板与出招条件</summary>${attrs(u.stats)}
      ${list(opts,o=>`<div><b>${o.m.name}</b> · ${o.cost} 灵　${o.reason?`<strong>${o.reason}　</strong>`:""}${o.m.effect}</div>`)}</details>
      </section>`;
  }
  function report(){
    const {history}=session;
    if(!history.length)return "";
    return `<section class="sim-journal" id="sim-journal"><div class="sim-line"><h2>逐合战报</h2><span>共 ${history.length} 合</span></div>
      ${list([...history].reverse(),(r,index)=>{
        const after=history[history.length-index]?.before||session.match;
        const summary=list(r.before.units,(u,i)=>u.hp?`<span>${short(i)} ${u.hp} → ${after.units[i].hp}</span>`:"");
        return `<details ${!index?"open":""} class="sim-report"><summary>第 ${after.round} 合 <span>${summary}</span></summary>
          <div class="sim-log">${list(r.events,e=>`<div data-phase="${e.phase}"><b>${e.phase}</b><span>${e.text}</span></div>`)}</div>
          <div class="sim-ledger">${list(after.units,(u,i)=>`<span>${short(i)}　${u.hp?`${u.hp} 血 / ${u.mp} 灵`:"退场"}</span>`)}</div>
          </details>`;
      })}</section>`;
  }
  function battlefield(){
    const {config,match,history,orders}=session,done=!!match.outcome;
    const turn=match.round+(done?0:1),alive=match.units.filter(u=>u.hp>0).length;
    const ready=orders.filter(Boolean).length;
    const eg=findExample(config)?.turns[match.round];
    const note=done?"对局结束，可撤回上一合或重新配阵。":"先选招，再选目标。基础伤害未计强化、改向和护，锁定后双方同时出招。";
    return head(note,`${tool("edit","调整阵容")}${tool("restart","重新开局")}${tool("undo","撤回上合",!history.length)}`)+`
      <div class="sim-status"><div><strong>${done?match.outcome:`第 ${turn} 合`}</strong><span>${done?"已战 "+turn+" 合":"共 12 合"}</span><b>${match.fog?"有雾 · 飞弹减30伤":"无雾"}</b></div>
      <div class="sim-tools">${history.length?tool("report","查看战报 ↓"):""}${!done&&eg?tool("example","填入本合示例"):""}</div></div>
      <div class="sim-sides">${side(0,match.units,plan)}${side(2,match.units,plan)}</div>
      ${done?`<div class="sim-dock"><b>${match.outcome}</b><button class="sim-primary" data-sim="again">再战一局</button></div>`:
      `<div class="sim-dock"><div><b aria-live="polite">已选 ${ready} / ${alive} 个行动</b><small>${ready===alive?"双方行动已齐，结算前仍可改选。":"每个在场单位各选一招，灵力不足时可吐纳。"}</small></div>
      <button class="sim-primary" data-sim="resolve" ${ready===alive?"":"disabled"}>结算第 ${turn} 合 <span aria-hidden="true">→</span></button></div>`}
      ${report()}`;
  }
  function view(){
    return `<div class="sim">${!session.match||session.draft?setup():battlefield()}
      <dialog id="sim-dialog" aria-labelledby="pick-title"></dialog>
      <details class="sim-help"><summary>模拟规则与记录说明</summary>
      <p>使用试打稿 06。双方同时出招，五行克制暂停。物理攻击看物攻与物防，术法攻击看术攻与术防。计算有效威力与攻防后，依次处理减伤、限伤和护。主人同时倒下判平，十二合后仍无胜者记为未决。</p>
      <p>自由配招只放宽身体和灵根要求。武器招仍须由装备对应兵器的主人携带。出招时照常检查灵力、目标、限招和器物。示例只填入可用指令，随时可以改选。</p>
      <p>当前对局与战报保存在这个浏览器标签页，会话结束后不保证保留。${draft().free?"已开启自由配招。":""}<a href="?page=rules&amp;id=sequence" class="text-link" data-route>查阅结算顺序 →</a></p></details>
      </div>`;
  }
  function refresh(focus,top=false){
    save();
    $("#book").innerHTML=view();
    if(focus)$(focus)?.focus({preventScroll:true});
    if(top)window.scrollTo(0,0);
  }
  function start(){
    session.config=draft();
    session.match=C.create(session.config);
    session.draft=null;
    session.history=[];
    session.orders=emptyOrders();
    refresh(null,true);
  }
  function confirmStart(){
    const dialog=$("#sim-dialog");
    dialog.innerHTML=`<div class="picker-top sim-confirm"><h2 id="pick-title">重新开局？</h2><p>将从满血满灵开始，当前 ${session.history.length} 合战报会被新对局替换。</p><div class="sim-tools">${tool("close","取消")}<button class="sim-primary" data-sim="confirm">确认开局</button></div></div>`;
    dialog.showModal();
  }
  function rerunPicker(){
    const box=$("#sim-pick-list");
    box.innerHTML=pickerBody();
    box.scrollTop=0;
  }
  document.addEventListener("input",e=>{
    if(e.target.id==="pick-query"){picker.word=e.target.value;rerunPicker()}
  });
  document.addEventListener("change",e=>{
    const el=e.target;
    if(!el.closest(".sim"))return;
    const {config,unit,actor,order}=el.dataset;
    if(config){
      configure(+unit,config,el.value);
      refresh(`[data-unit="${unit}"][data-config="${config}"]`);
    }else if(el.matches("[data-free]")){
      draft().free=el.checked;
      draft().units.forEach(ensureKit);
      refresh("[data-free]");
    }else if(order){
      const i=+actor,prev=session.orders[i];
      if(order==="name")session.orders[i]=orderFor(i,el.value);
      if(order==="target")session.orders[i]=orderFor(i,prev.name,+el.value);
      if(order==="guess")session.orders[i]=orderFor(i,prev.name,prev.target,prev.name==="识招"?el.value:+el.value);
      refresh(`[data-actor="${actor}"][data-order="${order}"]`);
    }
  });
  document.addEventListener("click",e=>{
    const el=e.target.closest("[data-sim]");
    if(!el||el.disabled)return;
    const {sim,i,slot,index,skill,kind}=el.dataset;
    switch(sim){
      case "preset":
        if(session.draft)session.draft=preset(+index);else session.config=preset(+index);
        refresh(`[data-sim="preset"][data-index="${index}"]`);break;
      case "pick":showPicker(+i,+slot);break;
      case "close":$("#sim-dialog").close();break;
      case "pick-filter":
        picker.filter=kind;
        document.querySelectorAll('[data-sim="pick-filter"]').forEach(b=>b.setAttribute("aria-pressed",String(b===el)));
        rerunPicker();break;
      case "equip":{
        const {i,j}=picker;
        draft().units[i].kit[j]=C.selectable.find(s=>s.id===skill).name;
        $("#sim-dialog").close();
        refresh(`[data-i="${i}"][data-slot="${j}"]`);
        break;
      }
      case "edit":session.draft=structuredClone(session.config);refresh(null,true);break;
      case "return":session.draft=null;refresh(null,true);break;
      case "restart":case "start":case "again":
        if(session.history.length)confirmStart();else start();
        break;
      case "confirm":$("#sim-dialog").close();start();break;
      case "example":{
        const example=findExample(session.config).turns[session.match.round];
        session.orders=example.map(([name,target,guess],k)=>orderFor(k,name,target,guess));
        refresh('[data-sim="example"]');break;
      }
      case "resolve":{
        const {match,orders}=session;
        const {state,events}=C.resolve(match,orders);
        session.history.push({before:match,orders,events});
        session.match=state;
        session.orders=emptyOrders();
        refresh(null,true);break;
      }
      case "undo":{
        const last=session.history.pop();
        session.match=last.before;
        session.orders=last.orders;
        refresh(null,true);break;
      }
      case "report":$("#sim-journal").scrollIntoView({block:"start"});break;
    }
  });
  window.SIMULATOR={view};
})();
