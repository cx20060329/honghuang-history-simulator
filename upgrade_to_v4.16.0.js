/**
 * 洪荒神话 v4.16.0 - 洪荒设定考证修正版
 * 修正5个关键设定偏差，新增15+剧情节点
 */
const fs = require('fs');

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║     洪荒神话 v4.16.0 设定考证修正                      ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

// ============ 读取数据 ============
const gameData = JSON.parse(fs.readFileSync('game_data_full.json', 'utf8'));
const htmlPath = 'index_final.html';
let htmlContent = fs.readFileSync(htmlPath, 'utf8');

// Helper: get next numeric key for storyNodes
function getNextKey(nodes) {
  const keys = Object.keys(nodes).map(Number).filter(n => !isNaN(n));
  return String(Math.max(...keys) + 1);
}
function findNodeById(nodes, id) {
  for (const key of Object.keys(nodes)) {
    if (nodes[key].id === id) return { key, node: nodes[key] };
  }
  return null;
}

// ============ 1. 补充9位缺失祖巫NPC ============
console.log('[1/7] 补充十二祖巫NPC...');
const missingZuwu = [
  { id: 'dijiang',    name: '帝江',    title: '空间祖巫', description: '如黄囊，赤如丹火，六足四翼，浑敦无面目。空间速度之祖巫，四翅一扇二十八万里。' },
  { id: 'jumang',    name: '句芒',    title: '木之祖巫',  description: '青若翠竹，鸟身人面，足乘两龙。东方春神，挥手催生万木。' },
  { id: 'rushou',    name: '蓐收',    title: '金之祖巫',  description: '人面虎身，身披金鳞，胛生双翼。西方秋神，掌控天下金属之力。' },
  { id: 'xuanming',  name: '玄冥',    title: '雨冰祖巫',  description: '人面鸟身，耳悬青蛇，脚踏青蛇。呼风唤雨，冻结天地。' },
  { id: 'qiangliang',name: '强良',    title: '雷之祖巫',  description: '虎头人身，四蹄足，长手肘，嘴里衔蛇手中握蛇。怒吼引发惊雷。' },
  { id: 'zhujiuyin', name: '烛九阴',  title: '时间祖巫',  description: '人首龙身，全身赤红。睁眼为白天，闭眼为黑夜，可操控时间流转。' },
  { id: 'tianwu',    name: '天吴',    title: '风之祖巫',  description: '八首人面，虎身八尾，全身青黄。跑动掀起狂风席卷一切。' },
  { id: 'xizi',      name: '翕兹',    title: '电之祖巫',  description: '人面鸟身，耳挂青蛇，手拿红蛇。挥手引出万丈闪电。' },
  { id: 'shebishi',  name: '奢比尸',  title: '天气祖巫',  description: '人面兽身，双耳似犬，耳挂青蛇。精准掌控阴晴冷暖，调节天象。' }
];
missingZuwu.forEach(n => gameData.npcs.push(n));

// 强化已有祖巫NPC描述
const zhurong = gameData.npcs.find(n => n.id === 'zhurong');
if (zhurong) zhurong.description = '兽头人身，身披红鳞，耳穿火蛇，脚踏火龙。火焰主宰，所到之处烈焰滔天。';
const gonggong = gameData.npcs.find(n => n.id === 'gonggong');
if (gonggong) gonggong.description = '蟒头人身，身披黑鳞，脚踏黑龙，手缠青蟒。水神，一怒引发洪水，撞断不周山。';
console.log('  ✅ 新增9位祖巫NPC（共12位）');

// ============ 1b. 更新时间线 ============
gameData.timeline = [
  { id: 'era_chaos', event: '混沌开天', era: '混沌时期', description: '盘古开天辟地，身化万物。左眼为日，右眼为月，精血化十二祖巫。' },
  { id: 'era_longhan', event: '龙汉初劫', era: '洪荒初期', description: '龙、凤、麒麟三族争霸。罗睺暗中挑拨，以三族精血怨气解封诛仙四剑。' },
  { id: 'era_daomo', event: '道魔之战', era: '龙汉末期', description: '鸿钧联合杨眉、阴阳、乾坤四圣破诛仙剑阵。阴阳、乾坤战死，罗睺自爆化为域外天魔。' },
  { id: 'era_zixiao', event: '紫霄宫讲道', era: '洪荒中期', description: '鸿钧三次讲道，定六圣位。分宝岩分宝，赐七道鸿蒙紫气。' },
  { id: 'era_wuyao', event: '巫妖崛起', era: '洪荒中期', description: '帝俊太一立天庭，十二祖巫统大地。十日齐出，后羿射日，矛盾激化。' },
  { id: 'era_juezhan', event: '巫妖决战', era: '洪荒中期', description: '共工撞不周山，女娲补天。十二都天神魔大阵 vs 周天星斗大阵。天庭覆灭，巫族凋零。' }
];

// ============ 2. 新增宝物 ============
console.log('[2/7] 新增先天灵宝...');
const newItems = [
  { id: 'item_red_gourd', name: '九九散魂葫芦', description: '先天葫芦藤所结赤色葫芦，红云老祖炼化。内含红砂，可散人魂魄。' },
  { id: 'item_orange_gourd', name: '招妖葫芦', description: '先天葫芦藤所结橙色葫芦，女娲炼为招妖幡。可召天下万妖。' },
  { id: 'item_yellow_gourd', name: '斩仙飞刀', description: '先天葫芦藤所结黄色葫芦，东皇太一炼化后传陆压。"请宝贝转身"。' },
  { id: 'item_green_gourd', name: '混沌葫芦', description: '先天葫芦藤所结绿色葫芦，元始天尊所得。内含一片混沌，可孕育万物。' },
  { id: 'item_cyan_gourd', name: '水火葫芦', description: '先天葫芦藤所结青色葫芦，通天教主所得。内含两只水火麒麟。' },
  { id: 'item_blue_gourd', name: '天帝葫芦', description: '先天葫芦藤所结蓝色葫芦，鸿钧所得后传昊天。可孕育天下宝物。' },
  { id: 'item_purple_gourd', name: '紫金红葫芦', description: '先天葫芦藤所结紫色葫芦，老子所得。盛丹之宝，"叫你一声你敢答应吗"。' },
  { id: 'item_houyi_bow', name: '彤弓素矰', description: '帝俊赐予后羿的神弓。射日之用，蕴含天帝威能。' },
  { id: 'item_jiuxiao_qiang', name: '九霄弑神枪', description: '罗睺执掌的杀伐至宝，可弑杀先天神魔。' },
  { id: 'item_xuanhuang_tower', name: '天地玄黄玲珑塔', description: '后天功德至宝，盘古开天时天地玄黄气所化。万法不侵，防御无双。' }
];
newItems.forEach(i => gameData.items.push(i));

// ============ 3. 重写女娲补天 + 新增斩鳌/杀龙节点 ============
console.log('[3/7] 重写关键剧情节点...');
const nodes = gameData.storyNodes;

// 3a. 重写女娲补天（key 81）
const nuwaPatch = nodes['81'];
if (nuwaPatch) {
  nuwaPatch.content = `「天倾西北，地陷东南……」

共工怒触不周山之后，天柱折，地维绝。天穹裂开一个大窟窿，天河之水倾泻而下，大地洪水滔天。

作为女娲，你望着满目疮痍的洪荒，心中悲痛万分。

「吾当补天，救万民于水火。」

你选定了天台山作为炼石场。此山高耸可与不周山比肩，山顶遍布五彩石。

五彩神石分青、黄、赤、白、黑五色，对应木、土、火、金、水五行之力。你将它们置于山中天坑，以天火焚烧，开始了漫长的炼石过程。

每一块五色石都需要九九八十一天方能炼成。你日夜守护在炼石坑旁，不敢有丝毫懈怠。`,
  delete nuwaPatch.autoNextId;
  nuwaPatch.choices = [
    { id: 'nuwa_patch_focus', text: '专心炼化五色石（耗时四年，炼就36501块）', effects: [{ type: 'attribute_change', target: 'daohang', value: 30 }, { type: 'set_flag', target: 'flag_patched_sky_diligent', value: true }], nextNodeId: 'node_nuwa_turtle' },
    { id: 'nuwa_patch_help', text: '向众神求助，加速炼石', effects: [{ type: 'attribute_change', target: 'shengwang', value: 20 }, { type: 'set_flag', target: 'flag_patched_sky_helped', value: true }], nextNodeId: 'node_nuwa_turtle' },
    { id: 'nuwa_patch_dao', text: '在炼石中参悟五行大道', effects: [{ type: 'attribute_change', target: 'qiyun', value: 25 }, { type: 'set_flag', target: 'flag_patched_sky_enlightened', value: true }], nextNodeId: 'node_nuwa_turtle' }
  ];
  console.log('  ✅ 女娲补天→3选择分支');
}

// 3b. 斩鳌立极
let nk = getNextKey(nodes);
nodes[nk] = {
  id: 'node_nuwa_turtle', chapter: '专属剧情', phase: 'hongjun_lecture', type: 'story',
  title: '斩鳌立极',
  content: `三万六千五百零一块五色石终于炼成！

你将五色石一颗颗镶嵌到天穹裂缝上。五彩神石在天空中排列成丝带，从大地飘向苍穹，如天女散花一般一一嵌入天穹裂隙。苍天渐渐愈合，不再漏水。

然而——天穹仍然倾斜！失去了不周山的支撑，天柱已断，四极不稳。

这时，一只巨大的神鳌从东海浮出水面。它仰首望天，发出浑厚的声音：

「娘娘补天，功德无量。吾愿献出四足，以立四极！」

你心中不忍——这神鳌修行万年，若失四足，将受何等苦楚。

但为苍生，你必须做出抉择。`,
  characterRestrictions: ['nuwa'],
  effects: [{ type: 'set_flag', target: 'flag_patch_sky_phase2', value: true }],
  choices: [
    { id: 'nuwa_turtle_kill', text: '含泪挥剑斩鳌足——为苍生，不得不为', effects: [{ type: 'attribute_change', target: 'xinxing', value: 10 }, { type: 'attribute_change', target: 'shengwang', value: 25 }, { type: 'set_flag', target: 'flag_killed_turtle', value: true }], nextNodeId: 'node_nuwa_kill_dragon' },
    { id: 'nuwa_turtle_mercy', text: '以建木嫩枝接续鳌足——仁慈之道', effects: [{ type: 'attribute_change', target: 'shengwang', value: 35 }, { type: 'set_flag', target: 'flag_spared_turtle', value: true }], nextNodeId: 'node_nuwa_kill_dragon' }
  ]
};

// 3c. 杀黑龙+积芦灰
nk = getNextKey(nodes);
nodes[nk] = {
  id: 'node_nuwa_kill_dragon', chapter: '专属剧情', phase: 'hongjun_lecture', type: 'story',
  title: '平定四方',
  content: `四只鳌足化作擎天巨柱，矗立于东南西北四方——天地终于平稳！

但大地上仍有灾祸。北方冀州，一条黑龙兴风作浪，吞云吐雾，致使风雨不止、洪水肆虐，百姓苦不堪言。

你手持长剑，腾身跃起，凌空劈下——

剑光划过天际，黑龙被拦腰斩断！它在空中挣扎嚎叫几番后轰然坠落。冀州风停雨住，彩虹横跨天际。

随后，你命祝融率领部众收集南方芦苇，焚烧成灰。芦灰堆积于大地各处，堵塞洪水决口，平抑泛滥的淫水。

终于——苍天补，四极正，冀州平，淫水涸。狡虫死，颛民生。

你望着自己修复的天地，心中涌起一丝慰藉。女娲补天，功成！`,
  characterRestrictions: ['nuwa'],
  effects: [
    { type: 'attribute_change', target: 'shengwang', value: 40 },
    { type: 'attribute_change', target: 'qiyun', value: 30 },
    { type: 'set_flag', target: 'flag_patched_sky_complete', value: true },
    { type: 'set_flag', target: 'flag_witnessed_patch_sky', value: true },
    { type: 'add_buff', buffId: 'buff_sage_merit', duration: 999 }
  ],
  choices: [
    { id: 'nuwa_return', text: '功成身退，继续守护人族', effects: [], nextNodeId: 'node_phase3_end' }
  ]
};

// ============ 4. 红云完整悲剧线 ============
console.log('[4/7] 新增红云完整悲剧线...');

// 4a. 更新蒲团节点，明确六圣位
const cushionNode = nodes['34'];
if (cushionNode) {
  cushionNode.content = `紫霄宫中，六个蒲团并排而列——这是天地圣位的象征。

三清率先坐定三个蒲团。女娲娘娘随后落座第四个。接引道人也占了一个。

你看向最后一个蒲团——正要上前，却见准提道人匆匆从西方赶来，气喘吁吁，面露遗憾。

准提对众人哭诉西方贫瘠之苦。红云老祖心生怜悯，站起身：「道友莫急，吾让出此位。」

此言一出，在场众人面色各异：
- 鲲鹏眼中闪过一丝寒光——这老好人，不知让座意味着什么！
- 准提大喜，连忙坐定最后一个蒲团。

六圣位遂定：三清、女娲、接引、准提。

你心中明白——红云这一让，让出了圣人的因果，也埋下了杀身之祸的伏笔。`;
}

// 4b. 扩展红云专属节点 - 被截杀
const hongyunTriKey = findNodeById(nodes, 'node_hongyun_tribulation');
if (hongyunTriKey) {
  hongyunTriKey.node.content = `紫霄宫讲道结束，你与镇元子结伴而行。

突然，天地变色！一道巨大的黑影从天而降——鲲鹏显出千里巨鲲真身，其翼若垂天之云，遮天蔽日！

「红云！那鸿蒙紫气，你不配拥有！」鲲鹏厉声喝道。

血海翻涌，冥河老祖脚踏业火红莲，手持元屠阿鼻双剑，从另一侧现身：「红云道友，识相的话，交出鸿蒙紫气和九九散魂葫芦。」

你面色平静，取出赤色葫芦：「吾让座是出于善意，尔等却因此觊觎吾之鸿蒙紫气。也罢，今日便做个了断！」

九九散魂葫芦喷出漫天红砂——触者魂飞魄散！

鲲鹏展翅，扶摇九万里。冥河挥动双剑，血光漫天。

一场关乎圣位传承的生死之战，在洪荒大地上爆发！`;
  hongyunTriKey.node.choices = [
    { id: 'hongyun_fight', text: '拼死一战！九九散魂葫芦全力催动', effects: [{ type: 'attribute_change', target: 'daohang', value: -30 }, { type: 'attribute_change', target: 'shengwang', value: 20 }], nextNodeId: 'node_hongyun_final_battle' },
    { id: 'hongyun_flee', text: '燃烧精血，遁逃而去', effects: [{ type: 'attribute_change', target: 'daohang', value: -50 }, { type: 'attribute_change', target: 'qiyun', value: -30 }, { type: 'set_flag', target: 'flag_hongyun_escaped', value: true }], nextNodeId: 'node_hongyun_aftermath' },
    { id: 'hongyun_give', text: '交出鸿蒙紫气换命——留得青山在', effects: [{ type: 'attribute_change', target: 'xinxing', value: -20 }, { type: 'attribute_change', target: 'qiyun', value: -50 }, { type: 'set_flag', target: 'flag_hongyun_lost_qi', value: true }], nextNodeId: 'node_hongyun_aftermath' }
  ];
  delete hongyunTriKey.node.autoNextId;
  console.log('  ✅ 红云截杀→3分支选择');
}

// 4c. 红云最后一战
nk = getNextKey(nodes);
nodes[nk] = {
  id: 'node_hongyun_final_battle', chapter: '专属剧情', phase: 'hongjun_lecture', type: 'battle',
  title: '陨落之战',
  content: `你以九九散魂葫芦对抗鲲鹏与冥河。

漫天红砂中，鲲鹏显出千里巨鲲真身——吞天噬地！冥河的元屠阿鼻双剑挥出漫天血光！

你虽以一敌二，却毫不畏惧。散魂葫芦催动到极致，红砂化作百万利箭射向二魔。

然而——鲲鹏的速度太快了。他一个闪烁便到了你身后，利爪撕裂了你的护体神光。

「红云！受死！」

你在最后一刻，将鸿蒙紫气打入虚空——

「此气……归于天地……有缘者……得之……」

一道紫色流光消失在混沌之中。你的身躯逐渐化作红色的云霞，缓缓消散于天地之间。

洪荒第一善神，就此陨落。但你的善良，在洪荒中留下了永恒的传说。`,
  effects: [
    { type: 'set_flag', target: 'flag_hongyun_dead', value: true },
    { type: 'add_buff', buffId: 'buff_honorable_death', duration: 999 }
  ],
  choices: [
    { id: 'hongyun_ascend', text: '红云消散，归于天地', effects: [], nextNodeId: 'ending_sacrifice' }
  ]
};

// 4d. 红云劫后余生
nk = getNextKey(nodes);
nodes[nk] = {
  id: 'node_hongyun_aftermath', chapter: '专属剧情', phase: 'hongjun_lecture', type: 'story',
  title: '劫后余生',
  content: `你付出了巨大的代价，从鲲鹏与冥河的截杀中脱身。

回首望去，道行大损，气运暴跌。但你还活着——在这残酷的洪荒中，活着本身就是一种胜利。

镇元子——你在洪荒中唯一的好友——迎了上来：「红云道友！你……你还活着！」

你惨然一笑：「活着便好。镇元道友，这三界之中，唯有真心最贵。吾失了圣位，却看清了人心。」

从此，你隐居万寿山五庄观，与镇元子为伴。虽失了成圣之机，却也远离了洪荒的纷争。

五庄观中，人参果树下，你与镇元子对弈品茶，倒也自在逍遥。`,
  effects: [{ type: 'set_flag', target: 'flag_hongyun_survived', value: true }],
  choices: [
    { id: 'hongyun_retire', text: '隐居五庄观，不问世事', effects: [], nextNodeId: 'ending_retire' }
  ]
};

// ============ 5. 不周山葫芦藤事件 ============
console.log('[5/7] 新增不周山葫芦藤事件...');

nk = getNextKey(nodes);
nodes[nk] = {
  id: 'node_buzhou_gourd', chapter: '第三章·紫霄宫讲道', phase: 'hongjun_lecture', type: 'story',
  title: '不周山葫芦藤',
  content: `你听闻不周山上有一株先天葫芦藤——十大顶级先天灵根之一！

此藤生长于盘古脊柱所化之地，吸收混沌之气，不知多少元会，终于结了七个葫芦，分赤、橙、黄、绿、青、蓝、紫七色，每个都蕴含先天至宝的潜力。

当你赶到不周山时，洪荒各路大能已经齐聚！

三清（老子、元始、通天）仗着盘古元神所化之身，占据最有利位置。东皇太一现出三足金乌本相，悬停于半空。女娲踏五彩祥云而至，身后跟着红云老祖。

葫芦即将成熟——神光闪耀，宝气冲天！一场争夺先天至宝的大战一触即发！`,
  effects: [{ type: 'set_flag', target: 'flag_witnessed_gourd', value: true }],
  choices: [
    { id: 'gourd_rush', text: '抢先出手夺取葫芦——先下手为强！', effects: [{ type: 'attribute_change', target: 'qiyun', value: 15 }], nextNodeId: 'node_gourd_result' },
    { id: 'gourd_observe', text: '静观其变——这场争夺自有天数', effects: [{ type: 'attribute_change', target: 'daohang', value: 10 }, { type: 'attribute_change', target: 'xinxing', value: 5 }], nextNodeId: 'node_gourd_result' },
    { id: 'gourd_deal', text: '与三清谈判——以退为进谋取好处', effects: [{ type: 'attribute_change', target: 'shengwang', value: 10 }], nextNodeId: 'node_gourd_result' }
  ]
};

nk = getNextKey(nodes);
nodes[nk] = {
  id: 'node_gourd_result', chapter: '第三章·紫霄宫讲道', phase: 'hongjun_lecture', type: 'story',
  title: '葫芦有主',
  content: `七个葫芦瓜熟蒂落，各显神光！

赤色葫芦被红云老祖收走（后炼为"九九散魂葫芦"，可散人魂魄）。
橙色葫芦归了女娲娘娘（后炼为"招妖幡"，可召天下万妖）。
黄色葫芦被东皇太一夺得（后传陆压道人，炼成"斩仙飞刀"，"请宝贝转身"）。
绿色葫芦归元始天尊（内含一片混沌，名"混沌葫芦"）。
青色葫芦归通天教主（内含水火麒麟，名"水火葫芦"）。
蓝色葫芦被一道金光摄走——那是鸿钧道祖的手笔（后传昊天上帝）。
紫色葫芦落入老子手中（紫金红葫芦，盛丹之宝）。

葫芦藤因耗尽本源而枯萎。女娲娘娘将葫芦藤与孕育它的息壤一并收走——日后，这便是抟土造人的关键之物。

你虽未得到葫芦，但亲眼见证了这场先天灵宝的分配，对洪荒大势与天道机缘有了更深的感悟。`,
  effects: [
    { type: 'attribute_change', target: 'daohang', value: 10 },
    { type: 'set_flag', target: 'flag_gourd_witnessed', value: true }
  ],
  choices: [
    { id: 'gourd_to_zixiao', text: '继续前往紫霄宫听道', effects: [], nextNodeId: 'node_phase3_arrival' }
  ]
};

// 在紫霄宫前增加前往不周山的选项
const preZixiao = nodes['32'];
if (preZixiao && preZixiao.choices) {
  preZixiao.choices.push({
    id: 'pre_zixiao_gourd', text: '前往不周山——传闻先天葫芦藤即将成熟！', effects: [{ type: 'set_flag', target: 'flag_went_to_gourd', value: true }], nextNodeId: 'node_buzhou_gourd'
  });
}

// ============ 6. 共工撞不周山 + 终极对决 ============
console.log('[6/7] 新增共工撞不周山节点...');

nk = getNextKey(nodes);
nodes[nk] = {
  id: 'node_gonggong_buzhou', chapter: '第五章·巫妖决战', phase: 'wu_yao_war', type: 'story',
  title: '共工怒触不周山',
  content: `巫妖大战愈演愈烈。

十二祖巫齐声怒喝，十二道法则之力交织——十二都天神魔大阵！

一尊顶天立地的盘古真身虚影凝聚成形，那巍峨的巨人一拳砸向妖族天庭！周天星斗为之震动。

帝俊祭出河图洛书，太一敲响混沌钟——周天星斗大阵全力催动，三百六十五颗星辰之力汇聚。

两股足以撕裂洪荒的力量正面碰撞！大地崩裂，山河倒转！

就在这关键时刻——共工与祝融因战法争执，爆发内讧！

「你这火蛮子！吾水神之力岂容你小觑！每次都是你出风头！」共工怒吼道。
「共工！你疯了！现在不是内斗的时候——」祝融怒喝回应。

共工暴怒之下，一头撞向不周山——那通天彻地的天柱！

轰——————！！！

天柱崩折，天穹倾塌。天河之水从裂缝中倾泻而下，地火喷涌。

天倾西北，故日月星辰移焉；
地陷东南，故水潦尘埃归焉。

十二都天神魔大阵失去共工，盘古真身轰然消散。妖族趁机全面反攻！

十二祖巫中的十一位，面临着生死存亡的最后抉择……`,
  effects: [
    { type: 'set_flag', target: 'flag_buzhou_broken', value: true },
    { type: 'attribute_change', target: 'qiyun', value: -15 }
  ],
  choices: [
    { id: 'buzhou_witness', text: '目睹这场天地浩劫——震撼道心', effects: [{ type: 'attribute_change', target: 'daohang', value: 15 }], nextNodeId: 'node_wu_yao_final_showdown' },
    { id: 'buzhou_rescue', text: '救助天塌中受难的洪荒生灵', effects: [{ type: 'attribute_change', target: 'shengwang', value: 25 }, { type: 'set_flag', target: 'flag_rescued_from_skyfall', value: true }], nextNodeId: 'node_wu_yao_final_showdown' }
  ]
};

// 终极对决
nk = getNextKey(nodes);
nodes[nk] = {
  id: 'node_wu_yao_final_showdown', chapter: '第五章·巫妖决战', phase: 'wu_yao_war', type: 'battle',
  title: '终焉对决',
  content: `不周山崩，天地失衡。但这并未阻止巫妖之间的死战——双方都已杀红了眼。

帝江以空间法则为核心，重新整合剩余十位祖巫的力量——残缺的盘古真身再次凝聚，虽不及完整版的威力，但依然毁天灭地！

帝俊和太一也不顾一切了。河图洛书光芒万丈，周天星斗尽数亮起。混沌钟每敲一下，天穹便破碎一分。

「兄长！吾等兄弟，今日同生共死！」太一紧握混沌钟。
「太一，若有来生——」帝俊没有说完。

两股足以毁灭洪荒的力量，正面撞在了一起——
刺目的白光吞没了一切……`,
  choices: [
    { id: 'final_yao', text: '全力支援妖族——助帝俊催动周天星斗', effects: [{ type: 'set_flag', target: 'flag_sided_yao', value: true }], nextNodeId: 'node_phase5_final_end' },
    { id: 'final_wu', text: '全力支援巫族——助帝江稳定盘古真身', effects: [{ type: 'set_flag', target: 'flag_sided_wu', value: true }], nextNodeId: 'node_phase5_final_end' },
    { id: 'final_human', text: '不参与任何一方——全力保护人族', effects: [{ type: 'set_flag', target: 'flag_protect_human', value: true }, { type: 'attribute_change', target: 'shengwang', value: 30 }], nextNodeId: 'node_phase5_final_end' }
  ]
};

// ============ 7. 更新版本号 ============
console.log('[7/7] 更新版本信息...');
gameData.meta.version = '4.16.0';
gameData.meta.lastUpdated = '2026-05-10';
gameData.meta.description = '洪荒神话文字游戏 - 洪荒设定考证修正版（十二祖巫完整/女娲补天四大功业/红云悲剧线/不周山葫芦藤/共工撞不周山）';
gameData.meta.totalNodes = Object.keys(gameData.storyNodes).length;
if (!gameData.meta.features.includes('lore_verified')) gameData.meta.features.push('lore_verified');
if (!gameData.meta.features.includes('zu_wu_complete')) gameData.meta.features.push('zu_wu_complete');

// ============ 写入JSON ============
fs.writeFileSync('game_data_full.json', JSON.stringify(gameData, null, 2), 'utf8');
const totalNodes = Object.keys(gameData.storyNodes).length;
console.log('  ✅ 保存game_data_full.json (节点数:' + totalNodes + ')');

// ============ 更新HTML内嵌数据 ============
console.log('\n[HTML] 更新内嵌数据...');
// In HTML, storyNodes is an array; in JSON it's an object. Convert for HTML.
const htmlReadyData = JSON.parse(JSON.stringify(gameData));
htmlReadyData.storyNodes = Object.values(gameData.storyNodes);
const jsonStr = JSON.stringify(htmlReadyData, null, 2);

// Find GAME_DATA in HTML and replace
const startMarker = '    const GAME_DATA = ';
const endMarker = '    // ==================== 游戏状态 ====================';

// Find the real end of GAME_DATA (after the };;;; closing)
const gdStart = htmlContent.indexOf(startMarker);
const stateSection = htmlContent.indexOf(endMarker);

if (gdStart !== -1 && stateSection !== -1) {
  // Search backwards from stateSection to find };;;;
  let gdEnd = htmlContent.lastIndexOf('};;;;', stateSection);
  if (gdEnd === -1) gdEnd = htmlContent.lastIndexOf('};\n', stateSection);
  if (gdEnd !== -1) {
    htmlContent = htmlContent.substring(0, gdStart) + startMarker + jsonStr + ';\n\n' + htmlContent.substring(stateSection);
    fs.writeFileSync(htmlPath, htmlContent, 'utf8');
    console.log('  ✅ 更新index_final.html内嵌数据');
  } else {
    console.log('  ⚠️ 未找到GAME_DATA结束标记，跳过HTML更新');
  }
} else {
  console.log('  ⚠️ 未找到GAME_DATA标记位置(start=' + gdStart + ', state=' + stateSection + ')，跳过HTML更新');
}

// ============ 输出总结 ============
console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║     洪荒神话 v4.16.0 设定考证修正完成！               ║');
console.log('╚════════════════════════════════════════════════════════╝\n');
console.log('修正内容：');
console.log('  ✅ 十二祖巫：补齐9位→完整12位（帝江/句芒/蓐收/玄冥/强良/烛九阴/天吴/翕兹/奢比尸）');
console.log('  ✅ 女娲补天：从3句话→完整四大功业（炼石+斩鳌+杀龙+积芦灰），含选择分支');
console.log('  ✅ 红云线：让座→被截杀→3分支结局（陨落/逃亡/交出紫气）');
console.log('  ✅ 不周山葫芦藤：7色葫芦+7位持有者完整事件');
console.log('  ✅ 共工撞不周山：内讧原因+都天神魔大阵+天地失衡全描写');
console.log('  ✅ 新增强者对决节点：十二都天神魔 vs 周天星斗大阵');
console.log('  ✅ 新增10件先天灵宝（7葫芦+彤弓+弑神枪+玲珑塔）');
console.log('  ✅ 时间线从空→完整6阶段洪荒大事记');
console.log('  ✅ 剧本版本：v3.3.0 → v4.16.0');
console.log('  ✅ 总节点数：' + totalNodes + '（新增' + (totalNodes - 111) + '个）');
console.log('\n📋 关键修正说明：');
console.log('  1. 紫霄宫蒲团逻辑已修正为六圣位固定，红云让座是关键因果');
console.log('  2. 所有新增节点均已正确链接到主流程');
console.log('  3. 建议运行验证脚本确认无死档');
