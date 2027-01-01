(function(){
  "use strict";
  const {skills,weapons,species}=window.ATLAS;
  const {hero,panel,impact}=window.TRAITS;
  const catalogue=[...skills,...weapons];
  const byName=new Map(catalogue.map(s=>[s.name,s]));
  const forms=s=>s.modes||[s];
  const core=skills.filter(s=>s.category==="常备").map(s=>s.name);
  const selectable=catalogue.filter(s=>!core.includes(s.name));
  const partner=i=>i^1;
  const sameTeam=(i,j)=>(i<2)===(j<2);
  const indices=[0,1,2,3];
  const guardMoves=["掩护","飞援"];
  const close=m=>m?.type==="近身";
  const area=m=>m?.tags.includes("敌方全体");
  const single=m=>!!m?.power&&!area(m);
  const focuses=m=>m?.tags.includes("凝神")&&m.name!=="闻诀鸣";
  const resting=m=>m?.type==="调息";
  const exposes=m=>focuses(m)||resting(m);
  const attacks=m=>m?.power||["断诀","碎障","耗神","虚步"].includes(m?.name);
  const locked=["受缚","闭脉","禁复"];
  const atMost=(u,percent)=>u.hp*100<=u.maxHp*percent;
  const activeForms=u=>[...u.kit,...core].flatMap(name=>forms(byName.get(name)));
  function speciesOf(unit){
    return unit.species?species.find(s=>s.id===unit.species):hero;
  }
  function canLearn(unit,s,free=false){
    if(s.weapon)return unit.weapon===s.weapon;
    if(free)return true;
    const body=unit.species?speciesOf(unit).body:
      ["灵巧",...(["长剑","重刀","镰刀"].includes(unit.weapon)?["持刃"]:[])];
    return (!s.root||unit.root===s.root)&&(!s.body.length||s.body.some(b=>body.includes(b)));
  }
  function create(config){
    const units=config.units.map((unit,i)=>{
      const base=speciesOf(unit),stats=panel(base),maxMp=unit.species?6:8;
      if(unit.kit.length!==4||new Set(unit.kit).size!==4||!unit.kit.every(n=>
        byName.has(n)&&!core.includes(n)&&canLearn(unit,byName.get(n),config.free))){
        throw new Error("每人需要四招可携带且不重复的自选招式。");
      }
      const name=(i<2?"甲":"乙")+(i%2?"·"+unit.root+base.name:"修");
      return {...unit,kit:[...unit.kit],name,stats,hp:stats[0],maxHp:stats[0],mp:maxMp,maxMp,
        flags:{},blade:null,aim:null,last:{}};
    });
    return {units,round:0,fog:false,outcome:""};
  }
  function price(u,m){
    if(!m.cost)return 0;
    const extra=u.flags.滞灵===m.name?1:0;
    const saved=u.flags.顺息&&close(m)&&single(m)?1:0;
    return Math.max(1,m.cost+extra-saved);
  }

  // 点名预测、直接干扰与攻击的目标各自独立。只有后两者能被代接。
  const allyTarget=["遮护","托舟","岩障","归鞘","化诀","卸重","衔刃","解结"];
  const pointEnemy=["引弦","夺引","警啼","识招","斜步","回光镜","缠腕","游蛇步","挑锋","听锋","回岚","截引"];
  const needsMate=["掩护","飞援","照应","定心","缠腕","潜渡","追风","归弦","渡灵","接骨","传劲","同心","应援","振作","妙手","轮守","背靠背"];
  const friendlyTeam=["整甲","合守","振翼","拂羽","闻诀鸣","和气","洗尘","长歌","同心","辟雾","引雾"];
  function choice(state,i,m){
    const {units}=state,u=units[i],p=units[partner(i)],n=m.name;
    const alive=indices.filter(k=>units[k].hp>0);
    const mates=alive.filter(k=>sameTeam(k,i)),foes=alive.filter(k=>!sameTeam(k,i));
    const cost=price(u,m);
    let targets=[],label="自身",reason="";
    if(area(m))label="敌方全体";
    else if(attacks(m)||pointEnemy.includes(n)){
      targets=foes;
      label=pointEnemy.includes(n)?"点名敌人":"攻击目标";
      if(n==="夺引")targets=foes.filter(k=>units[k].blade&&!units[k].blade.stolen);
      if(n==="截引")targets=foes.filter(k=>units[k].blade);
      if(n==="游蛇步")targets=foes.filter(k=>units[k].flags.受缚);
      if(!targets.length)reason=n==="游蛇步"?"无人受缚":"没有可选飞刃";
    }else if(allyTarget.includes(n)){targets=mates;label="友方目标"}
    else if(friendlyTeam.includes(n))label=["辟雾","引雾"].includes(n)?"场地":"己方全体";
    else if(needsMate.includes(n))label="搭档";
    if(!u.hp)reason="已退场";
    else if(cost>u.mp)reason="灵力不足";
    else if(u.flags.禁复===n)reason="禁复";
    else if(u.flags.闭脉&&focuses(m))reason="闭脉";
    else if(u.flags.受缚&&(m.type==="身法"||guardMoves.includes(n)))reason="受缚";
    else if(needsMate.includes(n)&&!p.hp)reason="搭档已退场";
    else if(n==="守孤城"&&p.hp)reason="搭档仍在场";
    else if(n==="振作"&&!atMost(p,30))reason="搭档气血高于30%";
    else if(["潜渡","辟雾"].includes(n)&&!state.fog)reason="场上无雾";
    else if(["布刃","夺引"].includes(n)&&u.blade)reason="已有飞刃";
    else if(["发刃","归鞘"].includes(n)&&!u.blade)reason="尚未布刃";
    else if(n==="发箭"&&u.aim===null)reason="需先引弦";
    return {m,cost,label,targets,reason};
  }
  function guesses(state,i,n,t){
    if(n==="识招"&&t!=null)return activeForms(state.units[t]).filter(single).map(m=>m.name);
    if(n==="听锋"||n==="夺引")return indices.filter(j=>sameTeam(i,j)&&state.units[j].hp);
    return [];
  }
  function options(state,i){
    return activeForms(state.units[i]).map(m=>choice(state,i,m));
  }
  function command(state,i,order){
    const opt=options(state,i).find(o=>o.m.name===order?.name);
    if(!opt||opt.reason)throw new Error(state.units[i].name+" · "+(opt?.reason||"请选择招式"));
    const {m,cost,targets}=opt;
    const t=targets.length===1&&order.target==null?targets[0]:order.target;
    if(targets.length&&!targets.includes(t))throw new Error("请为"+m.name+"指定目标");
    const predict=guesses(state,i,m.name,t);
    if(predict.length&&!predict.includes(order.guess))throw new Error("请填写"+m.name+"的预判");
    return {...m,i,paid:cost,original:targets.length?t:null,guess:order.guess};
  }
  const priority=(a,b)=>(b.m.power||0)-(a.m.power||0)||
    Number(b.m.tags.includes("震"))-Number(a.m.tags.includes("震"))||(a.i%2)-(b.i%2);
  function resolve(state,orders){
    if(state.outcome)throw new Error("本局已结束");
    const old=state.units,next=structuredClone(state),units=next.units,events=[];
    next.round++;
    next.fog=false;
    const live=indices.filter(i=>old[i].hp>0);
    const allies=i=>live.filter(j=>sameTeam(i,j));
    const enemies=i=>live.filter(j=>!sameTeam(i,j));
    const who=i=>old[i].name;
    const say=(phase,text)=>events.push({phase,text});
    const action=old.map((u,i)=>u.hp?command(state,i,orders[i]):null);
    const chose=(i,name)=>action[i]?.name===name;
    const either=(i,names)=>names.includes(action[i]?.name);
    const has=(i,k)=>old[i].flags[k];
    const selected=(group,predicate)=>group.filter(k=>predicate(action[k]));
    const singles=group=>selected(group,single);
    const focusTarget=group=>singles(group).length===2&&action[group[0]].original===action[group[1]].original? action[group[0]].original:null;
    const frame=old.map(u=>({shield:u.flags.护||0,fromAlly:!!u.gift,cut:0,heal:0,mp:0,
      immune:!!u.flags.定神,shaken:false,reflect:0,clean:false,preventBind:false}));
    const flag=(i,key,value=true)=>{
      if(!old[i].hp)return;
      if(locked.includes(key)&&locked.some(x=>has(i,x))){
        say("状态",`${who(i)}已有行动限制，本合免疫新的${key}。`);return;
      }
      if(key==="受缚"&&frame[i].preventBind){
        if(!frame[i].stoppedBind){
          frame[i].stoppedBind=true;frame[i].heal+=30;
          say("状态",`${who(i)}的解结拦下新缚，合末可回30血。`);
        }
        return;
      }
      units[i].flags[key]=value;
    };
    const shield=(i,n,source,delayed=false)=>{
      if(!old[i].hp||!n)return;
      if(delayed){
        const v=units[i];
        v.flags.护=(v.flags.护||0)+n;
        if(i!==source)v.gift=true;
      }else{
        frame[i].shield+=n;
        if(i!==source)frame[i].fromAlly=true;
        say("护持",`${who(source)}的${action[source].name}给${who(i)} ${n} 护。`);
      }
    };
    const reflect=(i,n,name)=>{
      if(!n)return;
      frame[i].reflect+=n;
      say("反伤",`${name}令${who(i)}受 ${n} 点反伤，绕过护。`);
    };
    const hits=[];
    for(const u of units)if(!u.hp)u.last={};
    for(const i of live){
      const m=action[i],u=units[i],prev=old[i],p=partner(i);
      u.flags={};u.gift=false;u.aim=null;
      u.last={name:m.name,single:single(m),original:m.original};
      u.blade=prev.blade?.turns>1?{turns:prev.blade.turns-1,stolen:false}:null;
      u.mp-=m.paid;
      if(chose(i,"发刃")||chose(i,"归鞘"))u.blade=null;
      const dest=m.original==null?(area(m)?" → 敌方全体":needsMate.includes(m.name)?" → "+who(p):""):" → "+who(m.original);
      const guess=m.guess==null?"":"，预判"+(typeof m.guess==="number"?who(m.guess):m.guess);
      say("亮招",`${who(i)} · ${m.name}${dest}${guess}，耗 ${m.paid} 灵${m.paid===m.cost?"":`（原价 ${m.cost}）`}。`);
      if(attacks(m)){
        for(const d of area(m)?enemies(i):[m.original])hits.push({i,m,d,original:d});
      }
    }

    // 先夺引，再按基础威力分配代接。此时所有原目标均已锁定。
    for(const hit of hits.filter(h=>h.m.name==="发刃")){
      const winners=enemies(hit.i).filter(j=>chose(j,"夺引")&&action[j].original===hit.i&&action[j].guess===hit.original);
      if(!winners.length)continue;
      const winner=winners.length===2?hit.original:winners[0];
      hit.stopped=true;
      units[winner].blade={turns:1,stolen:true};
      say("定向",`${who(winner)}夺引猜中，截获${who(hit.i)}的飞刃。仅下合能发，不可再夺。`);
    }
    for(const i of live){
      if(chose(i,"夺引")&&!units[i].blade)say("定向",who(i)+"的夺引未取得飞刃，仍消耗灵力。");
      if(!either(i,guardMoves))continue;
      const pick=hits.filter(h=>!h.stopped&&!h.assigned&&!area(h.m)&&h.original===partner(i)).sort(priority)[0];
      if(!pick){say("定向",`${who(i)}没有等到可代接的招式。`);continue}
      pick.assigned=true;
      if(pick.m.name==="拦江"){
        say("定向",`${who(i)}尝试代接拦江，枪仍刺向${who(pick.d)}，威力翻倍。`);continue;
      }
      pick.d=i;pick.covered=true;
      units[i].last.covered=pick.i;
      say("定向",`${who(i)}以${action[i].name}替${who(pick.original)}接走${who(pick.i)}的${pick.m.name}，改查接招者的防御。`);
    }
    function contact(h){
      if(h.stopped)return;
      const {m,i,d,secondary}=h,p=partner(d);
      const direct=!area(m)&&!secondary;
      const avoid=(chose(d,"错步")&&close(m))||
        (chose(d,"避锋")&&["飞弹","飞刃"].includes(m.type))||
        (chose(d,"斜步")&&action[d].original===i&&direct&&(close(m)||m.type==="术"))||
        (chose(d,"游蛇步")&&action[d].original===i&&direct&&single(m));
      if(avoid||(chose(p,"潜渡")&&close(m))){
        const k=avoid?d:p;
        units[k].last.dodged=true;
        say("定向",`${who(k)}的${action[k].name}使${who(d)}避开${who(i)}的${m.name}${secondary?"回扫":""}。`);
        return;
      }
      if(m.type==="飞弹"){
        const fan=allies(d).find(k=>chose(k,"回岚")&&action[k].original===i);
        if(fan!==undefined){
          next.fog=true;
          say("定向",`${who(fan)}用回岚拦下${m.name}，下合起雾。`);return;
        }
      }
      h.contact=true;
    }
    for(const h of hits){
      contact(h);
      if(h.contact&&h.m.name==="回镰"&&!h.secondary&&atMost(old[h.d],25)&&old[partner(h.d)].hp){
        hits.push({m:h.m,i:h.i,d:partner(h.d),original:partner(h.d),secondary:true});
      }
    }
    const landed=hits.filter(h=>h.contact);
    const connects=(i,d)=>landed.some(h=>h.i===i&&h.d===d&&!h.secondary&&single(h.m));
    const isSingle=h=>single(h.m)&&!h.secondary;
    const inMist=state.fog&&!live.some(i=>chose(i,"辟雾"));

    // 本合护与免震。原目标条件不受后来改向的影响。
    for(const i of live){
      const a=action[i],p=partner(i),t=a.original,foes=enemies(i),team=allies(i);
      const protect=(d,n)=>shield(d,n,i);
      const nextGuard=(d,n)=>shield(d,n,i,true);
      const together=focusTarget(team)!==null;
      const enemyFocus=focusTarget(foes);
      const groupHit=foes.some(k=>area(action[k])&&action[k].power);
      if(has(i,"同心")&&together){protect(i,30);frame[i].immune=true}
      switch(a.name){
        case "守势":protect(i,old[i].last.name==="守势"?15:45);break;
        case "反震壁":protect(i,45);break;
        case "警啼":
          if(action[t].tags.includes("震"))team.forEach(j=>frame[j].immune=true);
          else say("护持",`${who(i)}的警啼未猜中带震招式。`);
          break;
        case "整甲":protect(i,60);protect(p,30);break;
        case "遮护":protect(t,landed.some(h=>h.d===t&&h.m.type==="飞弹")?75:15);break;
        case "照应":protect(p,resting(action[p])?60:30);break;
        case "合守":team.forEach(k=>protect(k,30));break;
        case "定心":protect(p,15);frame[p].immune=true;break;
        case "固守":protect(i,90);break;
        case "潜身":protect(i,state.fog?75:30);break;
        case "振翼":team.forEach(k=>protect(k,groupHit?45:15));break;
        case "托舟":protect(t,45);break;
        case "岩障":protect(t,75);break;
        case "识招":
          if(single(action[t])&&chose(t,a.guess))protect(action[t].original,90);
          else say("护持",`${who(i)}未猜中单攻招式，识招落空。`);
          break;
        case "归鞘":protect(t,old[i].blade.turns===1?90:75);break;
        case "回光镜":protect(i,30);break;
        case "背靠背":
          if(singles(foes).length===2&&enemyFocus===null)team.forEach(k=>protect(k,45));
          break;
        case "轮守":{
          const last=new Set(indices.filter(k=>!sameTeam(k,i)&&old[k].last.single).map(k=>old[k].last.original));
          if(last.size===1)protect(last.has(i)?p:i,75);
          break;
        }
        case "守孤城":protect(i,90);break;
        case "缠腕":protect(p,45);break;
        case "鸣甲":protect(i,enemyFocus===i?75:30);break;
        case "闻诀鸣":if(foes.some(k=>focuses(action[k])))team.forEach(k=>protect(k,45));break;
        case "追风":protect(p,30);break;
        case "振甲":case "辟雾":case "耗神":protect(i,30);break;
        case "振作":protect(p,45);flag(p,"劲");break;
        case "解结":frame[t].preventBind=true;break;
        case "归弦":frame[p].immune=true;break;
        case "撞甲":case "散劲":nextGuard(i,30);break;
        case "护法掌":if(focuses(action[p]))nextGuard(p,45);break;
        case "和鸣":if(action[p]?.type==="飞弹")nextGuard(i,30);break;
        case "盘龙摆尾":if(groupHit)team.forEach(k=>nextGuard(k,30));break;
        case "横桥":if(enemyFocus!==null)nextGuard(enemyFocus,60);break;
      }
    }
    function shake(d,source){
      if(!exposes(action[d]))return;
      if(frame[d].immune){
        if(chose(partner(d),"归弦")&&!has(d,"定神"))flag(d,"劲");
        say("干扰",`${who(d)}免震，${source}未能干扰${action[d].name}。`);
      }else if(!frame[d].shaken){
        frame[d].shaken=true;
        say("干扰",`${source}使${who(d)}受震，${action[d].name}${action[d].power?"威力减半":resting(action[d])?"回复减少":["布刃","引弦"].includes(action[d].name)?"失败":"效果减弱"}。`);
      }
    }
    for(const h of landed){
      const {i,d,m}=h,n=m.name,b=action[d];
      if(n==="断诀"||(n==="快刺"&&focuses(b)&&b.action==="变化")||
        (n==="缠刃"&&b.name==="布刃")||(n==="截息"&&resting(b)))shake(d,n);
    }
    for(const i of live){
      const n=action[i].name,foes=enemies(i);
      if(n==="震堂"||n==="惊鸣"){
        for(const d of foes)if(n==="震堂"||resting(action[d]))shake(d,n);
      }
      if(n==="离间"&&focusTarget(foes)!==null)foes.forEach(k=>flag(k,"气弱"));
    }

    // 所有削护条件读同一份护量，再统一扣掉。穿护招不消耗护。
    for(const i of live)if(has(i,"露隙")){
      frame[i].shield=Math.max(0,frame[i].shield-30);
      say("护持",`${who(i)}受露隙影响，护减少至 ${frame[i].shield}。`);
    }
    for(const h of landed){
      const {i,d,m}=h,p=partner(i),a=action[d],other=action[p],n=m.name;
      let cut=has(i,"磨锋")&&isSingle(h)&&close(m)?60:0;
      switch(n){
        case "裂爪":cut+=30;break;
        case "破架":if(a.action==="防御")cut+=45;break;
        case "掀帘爪":if(frame[d].fromAlly)cut+=30;break;
        case "缠刃":if(old[d].blade)cut+=30;break;
        case "开碑":if(frame[d].shield>=60)cut+=60;break;
        case "分进":if(single(other)&&other.original!==m.original)cut+=30;break;
        case "裂阵":cut+=15;break;
        case "碎障":cut+=30;if(a.action==="防御")flag(d,"露隙");break;
        case "虚步":if(a.action==="防御")cut+=60;break;
        case "耗神":if(a.cost>0&&!core.includes(a.name))flag(d,"滞灵",a.name);break;
        case "回音禁":if(!core.includes(a.name)&&old[d].last.name===a.name)flag(d,"禁复",a.name);break;
        case "锁舟":flag(d,"受缚");break;
        case "断援":if(units[d].last.covered!=null)flag(d,"受缚");break;
        case "封路":if(a.type==="身法")flag(d,"受缚");break;
      }
      frame[d].cut+=cut;
    }
    for(const i of live){
      const f=frame[i];
      if(f.cut){
        const amount=Math.min(f.shield,f.cut);
        f.shield-=amount;
        say("护持",`${who(i)}被削去 ${amount} 护，余 ${f.shield} 护。`);
      }
    }
    function multiplier(h){
      const {i,d,m}=h,p=partner(i),a=action[d],prev=old[i].last;
      switch(m.name){
        case "截路":return units[d].last.covered!=null?2:1;
        case "俯冲":return resting(a)?2:1;
        case "趁隙":return a.action==="变化"?1.5:1;
        case "孤注":return old[p].hp===0?1.5:1;
        case "夹攻":return connects(p,d)?1.5:1;
        case "背水":return atMost(old[i],30)?1.5:1;
        case "盘身":return has(d,"受缚")?2:1;
        case "借力打力":return a.paid>=3?1.5:1;
        case "还招":return prev.covered===d?1.5:1;
        case "循迹扑杀":return old[p].last.hurt===d?1.5:1;
        case "掠背":return focusTarget(enemies(i))===p?1.5:1;
        case "锁喉":return atMost(old[d],25)?2:1;
        case "拦江":return h.assigned?2:1;
        case "回镰":return atMost(old[d],25)?1.5:1;
        case "回敬":return old[d].last.hurt===i?1.5:1;
        case "听风辨位":return state.fog?1.5:1;
        case "问刃":return old[d].blade&&a.name!=="发刃"?1.5:1;
        case "尽倾":return units[i].mp===0?1.5:1;
        case "殃及池鱼":return old[partner(d)].hp&&has(partner(d),"灼伤")?1.5:1;
        case "万流归一":return enemies(i).length===1?2:1;
        case "燕双飞":return prev.single&&prev.original!==m.original?1.5:1;
        case "捉影":return a.type==="身法"?1.5:1;
        case "袖里针":return prev.dodged?2:1;
        case "落羽纷飞":return a.type==="飞弹"?2:1;
        case "发箭":return old[i].aim===d?1.5:1;
        default:return 1;
      }
    }
    // 同合击中互不取消。排序只决定哪一击用掉护。
    const damageHits=landed.filter(h=>h.m.power).sort(priority);
    for(const h of damageHits){
      const {i,d,m}=h,n=m.name,def=frame[d];
      const weak=frame[i].shaken&&focuses(m);
      const strength=isSingle(h)&&has(i,"劲")?1.5:1;
      const ratio=h.secondary||weak?0.5:Math.max(strength,multiplier(h));
      const power=m.power*ratio;
      const {raw,attack,defense}=impact(old[i].stats,old[d].stats,m.action,power);
      const cuts=[];
      const reduce=(name,amount)=>cuts.push({name,amount});
      if(has(i,"气弱"))reduce("气弱",15);
      if(inMist&&m.type==="飞弹")reduce("雾",30);
      if(h.covered){
        reduce(action[d].name,chose(d,"掩护")?30:15);
        if(old[d].stats[5]-old[i].stats[5]>=30)reduce("身法",15);
        if(chose(d,"飞援")&&close(m))reflect(i,45,"飞援");
      }
      for(const k of allies(d)){
        const r=action[k],right=r.original===d,marked=r.original===i;
        switch(r.name){
          case "化诀":if(right&&isSingle(h)&&m.type==="术")reduce(r.name,45);break;
          case "卸重":if(right&&isSingle(h)&&m.paid>=3)reduce(r.name,75);break;
          case "衔刃":
            if(right&&m.type==="飞刃"){reduce(r.name,60);reflect(i,30,r.name)}
            break;
          case "拂羽":
            if(m.type==="飞弹"){reduce(r.name,30);if(state.fog)reflect(i,15,r.name)}
            break;
          case "挑锋":
            if(k===d&&marked&&close(m)){reduce(r.name,45);flag(d,"劲")}
            break;
          case "听锋":
            if(marked&&close(m)&&isSingle(h)&&r.guess===h.original&&r.guess===d){
              reduce(r.name,60);reflect(i,30,r.name);
            }
            break;
          case "缠腕":if(k!==d&&marked&&close(m))reflect(i,30,r.name);break;
          case "反震壁":
            if(k===d&&close(m))reflect(i,30,r.name);
            break;
          case "守孤城":if(k===d&&isSingle(h))reflect(i,30,r.name);break;
          case "鸣甲":if(k===d&&isSingle(h)&&focusTarget(enemies(d))===d)reflect(i,15,r.name);break;
          case "振甲":if(k===d&&close(m))flag(partner(d),"劲");break;
        }
      }
      let damage=Math.max(0,raw-cuts.reduce((sum,x)=>sum+x.amount,0));
      if(chose(d,"缩甲")&&damage>30){reduce("缩甲",damage-30);damage=30}
      const pierce=n==="穿甲锥"||(n==="暗涌"&&state.fog);
      const absorbed=pierce?0:Math.min(damage,def.shield);
      def.shield-=absorbed;
      h.loss=Math.min(units[d].hp,damage-absorbed);
      units[d].hp-=h.loss;
      if(h.loss&&isSingle(h)){
        units[i].last.hurt=d;
        if(chose(d,"回光镜")&&action[d].original===i)reflect(i,Math.min(45,h.loss),"回光镜");
      }
      const typed=m.action==="物理攻击"?"物":"术";
      const mod=ratio===1?"":`（${m.power} × ${ratio}）`;
      const extra=cuts.map(x=>`${x.name} −${x.amount}`);
      if(absorbed)extra.push(`护 −${absorbed}`);
      if(pierce)extra.push("穿护");
      if(damage-absorbed>h.loss)extra.push("按剩余气血封顶");
      say("伤害",`${who(i)}的${n}${h.secondary?"回扫":""} → ${who(d)}，扣 ${h.loss} 血。威力 ${power}${mod} × ${typed}攻 ${attack} ÷ ${typed}防 ${defense} ≈ ${raw}${extra.length?"，"+extra.join("，"):""}。`);
    }
    const hurt=(d,test=()=>true)=>damageHits.some(h=>h.d===d&&h.loss&&test(h));
    for(const h of damageHits){
      if(!h.loss)continue;
      const {i,d,m}=h;
      switch(m.name){
        case "绞缚":case "缠足藤":flag(d,"受缚");break;
        case "落羽钉":if(!frame[i].shaken)flag(d,"受缚");break;
        case "衔焰牙":case "燃印":flag(d,"灼伤");break;
        case "卸甲爪":flag(d,"露隙");break;
        case "截脉剑":case "封穴":flag(d,"闭脉");break;
        case "泄劲":flag(d,"气弱");break;
        case "咬腕":if(hurt(i)){flag(d,"气弱");shield(i,30,i,true)}break;
      }
    }
    for(const i of live){
      const a=action[i],u=units[i],p=partner(i),t=a.original,f=frame[i],team=allies(i);
      const later=(d,n)=>shield(d,n,i,true);
      switch(a.name){
        case "缠斗":if(hurt(i,h=>close(h.m)))later(i,60);break;
        case "叩甲":if(hurt(i,isSingle))later(i,45);break;
        case "追风":if(units[p].last.hurt!=null)flag(i,"顺息");break;
        case "布刃":if(!f.shaken)u.blade={turns:2,stolen:false};break;
        case "引弦":if(!f.shaken)u.aim=t;break;
        case "截引":
          if(!chose(t,"发刃")&&units[t].blade){
            units[t].blade=null;say("合末",`${who(i)}截引成功，${who(t)}原有的飞刃消散。`);
          }
          break;
        case "吐纳":f.mp+=f.shaken?2:4;break;
        case "渡灵":frame[p].mp+=3;break;
        case "养息":
          f.mp+=f.shaken?1:2;if(!old[i].mp)f.heal+=15;break;
        case "清息":f.clean=true;f.mp+=f.shaken?1:2;break;
        case "接骨":frame[p].heal+=45;break;
        case "归元":f.heal+=f.shaken?30:60;break;
        case "和气":team.forEach(k=>frame[k].heal+=30);break;
        case "洗尘":
          for(const k of team)if(has(k,"灼伤")&&!frame[k].washed){
            frame[k].clean=true;frame[k].washed=true;frame[k].heal+=15;
          }
          break;
        case "蓄势":later(i,30);if(!f.shaken)flag(i,"劲");break;
        case "传劲":flag(p,"劲");break;
        case "稳心":later(i,30);flag(i,"定神");break;
        case "同心":team.forEach(k=>flag(k,"同心"));break;
        case "引雾":next.fog=true;break;
        case "应援":
          if(units[p].last.covered!=null){frame[p].heal+=30;later(p,30)}
          break;
        case "长歌":(f.shaken?[i]:team).forEach(k=>flag(k,"定神"));break;
        case "藏息":f.mp+=f.shaken?1:3;if(state.fog)later(i,30);break;
        case "磨锋":flag(i,"磨锋");break;
        case "妙手":frame[p].mp+=1;frame[p].heal+=15;break;
      }
    }

    // 反伤、旧灼伤、回复依次结清。新状态不影响本合已锁定的指令。
    for(const i of live){
      const u=units[i],f=frame[i];
      u.hp=Math.max(0,u.hp-f.reflect);
      if(has(i,"灼伤")&&u.hp){
        const lost=f.clean?0:Math.min(30,u.hp);
        u.hp-=lost;say("合末",`${who(i)}${f.clean?"清除旧灼伤":`旧灼伤扣 ${lost} 血`}。`);
      }
      if(!u.hp){
        u.blade=null;u.aim=null;u.flags={};
        say("合末",`${who(i)}气血归零，${i%2?"灵兽退场":"主人倒下"}。`);
        continue;
      }
      if(f.heal||f.mp){
        const hp=Math.min(u.maxHp-u.hp,f.heal),mp=Math.min(u.maxMp-u.mp,f.mp);
        u.hp+=hp;u.mp+=mp;
        const gains=[f.heal?`回 ${hp} 血`:"",f.mp?`回 ${mp} 灵`:""].filter(Boolean).join("，");
        say("合末",`${who(i)}${gains}${hp<f.heal||mp<f.mp?"（已达上限）":""}。`);
      }
      const notes=states(next,i);
      if(notes.length)say("状态",`${who(i)}下合 · ${notes.join("、")}。`);
    }
    if(state.fog||next.fog)say("场地",next.fog?"下一合有雾，每发飞弹减30伤。":"下合雾散。");
    const a=units[0].hp,b=units[2].hp;
    next.outcome=!a&&!b?"双方主人同时倒下，平局":!a?"乙方获胜":!b?"甲方获胜":next.round>=12?"十二合已满，未分胜负":"";
    if(next.outcome)say("合末",next.outcome+"。");
    return {state:next,events};
  }
  function states(state,i){
    const u=state.units[i];
    const notes=Object.entries(u.flags).map(([k,v])=>k==="护"?v+" 护":v===true?k:`${k}·${v}`);
    if(u.blade)notes.push(`${u.blade.stolen?"夺得飞刃":"飞刃"} ${u.blade.turns} 合`);
    if(u.aim!=null)notes.push("瞄准"+state.units[u.aim].name);
    return notes;
  }
  window.COMBAT={byName,forms,core,selectable,speciesOf,canLearn,create,options,guesses,resolve,states};
})();
