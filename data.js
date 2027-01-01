window.ATLAS = {
  roots: ["金", "木", "水", "火", "土"],
  species: [
    // 同族共享基础值。依次为气血、物攻、物防、术攻、术防、身法。
    {
      id: "wolf", name: "狼", place: "雪山牧场", style: "群猎追击",
      body: ["獠牙","利爪","奔袭"], base: [80,100,75,65,65,95],
      note: "群狼绕着雪线行进，前狼一停，后狼便循着同一串足印追上来。",
      summary: "快刺能打断布刃，裂爪可替搭档开路。若对手常替同伴挡招，截路正好能抓住这一步。"
    },
    {
      id: "rhino", name: "负碑犀", place: "雪山牧场", style: "重甲冲阵",
      body: ["甲壳","奔袭"], base: [115,105,130,40,65,35],
      note: "背甲一层层长出平直的石棱。牧人把走失牲畜的记号刻在上面，托它带过山口。"
    },
    {
      id: "lion", name: "雪鬃狮", place: "雪山牧场", style: "啸阵强攻",
      body: ["獠牙","长鸣","奔袭"], base: [100,120,75,70,60,75],
      note: "吼声传过雪谷，鬃毛会沿着回声的方向竖起。它凭此找出藏在雪坡后的同伴。"
    },
    {
      id: "deer", name: "叩角鹿", place: "雪山牧场", style: "鸣角护法",
      body: ["奔袭","灵巧","长鸣"], base: [75,55,65,90,105,95],
      note: "两角一长一短，低头轻叩便能发出一高一低两种音调，替人稳住吐纳的节律。"
    },
    {
      id: "bear", name: "擂山熊", place: "雪山牧场", style: "迎击反震",
      body: ["利爪","獠牙","甲壳"], base: [120,115,95,45,75,40],
      note: "冬眠前用松脂把碎岩粘上肩背。醒来第一件事，便是敲掉整冬没响过的哑石。"
    },
    {
      id: "steed", name: "逐云驹", place: "雪山牧场", style: "飞援游击",
      body: ["奔袭","飞行"], base: [75,85,55,75,65,130],
      note: "蹄下生着四撮细长的绒翅，在断崖间借风换步，常比自己的铃声先到一步。"
    },
    {
      id: "eagle", name: "鹰", place: "青崖山", style: "俯冲破护",
      body: ["飞行","飞羽","利爪"], base: [70,110,65,80,55,110],
      note: "剑馆在崖外悬着几排旧铜钱。山鹰自高处折身而下，爪尖能单取其中一枚。",
      summary: "俯冲适合追击正在吐纳的敌人，裂爪适合打破守势。金灵根的鹰还能布下千羽剑阵。"
    },
    {
      id: "ape", name: "拾剑猿", place: "青崖山", style: "挥刃抢攻",
      body: ["持刃","灵巧","奔袭"], base: [85,115,85,50,60,100],
      note: "专捡剑馆扔下山的断剑，折一根藤条缠好剑柄。每见新剑招，先拿松果试一遍。"
    },
    {
      id: "crane", name: "衔剑鹤", place: "青崖山", style: "剑羽双修",
      body: ["飞行","飞羽","持刃"], base: [70,90,60,110,80,95],
      note: "过崖时衔一柄细剑，落地后单足驭剑。剑锋划出的弧线正好容得下整片翅膀。"
    },
    {
      id: "civet", name: "绳尾狸", place: "青崖山", style: "缚身巧攻",
      body: ["利爪","缠绕","灵巧"], base: [70,80,60,85,70,115],
      note: "尾梢可打七种活结。常在两棵老松间牵起细索，任同伴踩着尾巴过涧。"
    },
    {
      id: "mantis", name: "折竹螳", place: "青崖山", style: "薄甲重刃",
      body: ["持刃","利爪","飞行"], base: [55,140,70,45,50,120],
      note: "两柄竹叶似的臂刀一合，断竹还立在原地。等风一吹，整片竹林才向两侧倒去。"
    },
    {
      id: "bat", name: "鸣磬蝠", place: "青崖山", style: "回声扰敌",
      body: ["长鸣","飞行","獠牙"], base: [65,60,50,115,80,105],
      note: "山洞深处每块石笋都有自己的音高。它倒挂在洞口，听哪一声回响先断，便知道有人来了。"
    },
    {
      id: "goose", name: "雁", place: "归雁泽", style: "雁阵护持",
      body: ["飞行","飞羽","长鸣"], base: [85,55,65,85,115,75],
      note: "领雁每隔一段便换一声长鸣。雾再浓，落在最后的幼雁也能听出雁阵转向。",
      summary: "警啼能稳住搭档的气息，护住关键的一次施法。看准对方吐纳的时机，也可以转身俯冲。"
    },
    {
      id: "snake", name: "蛇", place: "归雁泽", style: "缠身封路",
      body: ["獠牙","缠绕"], base: [70,85,75,90,95,65],
      note: "春潮一到便把蜕下的蛇衣挂在旧水标上。渔人看它挂得多高，便知道哪处芦滩已经没顶。",
      summary: "绞缚打穿防护后，敌人下一合无法掩护或用身法。趁这段空当，搭档可以放心追击原定目标。"
    },
    {
      id: "spider", name: "潜藕蛛", place: "归雁泽", style: "织网控场",
      body: ["缠绕","潜水","灵巧"], base: [60,55,65,105,95,85],
      note: "用中空的藕丝在水下结网，网眼里藏满小气泡。谁踩断一根丝，整片荷塘都会冒泡。"
    },
    {
      id: "croc", name: "叠浪鳄", place: "归雁泽", style: "伏水扑咬",
      body: ["獠牙","潜水","甲壳"], base: [100,125,110,45,60,45],
      note: "背鳞露出水面时像几道相叠的浪纹。等最后一道浪忽然停下，它已经咬住了目标。"
    },
    {
      id: "toad", name: "荷鼓蟾", place: "归雁泽", style: "护法解缚",
      body: ["长鸣","潜水","缠绕"], base: [110,50,60,95,110,40],
      note: "坐在残荷上用喉囊打更，长舌能卷回漂远的莲蓬。入夜后跟着鼓声就能找到浅滩。"
    },
    {
      id: "skimmer", name: "识雨蜓", place: "归雁泽", style: "疾行拆招",
      body: ["飞行","灵巧"], base: [50,60,50,105,65,140],
      note: "四翼能各自停转，暴雨里也能悬在原地。第一滴雨落下前，它已把翅尖朝向来风。"
    },
    {
      id: "turtle", name: "龟", place: "芦花渡", style: "甲阵持久",
      body: ["甲壳","潜水"], base: [95,65,135,55,100,35],
      note: "渡船靠岸前总能看见几片圆甲浮在水边。龟群会排成一列，替水浅时的跳板垫脚。",
      summary: "整甲能护住自己和搭档，撞甲能边攻边守。若开合有雾，潜身能给自己更多护。"
    },
    {
      id: "otter", name: "织波獭", place: "芦花渡", style: "水下救援",
      body: ["灵巧","潜水","利爪"], base: [80,90,75,75,70,90],
      note: "前爪灵活，能把断渔网织回原样。遇人落水，它会先把网绳送到那人手里。"
    },
    {
      id: "clam", name: "照潮蚌", place: "芦花渡", style: "纳音御术",
      body: ["潜水","甲壳","长鸣"], base: [80,40,105,95,135,25],
      note: "合壳时留一线缝隙，潮声灌进去，再从壳背的七个小孔漏出来，能把乱气引向河心。"
    },
    {
      id: "ray", name: "舞绡鳐", place: "芦花渡", style: "雾中牵制",
      body: ["潜水","飞行","缠绕"], base: [80,55,65,115,95,80],
      note: "翼缘薄如绡纱，掠水时长尾拖着一线雾。过往船只常把它当成谁家落水的风筝。"
    },
    {
      id: "eel", name: "摆渡鳗", place: "芦花渡", style: "锁身潜袭",
      body: ["潜水","缠绕","獠牙"], base: [90,95,55,90,65,85],
      note: "夜里盘住两船间的缆绳，帮行人踏绳过水。若有人拔刀，它会先松开离刀最近的那一圈。"
    },
    {
      id: "gull", name: "打浪鸥", place: "芦花渡", style: "俯潜换位",
      body: ["飞行","飞羽","潜水"], base: [65,75,60,95,85,100],
      note: "擅长用一侧翅尖拍水，将水珠甩在另一侧飞羽上。潜下去时，水面连个旋涡也不留。"
    },
    {
      id: "fox", name: "狐", place: "白鹭城", style: "身法惑敌",
      body: ["獠牙","利爪","灵巧"], base: [65,70,55,110,75,105],
      note: "夜市的狐狸喜欢往人影里藏尾巴。一盏灯照出三条尾影时，它往往已绕到你身后。",
      summary: "能以错步避开近身围攻，也能用快刺干扰对手布刃。面对飞弹和术，仍得另备防守手段。"
    },
    {
      id: "moth", name: "引灯蛾", place: "白鹭城", style: "术法牵制",
      body: ["飞行","灵巧","缠绕"], base: [55,40,50,130,105,85],
      note: "翅纹能存住一夜的灯光，吐出的亮丝能替人引路。破晓前，城门下常留着几道发光的小径。"
    },
    {
      id: "cat", name: "走瓦猫", place: "白鹭城", style: "追击闪避",
      body: ["奔袭","灵巧","利爪"], base: [60,100,60,65,65,125],
      note: "走过一排旧瓦，只有最后一片会响。白鹭城的更夫常听见瓦响，却从没见它回头。"
    },
    {
      id: "finch", name: "绣翎雀", place: "白鹭城", style: "飞针游斗",
      body: ["飞行","飞羽","灵巧"], base: [55,65,50,100,80,125],
      note: "把绣坊窗外的碎线编进羽梢，抖翅时能抽出一根彩线。越是繁杂的花样，越合它的心意。"
    },
    {
      id: "mouse", name: "砚甲鼠", place: "白鹭城", style: "甲盾巧守",
      body: ["灵巧","甲壳","獠牙"], base: [75,70,110,55,95,65],
      note: "脊甲天生凹下一方小池，专收屋檐滴下的雨水。书铺里养一只，清晨便有了研墨的水。"
    },
    {
      id: "marten", name: "裁纸貂", place: "白鹭城", style: "贴身破法",
      body: ["灵巧","持刃","獠牙"], base: [65,105,55,90,65,100],
      note: "叼一片薄刃穿过长街，能在一张窗纸上裁出完整的花枝。临敌时最爱挑对方护腕的线头。"
    },
    {
      id: "ox", name: "卷闸牛", place: "分潮堰", style: "厚血护阵",
      body: ["奔袭","长鸣","甲壳"], base: [130,95,100,45,85,40],
      note: "双角沿着闸轮的弧度弯曲，颈甲能托住整根闸梁。开闸前的一声低吼，隔河都能听清。"
    },
    {
      id: "crab", name: "把关蟹", place: "分潮堰", style: "钳刃反击",
      body: ["甲壳","持刃","潜水"], base: [75,115,125,65,55,40],
      note: "一钳宽如盾，一钳薄如刀。水闸缝里卡了树枝，它总能一边撑住铁栅，一边把枝条剪断。"
    },
    {
      id: "wyrm", name: "盘柱蛟", place: "分潮堰", style: "吟啸控阵",
      body: ["飞行","缠绕","长鸣"], base: [85,85,75,125,90,60],
      note: "绕柱而眠时，长须随着闸水一涨一落。若有暗流倒灌，先响起的是柱心传来的低吟。"
    },
    {
      id: "hound", name: "巡堤犬", place: "分潮堰", style: "协防追踪",
      body: ["獠牙","奔袭","潜水"], base: [90,90,75,60,90,80],
      note: "汛期沿堤巡夜，能从石缝里嗅出新渗的河水。碰见险处便潜下去，把漏水的草绳叼回来。"
    },
    {
      id: "armadillo", name: "裂石犰", place: "分潮堰", style: "破甲接应",
      body: ["甲壳","利爪","奔袭"], base: [80,100,120,40,60,80],
      note: "把身子蜷成一轮石碾，借斜坡滚下去。起身时双爪正好扣进石缝，能掀起整块青砖。"
    },
    {
      id: "kun", name: "驮钟鲲", place: "分潮堰", style: "厚血御术",
      body: ["潜水","飞行","长鸣"], base: [135,45,65,105,130,35],
      note: "每逢堰上换钟，它便浮出深潭驮走旧钟。入夜翻身，睡在水底的钟还会轻轻响一声。"
    }
  ],
  skills: [
    {
      id: "breath", name: "吐纳", category: "常备", body: [], root: "", cost: 0,
      role: "辅助", action: "变化", type: "调息",
      fx: ["回复"], tags: ["回灵","自身"],
      effect: "调息，合末自己回4灵，受震回2。",
      tip: "空灵时依然有回复下限。"
    },
    {
      id: "guard", name: "守势", category: "常备", body: [], root: "", cost: 0,
      role: "防御", action: "防御", type: "护持",
      fx: ["增益"], tags: ["护","自身"],
      effect: "自己得45护。连用时从第二合起只得15护，换招一合后恢复。",
      tip: "护量固定。遇到高物攻灵兽的撕咬也可能被打穿。"
    },
    {
      id: "strike", name: "搏击", category: "常备", body: [], root: "", cost: 0,
      role: "攻击", action: "物理攻击", power: 15, type: "近身",
      fx: [], tags: ["单体","零耗"],
      effect: "近身，无附加。",
      tip: "可以补最后一点血，不能同时回灵。"
    },
    {
      id: "cover", name: "掩护", category: "通用", body: [], root: "", cost: 1,
      role: "防御", action: "防御", type: "护持",
      fx: ["反制"], tags: ["改向","减伤","搭档"],
      effect: "替在场搭档接一招单体攻或单体干扰，仅该击减30伤。受缚不能用。",
      tip: "打向接招者本人的另一击不会减伤。"
    },
    {
      id: "jab", name: "快刺", category: "体技", body: ["持刃","利爪"], root: "", cost: 1,
      role: "控制", action: "物理攻击", power: 30, type: "近身",
      fx: ["减益","反制"], tags: ["震","凝神干扰","单体"],
      effect: "近身。接触需要凝神的变化招使用者时施震。",
      tip: "能扰布刃和引弦。与重斩互攻时两招照常算伤。"
    },
    {
      id: "cleave", name: "重斩", category: "体技", body: ["持刃"], root: "", cost: 3,
      role: "攻击", action: "物理攻击", power: 80, type: "近身",
      fx: [], tags: ["凝神","单体"],
      effect: "近身，凝神。受震时威力减半。",
      tip: "仍付3灵。其他攻击不会打断这一斩。"
    },
    {
      id: "rebound", name: "反震壁", category: "通用", body: [], root: "", cost: 2,
      role: "防御", action: "防御", type: "护持",
      fx: ["增益","反制"], tags: ["护","反伤","自身"],
      effect: "自己得45护。每名用近身攻击接触自己的敌人各受30反伤，每人限一次。",
      tip: "对面两人都要近身时，可以同时反伤两名敌人。改用术就能避开反伤。"
    },
    {
      id: "blade", name: "悬刃诀", category: "通用", body: [], root: "", cost: "2/1/1",
      role: "攻击", type: "飞刃",
      fx: [], tags: ["布刃","发刃","夺引"],
      effect: "一格三式，布刃后可在两合内发刃。手中无刃时也能预判对手的发刃目标，夺取飞刃。",
      tip: "每人至多持有一枚刃，期限和归属公开。持有者退场或期限届满时飞刃消散。",
      modes: [
        { name: "布刃", cost: 2, role: "辅助", action: "变化", type: "布置", fx: [], tags: ["凝神","自身"], effect: "自己无刃时凝神布刃。合末获得一枚飞刃，自下一合起保留两合。若受震，布刃失败。" },
        { name: "发刃", cost: 1, role: "攻击", action: "术法攻击", power: 90, type: "飞刃", fx: [], tags: ["单体"], effect: "消耗飞刃攻击一名敌人。可被掩护接走，被夺引则此击取消。" },
        { name: "夺引", cost: 1, role: "防御", action: "防御", type: "截取", fx: ["反制"], tags: ["预判","飞刃"], effect: "自己无刃时，指定一名持有可夺飞刃的敌人，预判其原目标。若他本合发刃且猜中，在掩护前截获飞刃。夺来的刃仅下合可发，不能再夺。若两位友方都猜中，原目标接住飞刃。未发或猜错也照常耗灵。" }
      ]
    },
    {
      id: "bite", name: "撕咬", category: "体技", body: ["獠牙"], root: "", cost: 1,
      role: "攻击", action: "物理攻击", power: 40, type: "近身",
      fx: [], tags: ["单体","低耗"],
      effect: "近身，无附加。",
      tip: "只花1灵，适合试探。若担心对手用错步或反震壁，可改用气冲。"
    },
    {
      id: "claw", name: "裂爪", category: "体技", body: ["利爪"], root: "", cost: 2,
      role: "攻击", action: "物理攻击", power: 45, type: "近身",
      fx: ["减益"], tags: ["削护","单体"],
      effect: "近身，接触先削30护。",
      tip: "对方不选防御也能拆搭档给的护，打裸血略逊气冲。"
    },
    {
      id: "intercept", name: "截路", category: "体技", body: ["奔袭"], root: "", cost: 1,
      role: "攻击", action: "物理攻击", power: 30, type: "近身",
      fx: ["反制"], tags: ["克掩护","单体"],
      effect: "近身。最终目标本合确实代接一招，威力翻倍。",
      tip: "只摆掩护架势不触发。若接走的就是截路，该击仍减伤。"
    },
    {
      id: "bind", name: "绞缚", category: "体技", body: ["缠绕"], root: "", cost: 2,
      role: "控制", action: "物理攻击", power: 45, type: "近身",
      fx: ["减益","状态"], tags: ["受缚","单体"],
      effect: "近身，伤血使目标下合受缚。",
      tip: "进攻兼限招，护挡完就能免缚。"
    },
    {
      id: "dodge", name: "错步", category: "体技", body: ["灵巧"], root: "", cost: 1,
      role: "防御", action: "防御", type: "身法",
      fx: [], tags: ["闪避","自身"],
      effect: "身法，避开本合所有打向自己的近身攻击，包括近身横扫。",
      tip: "可以避开刀爪和近身横扫，躲不开飞石这类术法。"
    },
    {
      id: "dive", name: "俯冲", category: "体技", body: ["飞行"], root: "", cost: 2,
      role: "攻击", action: "物理攻击", power: 40, type: "近身",
      fx: ["反制"], tags: ["克调息","单体"],
      effect: "近身。应对调息，威力翻倍。",
      tip: "比趁隙所查范围窄。归元是疗伤，不算调息。"
    },
    {
      id: "call", name: "警啼", category: "体技", body: ["长鸣"], root: "", cost: 1,
      role: "辅助", action: "防御", type: "护持",
      fx: ["增益","反制"], tags: ["免震","己方全体","点名"],
      effect: "点名一敌。它亮出带震的招式，己方全体本合免震，否则无效。",
      tip: "有机会挡群震，猜错施震者仍会失手。不给护。"
    },
    {
      id: "shell", name: "整甲", category: "体技", body: ["甲壳"], root: "", cost: 2,
      role: "防御", action: "防御", type: "护持",
      fx: ["增益"], tags: ["护","双方友军"],
      effect: "自己60护、搭档30护。",
      tip: "自己受压时顺带保人。要保搭档一人，用岩障更好。"
    },
    {
      id: "break", name: "破架", category: "通用", body: [], root: "", cost: 2,
      role: "攻击", action: "物理攻击", power: 45, type: "近身",
      fx: ["减益","反制"], tags: ["削护","单体","应对防御"],
      effect: "近身。应对防御，接触先削45护。",
      tip: "按实际接招者的动作判，别人给的护不自动触发。"
    },
    {
      id: "opening", name: "趁隙", category: "通用", body: [], root: "", cost: 2,
      role: "攻击", action: "物理攻击", power: 50, type: "近身",
      fx: ["反制"], tags: ["应对变化","单体"],
      effect: "近身。应对变化，威力提高50%。",
      tip: "扩大可猜范围，收窄落差。只伤血，不压低回灵。"
    },
    {
      id: "alone", name: "孤注", category: "通用", body: [], root: "", cost: 2,
      role: "攻击", action: "物理攻击", power: 50, type: "近身",
      fx: [], tags: ["单体","独战"],
      effect: "近身。开合时搭档已退场，威力提高50%。",
      tip: "独战有用，双人在场时较弱。"
    },
    {
      id: "pincer", name: "夹攻", category: "通用", body: [], root: "", cost: 1,
      role: "攻击", action: "物理攻击", power: 30, type: "近身",
      fx: [], tags: ["单体","合击"],
      effect: "近身。搭档的单攻也接触同一最终目标，威力提高50%。",
      tip: "掩护分开两击就拆掉配合。护挡完仍算接触。"
    },
    {
      id: "last", name: "背水", category: "通用", body: [], root: "", cost: 3,
      role: "攻击", action: "物理攻击", power: 60, type: "近身",
      fx: [], tags: ["单体","低血"],
      effect: "近身。自己开合气血不高于上限的30%，威力提高50%。",
      tip: "公开血线预告爆发，不能用本合新受的伤触发。"
    },
    {
      id: "pulse", name: "气冲", category: "通用", body: [], root: "", cost: 2,
      role: "攻击", action: "术法攻击", power: 60, type: "术",
      fx: [], tags: ["单体"],
      effect: "单体术，无附加。",
      tip: "和满血时的背水同为威力60。对手的术防低时，气冲能打掉更多血。"
    },
    {
      id: "pebble", name: "飞石", category: "通用", body: [], root: "", cost: 1,
      role: "攻击", action: "术法攻击", power: 30, type: "术",
      fx: [], tags: ["单体"],
      effect: "单体术，无附加。",
      tip: "普通术不受雾减伤。留灵时可试探身法。"
    },
    {
      id: "scatter", name: "散劲", category: "通用", body: [], root: "", cost: 2,
      role: "攻击", action: "术法攻击", power: 20, type: "术",
      fx: ["增益","状态"], tags: ["下合护","敌方全体"],
      effect: "范围术，敌方各受一击。自己下合得30护。",
      tip: "兼顾范围伤害与下合自保。只剩一敌时收益降低。"
    },
    {
      id: "disrupt", name: "断诀", category: "通用", body: [], root: "", cost: 1,
      role: "控制", action: "变化", type: "术",
      fx: ["减益"], tags: ["震","单体"],
      effect: "单体术，接触时施震，无伤。",
      tip: "能扰调息或凝神，能被掩护或斜步挡住。对一般攻击无效。"
    },
    {
      id: "ward", name: "遮护", category: "通用", body: [], root: "", cost: 1,
      role: "防御", action: "防御", type: "护持",
      fx: ["增益","反制"], tags: ["护","防飞弹"],
      effect: "给一名友方15护。若有飞弹实际接触它，改为75护。",
      tip: "飞弹被闪开或挡走就不触发，飞刃也不触发。"
    },
    {
      id: "watch", name: "照应", category: "通用", body: [], root: "", cost: 1,
      role: "辅助", action: "防御", type: "护持",
      fx: ["增益"], tags: ["配合调息","护"],
      effect: "给搭档30护。它亮出调息，改为60护。",
      tip: "保回灵时高效，仍须防震。"
    },
    {
      id: "together", name: "合守", category: "通用", body: [], root: "", cost: 1,
      role: "防御", action: "防御", type: "护持",
      fx: ["增益"], tags: ["全队","护"],
      effect: "己方各30护。",
      tip: "被集火时只发挥一半。搭档已退场时仅自己30护。"
    },
    {
      id: "retort", name: "回敬", category: "通用", body: [], root: "", cost: 2,
      role: "攻击", action: "术法攻击", power: 50, type: "术",
      fx: [], tags: ["上合受击","单体"],
      effect: "单体术。最终目标上合曾用单攻直接伤到自己，威力提高50%。",
      tip: "只看上合伤血记录，本合互指不加伤。"
    },
    {
      id: "sidestep", name: "避锋", category: "通用", body: [], root: "", cost: 1,
      role: "防御", action: "防御", type: "身法",
      fx: [], tags: ["闪避"],
      effect: "身法，避开打向自己的飞弹和飞刃。",
      tip: "用普通术和近身可绕开，不能躲满月的灵箭。"
    },
    {
      id: "steady", name: "定心", category: "通用", body: [], root: "", cost: 1,
      role: "辅助", action: "防御", type: "护持",
      fx: ["增益"], tags: ["免震","护"],
      effect: "给搭档15护并使它本合免震。",
      tip: "保一个人有把握，不能给自己用。与预判型警啼分工。"
    },
    {
      id: "brace", name: "固守", category: "通用", body: [], root: "", cost: 2,
      role: "防御", action: "防御", type: "护持",
      fx: ["增益"], tags: ["自身","护"],
      effect: "自己得90护。",
      tip: "比守势多挡45，可连用但每合付费，不防震。"
    },
    {
      id: "ram", name: "撞甲", category: "体技", body: ["甲壳"], root: "", cost: 2,
      role: "攻击", action: "物理攻击", power: 45, type: "近身",
      fx: ["增益","状态"], tags: ["下合护","单体"],
      effect: "近身，自己下合得30护。",
      tip: "当合照常互伤，撞击被闪开也能留护。"
    },
    {
      id: "submerge", name: "潜身", category: "体技", body: ["潜水"], root: "", cost: 1,
      role: "防御", action: "防御", type: "身法",
      fx: ["增益"], tags: ["借雾","护","自身"],
      effect: "身法，自己30护。开合有雾改为75护。",
      tip: "开合有雾时护量更高。护能挡伤，不能免震。"
    },
    {
      id: "coil", name: "盘身", category: "体技", body: ["缠绕"], root: "", cost: 1,
      role: "攻击", action: "物理攻击", power: 30, type: "近身",
      fx: [], tags: ["单体","追击"],
      effect: "近身。最终目标开合已受缚，威力翻倍。",
      tip: "需要前一合铺垫，不能靠搭档同合新缚加伤。"
    },
    {
      id: "wing", name: "振翼", category: "体技", body: ["飞行"], root: "", cost: 2,
      role: "防御", action: "防御", type: "护持",
      fx: ["增益","反制"], tags: ["全队","防范围","护"],
      effect: "己方各15护。敌方亮出范围攻击时改为各45护。",
      tip: "对单体集火很弱。回镰的附带回扫不算亮出范围攻击。"
    },
    {
      id: "needle", name: "金针", category: "五行", body: [], root: "金", cost: 2,
      role: "攻击", action: "术法攻击", power: 60, type: "飞弹",
      fx: [], tags: ["单体"],
      effect: "单体飞弹。",
      tip: "与其他飞弹互射时各自造成伤害。"
    },
    {
      id: "thorn", name: "木刺", category: "五行", body: [], root: "木", cost: 2,
      role: "攻击", action: "术法攻击", power: 60, type: "飞弹",
      fx: [], tags: ["单体"],
      effect: "单体飞弹。",
      tip: "与其他飞弹互射时各自造成伤害。"
    },
    {
      id: "water", name: "水弹", category: "五行", body: [], root: "水", cost: 2,
      role: "攻击", action: "术法攻击", power: 60, type: "飞弹",
      fx: [], tags: ["单体"],
      effect: "单体飞弹。",
      tip: "与其他飞弹互射时各自造成伤害。"
    },
    {
      id: "fire", name: "火弹", category: "五行", body: [], root: "火", cost: 2,
      role: "攻击", action: "术法攻击", power: 60, type: "飞弹",
      fx: [], tags: ["单体"],
      effect: "单体飞弹。",
      tip: "与其他飞弹互射时各自造成伤害。"
    },
    {
      id: "rock", name: "飞岩", category: "五行", body: [], root: "土", cost: 2,
      role: "攻击", action: "术法攻击", power: 60, type: "飞弹",
      fx: [], tags: ["单体"],
      effect: "单体飞弹。",
      tip: "与其他飞弹互射时各自造成伤害。"
    },
    {
      id: "pierce", name: "穿甲锥", category: "五行", body: [], root: "金", cost: 2,
      role: "攻击", action: "术法攻击", power: 45, type: "术",
      fx: [], tags: ["穿护","单体"],
      effect: "单体术，穿护。",
      tip: "跳过护池，仍查术防，代接减伤照算。"
    },
    {
      id: "vine", name: "缠足藤", category: "五行", body: [], root: "木", cost: 2,
      role: "控制", action: "术法攻击", power: 35, type: "术",
      fx: ["减益","状态"], tags: ["受缚","单体"],
      effect: "单体术，伤血使目标下合受缚。",
      tip: "直伤低于绞缚，能绕过只躲近身的错步。"
    },
    {
      id: "float", name: "托舟", category: "五行", body: [], root: "水", cost: 1,
      role: "防御", action: "防御", type: "护持",
      fx: ["增益"], tags: ["护","单体"],
      effect: "自己或搭档得45护。",
      tip: "保一个人的稳定选择，不能免震。"
    },
    {
      id: "ember", name: "燃印", category: "五行", body: [], root: "火", cost: 1,
      role: "攻击", action: "术法攻击", power: 20, type: "术",
      fx: ["减益","状态"], tags: ["灼伤","单体"],
      effect: "单体术，伤血留下灼伤。",
      tip: "直伤看术防。下合末的30点灼伤能用洗尘清掉。"
    },
    {
      id: "wall", name: "岩障", category: "五行", body: [], root: "土", cost: 2,
      role: "防御", action: "防御", type: "护持",
      fx: ["增益"], tags: ["护","单体"],
      effect: "自己或搭档得75护。",
      tip: "能转保搭档，所以比固守少15护。"
    },
    {
      id: "fang", name: "衔焰牙", category: "合技", body: ["獠牙"], root: "火", cost: 2,
      role: "攻击", action: "物理攻击", power: 45, type: "近身",
      fx: ["减益","状态"], tags: ["灼伤","单体"],
      effect: "近身，伤血留下灼伤。",
      tip: "直伤看物防。灼伤在下合末另扣30血。"
    },
    {
      id: "feathers", name: "千羽剑阵", category: "合技", body: ["飞羽"], root: "金", cost: 3,
      role: "攻击", action: "术法攻击", power: 45, type: "术",
      fx: [], tags: ["凝神","敌方全体","不可掩护"],
      effect: "凝神，范围术。敌方各受一击，受震时威力减半。",
      tip: "可避开掩护。只剩一敌时不集中伤害。"
    }
  ],
  weapons: [
    {
      id: "weapon-sword", name: "听锋", category: "武器", weapon: "长剑", body: [], root: "", cost: 2,
      role: "防御", action: "防御", type: "护持",
      fx: ["反制"], tags: ["单体","减伤","反伤"],
      effect: "点一敌人并猜它近身单攻的目标。原目标和实际接触者均猜中，该击减60伤，攻击者受30反伤。",
      tip: "改向或换术可拆。若没接触，也不反伤。"
    },
    {
      id: "weapon-saber", name: "开碑", category: "武器", weapon: "重刀", body: [], root: "", cost: 3,
      role: "攻击", action: "物理攻击", power: 50, type: "近身",
      fx: ["减益"], tags: ["单体","削护"],
      effect: "近身。汇总护扣掉露隙后，实际目标仍有至少60护时，先削60护。",
      tip: "守势只有45护，单用守势时无法触发开碑的削护。"
    },
    {
      id: "weapon-spear", name: "拦江", category: "武器", weapon: "长枪", body: [], root: "", cost: 2,
      role: "攻击", action: "物理攻击", power: 35, type: "近身",
      fx: ["反制"], tags: ["单体","应对代接"],
      effect: "近身。若本枪被分配了代接，仍刺原目标，威力翻倍。",
      tip: "用掉接招机会，不能二次分配。原目标仍可守或躲，接招者不算实际接到。"
    },
    {
      id: "weapon-staff", name: "横桥", category: "武器", weapon: "长棍", body: [], root: "", cost: 2,
      role: "攻击", action: "物理攻击", power: 20, type: "近身",
      fx: ["增益","状态","反制"], tags: ["敌方全体","下合护"],
      effect: "近身范围。两敌亮出的单攻原目标相同，被锁定的我方成员下合得60护。",
      tip: "本合的集火伤害照算。需要立刻保护搭档时用掩护。"
    },
    {
      id: "weapon-fist", name: "截息", category: "武器", weapon: "拳套", body: [], root: "", cost: 1,
      role: "控制", action: "物理攻击", power: 20, type: "近身",
      fx: ["减益","反制"], tags: ["单体","震","应对调息"],
      effect: "近身。接触选择调息者时施震。",
      tip: "能压低吐纳的回复量，不能干扰凝神。"
    },
    {
      id: "weapon-bow", name: "满月", category: "武器", weapon: "灵弓", body: [], root: "", cost: "1/2",
      role: "攻击", type: "术箭",
      fx: [], tags: ["引弦","发箭"],
      effect: "先引弦瞄准，下一合发箭。两式共用一格，只有发箭造成直接伤害。",
      tip: "发箭时可以另选敌人。若被代接，按最终目标判断是否获得强化。",
      modes: [
        { name: "引弦", cost: 1, role: "辅助", action: "变化", type: "布置", fx: [], tags: ["凝神","瞄准"], effect: "凝神点选一名敌人，受震失败。成功则公开瞄准目标，下一合可发箭。", tip: "瞄准只保留一合。" },
        { name: "发箭", cost: 2, role: "攻击", action: "术法攻击", power: 70, type: "术箭", fx: [], tags: ["单体"], effect: "射出单体术箭。若最终命中瞄准者，威力提高50%。", tip: "改射或被代接可能失去强化。不能夺引。" }
      ]
    },
    {
      id: "weapon-whip", name: "锁舟", category: "武器", weapon: "九节鞭", body: [], root: "", cost: 2,
      role: "控制", action: "物理攻击", power: 25, type: "近身",
      fx: ["减益","状态"], tags: ["单体","受缚"],
      effect: "近身。接触即令目标下合受缚。",
      tip: "选择可靠控制就少打伤害。护挡完仍留缚，闪开则不留。"
    },
    {
      id: "weapon-fan", name: "回岚", category: "武器", weapon: "折扇", body: [], root: "", cost: 2,
      role: "防御", action: "防御", type: "护持",
      fx: ["场地","反制"], tags: ["起雾","防飞弹"],
      effect: "点一名敌人。若它的飞弹将命中己方，挡下该弹并使下合起雾。",
      tip: "这是防御招的效果。飞石、飞刃与灵箭不受影响。"
    },
    {
      id: "weapon-zither", name: "归弦", category: "武器", weapon: "古琴", body: [], root: "", cost: 2,
      role: "防御", action: "防御", type: "护持",
      fx: ["增益","状态","反制"], tags: ["免震","下合增伤"],
      effect: "灵兽本合免震。若确实挡下会使它调息或凝神减效的震，它下合得劲。",
      tip: "不加护。对方直接进攻或不施震，便没有后续强化。"
    },
    {
      id: "weapon-scythe", name: "回镰", category: "武器", weapon: "镰刀", body: [], root: "", cost: 2,
      role: "攻击", action: "物理攻击", power: 50, type: "近身",
      fx: [], tags: ["单体","回扫"],
      effect: "近身主击和回扫均为物理攻击，分别查各自目标的物防。实际接触者开合气血不高于上限的25%时，主击威力提高50%，再以基础威力的一半回扫另一名在场敌人。",
      tip: "闪开主击则无回扫。高血搭档接走主击也能拆。回扫不继承单攻加成。"
    }
  ]
};
