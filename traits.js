(function(){
  "use strict";
  const {species}=window.ATLAS;
  const labels=["气血","物攻","物防","术攻","术防","身法"];
  const total=s=>s.base.reduce((n,v)=>n+v,0);
  const hero={id:"hero",name:"主人",style:"修士基准",base:[120,80,80,80,80,80]};
  const units=[hero,...species];
  const health=s=>180+3*s.base[0];
  const panel=s=>[health(s),...s.base.slice(1,5).map(n=>n+100),s.base[5]];
  const field=(s,label)=>label==="总和"?total(s):s.base[labels.indexOf(label)];
  const actions=[
    {name:"背水",note:"满血出招，未触发低血强化。"},
    {name:"气冲",note:"单体术，没有额外强化。"},
    {name:"飞石",note:"飞石是普通术，雾不会削弱它。"},
    {name:"夹攻",note:"只算这一击，假定搭档未命中同一人。"}
  ];
  const defenses=["直受","守势","掩护"];
  function impact(a,b,action,power){
    const i=action==="物理攻击"?1:3;
    return {raw:Math.round(power*a[i]/b[i+1]),attack:a[i],defense:b[i+1],i};
  }
  function hit(attacker,target,skill,defense="直受"){
    const a=panel(attacker),b=panel(target);
    const {raw,i}=impact(a,b,skill.action,skill.power);
    const block=defense==="守势"?45:defense==="掩护"?30:0;
    const speed=defense==="掩护"&&b[5]-a[5]>=30?15:0;
    const damage=Math.min(b[0],Math.max(0,raw-block-speed));
    const formula=`威力 ${skill.power} × ${labels[i]} ${a[i]} ÷ ${labels[i+1]} ${b[i+1]} ≈ ${raw}${block?"，"+defense+" −"+block:""}${speed?"，身法 −15":""}`;
    return {damage,formula};
  }
  function createView({list,link,url,heading,share,byName}){
    const options=active=>list(units,s=>`<option value="${s.id}" ${active===s?"selected":""}>${s.name}</option>`);
    function side(s,key){
      return `<div class="compare-side ${key}">
        <select aria-label="${key==="left"?"左侧":"右侧"}种族" data-param="${key}">${options(s)}</select>
        <p>${s===hero?"修士基准":link(url("beasts",{family:s.name}),s.style+" ↗","text-link")}<span>总和 <b>${total(s)}</b></span></p>
      </div>`;
    }
    function result(a,b,skill,defense){
      const {damage,formula}=hit(a,b,skill,defense);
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
      const select=id=>units.find(s=>s.id===id);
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
          <div class="trait-health"><span>气血上限 <b>${health(left)}</b></span><span>灵力 ${left===hero?8:6} / ${right===hero?8:6}</span><span>气血上限 <b>${health(right)}</b></span></div>
        </section>
        <section class="probe card">
          <div class="chapter-top"><h2>单招试算</h2>${link(url("rules",{id:"traits"}),"计算规则 →","text-link")}</div>
          <div class="probe-choices">
            <div>${toggle("move",actions.map(x=>x.name),action.name)}</div>
            <div>${toggle("guard",defenses,defense)}</div>
          </div>
          <div class="hits" aria-live="polite">${result(left,right,skill,defense)}${result(right,left,skill,defense)}</div>
          <p>${link(url("skills",{id:skill.id}),action.name,"term")} · ${skill.action} · 威力 ${skill.power}。${action.note}${defense==="掩护"?"受击者替搭档接招，身法比出招者高至少30时再减15伤。":defense==="守势"?"按首次守势的45护计算。":"双方各自命中，同时扣血。"}</p>
        </section>
      </div>
      <details class="formula"><summary>种族值怎么读？</summary><p>气血上限为 180 ＋ 3 × 气血种族值，物攻、物防、术攻、术防分别在种族值上加 100，身法沿用原值。主人有 540 血、8 灵，四项攻防均为 180。灵兽有 6 灵，同族不同灵根共用面板。</p><p>物理攻击用物攻与物防，术法攻击用术攻与术防。有效威力乘以攻击面板再除以最终目标的防御面板，四舍五入后再扣减伤与护。身法只影响代接，双方同时行动。五行相克暂停。</p><p>六项能力参考<a href="https://diamondpearl.pokemon.com/en-gb/trainersguide/fundamentals/battling/" class="term">宝可梦官方对战指南</a>，攻防配对参考<a href="https://rocopvp.tzrain.wiki/battle-use-guide" class="term">《洛克王国：世界》社区计算说明</a>。公式与数值采用《山河同息》试打稿。</p></details>
      ${table(params,left,right)}`;
    };
  }
  window.TRAITS={labels,total,health,hero,panel,impact,hit,createView};
})();
