(function(){
  "use strict";
  const {species}=window.ATLAS;
  const labels=["气血","物攻","物防","术攻","术防","身法"];
  const total=s=>s.base.reduce((n,v)=>n+v,0);
  const health=s=>14+Math.trunc((s.base[0]-80)/15);
  const field=(s,label)=>label==="总和"?total(s):s.base[labels.indexOf(label)];
  // 这四招不检查灵根和身体。试算时气血充足、没有震与跨合修正。
  const actions=[
    {name:"背水",power:4,note:"双方都在满血时出招，未触发低血强化。"},
    {name:"气冲",power:5,note:"双方凝神成功，气冲未被震断。"},
    {name:"飞石",power:2,note:"飞石按术结算，不参与飞弹碰撞。"},
    {name:"夹攻",power:4,note:"搭档也瞄准同一人，只计夹攻这一击。"}
  ];
  const defenses=["直受","守势","掩护"];
  function hit(attacker,target,skill,power,defense){
    const index=skill.type==="近身"?1:3;
    const diff=attacker.base[index]-target.base[index+1];
    const mod=diff>=30?1:diff<=-30?-1:0;
    const block=defense==="守势"?4:defense==="掩护"?2:0;
    const speed=defense==="掩护"&&target.base[5]-attacker.base[5]>=30?1:0;
    const damage=Math.max(0,Math.max(1,power+mod)-block-speed);
    const formula=`${power} 基础${mod===1?" ＋ 1 攻防":mod===-1?" − 1 攻防":""}${block?" − "+block+" "+defense:""}${speed?" − 1 身法":""}`;
    return {damage,formula};
  }
  function createView({list,link,url,heading,share,byName}){
    const options=active=>list(species,s=>`<option value="${s.id}" ${active===s?"selected":""}>${s.name}</option>`);
    function side(s,key){
      return `<div class="compare-side ${key}">
        <select aria-label="${key==="left"?"左侧":"右侧"}种族" data-param="${key}">${options(s)}</select>
        <p>${link(url("beasts",{family:s.name}),s.style+" ↗","text-link")}<span>总和 <b>${total(s)}</b></span></p>
      </div>`;
    }
    function result(a,b,skill,power,defense){
      const {damage,formula}=hit(a,b,skill,power,defense);
      return `<div class="hit-result"><span>${a.name} → ${b.name}</span><b>${damage} 伤</b><small>${formula}，余 ${health(b)-damage} / ${health(b)} 血</small></div>`;
    }
    function table(params,a,b){
      const sort=labels.concat("总和").find(k=>k===params.get("sort"))||"总和";
      const reverse=params.get("order")==="asc";
      const rows=[...species].sort((x,y)=>(field(y,sort)-field(x,sort))*(reverse?-1:1));
      const choose=(s,side)=>{
        const opts=Object.fromEntries(params);
        const other=side==="left"?"right":"left";
        if(s===(side==="left"?b:a))opts[other]=(side==="left"?a:b).id;
        opts[other]??=side==="left"?b.id:a.id;
        opts[side]=s.id;
        return link(url("stats",opts),`<span class="sr-only">${s.name}放在</span>${side==="left"?"左":"右"}`,"choose-side",s===(side==="left"?a:b));
      };
      return `<div class="subhead"><h2>种族值排行<small>${species.length} 族</small></h2><span>点表头排序，选左右两侧对比</span></div>
      <div class="rank-clip"><table class="rank">
        <thead><tr><th scope="col">种族</th>${list(labels.concat("总和"),label=>`<th scope="col" ${sort===label?`aria-sort="${reverse?"ascending":"descending"}"`:""}><button data-filter="sort" data-value="${label}">${label}${sort===label?(reverse?"↑":"↓"):""}</button></th>`)}<th scope="col">对比</th></tr></thead>
        <tbody>${list(rows,(s,i)=>`<tr class="${s===a?"left":s===b?"right":""}">
          <th scope="row"><small>${String(i+1).padStart(2,"0")}</small>${link(url("beasts",{family:s.name}),s.name)}</th>
          ${list(s.base,(v,j)=>`<td class="${v===Math.max(...s.base)?"top-value":""} ${labels[j]===sort?"sort-key":""}">${v}</td>`)}
          <td class="total ${sort==="总和"?"sort-key":""}">${total(s)}</td><td>${choose(s,"left")}${choose(s,"right")}</td>
        </tr>`)}</tbody>
      </table></div>`;
    }
    return function stats(params){
      const select=id=>species.find(s=>s.id===id);
      const left=select(params.get("left"))||select("mantis");
      const right=select(params.get("right"))||select(left.id==="moth"?"mantis":"moth");
      const action=actions.find(m=>m.name===params.get("move"))||actions[0];
      const defense=defenses.find(v=>v===params.get("guard"))||defenses[0];
      const skill=byName.get(action.name);
      const bar=(s,i)=>`<div class="meter"><span style="width:${s.base[i]/1.5}%"></span></div>`;
      const toggle=(key,items,current)=>list(items,v=>`<button data-filter="${key}" data-value="${v}" aria-pressed="${v===current}">${v}</button>`);
      return heading("stats","同族共用六项数值。换个对手，试试同一招的伤害。",share)+`
      <div class="trait-panels">
        <section class="versus card" aria-label="六项种族值对比">
          <div class="versus-head">${side(left,"left")}<span class="versus-seal">比</span>${side(right,"right")}</div>
          <div class="stat-lines">${list(labels,(label,i)=>`<div class="stat-pair">
            ${bar(left,i)}<b>${left.base[i]}</b><span>${label}</span><b>${right.base[i]}</b>${bar(right,i)}
          </div>`)}</div>
          <div class="trait-health"><span>气血上限 <b>${health(left)}</b></span><span>灵力均为 6</span><span>气血上限 <b>${health(right)}</b></span></div>
        </section>
        <section class="probe card">
          <div class="chapter-top"><h2>单招试算</h2>${link(url("rules",{id:"traits"}),"计算规则 →","text-link")}</div>
          <div class="probe-choices">
            <div>${toggle("move",actions.map(x=>x.name),action.name)}</div>
            <div>${toggle("guard",defenses,defense)}</div>
          </div>
          <div class="hits" aria-live="polite">${result(left,right,skill,action.power,defense)}${result(right,left,skill,action.power,defense)}</div>
          <p>${link(url("skills",{id:skill.id}),action.name,"term")}按${skill.type==="近身"?"物攻、物防":"术攻、术防"}计算。${action.note}${defense==="掩护"?"受击方替搭档接招，身法高出攻击者至少30再减1伤。":defense==="守势"?"按首次守势的4护计算。":"两行分别计算一次受击。"}</p>
        </section>
      </div>
      <details class="formula"><summary>种族值怎么读？</summary><p>气血种族值以80为基准，每相差满15点，气血上限增减1点。近身看物攻和物防，术、飞弹和飞刃看术攻和术防。攻防相差至少30点时，优势方多打或少受1伤。身法仅在掩护或飞援接招时可能额外减伤，双方照常同时出招。</p><p>这里使用种族值试算规则。七合推演仍按灵兽14血、6灵的基础规则展示。</p><p>六项能力与攻防配对参考<a href="https://diamondpearl.pokemon.com/en-gb/trainersguide/fundamentals/battling/" class="term">宝可梦官方对战指南</a>。各族数值、判定门槛与接招规则均为《山河同息》的试玩设计。</p></details>
      ${table(params,left,right)}`;
    };
  }
  window.TRAITS={labels,total,health,createView};
})();
