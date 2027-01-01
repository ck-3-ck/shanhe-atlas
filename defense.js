window.ATLAS.skills.push(
  {
    id: "def-read", name: "识招", category: "通用", body: [], root: "", cost: 1,
    role: "防御", action: "防御", type: "护持",
    fx: ["增益","反制"], tags: ["猜招","原目标","护"],
    effect: "点一敌人并猜具体单攻式。猜中给该式的原目标90护，猜错无效。",
    tip: "可从剩余灵力缩小候选。改向后护不跟人转移。"
  },
  {
    id: "def-sheathe", name: "归鞘", category: "通用", body: [], root: "", cost: 1,
    role: "防御", action: "防御", type: "护持",
    fx: ["增益"], tags: ["飞刃","单体","护"],
    effect: "须自己有飞刃。主动收掉飞刃给一名友方75护，若仅剩本合可发则给90护。",
    tip: "赶在飞刃过期前，把最后一次发刃的机会换成保护。"
  },
  {
    id: "def-slip", name: "斜步", category: "通用", body: [], root: "", cost: 1,
    role: "防御", action: "防御", type: "身法",
    fx: ["反制"], tags: ["闪避","指定敌人","自身"],
    effect: "身法，点一名敌人，避开它对自己的单体近身和单体术，包括可闪的单体术干扰。",
    tip: "只能盯一个人，不躲飞弹、飞刃和范围。"
  },
  {
    id: "def-mirror", name: "回光镜", category: "通用", body: [], root: "", cost: 2,
    role: "防御", action: "防御", type: "护持",
    fx: ["增益","反制"], tags: ["自身","反伤","护"],
    effect: "自己30护，点一敌人。它的单攻实际打掉自己多少血，就反多少，最多45点。",
    tip: "猜中重击有回报，伤害全挡则无反伤。"
  },
  {
    id: "def-flanks", name: "背靠背", category: "通用", body: [], root: "", cost: 1,
    role: "防御", action: "防御", type: "护持",
    fx: ["增益","反制"], tags: ["分头进攻","全队","护"],
    effect: "两敌各用单攻锁定一名不同的我方成员时，己方各45护。否则无效。",
    tip: "读分攻比直接合守多15护，猜错没有保底。"
  },
  {
    id: "def-unweave", name: "化诀", category: "通用", body: [], root: "", cost: 2,
    role: "防御", action: "防御", type: "护持",
    fx: ["反制"], tags: ["防术","单体","减伤"],
    effect: "选一友方。打到它的每道单体术减45伤。",
    tip: "能挡穿护术，挡不住飞弹、飞刃、近身或零伤干扰。"
  },
  {
    id: "def-relay", name: "轮守", category: "通用", body: [], root: "", cost: 1,
    role: "防御", action: "防御", type: "护持",
    fx: ["增益"], tags: ["上合","换目标","护"],
    effect: "上合己方仅一人被敌方单攻锁定，且己方两人仍在场，给另一人75护。",
    tip: "预判敌人转火，若继续打原人就浪费行动。"
  },
  {
    id: "def-yield", name: "卸重", category: "通用", body: [], root: "", cost: 2,
    role: "防御", action: "防御", type: "护持",
    fx: ["反制"], tags: ["高耗","单体","减伤"],
    effect: "选一友方。实付至少3灵的每记单攻打到它时，各减75伤。",
    tip: "对低费集火和范围招无效。满月发箭只花2灵时也无效。"
  },
  {
    id: "def-lone", name: "守孤城", category: "通用", body: [], root: "", cost: 3,
    role: "防御", action: "防御", type: "护持",
    fx: ["增益","反制"], tags: ["独战","自身","反伤","护"],
    effect: "仅搭档已退场时能用。自己90护，对每名以单攻接触自己的敌人反30伤。",
    tip: "失去协同后使用。可用范围招避反伤。"
  },
  {
    id: "def-wrap", name: "缠腕", category: "体技", body: ["缠绕"], root: "", cost: 2,
    role: "防御", action: "防御", type: "护持",
    fx: ["增益","反制"], tags: ["搭档","近身","反伤","护"],
    effect: "给搭档45护，点一敌人。它的近身攻击接触搭档时，反给它30伤。",
    tip: "猜错仍有45护，反伤只针对点名者。"
  },
  {
    id: "def-weave", name: "游蛇步", category: "体技", body: ["缠绕"], root: "", cost: 1,
    role: "防御", action: "防御", type: "身法",
    fx: [], tags: ["受缚敌人","闪避","自身"],
    effect: "身法，点一名已受缚的敌人，避开它打向自己的所有单攻。",
    tip: "须先有受缚者才能选，另一名敌人仍能打中。"
  },
  {
    id: "def-domed", name: "缩甲", category: "体技", body: ["甲壳"], root: "", cost: 2,
    role: "防御", action: "防御", type: "护持",
    fx: [], tags: ["自身","限伤","防重击"],
    effect: "自己所受每击直伤在抵护之前最多为30点。",
    tip: "擅挡单次重击。多记轻击、旧火、反伤能绕开优势。"
  },
  {
    id: "def-rattle", name: "鸣甲", category: "体技", body: ["甲壳"], root: "", cost: 2,
    role: "防御", action: "防御", type: "护持",
    fx: ["增益","反制"], tags: ["自身","集火","反伤","护"],
    effect: "自己30护。若两敌单攻都以自己为原目标，改为75护，并对每名实际单攻接触者反15伤。",
    tip: "高收益须先读中双人集火，不能靠掩护临时凑齐。"
  },
  {
    id: "def-ferry", name: "潜渡", category: "体技", body: ["潜水"], root: "", cost: 2,
    role: "防御", action: "防御", type: "身法",
    fx: [], tags: ["雾","搭档","闪避"],
    effect: "身法，开合有雾时可让搭档避开本合所有近身攻击。",
    tip: "自身受缚不能用。只渡搭档，自己会被击中。"
  },
  {
    id: "def-catch", name: "衔刃", category: "体技", body: ["獠牙"], root: "", cost: 1,
    role: "防御", action: "防御", type: "护持",
    fx: ["反制"], tags: ["飞刃","单体","反伤"],
    effect: "选一友方。每枚接触它的飞刃减60伤，发刃者受30反伤。",
    tip: "只针对飞刃。夺引已截走的刃没有接触，不能触发。"
  },
  {
    id: "def-quill", name: "拂羽", category: "体技", body: ["飞羽"], root: "", cost: 2,
    role: "防御", action: "防御", type: "护持",
    fx: ["反制"], tags: ["全队","飞弹","减伤","反伤","借雾"],
    effect: "己方受到的每发飞弹均减30伤。开合有雾时，接触的飞弹各反15伤给发招者。",
    tip: "对面换普通术就可绕过。被避开的飞弹不反伤。"
  },
  {
    id: "def-dash", name: "飞援", category: "体技", body: ["奔袭"], root: "", cost: 2,
    role: "防御", action: "防御", type: "护持",
    fx: ["反制"], tags: ["掩护","改向","反伤"],
    effect: "按掩护规则替搭档接一招，该击减15伤。接到近身攻击反45伤。受缚不能用。",
    tip: "换取反打能力，挡术不如普通掩护。"
  },
  {
    id: "def-parry", name: "挑锋", category: "体技", body: ["持刃","利爪"], root: "", cost: 1,
    role: "防御", action: "防御", type: "护持",
    fx: ["增益","状态","反制"], tags: ["自身","近身","减伤","下合增伤"],
    effect: "点一敌人。它的近身攻击接触自己时，该击减45伤，自己下合得劲。",
    tip: "反击收益推迟一合，对手能换目标或在下合守住重击。"
  },
  {
    id: "def-alarm", name: "闻诀鸣", category: "体技", body: ["长鸣"], root: "", cost: 2,
    role: "防御", action: "防御", type: "护持",
    fx: ["增益","反制"], tags: ["全队","凝神","护"],
    effect: "敌方亮出至少一道凝神式时，己方各得45护。否则无效。",
    tip: "针对预告风险，敌人若只是布刃，护也可能浪费。"
  }
);
