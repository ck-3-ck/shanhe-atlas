(function(){
  "use strict";
  const {roots,skills,species}=window.ATLAS;
  const {sections,fighters,rounds}=window.DUEL;
  const byName=new Map(skills.map(s=>[s.name,s]));
  const pages={beasts:"灵兽图鉴",skills:"招式图鉴",rules:"斗法手册",rounds:"七合推演"};
  const vols={beasts:"一",skills:"二",rules:"三",rounds:"四"};
  const $=sel=>document.querySelector(sel);
  const book=$("#book"),search=$("#search"),query=$("#query");
  const profiles=Object.entries(window.PROFILES).map(([key,p])=>{
    const spec=species.find(s=>s.name===key[1]);
    return {...p,key,spec,root:key[0],id:spec.id+"-"+["jin","mu","shui","huo","tu"][roots.indexOf(key[0])]};
  });
  const beasts=["火狼","金鹰","水狐","木蛇","土龟","金雁","水狼","火蛇","木狐","土鹰","水雁","金龟","木狼","水蛇","火狐","金狼","木龟","火鹰","土雁","金蛇","水龟","木鹰","土狐","火雁","土狼","金狐","水鹰","木雁","火龟","土蛇"].map(key=>profiles.find(p=>p.key===key));
  const available=(p,s)=>(!s.root||s.root===p.root)&&(!s.body.length||s.body.some(b=>p.spec.body.includes(b)));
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
    return `<div class="filter-row"><b>${title}</b><div>${list(["",...options],v=>`<button data-filter="${key}" data-value="${v}" aria-pressed="${v===selected}" ${roots.includes(v)?`data-el="${v}"`:""}>${v||"全部"}</button>`)}</div></div>`;
  }
  const withChoices=(choices,val)=>choices.includes(val)?val:"";
  function toolbar(text,active){
    return `<div class="result-bar"><span aria-live="polite">${text}</span>${active?'<button data-clear class="text-link">清除筛选 ×</button>':""}</div>`;
  }
  function creatureCard(p){
    return link(url("beasts",{id:p.id}),`
      <div class="card-head">${character(p.root)}<div><h2>${p.name}</h2><div class="micro">${p.spec.name}族<span>·</span>${p.style}</div></div><span class="arrow" aria-hidden="true">↗</span></div>
      <p>${p.text}</p>
      <div class="kitline">${list(p.kit,n=>`<span>${n}</span>`)}</div>`,"card beast-card");
  }
  function bestiary(params){
    const names=species.map(s=>s.name);
    const family=withChoices(names,params.get("family")),root=withChoices(roots,params.get("root"));
    const matches=beasts.filter(p=>(!family||p.spec.name===family)&&(!root||p.root===root));
    const spec=species.find(s=>s.name===family);
    return heading("beasts","同一种族可有不同灵根。选一只灵兽，查看它的身体能力、配招与可学招式。",`<div class="stats"><span><strong>6</strong>种族</span><span><strong>5</strong>灵根</span><span><strong>30</strong>灵兽</span></div>`)+
      `<div class="filters">${filters("种族","family",names,family)}${filters("灵根","root",roots,root)}</div>`+
      (spec?`<div class="family-note"><b>${family}族</b>　${spec.body.join(" · ")}　${spec.summary}</div>`:"")+
      toolbar(`收录 <strong>${matches.length}</strong> 只灵兽`,family||root)+
      `<div class="grid">${list(matches,creatureCard)}</div>`;
  }
  function crumb(page,title){
    return `<div class="crumb">${link(url(page),`← ${pages[page]}`)}<span>/</span>${title}${share}</div>`;
  }
  function skillCard(s){
    return link(url("skills",{id:s.id}),`<div class="skill-name"><h3>${s.name}</h3><b class="cost">${s.cost} 灵</b></div>
      <div class="micro"><span data-el="${s.root}">${s.root?s.root+"灵根":"普通"}</span> · ${s.category} · ${s.type}${s.body.length?" · "+s.body.join("或"):""}</div><p>${s.effect}</p>`,"card skill-card");
  }
  function beastPage(p){
    const all=skills.filter(s=>available(p,s)),selectable=all.filter(s=>s.category!=="常备");
    const others=roots.map(r=>beasts.find(b=>b.spec===p.spec&&b.root===r));
    const kit=p.kit.map(n=>byName.get(n));
    return crumb("beasts",p.name)+
      `<article class="profile">
        <section class="identity">
          <div class="title-row">${character(p.root,"big")}<div><div class="over">${p.spec.name}族　·　${p.root}灵根</div><h1>${p.name}</h1></div></div>
          <div class="body-line">${p.spec.body.join("　/　")}</div><p>${p.spec.summary}</p>
          <div class="vitals"><span>气血 <b>14</b></span><span>灵力 <b>6</b></span></div>
        </section>
        <section class="loadout">
          <div class="over">配招示例</div><h2>${p.style}</h2><p>${p.text}</p>
          <div class="kit-grid">${list(kit,s=>link(url("skills",{id:s.id}),`${s.name}<small>${s.cost} 灵</small>`))}</div>
        </section>
      </article>
      <div class="siblings"><b>同族灵根</b>${list(others,x=>link(url("beasts",{id:x.id}),`<span data-el="${x.root}">${x.root}</span> ${x.name}`,"switch",x.id===p.id))}</div>
      ${subhead(p.root+"灵根招式",selectable.filter(s=>s.root).length,"<span>与普通招式合选 4 招</span>")}
      <div class="grid">${list(selectable.filter(s=>s.root),skillCard)}</div>
      ${subhead("普通招式",selectable.filter(s=>!s.root).length,"<span>不限灵根</span>")}
      <div class="grid">${list(selectable.filter(s=>!s.root),skillCard)}</div>
      ${subhead("常备动作",3,"<span>不占自选位</span>")}
      <div class="grid">${list(all.filter(s=>s.category==="常备"),skillCard)}</div>`;
  }
  function moves(params){
    const classes=["常备","通用","体技","五行","合技"],elements=["普通",...roots];
    const kind=withChoices(classes,params.get("kind")),root=withChoices(elements,params.get("root")==="normal"?"普通":params.get("root"));
    const owner=beasts.find(p=>p.id===params.get("for"));
    const results=skills.filter(s=>(!kind||s.category===kind)&&(!root||root===(s.root||"普通"))&&(!owner||available(owner,s)));
    const normal=skills.filter(s=>!s.root).length;
    return heading("skills",`${normal} 招普通招式不限灵根，${skills.length-normal} 招需要对应灵根。体技还需满足身体条件。`,
      `<label class="select-label">按灵兽查招<select id="owner"><option value="">全部灵兽</option>${list(beasts,p=>`<option value="${p.id}" ${owner===p?"selected":""}>${p.name} · ${p.key}</option>`)}</select></label>`)+
      `<div class="filters">${filters("属性","root",elements,root)}${filters("类别","kind",classes,kind)}</div>`+
      toolbar(`找到 <strong>${results.length}</strong> 个动作与招式${owner?`　·　${owner.name}可学`:""}`,kind||root||owner)+
      (results.length?`<div class="grid">${list(results,skillCard)}</div>`:`<div class="empty">这个组合下没有招式。<button data-clear class="text-link">查看全部招式</button></div>`);
  }
  function skillPage(s){
    const fits=beasts.filter(p=>available(p,s));
    const human=(!s.body.length||s.body.some(b=>["持刃","灵巧"].includes(b)));
    return crumb("skills",s.name)+`<article class="profile">
      <section class="identity">
        <div class="over">${s.root?s.root+"灵根":"普通"}　·　${s.category}　·　${s.type}</div>
        <h1>${s.name}</h1><div class="body-line">耗灵 ${s.cost}　/　${s.root?s.root+"灵根":"灵根不限"}</div>
        <p>${s.effect}</p>${labels(s.tags)}
      </section>
      <section class="loadout">
        <div class="over">学习条件</div>
        <h2>${s.body.length?s.body.join("或"):"身体不限"}${s.root?` · ${s.root}灵根`:""}</h2>
        <p>${human?`${s.root?s.root+"灵根的":"任意灵根的"}持剑主人也能修习。`:"持剑主人缺少对应身体能力，需由符合条件的灵兽修习。"}${s.category==="常备"?"这是每个单位的固定动作。":"携带时占用一个自选位。"}</p>
        <div class="hint"><b>临阵要诀</b><p>${s.tip}</p></div>
      </section></article>`+
      (s.modes?subhead("一诀三式")+`<div class="grid">${list(s.modes,m=>`<div class="card skill-card"><div class="skill-name"><h3>${m.name}</h3><b class="cost">${m.cost} 灵</b></div><p>${m.effect}</p></div>`)}</div>`:"")+
      subhead("能学此招的灵兽",fits.length)+
      (fits.length?`<div class="roster">${list(fits,p=>link(url("beasts",{id:p.id}),`${character(p.root)}<b>${p.name}</b><span>${p.spec.name}族</span>`))}</div>`:`<p>现收录的六族都不具备${s.body.join("或")}能力。</p>`);
  }
  const skillPattern=new RegExp([...skills.map(s=>s.name),"布刃","发刃","夺引"].sort((a,b)=>b.length-a.length).join("|"),"g");
  function annotate(t){
    return t.replace(skillPattern,n=>link(url("skills",{id:byName.get(n)?.id||"blade"}),n,"term"));
  }
  function rules(params){
    const section=sections.find(s=>s.id===params.get("id"))||sections[0];
    return heading("rules","一人一兽，各定一招。双方同时亮招，按招式效果结算这一合。",
        link(url("rounds"),"看七合推演 →","solid"))+
      `<div class="manual"><aside aria-label="手册目录">${list(sections,(s,i)=>link(url("rules",{id:s.id}),`<small>${serial(i+1)}</small>${s.title}`,"",s===section))}</aside>
      <article class="chapter"><div class="chapter-top"><h2>${section.title}</h2>${share}</div><p class="abstract">${section.summary}</p>
      ${list(section.entries,e=>`<section><h3>${e.title}</h3><p>${annotate(e.text)}</p></section>`)}
      </article></div>`;
  }
  const numerals="一二三四五六七";
  function replay(params){
    const n=Number(params.get("n")),index=(Number.isInteger(n)&&n>=1&&n<=7?n:1)-1;
    const r=rounds[index],prev=index?rounds[index-1].state:fighters.map(f=>[f.hp,f.mp]);
    const delta=(v,v0)=>v===v0?'':`<small class="${v<v0?'loss':'gain'}">${v<v0?'':'+'}${v-v0}</small>`;
    return heading("rounds","照着一场对局，逐合看清掩护、夺引与吐纳的得失。",share)+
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
    const item=(page==="beasts"?beasts:skills).find(x=>x.id===id);
    let content;
    if(page==="skills")content=item?skillPage(item):moves(q);
    if(page==="beasts")content=item?beastPage(item):bestiary(q);
    if(page==="rules")content=rules(q);
    if(page==="rounds")content=replay(q);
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
    if(v)q.set(key,v);else q.delete(key);
    q.set("page",page);
    go("?"+q.toString(),true);
  }
  const finder=[
    ...beasts.map(p=>({name:p.name,kind:"灵兽",sub:p.key+" · "+p.style,to:url("beasts",{id:p.id}),text:[p.root+"灵根",p.spec.name+"族",p.spec.body,p.kit,p.text].join(" ")})),
    ...skills.map(s=>({name:s.name,kind:"招式",sub:(s.root?s.root+"灵根":"普通")+" · "+s.category+" · "+s.type,to:url("skills",{id:s.id}),text:[s.root?s.root+"属性":"普通技能 普通招式 不限灵根",s.body,s.tags,s.effect,s.tip].join(" ")})),
    ...sections.flatMap(s=>s.entries.map(e=>({name:e.title,kind:"斗法",sub:s.title,to:url("rules",{id:s.id}),text:e.text}))),
    ...rounds.map((r,i)=>({name:`第${numerals[i]}合`,kind:"推演",sub:"七合推演",to:url("rounds",{n:i+1}),text:r.a+r.b+r.why+r.alt}))
  ];
  function lookup(){
    const terms=query.value.trim().split(/\s+/).filter(Boolean);
    const found=finder.map(x=>({x,score:terms.reduce((sum,k)=>sum+(x.name===k?9:x.name.includes(k)?5:x.sub.includes(k)?3:1),0)}))
      .filter(({x})=>terms.every(k=>[x.name,x.kind,x.sub,x.text].some(field=>field.includes(k))))
      .sort((a,b)=>b.score-a.score);
    $("#matches").innerHTML=terms.length?`<div class="search-label">匹配 ${found.length} 条</div>`+(found.length?list(found,({x})=>link(x.to,`<small>${x.kind}</small><b>${x.name}</b><span>${x.sub}</span>`,"match")):`<p class="empty">没有找到条目，试试「掩护」或「火狼」。</p>`):
      `<div class="search-label">试试这些关键词</div><div class="chips">${list(["火狼","金鹰","悬刃诀","布刃","震","回灵","五行"],k=>`<button data-key="${k}" class="chip">${k}</button>`)}</div>`;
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
  book.addEventListener("change",e=>{if(e.target.id==="owner")filter("for",e.target.value)});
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
