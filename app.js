(function(){
  "use strict";
  const {roots,skills,weapons,species}=window.ATLAS;
  const catalog=[...skills,...weapons];
  const forms=s=>s.modes||[s];
  const attackForm=s=>forms(s).find(m=>m.power);
  const attackKinds={physical:"物理攻击",arcane:"术法攻击"};
  const attackKey=m=>Object.keys(attackKinds).find(k=>attackKinds[k]===m.action);
  const {sections,fighters,rounds}=window.DUEL;
  const byName=new Map(catalog.map(s=>[s.name,s]));
  const pages={beasts:"灵兽图鉴",stats:"种族值",skills:"招式图鉴",rules:"斗法手册",rounds:"七合推演",sim:"战斗模拟器"};
  const vols={beasts:"一",stats:"二",skills:"三",rules:"四",rounds:"五",sim:"六"};
  const $=sel=>document.querySelector(sel);
  const book=$("#book"),search=$("#search"),query=$("#query");
  const bySpecies=new Map(species.map(spec=>[spec,roots.map((root,i)=>{
    const key=root+spec.name,id=spec.id+"-"+["jin","mu","shui","huo","tu"][i];
    return {...window.PROFILES[key],key,spec,root,id};
  })]));
  const beasts=[...bySpecies.values()].flat();
  const available=(p,s)=>!s.weapon&&(!s.root||s.root===p.root)&&(!s.body.length||s.body.some(b=>p.spec.body.includes(b)));
  const serial=n=>String(n).padStart(2,"0");
  const list=(arr,fn)=>arr.map(fn).join("");
  const url=(page,opts={})=>"?"+new URLSearchParams({page,...Object.fromEntries(Object.entries(opts).filter(([,v])=>v!==undefined&&v!==null&&v!==""))});
  const link=(to,content,cls="",current=false)=>`<a href="${to}" class="${cls}" data-route ${current?'aria-current="true"':""}>${content}</a>`;
  const character=(root,extra="")=>`<span class="element ${extra}" data-el="${root}">${root}</span>`;
  const labels=arr=>`<div class="pills">${list(arr,t=>`<span>${t}</span>`)}</div>`;
  const share='<button class="text-link" data-share>复制链接</button>';
  const subhead=(name,number="",end="")=>`<div class="subhead"><h2>${name}${number!==""?`<small>${number}</small>`:""}</h2>${end}</div>`;
  function heading(page,summary,aside=""){
    return `<div class="heading"><div><div class="vol">卷${vols[page]}</div><h1>${pages[page]}</h1><p>${summary}</p></div>${aside}</div>`;
  }
  function filters(title,key,options,selected){
    return `<div class="filter-row" role="group" aria-label="${title}"><b>${title}</b><div>${list(["",...options],v=>`<button data-filter="${key}" data-value="${v}" aria-pressed="${v===selected}" ${roots.includes(v)?`data-el="${v}"`:""}>${v||"全部"}</button>`)}</div></div>`;
  }
  const withChoices=(choices,val)=>choices.includes(val)?val:"";
  const statsPage=window.TRAITS.createView({list,link,url,heading,share,byName});
  const {labels:statNames,total,health,hero,hit,panel}=window.TRAITS;
  const places=[...new Set(species.map(s=>s.place))];
  const abilities=[...new Set(species.flatMap(s=>s.body))];
  const compareLink=s=>url("stats",{left:s.id});
  const compareBadge=s=>link(compareLink(s),`<span class="sr-only">${s.name}种族值对比，</span>总和 <b>${total(s)}</b> ↗`,"base-sum");
  function baseStrip(spec){
    const max=Math.max(...spec.base);
    return `<div class="stat-strip" aria-label="种族值">${list(spec.base,(value,i)=>
      `<div class="${value===max?"peak":""}"><span>${statNames[i]}</span><b>${value}</b><i style="--value:${value/1.5}%" aria-hidden="true"></i></div>`)}</div>`;
  }
  function paginate(results,params,page,limit=18){
    const last=Math.max(1,Math.ceil(results.length/limit));
    const n=Math.min(last,Math.max(1,parseInt(params.get("p"),10)||1));
    const opts=catalogParams(params);
    const turn=i=>url(page,{...opts,p:i===1?"":i});
    const pager=last===1?"":`<nav class="page-turn" aria-label="${pages[page]}翻页">
      ${n>1?link(turn(n-1),"上一页","turn-btn"):""}
      <div>${list(Array.from({length:last},(_,k)=>k+1).filter(i=>i===1||i===last||Math.abs(i-n)<2),(i,k,nums)=>`${k&&nums[k-1]<i-1?"<span>…</span>":""}${link(turn(i),i,"page-index",i===n)}`)}</div>
      ${n<last?link(turn(n+1),"下一页","turn-btn"):""}</nav>`;
    return {items:results.slice((n-1)*limit,n*limit),pager,position:last>1?"　·　第 "+n+" / "+last+" 页":""};
  }
  function creatureCard(p,opts){
    return link(url("beasts",{...opts,id:p.id}),`
      <div class="card-head">${character(p.root)}<div><h2>${p.name}</h2><div class="micro">${p.spec.name}族<span>·</span>${p.style}</div></div><span class="arrow" aria-hidden="true">↗</span></div>
      <p>${p.text}</p>
      <div class="kitline">${list(p.kit,n=>`<span>${n}</span>`)}</div>`,"card beast-card");
  }
  function quickRoots(profiles,opts={}){
    return `<div class="root-line">${list(profiles,p=>link(url("beasts",{...opts,id:p.id}),`<span data-el="${p.root}">${p.root}</span>${p.name}`))}</div>`;
  }
  function speciesCard(s,opts){
    return `<article class="card species-card">
      <div class="species-top">
        <div><div class="over">${s.place}　·　${s.style}</div><h2>${link(url("beasts",{family:s.name}),s.name)}</h2></div>
        ${compareBadge(s)}
      </div>
      <p>${s.note}</p>
      ${baseStrip(s)}
      <div class="spec-traits">${s.body.join("　/　")}${link(url("beasts",{family:s.name}),"看配招 →","text-link")}</div>
      ${quickRoots(bySpecies.get(s),opts)}
    </article>`;
  }
  function bestiary(params){
    const family=withChoices(species.map(s=>s.name),params.get("family")),root=withChoices(roots,params.get("root"));
    const place=withChoices(places,params.get("place")),body=withChoices(abilities,params.get("body"));
    const groups=species.filter(s=>(!family||s.name===family)&&(!place||place===s.place)&&(!body||s.body.includes(body)));
    const matches=groups.flatMap(s=>bySpecies.get(s)).filter(p=>!root||p.root===root);
    const useProfiles=!!(family||root||params.get("view")==="all");
    const {items,pager,position}=paginate(useProfiles?matches:groups,params,"beasts",useProfiles?18:12);
    const opts=Object.fromEntries(params);
    const spec=groups.find(s=>s.name===family);
    const selectBox=(title,key,chosen,labels)=>`<label><span class="sr-only">${title}</span><select data-param="${key}"><option value="">全部${title}</option>${list(labels,v=>`<option ${v===chosen?"selected":""}>${v}</option>`)}</select></label>`;
    const entries=useProfiles?list(items,p=>creatureCard(p,opts)):list(items,s=>speciesCard(s,opts));
    return heading("beasts","每个种族都有五种灵根。点种族看配招，点名字看个体。",`<div class="stats"><span><strong>${species.length}</strong>种族</span><span><strong>${roots.length}</strong>灵根</span><span><strong>${beasts.length}</strong>灵兽</span></div>`)+
      `<div class="filters beast-filters">
        ${filters("栖息地","place",places,place)}
        ${filters("灵根","root",roots,root)}
        <div class="beast-selects">${selectBox("种族","family",family,species.map(s=>s.name))}${selectBox("身体能力","body",body,abilities)}</div>
      </div>
      ${spec?`<article class="family-detail"><div><div class="species-top"><h2>${spec.name}族</h2>${compareBadge(spec)}</div><p>${spec.place}　·　${spec.body.join(" / ")}</p><p>${spec.note}</p></div>${baseStrip(spec)}</article>`:""}
      <div class="result-bar beast-results"><span aria-live="polite"><strong>${groups.length}</strong> 族 · <strong>${matches.length}</strong> 只${position}</span>
        <div class="tools">${family||root||place||body?'<button data-clear class="text-link">清除筛选</button>':""}
          ${family||root?"":`<button class="text-link" data-filter="view" data-value="${useProfiles?"":"all"}">${useProfiles?"按种族看":"按个体看"}</button>`}${share}</div></div>
      ${matches.length?`<div class="grid">${entries}</div>${pager}`:`<div class="empty">没有符合这些条件的灵兽。<button data-clear class="text-link">查看全部种族</button></div>`}`;
  }
  function crumb(page,title){
    const opts=catalogParams(current().q);
    delete opts.id;
    delete opts.caster;
    delete opts.target;
    return `<div class="crumb">${link(url(page,opts),`← ${pages[page]}`)}<span>/</span>${title}${share}</div>`;
  }
  const purposes=["攻击","防御","辅助","控制"];
  const effects=["增益","减益","状态","反制","回复","场地"];
  const details=["单体","敌方全体","凝神","震","免震","护","减伤","限伤","反伤","削护","穿护","改向","闪避","回灵","转灵","回血","净化","下合增伤","下合护","顺息","滞灵","闭脉","受缚","气弱","禁复","露隙","灼伤","起雾","散雾","回扫"];
  const roleNote={
    攻击:"以伤害为主。想找所有能打出直接伤害的招式，可按攻击类型查找。",
    防御:"替同伴接招、减少伤害或避开指定攻击。",
    辅助:"恢复资源、协助施法、解除不利效果或为搭档创造机会。",
    控制:"干扰凝神或调息、限制行动或削弱下一合的攻势。快刺等控制招也能造成直接伤害。"
  };
  const fxNote={
    增益:"直接获得护、免震或强化效果",减益:"给敌人施加不利效果、削护或压制回灵",
    状态:"给个体留下跨合效果",反制:"预判敌方动作，拦截、反击或触发额外收益",
    回复:"补充气血或灵力",场地:"改变场上的雾等共享环境"
  };
  const chosenEffects=q=>effects.filter(f=>q.getAll("fx").flatMap(v=>v.split(",")).includes(f));
  const skillsInOrder=(()=>{
    const groups=purposes.map(role=>catalog.filter(s=>s.role===role));
    const showcase=["last","pulse","jab","def-mirror","sup-unison","ctl-seal","weapon-scythe","blade","sup-mist","fang","fire","weapon-bow"];
    const sequence=Array.from({length:Math.max(...groups.map(g=>g.length))},(_,n)=>groups.map(g=>g[n])).flat().filter(Boolean);
    return [...showcase.map(id=>catalog.find(s=>s.id===id)),...sequence.filter(s=>!showcase.includes(s.id))];
  })();
  function countedFilters(label,key,values,selected,counts){
    return `<div class="filter-row roles ${key}" role="group" aria-label="${label}"><b>${label}</b><div>${list(Object.entries(values),([id,text])=>
      `<button data-filter="${key}" data-value="${id}" aria-pressed="${selected===id}">${text}<small>${counts(id)}</small></button>`)}</div></div>`;
  }
  function effectFilters(active){
    return `<div class="filter-row effects" role="group" aria-label="效果标签，可多选，需同时满足"><b>效果标签</b><div>${list(["",...effects],fx=>
      `<button data-filter="fx" data-value="${fx}" title="${fxNote[fx]||"不限效果"}" aria-pressed="${fx?active.includes(fx):!active.length}">${fx||"全部"}</button>`)}</div><small>多选取交集</small></div>`;
  }
  function catalogParams(q){
    const params=Object.fromEntries(q);
    if(q.has("fx"))params.fx=chosenEffects(q).join(",");
    return params;
  }
  function fromCatalog(){
    const {page,q}=current();
    if(page==="skills"&&!q.has("id"))return catalogParams(q);
    return {};
  }
  function relatedEffects(s){
    const attack=attackForm(s);
    return `<div class="related">${attack?link(url("skills",{attack:attackKey(attack)}),attack.action,"role-link"):""}${link(url("skills",{role:s.role}),s.role,"effect-link")}${list(s.fx,fx=>link(url("skills",{fx}),fx,"effect-link"))}${list(s.tags.filter(t=>details.includes(t)),tag=>link(url("skills",{tag}),tag,"effect-link"))}</div>`;
  }
  function actionLine(s){
    const m=attackForm(s);
    if(!m)return `<span>${s.action}</span>`;
    return `<span class="attack-type" data-attack="${attackKey(m)}">${s.modes?m.name+" · ":""}${m.action}</span><span class="power">威力 <b>${m.power}</b></span>`;
  }
  function skillCard(s){
    const back=fromCatalog();
    const requirement=s.weapon?"限主人 · "+s.weapon:s.body.length?"需"+s.body.join("或"):s.category==="常备"?"固定动作":"身体不限";
    const badges=[...s.fx,...s.tags.filter(t=>details.includes(t))].slice(0,3);
    return link(url("skills",{...back,id:s.id}),`<div class="skill-name"><h3>${s.name}</h3><b class="cost">${s.cost} 灵</b></div>
      <div class="move-line">${actionLine(s)}<span class="delivery">${s.type}</span></div>
      <div class="micro">${s.role!==s.action?`<b class="role" data-role="${s.role}">${s.role}</b>`:""}<span data-el="${s.root}">${s.root?s.root+"灵根":"普通"}</span><span>${s.category}</span></div>
      <p>${s.effect}</p>
      <div class="bottom-line">${list(badges,fx=>`<span>${fx}</span>`)}<small>${requirement}</small></div>`,"card skill-card");
  }
  function moves(params){
    const classes=["常备","通用","体技","五行","合技","武器"],elements=["普通",...roots];
    const kind=withChoices(classes,params.get("kind")),root=withChoices(elements,params.get("root")==="normal"?"普通":params.get("root"));
    const owner=beasts.find(p=>p.id===params.get("for"));
    const role=withChoices(purposes,params.get("role")),fx=chosenEffects(params),tag=withChoices(details,params.get("tag"));
    const attack=withChoices(Object.keys(attackKinds),params.get("attack"));
    // 学习条件看整招，其余条件必须在同一式上同时成立。
    const pool=skillsInOrder.filter(s=>(params.get("include")!=="optional"||s.category!=="常备")&&(!kind||s.category===kind)&&(!root||root===(s.root||"普通"))&&(!owner||available(owner,s)));
    const match=(s,a,r)=>forms(s).filter(m=>(!a||m.action===attackKinds[a])&&(!r||m.role===r)&&(!tag||m.tags.includes(tag))&&fx.every(f=>m.fx.includes(f)));
    const count=(a,r)=>pool.filter(s=>match(s,a,r).length).length;
    const results=pool.flatMap(s=>{
      const found=match(s,attack,role);
      if(!found.length)return [];
      if(!s.modes||found.length===s.modes.length)return [s];
      if(found.length===1)return [{...s,...found[0],name:s.name+"·"+found[0].name,modes:null}];
      return [{...s,modes:found,cost:found.map(m=>m.cost).join("/"),effect:found.map(m=>m.name+" · "+m.effect).join(" ")}];
    });
    const {items,pager,position}=paginate(results,params,"skills");
    const explain=[attack==="physical"?"物理攻击用物攻对物防。点招式可试算扣血。":attack==="arcane"?"术法攻击用术攻对术防。点招式可试算扣血。":"",roleNote[role],...fx.map(v=>v+" · "+fxNote[v]+"。")].filter(Boolean);
    const selected=kind||root||owner||attack||role||fx.length||tag||params.get("include")==="optional";
    if(params.get("include")==="optional")explain.push("只看可选招式。");
    if(kind==="武器")explain.push("装备对应武器的主人可以携带，招牌式占一个自选位。");
    return heading("skills",`共享 ${skills.length} 招，其中 ${skills.filter(s=>!s.root).length} 招不限灵根。另收录 ${weapons.length} 招主人武器技。`,
      `<div class="skill-selects"><label class="select-label">按灵兽查招<select id="owner"><option value="">全部灵兽</option>${list(species,s=>`<optgroup label="${s.name}族">${list(bySpecies.get(s),p=>`<option value="${p.id}" ${owner===p?"selected":""}>${p.name} · ${p.key}</option>`)}</optgroup>`)}</select></label>
        <label class="select-label">细分效果<select id="tag"><option value="">全部效果</option>${list(details,t=>`<option ${tag===t?"selected":""}>${t}</option>`)}</select></label></div>`)+
      `<div class="filters skill-filters">
        ${countedFilters("攻击类型","attack",{"":"全部",...attackKinds},attack,a=>count(a,role))}
        ${countedFilters("技能种类","role",{"":"全部",...Object.fromEntries(purposes.map(p=>[p,p]))},role,r=>count(attack,r))}
        ${effectFilters(fx)}${filters("灵根要求","root",elements,root)}${filters("习得类别","kind",classes,kind)}</div>`+
      (explain.length?`<div class="guide">${explain.join(" ")}</div>`:"")+
      `<div class="result-bar"><span aria-live="polite">${owner?owner.name+"可学":"筛选结果"} <strong>${results.length}</strong> 招${position}</span>
        <div class="tools">${selected?'<button data-clear class="text-link">清除筛选</button>':""}${share}</div></div>`+
      (results.length?`<div class="grid">${list(items,skillCard)}</div>${pager}`:
      `<div class="empty">${owner&&kind==="武器"?"武器招只供主人使用。":"没有同时满足这些条件的招式。"}<button data-clear class="text-link">查看全部招式</button></div>`);
  }
  function beastPage(p){
    const all=skills.filter(s=>available(p,s)),selectable=all.filter(s=>s.category!=="常备");
    const others=bySpecies.get(p.spec),opts=Object.fromEntries(current().q);
    const kit=p.kit.map(n=>byName.get(n));
    return crumb("beasts",p.name)+
      `<article class="profile">
        <section class="identity">
          <div class="title-row">${character(p.root,"big")}<div><div class="over">${p.spec.name}族　·　${p.root}灵根　·　${p.spec.place}</div><h1>${p.name}</h1></div></div>
          <div class="body-line">${p.spec.body.join("　/　")}</div><p>${p.spec.note}</p>
          <div class="vitals"><span>气血上限 <b>${health(p.spec)}</b></span><span>灵力 <b>6</b></span></div>
        </section>
        <section class="loadout">
          <div class="over">配招示例</div><h2>${p.style}</h2><p>${p.text}</p>
          <div class="kit-grid">${list(kit,s=>link(url("skills",{id:s.id}),`<span>${s.name}${attackForm(s)?`<small>${attackForm(s).action} · ${attackForm(s).power}</small>`:""}</span><small>${s.cost} 灵</small>`))}</div>
        </section>
      </article>
      <div class="siblings"><b>同族灵根</b>${list(others,x=>link(url("beasts",{...opts,id:x.id}),`<span data-el="${x.root}">${x.root}</span> ${x.name}`,"switch",x.id===p.id))}</div>
      <section class="trait-detail">
        <div><h2>${p.spec.name}族种族值</h2><p>总和 ${total(p.spec)}　·　气血上限 ${health(p.spec)}</p></div>
        ${baseStrip(p.spec)}
        ${link(compareLink(p.spec),"对比与试算 →","text-link")}
      </section>
      <div class="battle-strip"><b>实战面板</b>${list(statNames.slice(1,5),(name,i)=>`<span>${name} <b>${panel(p.spec)[i+1]}</b></span>`)}${list(Object.entries(attackKinds),([attack,label])=>link(url("skills",{for:p.id,attack}),`${label} ${all.filter(s=>attackForm(s)?.action===label).length} →`,"text-link"))}</div>
      ${subhead(p.root+"灵根招式",selectable.filter(s=>s.root).length,"<span>与普通招式合选 4 招</span>")}
      <div class="grid">${list(selectable.filter(s=>s.root),skillCard)}</div>
      ${subhead("普通招式",selectable.filter(s=>!s.root).length,link(url("skills",{for:p.id,root:"normal"}),"按攻击类型和效果筛选 →","text-link"))}
      <div class="role-grid">${list(purposes,role=>link(url("skills",{for:p.id,role,root:"normal",include:"optional"}),`<div class="skill-name"><h3>${role}</h3><b class="cost">${selectable.filter(s=>!s.root&&forms(s).some(m=>m.role===role)).length} 招</b></div><p>${roleNote[role]}</p>`,"card role-card"))}</div>
      ${subhead("常备动作",3,"<span>不占自选位</span>")}
      <div class="grid">${list(all.filter(s=>s.category==="常备"),skillCard)}</div>`;
  }
  function damagePreview(s,casters){
    const m=attackForm(s);
    if(!m||!casters.length)return "";
    const q=current().q;
    const targets=[hero,...species];
    const owner=beasts.find(p=>p.id===q.get("for"));
    const a=casters.find(x=>x.id===(q.get("caster")||owner?.spec.id))||casters[0];
    const b=targets.find(x=>x.id===q.get("target"))||targets.find(x=>x.id==="armadillo");
    const choose=(key,label,arr,active)=>`<label>${label}<select data-param="${key}">${list(arr,x=>`<option value="${x.id}" ${active===x?"selected":""}>${x.name}</option>`)}</select></label>`;
    const {damage,formula}=hit(a,b,m);
    return `<section class="preview" aria-label="基础伤害试算"><div class="preview-title"><h2>${s.modes?m.name+" · ":""}基础伤害试算</h2>${link(url("rules",{id:"traits"}),"计算规则 →","text-link")}</div>
      <div class="preview-body">${choose("caster","出招者",casters,a)}<span class="aim" aria-hidden="true">→</span>${choose("target","最终目标",targets,b)}
        <div class="forecast" aria-live="polite"><b>扣 ${damage} 血</b><span>${formula}</span><span>余 ${health(b)-damage} / ${health(b)} 血</span></div>
      </div><p>${s.root?"出招者须有"+s.root+"灵根。":""}按满血、无护、无强化的单次命中计算。范围招逐目标计算，附加效果另算。</p></section>`;
  }
  function skillPage(s){
    const fits=beasts.filter(p=>available(p,s));
    const groups=species.filter(spec=>fits.some(p=>p.spec===spec));
    const human=(!s.body.length||s.body.some(b=>["持刃","灵巧"].includes(b)));
    const needsBlade=s.body.includes("持刃")&&!s.body.includes("灵巧");
    const humanText=human?`${s.root?s.root+"灵根的":"任意灵根的"}主人${needsBlade?"装备长剑、重刀或镰刀后":""}可以修习。`:"主人缺少对应身体能力，需由符合条件的灵兽修习。";
    const use=s.weapon?`主人装备${s.weapon}时可携带，不限灵根，占一个自选位。灵兽不能学习武器招。`:humanText+(s.category==="常备"?"这是每个单位的固定动作。":"携带时占用一个自选位。");
    return crumb("skills",s.name)+`<article class="profile">
      <section class="identity">
        <div class="over">${s.root?s.root+"灵根":"普通"}　·　${s.category}　·　${s.type}</div>
        <h1>${s.name}</h1><div class="body-line move-line">${actionLine(s)}<span>耗灵 ${s.cost}</span></div>
        <p>${s.effect}</p>${labels(s.tags.filter(t=>!details.includes(t)))}${relatedEffects(s)}
      </section>
      <section class="loadout">
        <div class="over">学习条件</div>
        <h2>${s.weapon?"主人 · "+s.weapon:s.body.length?s.body.join("或"):"身体不限"}${s.root?` · ${s.root}灵根`:""}</h2>
        <p>${use}</p>
        <div class="hint"><b>临阵要诀</b><p>${s.tip}</p></div>
      </section></article>`+
      (s.modes?subhead("分式说明",s.modes.length,"<span>共占一个自选位，每合选一式</span>")+`<div class="grid mode-grid">${list(s.modes,m=>`<section class="card skill-card"><div class="skill-name"><h3>${m.name}</h3><b class="cost">${m.cost} 灵</b></div><div class="move-line">${actionLine(m)}</div><p>${m.effect}</p>${m.tip?`<p>${m.tip}</p>`:""}</section>`)}</div>`:"")+
      damagePreview(s,human?[hero,...groups]:groups)+
      (s.weapon?subhead("十种武器",weapons.length,link(url("skills",{kind:"武器"}),"全部武器招 →","text-link"))+
        `<div class="siblings">${list(weapons,w=>link(url("skills",{id:w.id}),w.weapon+" · "+w.name,"switch",s===w))}</div>`:
      subhead("能学此招的灵兽",fits.length,`<span>共 ${groups.length} 族</span>`)+
      (fits.length?`<div class="grid learners">${list(groups,s=>`<section class="card"><h3>${link(url("beasts",{family:s.name}),s.name+"族 ↗")}</h3>${quickRoots(fits.filter(p=>p.spec===s))}</section>`)}</div>`:`<p>现收录的种族都不具备${s.body.join("或")}能力。</p>`));
  }
  const termIds=new Map(catalog.flatMap(s=>[s.name,...(s.modes||[]).map(m=>m.name)].map(n=>[n,s.id])));
  const skillPattern=new RegExp([...termIds.keys()].sort((a,b)=>b.length-a.length).join("|"),"g");
  function annotate(t){
    return t.replace(skillPattern,n=>link(url("skills",{id:termIds.get(n)}),n,"term"));
  }
  function rules(params){
    const section=sections.find(s=>s.id===params.get("id"))||sections[0];
    return heading("rules","一人一兽，各定一招。双方同时亮招，按招式效果结算这一合。",
        `<div class="sim-tools">${link(url("rounds"),"看七合推演","text-link")}${link(url("sim"),"进入战斗模拟器 →","solid")}</div>`)+
      `<div class="manual"><aside aria-label="手册目录">${list(sections,(s,i)=>link(url("rules",{id:s.id}),`<small>${serial(i+1)}</small>${s.title}`,"",s===section))}</aside>
      <article class="chapter"><div class="chapter-top"><h2>${section.title}</h2>${share}</div><p class="abstract">${section.summary}</p>
      ${list(section.entries,e=>`<section><h3>${e.title}</h3><p>${annotate(e.text)}</p></section>`)}
      ${section.id==="traits"?link(url("stats",{left:"hero",right:"armadillo",move:"气冲"}),"试算气冲打裂石犰 →","text-link"):""}
      ${section.id==="weapons"?link(url("skills",{kind:"武器"}),"看十种武器招式 →","text-link"):""}
      ${section.id==="traits"||section.id==="basics"?`<div class="battle-strip">${list(Object.entries(attackKinds),([attack,label])=>link(url("skills",{attack}),label+" →","text-link"))}</div>`:""}
      </article></div>`;
  }
  const numerals="一二三四五六七";
  function replay(params){
    const n=Number(params.get("n")),index=(Number.isInteger(n)&&n>=1&&n<=7?n:1)-1;
    const r=rounds[index],prev=index?rounds[index-1].state:fighters.map(f=>[f.hp,f.mp]);
    const delta=(v,v0)=>v===v0?'':`<small class="${v<v0?'loss':'gain'}">${v<v0?'':'+'}${v-v0}</small>`;
    return heading("rounds","照着一场对局，逐合看清掩护、夺引与吐纳的得失。",`<div class="sim-tools">${share}${link(url("sim"),"自己试一局 →","solid")}</div>`)+
      `<div class="tabs" aria-label="选择回合">${list(rounds,(_,i)=>link(url("rounds",{n:i+1}),`<span>第</span>${numerals[i]}<span>合</span>`,"switch",index===i))}</div>
      <div class="replay">
        <article>
          <div class="duel-top"><h2>第${numerals[index]}合</h2><div class="prev-next">
            ${index?link(url("rounds",{n:index}),"← 上一合"):""}
            ${index<6?link(url("rounds",{n:index+2}),"下一合 →"):link(url("rounds",{n:1}),"从头看 ↺")}
          </div></div>
          <div class="turn"><b>甲方</b><p>${annotate(r.a)}</p></div>
          <div class="turn"><b>乙方</b><p>${annotate(r.b)}</p></div>
          <div class="judgment"><b>合末结算</b><p>${annotate(r.why)}</p></div>
          ${r.alt?`<div class="alternative"><b>换一招会怎样？</b><p>${annotate(r.alt)}</p></div>`:""}
        </article>
        <section class="ledger"><h3>合末状态</h3><table><thead><tr><th>单位</th><th>气血</th><th>灵力</th></tr></thead><tbody>
          ${list(fighters,(f,i)=>{
            const a=r.state[i],b=prev[i];
            return `<tr><th><small>${i<2?"甲":"乙"}</small>${f.name}</th>${a?`<td>${a[0]}${delta(a[0],b[0])}</td><td>${a[1]}${delta(a[1],b[1])}</td>`:'<td colspan="2">已退场</td>'}</tr>`;
          })}</tbody></table><div class="legend">小字为本合变化量</div>
          <details><summary>查双方出战配招</summary>${list(fighters,f=>`<div class="fighter"><b>${f.name}</b>　${annotate(f.kit)}</div>`)}</details>
        </section>
      </div>`;
  }

  function current(){
    const q=new URLSearchParams(location.search),p=q.get("page");
    return {page:Object.hasOwn(pages,p)?p:"beasts",q};
  }
  function render(){
    const {page,q}=current(),id=q.get("id");
    document.querySelectorAll("[data-nav]").forEach(a=>{
      if(a.dataset.nav===page)a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    });
    const item=(page==="beasts"?beasts:catalog).find(x=>x.id===id);
    let content;
    if(page==="skills")content=item?skillPage(item):moves(q);
    if(page==="beasts")content=item?beastPage(item):bestiary(q);
    if(page==="stats")content=statsPage(q);
    if(page==="rules")content=rules(q);
    if(page==="rounds")content=replay(q);
    if(page==="sim")content=window.SIMULATOR.view();
    book.innerHTML=content;
    document.title=((page==="beasts"||page==="skills")&&item?item.name+" · ":"")+pages[page]+" · 山河同息";
  }
  function go(href,keep=false){
    if(search.open)search.close();
    const top=keep?window.scrollY:0;
    try{
      history.replaceState({y:window.scrollY},"");
      history.pushState({y:top},"",href);
    }catch{location.href=href;return}
    render();
    if(!keep)book.focus({preventScroll:true});
    window.scrollTo(0,top);
  }
  if("scrollRestoration" in history)history.scrollRestoration="manual";
  window.addEventListener("popstate",e=>{
    if(search.open)search.close();
    render();window.scrollTo(0,e.state?.y||0);
  });
  function filter(key,v){
    const {page,q}=current();
    q.delete("p");
    if(page==="stats"){
      for(const side of ["left","right"])q.set(side,$(`[data-param="${side}"]`).value);
    }
    if(key==="sort"){
      if((q.get("sort")||"总和")===v&&q.get("order")!=="asc")q.set("order","asc");else q.delete("order");
    }
    if(key==="kind"||key==="for")q.delete("include");
    if(key==="fx"&&v){
      const chosen=chosenEffects(q);
      v=(chosen.includes(v)?chosen.filter(x=>x!==v):[...chosen,v]).join(",");
    }
    if(v)q.set(key,v);else q.delete(key);
    q.set("page",page);
    go("?"+q.toString(),true);
  }
  const finder=[
    {name:"战斗模拟器",kind:"斗法",sub:"自由配阵 · 双方手动操控",to:url("sim"),text:"对战 模拟器 测试 武器 配招 实战 回合 战报"},
    {name:"种族值",kind:"对比",sub:"六项排行 · 单招试算",to:url("stats"),text:"气血 物攻 物防 术攻 术防 身法 速度 排名 比较"},
    ...species.map(s=>({name:s.name,kind:"种族",sub:s.place+" · "+s.style,to:url("beasts",{family:s.name}),text:[s.name+"族",s.body,s.note,s.summary,"种族值",total(s)].join(" ")})),
    ...beasts.map(p=>({name:p.name,kind:"灵兽",sub:p.key+" · "+p.style,to:url("beasts",{id:p.id}),text:[p.root+"灵根",p.spec.name+"族",p.spec.place,p.spec.body,p.kit,p.text].join(" ")})),
    ...catalog.map(s=>({name:s.name,kind:"招式",sub:[s.weapon||s.role,attackForm(s)?.action||s.action,attackForm(s)?"威力 "+attackForm(s).power:s.type].join(" · "),to:url("skills",{id:s.id}),text:[s.root?s.root+"属性 "+s.root+"灵根":"普通技能 普通招式 不限灵根",s.category,s.body,s.type,s.effect,s.tip,...forms(s).map(m=>[m.name,m.role,m.action,m.type,m.fx,m.tags,m.effect,m.tip].join(" "))].join(" ")})),
    ...sections.flatMap(s=>s.entries.map(e=>({name:e.title,kind:"斗法",sub:s.title,to:url("rules",{id:s.id}),text:e.text}))),
    ...rounds.map((r,i)=>({name:`第${numerals[i]}合`,kind:"推演",sub:"七合推演",to:url("rounds",{n:i+1}),text:r.a+r.b+r.why+r.alt}))
  ];
  function lookup(){
    const terms=query.value.trim().split(/\s+/).filter(Boolean);
    const found=finder.map(x=>({x,score:terms.reduce((sum,k)=>sum+(x.name===k?9:x.name.includes(k)?5:x.sub.includes(k)?3:1),0)}))
      .filter(({x})=>terms.every(k=>[x.name,x.kind,x.sub,x.text].some(field=>field.includes(k))))
      .sort((a,b)=>b.score-a.score);
    $("#matches").innerHTML=terms.length?`<div class="search-label">匹配 ${found.length} 条</div>`+(found.length?list(found,({x})=>link(x.to,`<small>${x.kind}</small><b>${x.name}</b><span>${x.sub}</span>`,"match")):`<p class="empty">没有找到条目，试试「掩护」或「火狼」。</p>`):
      `<div class="search-label">试试这些关键词</div><div class="chips">${list(["折竹螳","持刃","青崖山","火狼","物理攻击","术法攻击","普通 控制","辅助 回复","镰刀","悬刃诀"],k=>`<button data-key="${k}" class="chip">${k}</button>`)}</div>`;
    $("#matches").scrollTop=0;
  }
  function openSearch(){query.value="";lookup();search.showModal();query.focus()}
  $("#find").onclick=openSearch;
  $("#dismiss").onclick=()=>search.close();
  search.onclick=e=>{if(e.target===search){
    const r=search.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)search.close();
  }};
  query.oninput=lookup;
  query.onkeydown=e=>{
    if(e.isComposing)return;
    const first=$("#matches .match");
    if(e.key==="Enter"&&first){e.preventDefault();first.click()}
    if(e.key==="ArrowDown"&&first){e.preventDefault();first.focus()}
  };
  document.addEventListener("keydown",e=>{
    if(e.isComposing)return;
    if(document.querySelector("#sim-dialog[open]"))return;
    if(!search.open&&(e.key==="/"||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"))){e.preventDefault();openSearch()}
    else if(search.open&&e.target.matches(".match")&&["ArrowUp","ArrowDown"].includes(e.key)){
      e.preventDefault();
      (e.key==="ArrowDown"?(e.target.nextElementSibling||e.target):(e.target.previousElementSibling?.matches(".match")?e.target.previousElementSibling:query)).focus();
    }
  });
  let timer;
  async function copyLink(){
    try{await navigator.clipboard.writeText(location.href)}
    catch{window.prompt("复制本页地址",location.href);return}
    $("#notice").textContent="链接已复制";
    clearTimeout(timer);timer=setTimeout(()=>$("#notice").textContent="",1800);
  }
  book.addEventListener("change",e=>{
    const key=e.target.dataset.param||({owner:"for",tag:"tag"})[e.target.id];
    if(!key)return;
    filter(key,e.target.value);
    $(e.target.id?"#"+e.target.id:`[data-param="${key}"]`)?.focus({preventScroll:true});
  });
  document.addEventListener("click",e=>{
    const node=e.target.closest("button,a");if(!node)return;
    if(node.matches("[data-route]")&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0){
      e.preventDefault();go(node.getAttribute("href"));
    }else if(node.matches("[data-filter]")){
      filter(node.dataset.filter,node.dataset.value);
      [...document.querySelectorAll("[data-filter]")].find(b=>b.dataset.filter===node.dataset.filter&&b.dataset.value===node.dataset.value)?.focus({preventScroll:true});
    }else if(node.matches("[data-clear]"))go(url(current().page),true);
    else if(node.matches("[data-key]")){query.value=node.dataset.key;lookup();query.focus()}
    else if(node.matches("[data-share]"))copyLink();
    else if(node.id==="up"){e.preventDefault();window.scrollTo(0,0);book.focus({preventScroll:true})}
  });
  render();
})();
