window.ATLAS.skills.push(
  {
    id: "ctl-seal", name: "封穴", category: "通用", body: [], root: "", cost: 2,
    role: "控制", action: "术法攻击", power: 35, type: "术",
    fx: ["减益","状态"], tags: ["闭脉","单体"],
    effect: "单体术。伤血使目标下合闭脉。",
    tip: "只封凝神式，不能封所有攻击或调息。"
  },
  {
    id: "ctl-echo", name: "回音禁", category: "通用", body: [], root: "", cost: 2,
    role: "控制", action: "术法攻击", power: 35, type: "术",
    fx: ["减益","状态","反制"], tags: ["禁复","单体"],
    effect: "单体术。若最终目标连续两合亮出同一自选式，接触使它下合禁复该式。",
    tip: "惩罚连续使用。不能禁吐纳，悬刃诀逐式判断。"
  },
  {
    id: "ctl-weak", name: "泄劲", category: "通用", body: [], root: "", cost: 2,
    role: "控制", action: "术法攻击", power: 45, type: "术",
    fx: ["减益","状态"], tags: ["气弱","单体"],
    effect: "单体术。伤血使目标下合气弱。",
    tip: "让对手下合少打15点直伤，最低为0。"
  },
  {
    id: "ctl-ruin", name: "碎障", category: "通用", body: [], root: "", cost: 1,
    role: "控制", action: "变化", type: "术",
    fx: ["减益","状态","反制"], tags: ["削护","露隙","单体"],
    effect: "单体术，无伤。接触先削30护，应对防御再使它下合露隙。",
    tip: "搭档可当合受益。被选者只进攻且没护时，收益为零。"
  },
  {
    id: "ctl-blade", name: "截引", category: "通用", body: [], root: "", cost: 1,
    role: "控制", action: "变化", type: "术",
    fx: ["减益","反制"], tags: ["飞刃","点名"],
    effect: "指定一名开合已有飞刃的敌人。若它未发刃，合末令仍保留的该刃消散。",
    tip: "针对器物，不改向。敌人直接发刃就可避开，须与夺引取舍。"
  },
  {
    id: "ctl-chorus", name: "震堂", category: "通用", body: [], root: "", cost: 4,
    role: "控制", action: "变化", type: "术",
    fx: ["减益"], tags: ["震","敌方全体"],
    effect: "对敌方全体施震，无伤。",
    tip: "能同时压制调息与凝神。若只有一人易受震，断诀更省。"
  },
  {
    id: "ctl-split", name: "离间", category: "通用", body: [], root: "", cost: 2,
    role: "控制", action: "变化", type: "术",
    fx: ["减益","状态","反制"], tags: ["气弱","敌方全体"],
    effect: "若两敌亮出的单攻原目标相同，使两敌下合都气弱。",
    tip: "只能削弱下合攻势，无法替本合的目标保命。"
  },
  {
    id: "ctl-tax", name: "耗神", category: "通用", body: [], root: "", cost: 1,
    role: "控制", action: "变化", type: "术",
    fx: ["增益","减益","状态","反制"], tags: ["单体","滞灵","护"],
    effect: "自己得30护。另发无伤单体术，若最终目标被命中且亮出原价大于0的自选式，令该式下合滞灵。",
    tip: "只惩罚再用同一式，不直接扣除已补回的灵。"
  },
  {
    id: "ctl-joint", name: "断援", category: "通用", body: [], root: "", cost: 2,
    role: "控制", action: "术法攻击", power: 35, type: "术",
    fx: ["减益","状态","反制"], tags: ["受缚","应对代接","单体"],
    effect: "单体术。若最终目标确实替搭档接过一招，接触令它下合受缚。",
    tip: "打断连续接招，不废掉当合已经完成的掩护。"
  },
  {
    id: "ctl-scatter", name: "散脉", category: "通用", body: [], root: "", cost: 2,
    role: "攻击", action: "术法攻击", power: 25, type: "术",
    fx: [], tags: ["敌方全体"],
    effect: "范围术，敌方各受一击。",
    tip: "两人各查自己的术防。即便一人退场，另一人承受的威力也不变。"
  },
  {
    id: "ctl-fang", name: "咬腕", category: "体技", body: ["獠牙"], root: "", cost: 2,
    role: "控制", action: "物理攻击", power: 45, type: "近身",
    fx: ["增益","减益","状态","反制"], tags: ["气弱","下合护","单体"],
    effect: "近身。若本招伤血且自己也受到直接气血伤害，对方下合气弱，自己下合得30护。",
    tip: "冒着互换伤害的风险，换取下合的保护。"
  },
  {
    id: "ctl-claw", name: "卸甲爪", category: "体技", body: ["利爪"], root: "", cost: 1,
    role: "控制", action: "物理攻击", power: 30, type: "近身",
    fx: ["减益","状态"], tags: ["露隙","单体"],
    effect: "近身，伤血留露隙。",
    tip: "先压下合防御。本合急着破护改带裂爪。"
  },
  {
    id: "ctl-chase", name: "封路", category: "体技", body: ["奔袭"], root: "", cost: 2,
    role: "控制", action: "术法攻击", power: 35, type: "术",
    fx: ["减益","状态","反制"], tags: ["受缚","克身法","单体"],
    effect: "单体术。应对身法，接触令它下合受缚。",
    tip: "错步躲不开术，斜步点中出招者就能躲过。"
  },
  {
    id: "ctl-lock", name: "缠刃", category: "体技", body: ["缠绕"], root: "", cost: 2,
    role: "控制", action: "物理攻击", power: 45, type: "近身",
    fx: ["减益","反制"], tags: ["震","削护","飞刃","单体"],
    effect: "近身。最终目标本合布刃，接触施震。若开合已持飞刃，则改为接触削30护。",
    tip: "布刃和持有互斥，不能同时得两份好处。"
  },
  {
    id: "ctl-call", name: "惊鸣", category: "体技", body: ["长鸣"], root: "", cost: 2,
    role: "控制", action: "变化", type: "术",
    fx: ["减益","反制"], tags: ["震","应对调息","敌方全体"],
    effect: "只对亮出调息的敌人施震，至多两人，无伤。",
    tip: "两名敌人同时调息时最划算。若对方准备凝神，就改用震堂。"
  },
  {
    id: "ctl-wing", name: "落羽钉", category: "体技", body: ["飞羽"], root: "", cost: 3,
    role: "控制", action: "术法攻击", power: 30, type: "术",
    fx: ["减益","状态"], tags: ["受缚","凝神","敌方全体"],
    effect: "凝神，范围术。伤血者下合受缚。受震时威力减半且不留缚。",
    tip: "两人分别查术防，只有被打掉气血的敌人才会受缚。"
  },
  {
    id: "ctl-hard", name: "叩甲", category: "体技", body: ["甲壳"], root: "", cost: 2,
    role: "攻击", action: "物理攻击", power: 45, type: "近身",
    fx: ["增益","状态","反制"], tags: ["下合护","单体"],
    effect: "近身。自己本合被单攻直接伤血，下合得45护。",
    tip: "比撞甲多15护，但须实际受伤。范围攻击不触发留护。"
  },
  {
    id: "ctl-step", name: "虚步", category: "体技", body: ["灵巧"], root: "", cost: 1,
    role: "控制", action: "变化", type: "身法",
    fx: ["减益","反制"], tags: ["削护","克护持","单体"],
    effect: "身法，点一名敌人并对它施单体干扰。最终目标亮出防御，先削60护。其他情况无效。",
    tip: "身法仍受缚限制，自身不闪避。比碎障更依赖读中。"
  },
  {
    id: "ctl-sword", name: "截脉剑", category: "体技", body: ["持刃"], root: "", cost: 3,
    role: "控制", action: "物理攻击", power: 65, type: "近身",
    fx: ["减益","状态"], tags: ["闭脉","单体"],
    effect: "近身，伤血使对方下合闭脉。",
    tip: "让搭档先削护，才有机会封住对方下合的凝神式。"
  }
);
