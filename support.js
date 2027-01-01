window.ATLAS.skills.push(
  {
    id: "sup-transfer", name: "渡灵", category: "通用", body: [], root: "", cost: 3,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["回复"], tags: ["搭档","转灵","合末"],
    effect: "合末将自己支付的3灵转给搭档，额外加费不转入。",
    tip: "不增加队伍总灵力。搭档上限以外的部分损失。"
  },
  {
    id: "sup-rest", name: "养息", category: "通用", body: [], root: "", cost: 0,
    role: "辅助", action: "变化", type: "调息",
    fx: ["回复"], tags: ["自身","回灵","回血"],
    effect: "调息，自己回2灵，受震回1。开合灵力为0时，合末存活再回15血。",
    tip: "灵力用尽时可以兼顾回血。若急需再用重招，吐纳能回更多灵。"
  },
  {
    id: "sup-purge", name: "清息", category: "通用", body: [], root: "", cost: 0,
    role: "辅助", action: "变化", type: "调息",
    fx: ["回复"], tags: ["自身","回灵","净化"],
    effect: "调息，清自己旧灼伤并回2灵，受震仅回1灵。",
    tip: "清火不受震影响。新灼伤留到下合。"
  },
  {
    id: "sup-mend", name: "接骨", category: "通用", body: [], root: "", cost: 2,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["回复"], tags: ["搭档","回血","合末"],
    effect: "合末给仍存活的搭档回45血。",
    tip: "不能治疗自己，不能在致命伤后拉起同伴。"
  },
  {
    id: "sup-recenter", name: "归元", category: "通用", body: [], root: "", cost: 3,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["回复"], tags: ["自身","回血","凝神"],
    effect: "凝神，自己合末存活回60血，受震改回30血。",
    tip: "只治疗，不回灵。调息专用的干扰对它无效。"
  },
  {
    id: "sup-harmony", name: "和气", category: "通用", body: [], root: "", cost: 3,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["回复"], tags: ["全队","回血","合末"],
    effect: "合末仍存活的己方各回30血。",
    tip: "总量高，集中救一个低血搭档不如接骨。"
  },
  {
    id: "sup-cleanse", name: "洗尘", category: "通用", body: [], root: "", cost: 1,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["回复"], tags: ["全队","净化","回血"],
    effect: "合末扣旧火前清掉己方所有旧灼伤。每位确实被清火的存活者再回15血。",
    tip: "无旧火就空过。不能用来预防同合新火。"
  },
  {
    id: "sup-gather", name: "蓄势", category: "通用", body: [], root: "", cost: 1,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["增益","状态"], tags: ["自身","凝神","下合增伤","下合护"],
    effect: "凝神。成功则自己下合得劲和30护，受震时仅得下合30护。",
    tip: "付一合换集中爆发与安全。下合不发单攻就浪费劲。"
  },
  {
    id: "sup-relay", name: "传劲", category: "通用", body: [], root: "", cost: 1,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["增益","状态"], tags: ["搭档","下合增伤"],
    effect: "令搭档下合得劲。",
    tip: "把劲留给搭档下合的单攻。若那一招已经有同等或更高的强化，劲就会浪费。"
  },
  {
    id: "sup-focus", name: "稳心", category: "通用", body: [], root: "", cost: 1,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["增益","状态"], tags: ["自身","免震","下合护"],
    effect: "自己下合得定神，同时获下合30护。",
    tip: "单人也能预备凝神，无法补救本合已经受到的震。"
  },
  {
    id: "sup-unison", name: "同心", category: "通用", body: [], root: "", cost: 2,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["增益","状态"], tags: ["全队","合击","下合护","免震"],
    effect: "搭档在场才能用。下合若己方两记有伤单攻原目标相同，两人各得30护并免震。",
    tip: "下合与搭档约好同攻一人。两招选了不同目标，便得不到护和免震。"
  },
  {
    id: "sup-mist", name: "引雾", category: "通用", body: [], root: "", cost: 1,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["场地"], tags: ["起雾","飞弹","下合"],
    effect: "下合起雾一合，双方每发飞弹各减30伤。",
    tip: "主动花一合改变场地。水弹与火弹互射不会造雾。"
  },
  {
    id: "sup-relief", name: "应援", category: "通用", body: [], root: "", cost: 1,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["增益","状态","回复"], tags: ["搭档","掩护","回血","下合护"],
    effect: "若搭档本合替自己实际接到一击，它合末存活回30血，下合再得30护。",
    tip: "两人都交了行动。敌方若直接打接招者就不触发。"
  },
  {
    id: "sup-rally", name: "振作", category: "通用", body: [], root: "", cost: 2,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["增益","状态"], tags: ["搭档","低血","护","下合增伤"],
    effect: "搭档开合气血不高于上限的30%才可用。它立刻得45护，下合得劲。",
    tip: "需要低血门槛。护若没保住搭档，劲也会失去。"
  },
  {
    id: "sup-clear-sky", name: "辟雾", category: "体技", body: ["飞行"], root: "", cost: 1,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["增益","场地"], tags: ["散雾","飞弹","护"],
    effect: "开合有雾才可用。撤去本合雾对两边飞弹的减伤，自己另得30护。",
    tip: "本合飞弹恢复原有伤害，敌方也受益。按开合有雾触发的招式仍然有效。"
  },
  {
    id: "sup-unwind", name: "解结", category: "体技", body: ["缠绕"], root: "", cost: 1,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["增益","回复"], tags: ["单体","净化","回血","防缚"],
    effect: "选一友方。本合拦下它新中的受缚。若确实拦下，合末它存活回30血。",
    tip: "只能预防新缚，旧缚已经影响过本合选招。"
  },
  {
    id: "sup-chorus", name: "长歌", category: "体技", body: ["长鸣"], root: "", cost: 2,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["增益","状态"], tags: ["全队","凝神","免震","下合"],
    effect: "凝神。己方下合各得定神，若本合受震则只给自己。",
    tip: "能同时保两人，须提前一合准备。"
  },
  {
    id: "sup-deep-breath", name: "藏息", category: "体技", body: ["潜水"], root: "", cost: 0,
    role: "辅助", action: "变化", type: "调息",
    fx: ["回复","增益","状态"], tags: ["自身","回灵","雾","下合护"],
    effect: "调息，自己回3灵，受震仅回1灵。开合有雾，自己下合得30护。",
    tip: "拿少回1灵换雾中后续防护。没有雾就用吐纳。"
  },
  {
    id: "sup-hone", name: "磨锋", category: "体技", body: ["持刃","利爪"], root: "", cost: 1,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["增益","状态"], tags: ["自身","近身","削护"],
    effect: "自己下合的单体近身攻击接触时先削60护。",
    tip: "可配合搭档拆厚护。对方不加护或闪开时无收益。"
  },
  {
    id: "sup-first-aid", name: "妙手", category: "体技", body: ["灵巧"], root: "", cost: 1,
    role: "辅助", action: "变化", type: "辅术",
    fx: ["回复"], tags: ["搭档","转灵","回血"],
    effect: "转给搭档1灵，合末它仍存活则再回15血。",
    tip: "适合恰差1灵时填补费用。若受滞灵，多付部分不转入。"
  },
  {
    id: "sup-chase", name: "追风", category: "体技", body: ["奔袭"], root: "", cost: 1,
    role: "辅助", action: "防御", type: "护持",
    fx: ["增益","状态"], tags: ["护","搭档","顺息"],
    effect: "给搭档30护。若它本合单攻直接伤血，自己下合得顺息。",
    tip: "搭档打掉气血后，下合可用顺息省 1 灵追击。"
  },
  {
    id: "sup-shell-drum", name: "振甲", category: "体技", body: ["甲壳"], root: "", cost: 1,
    role: "辅助", action: "防御", type: "护持",
    fx: ["增益","状态","反制"], tags: ["护","近身","下合增伤"],
    effect: "自己得30护。若有近身攻击接触自己，搭档下合得劲。",
    tip: "敌人选择近身时能替搭档蓄劲。若它改用术，这次只有自己得到护。"
  }
);
