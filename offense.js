window.ATLAS.skills.push(
  {
    id: "atk-split", name: "分进", category: "通用", body: [], root: "", cost: 2,
    role: "攻击", action: "术法攻击", power: 45, type: "术",
    fx: ["减益"], tags: ["单体","分攻","削护"],
    effect: "单体术。己方两记单攻原目标不同，本招接触先削30护。",
    tip: "亮招时和搭档分头进攻。即使对方掩护让两招落在同一人身上，仍可削护。"
  },
  {
    id: "atk-listen", name: "听风辨位", category: "通用", body: [], root: "", cost: 3,
    role: "攻击", action: "术法攻击", power: 30, type: "术",
    fx: [], tags: ["敌方全体","借雾"],
    effect: "范围术。开合有雾，威力提高50%。",
    tip: "平时可用，有雾更强。不自行造雾。"
  },
  {
    id: "atk-bluff", name: "问刃", category: "通用", body: [], root: "", cost: 2,
    role: "攻击", action: "术法攻击", power: 50, type: "术",
    fx: ["反制"], tags: ["单体","飞刃在场","识虚招"],
    effect: "单体术。最终目标开合持有飞刃却未亮出发刃，威力提高50%。",
    tip: "这里仅指悬刃诀的飞刃，与持刃身体能力无关。"
  },
  {
    id: "atk-escort", name: "护法掌", category: "通用", body: [], root: "", cost: 2,
    role: "攻击", action: "物理攻击", power: 30, type: "近身",
    fx: ["增益","状态"], tags: ["下合护","搭档凝神","单体"],
    effect: "近身。搭档亮出凝神式，它下合得45护。",
    tip: "掌击落空也给护。当合要抗干扰可用定心。"
  },
  {
    id: "atk-unseal", name: "裂阵", category: "通用", body: [], root: "", cost: 3,
    role: "攻击", action: "术法攻击", power: 30, type: "术",
    fx: ["减益"], tags: ["敌方全体","削护"],
    effect: "范围术，接触先各削15护。",
    tip: "克制均匀铺护，对单一厚护不如裂爪。"
  },
  {
    id: "atk-borrow", name: "借力打力", category: "通用", body: [], root: "", cost: 2,
    role: "攻击", action: "物理攻击", power: 50, type: "近身",
    fx: ["反制"], tags: ["单体","克高耗"],
    effect: "近身。最终目标本合实付至少3灵，威力提高50%。",
    tip: "折扣后的实际支出才算。猜高费招须先看对方余灵。"
  },
  {
    id: "atk-empty", name: "尽倾", category: "通用", body: [], root: "", cost: 3,
    role: "攻击", action: "术法攻击", power: 60, type: "术",
    fx: [], tags: ["单体","耗尽灵力"],
    effect: "单体术。付完本招后恰好0灵，威力提高50%。",
    tip: "对手看得见灵力，能提前准备卸重。转灵稍后到账。"
  },
  {
    id: "atk-repay", name: "还招", category: "通用", body: [], root: "", cost: 2,
    role: "攻击", action: "物理攻击", power: 50, type: "近身",
    fx: [], tags: ["单体","上合掩护"],
    effect: "近身。上合自己替搭档接过最终目标打来的一击，威力提高50%。",
    tip: "挡完没掉血也能还招，敌方改派另一人拦截能拆。"
  },
  {
    id: "atk-neighbor", name: "殃及池鱼", category: "通用", body: [], root: "", cost: 2,
    role: "攻击", action: "术法攻击", power: 50, type: "术",
    fx: [], tags: ["单体","借灼伤","转攻"],
    effect: "单体术。最终目标的搭档开合有灼伤，威力提高50%。",
    tip: "让对方难以只护着火者。开合已记下旧火，洗尘只免后续灼伤。"
  },
  {
    id: "atk-converge", name: "万流归一", category: "通用", body: [], root: "", cost: 4,
    role: "攻击", action: "术法攻击", power: 45, type: "术",
    fx: [], tags: ["敌方全体","残局"],
    effect: "范围术。开合仅余一敌，威力翻倍，仍按范围结算。",
    tip: "不用单攻强化。对方有两人在场时不能指定把伤害集中。"
  },
  {
    id: "atk-switch", name: "燕双飞", category: "通用", body: [], root: "", cost: 1,
    role: "攻击", action: "术法攻击", power: 30, type: "术",
    fx: [], tags: ["单体","上合目标","换手"],
    effect: "单体术。上合自己也选单攻且两合原目标不同，威力提高50%。",
    tip: "对手只剩一人就不能轮换目标。"
  },
  {
    id: "atk-shadow", name: "捉影", category: "通用", body: [], root: "", cost: 2,
    role: "攻击", action: "术法攻击", power: 50, type: "术",
    fx: ["反制"], tags: ["单体","克身法"],
    effect: "单体术。应对身法，威力提高50%。",
    tip: "术能越过错步，若被斜步避开，整击失效。"
  },
  {
    id: "atk-sweep", name: "横扫千军", category: "体技", body: ["持刃"], root: "", cost: 3,
    role: "攻击", action: "物理攻击", power: 40, type: "近身",
    fx: [], tags: ["敌方全体","不可掩护"],
    effect: "近身范围，敌方各受一击。",
    tip: "免凝神，但每人分别判断错步和反伤。单挑效益低。"
  },
  {
    id: "atk-hunt", name: "循迹扑杀", category: "体技", body: ["奔袭"], root: "", cost: 2,
    role: "攻击", action: "物理攻击", power: 50, type: "近身",
    fx: [], tags: ["单体","搭档追击"],
    effect: "近身。搭档上合用单攻直接伤到最终目标，威力提高50%。",
    tip: "与追风分工。上合是谁被打穿，就追谁。改向可能拆掉加伤。"
  },
  {
    id: "atk-wrestle", name: "缠斗", category: "体技", body: ["缠绕"], root: "", cost: 2,
    role: "攻击", action: "物理攻击", power: 30, type: "近身",
    fx: ["增益","状态","反制"], tags: ["下合护","单体"],
    effect: "近身。自己本合被近身攻击直接伤血，下合得60护。",
    tip: "双方先受伤。下合可以利用这份护换气。"
  },
  {
    id: "atk-sleeve", name: "袖里针", category: "体技", body: ["灵巧"], root: "", cost: 1,
    role: "攻击", action: "术法攻击", power: 30, type: "术",
    fx: [], tags: ["单体","上合闪避"],
    effect: "单体术。上合自己用身法实际避开至少一击，威力翻倍。",
    tip: "潜身只给护，不算闪避。需先成功读中一次。"
  },
  {
    id: "atk-quills", name: "落羽纷飞", category: "体技", body: ["飞羽"], root: "", cost: 2,
    role: "攻击", action: "术法攻击", power: 20, type: "术",
    fx: ["反制"], tags: ["敌方全体","克飞弹"],
    effect: "范围术。逐人判断，对亮出飞弹者威力翻倍。",
    tip: "看飞弹这一出招方式，与灵根无关。"
  },
  {
    id: "atk-swoop", name: "掠背", category: "体技", body: ["飞行"], root: "", cost: 3,
    role: "攻击", action: "物理攻击", power: 60, type: "近身",
    fx: ["反制"], tags: ["单体","克集火"],
    effect: "近身。敌方两记单攻原目标都是搭档，威力提高50%。",
    tip: "可以报复集火，不能替搭档挡伤。"
  },
  {
    id: "atk-echo", name: "和鸣", category: "体技", body: ["长鸣"], root: "", cost: 2,
    role: "攻击", action: "术法攻击", power: 45, type: "术",
    fx: ["增益","状态"], tags: ["下合护","搭档飞弹","单体"],
    effect: "单体术。搭档亮出飞弹，自己下合得30护。",
    tip: "飞弹后来被挡下也可留护。"
  },
  {
    id: "atk-undertow", name: "暗涌", category: "体技", body: ["潜水"], root: "", cost: 2,
    role: "攻击", action: "术法攻击", power: 45, type: "术",
    fx: [], tags: ["单体","借雾","穿护"],
    effect: "单体术。开合有雾则穿护。",
    tip: "雾中可以穿护，仍会被掩护和化诀减伤。"
  },
  {
    id: "atk-mountain", name: "沉山撞", category: "体技", body: ["甲壳"], root: "", cost: 4,
    role: "攻击", action: "物理攻击", power: 100, type: "近身",
    fx: [], tags: ["凝神","单体"],
    effect: "近身，凝神。受震时威力减半。",
    tip: "重击需要凝神，搭档用定心可以保住威力。"
  },
  {
    id: "atk-finish", name: "锁喉", category: "体技", body: ["獠牙"], root: "", cost: 1,
    role: "攻击", action: "物理攻击", power: 30, type: "近身",
    fx: [], tags: ["单体","追残"],
    effect: "近身。最终目标开合气血不高于上限的25%，威力翻倍。",
    tip: "撕咬打健康目标更强。临时改向能救低血者。"
  },
  {
    id: "atk-lift", name: "掀帘爪", category: "体技", body: ["利爪"], root: "", cost: 1,
    role: "攻击", action: "物理攻击", power: 30, type: "近身",
    fx: ["减益","反制"], tags: ["削护","单体","拆援护"],
    effect: "近身。目标本合从搭档获得护，接触先削30护。",
    tip: "针对代为加护，不克自己给自己的护。"
  },
  {
    id: "atk-coil", name: "盘龙摆尾", category: "体技", body: ["缠绕"], root: "", cost: 3,
    role: "攻击", action: "物理攻击", power: 45, type: "近身",
    fx: ["增益","状态","反制"], tags: ["下合护","应对范围","单体"],
    effect: "近身单体。若敌方亮出范围攻击，己方下合各得30护。",
    tip: "多道范围攻击也只触发一次。"
  }
);
