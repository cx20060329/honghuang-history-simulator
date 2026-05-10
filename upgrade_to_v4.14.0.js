#!/usr/bin/env node
/**
 * 洪荒神话 v4.13.0 → v4.14.0 设定完善修订
 *
 * 修改内容：
 * 1. 三清成圣过程（老子斩三尸、元始立阐教、通天立截教）
 * 2. 都天神煞大阵细节扩充
 * 3. 女娲造人过程扩充（九天息壤、三光神水）
 * 4. 红云被杀细节扩充
 */

const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'game_data_full_v4.13.0.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║           洪荒神话 v4.14.0 设定完善修订               ║');
console.log('╚════════════════════════════════════════════════════════╝');

console.log('\n[系统] 加载游戏数据: v' + data.meta.version);
console.log('[系统] 节点数: ' + data.storyNodes.length);

let newNodeCount = 0;

// ==================== 1. 三清成圣专属节点 ====================
console.log('\n【1】三清成圣专属节点');

const sagesNodes = [
  {
    id: 'node_laozi_sage_way',
    chapter: '专属剧情',
    phase: 'hongjun_lecture',
    type: 'story',
    title: '老子证道',
    content: `作为老子，你深谙无为之道。

在紫霄宫听道时，你并不急于争夺蒲团，而是静静聆听鸿钧讲道。

「道法自然，无为而无不为。」鸿钧的话语深深印入你的心中。

你开始思考自己的证道之路。以力证道太难，功德证道需要机缘，而斩三尸证道……

「斩去善念、恶念、执念，方证大道……」

你开始修炼斩三尸之法。你斩去善念，化作善尸——太上老君；你斩去恶念，化作恶尸——太上道祖；你斩去执念，化作执尸——太上真人。

「三尸既斩，大道可期……」

但你知道，斩三尸只是第一步。要真正成圣，还需要立教传道，积累功德。

「吾当立人教，教化人族……」

你开始思考立教之事。人族刚刚诞生，需要教化。若能立人教，教化人族，必能积累无量功德。

「人教……当立！」

你望向洪荒大地，心中已有了决断。`,
    characterRestrictions: ['laozi'],
    effects: [
      { type: 'set_flag', target: 'flag_laozi_sage_way', value: true },
      { type: 'attribute_change', target: 'daohang', value: 20 }
    ],
    autoNextId: 'node_phase3_end'
  },
  {
    id: 'node_yuanshi_sage_way',
    chapter: '专属剧情',
    phase: 'hongjun_lecture',
    type: 'story',
    title: '元始证道',
    content: `作为元始天尊，你以盘古正宗自居。

在紫霄宫听道时，你占据了第二个蒲团，获得了鸿蒙紫气。

「吾乃盘古正宗，圣位当属吾！」

你开始思考自己的证道之路。你决定以功德证道——立教传道，积累功德。

「吾当立阐教，阐明天道……」

你开始筹备立教之事。阐教，意为阐明天道，教化众生。你将收徒传道，让阐教成为洪荒第一大教。

「阐教……当立！」

你望向昆仑山，那里将成为阐教的道场。你将收十二金仙为徒，让阐教威震洪荒。

「吾之弟子，当为洪荒大能……」

你开始思考收徒之事。谁将成为你的弟子？谁将继承阐教的道统？

「姜子牙……申公豹……十二金仙……」

你心中已有了人选。阐教，将在你的带领下，成为洪荒的圣地。`,
    characterRestrictions: ['yuan_shi'],
    effects: [
      { type: 'set_flag', target: 'flag_yuanshi_sage_way', value: true },
      { type: 'attribute_change', target: 'daohang', value: 20 }
    ],
    autoNextId: 'node_phase3_end'
  },
  {
    id: 'node_tongtian_sage_way',
    chapter: '专属剧情',
    phase: 'hongjun_lecture',
    type: 'story',
    title: '通天证道',
    content: `作为通天教主，你以杀伐之道闻名。

在紫霄宫听道时，你占据了第三个蒲团，获得了鸿蒙紫气。

「圣位有缘者得之，吾当仁不让！」

你开始思考自己的证道之路。你决定以功德证道——立教传道，积累功德。

「吾当立截教，截取一线天机……」

你开始筹备立教之事。截教，意为截取天机，教化万物。你将广收门徒，让截教成为洪荒第一大教。

「截教……当立！」

你望向东海金鳌岛，那里将成为截教的道场。你将收万仙为徒，让截教威震洪荒。

「吾之弟子，当为万仙来朝……」

你开始思考收徒之事。不同于阐教的精英路线，你将广收门徒，有教无类。

「赵公明……三霄……多宝……」

你心中已有了人选。截教，将在你的带领下，成为洪荒最庞大的教派。

「万仙来朝……截教当兴！」`,
    characterRestrictions: ['tongtian'],
    effects: [
      { type: 'set_flag', target: 'flag_tongtian_sage_way', value: true },
      { type: 'attribute_change', target: 'daohang', value: 20 }
    ],
    autoNextId: 'node_phase3_end'
  }
];

for (const node of sagesNodes) {
  const existing = data.storyNodes.find(n => n.id === node.id);
  if (!existing) {
    data.storyNodes.push(node);
    newNodeCount++;
    console.log('  ✅ 已添加节点: ' + node.id);
  }
}

// ==================== 2. 扩充都天神煞大阵 ====================
console.log('\n【2】扩充都天神煞大阵');

const dutianNode = data.storyNodes.find(n => n.id === 'node_zuwu_final_battle');
if (dutianNode) {
  dutianNode.content = `巫妖决战，十二祖巫齐聚。

**都天神煞大阵——巫族最强绝学！**

十二祖巫手牵手，围成一个圆圈。他们的元神开始融合，盘古的血脉在体内沸腾。

「盘古父神，请赐吾等力量！」

十二祖巫的元神融合，一尊高达万丈的盘古真身缓缓浮现。那真身手持开天斧，威压如山，仿佛盘古重生！

**都天神煞大阵的奥秘：**

十二祖巫，对应十二都天神煞。每一尊神煞，都蕴含着盘古的一成力量。

帝江——空间神煞，瞬息万里。
句芒——木之神煞，万物生长。
祝融——火之神煞，烈焰滔天。
蓐收——金之神煞，肃杀之气。
共工——水之神煞，洪水滔天。
玄冥——冰之神煞，冰封万里。
后土——土之神煞，大地守护。
强良——雷之神煞，天雷滚滚。
烛九阴——时间神煞，睁眼昼闭眼夜。
天吴——风之神煞，风卷残云。
翕兹——电之神煞，电闪雷鸣。
奢比尸——天气神煞，变幻莫测。

十二神煞合一，便是盘古真身！

「盘古父神，请赐吾等力量！」

盘古真身挥动开天斧，那斧光划破天际，与帝俊的周天星斗大阵硬撼。

「轰隆——！！」

天地震动，日月无光。两大阵法的碰撞，让洪荒都在颤抖。

帝江以空间神通，瞬息穿梭战场，斩杀无数妖神。

祝融驾驭烈焰，焚烧天庭的宫殿。

共工召唤洪水，淹没天庭的根基。

烛九阴以时间之力，让妖族陷入时间迷阵。

十二祖巫联手，威势无双！

「妖族，今日便是天庭的覆灭之时！」帝江怒吼。

但帝俊以身祭阵，周天星斗大阵的威力再增一筹。

「太一，吾弟……吾先走一步……」

两大阵法的对决，将决定洪荒的命运……`;

  console.log('  ✅ 已扩充都天神煞大阵节点');
}

// ==================== 3. 扩充女娲造人过程 ====================
console.log('\n【3】扩充女娲造人过程');

const zaorenNode = data.storyNodes.find(n => n.id === 'node_phase3_nuwa_create_human');
if (zaorenNode) {
  zaorenNode.content = `你——女娲，行走于洪荒大地。

你看到洪荒虽然生机勃勃，但缺少一种智慧生灵。三族争霸，巫妖对峙，洪荒需要一个新的种族来平衡这一切。

「吾当创造一个新的种族……」

你开始寻找造人的材料。

**九天息壤**——你飞上九天，采集那最纯净的息壤。九天息壤，乃是天地初开时的泥土，蕴含着无穷的生机。

「息壤在手，造人有基……」

**三光神水**——你来到东海，采集那日月星三光凝聚的神水。三光神水，可让泥土化生，赋予生命。

「神水在手，造人有源……」

**功德金光**——你以自身的功德，化作金光，照耀造人的过程。

「功德在手，造人有灵……」

你开始捏土造人。

你取九天息壤，以三光神水调和，捏出人形的轮廓。那轮廓虽是泥土，却蕴含着生命的气息。

「吹气成人……」

你对着泥土人形吹气，那气中蕴含着你的神力。泥土人形开始活动，化作真正的生灵。

「第一个人类……诞生了！」

你继续捏土造人，一个又一个人类诞生。你捏出男人和女人，让他们可以繁衍后代。

「人族……当为天地主角！」

天降无量功德，你——女娲，以造人之功，证得混元道果，成为洪荒第二位圣人！

「女娲娘娘功德无量！」无数生灵跪拜，感谢女娲的造人之恩。

人族诞生，将成为洪荒的未来。巫妖两族的争斗，终将被人族所终结。

而你，作为人族的创造者，将永远被人族铭记。`;

  console.log('  ✅ 已扩充女娲造人节点');
}

// ==================== 4. 扩充红云被杀细节 ====================
console.log('\n【4】扩充红云被杀细节');

const hongyunDeathNodes = [
  {
    id: 'node_hongyun_chased',
    chapter: '专属剧情',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '红云逃亡',
    content: `你——红云，让座之后，失去了鸿蒙紫气。

但你的善良，却换来了鲲鹏的记恨。

「红云，你让座是假，博取名声是真！」鲲鹏冷笑，「今日吾便让你知道，善良在洪荒，是最愚蠢的选择！」

鲲鹏开始追杀你。你虽然是大能，但鲲鹏有混沌钟在手，你根本不是对手。

「鲲鹏……吾不过是好心让座……」

「好心？」鲲鹏怒吼，「你让吾在众人面前丢脸！这因果，今日便了结！」

你开始逃亡。你化作红云，飘荡在洪荒天地之间。但鲲鹏紧追不舍，他的速度极快，你根本无法摆脱。

「镇元子道友……」你向镇元子求助。

镇元子是你的好友，他收留了你，让你在他的道场中躲避。

「红云道友，鲲鹏那厮，吾来挡他！」镇元子怒道。

但鲲鹏并不罢休。他在镇元子的道场外叫阵，要镇元子交出红云。

「镇元子，你若不交出红云，吾便毁了你的道场！」

镇元子冷笑：「鲲鹏，你若敢动手，吾便与你拼了！」

两人对峙，但你知道，这因果无法避免。你不想连累镇元子。

「镇元子道友……吾去也……」

你走出镇元子的道场，面对鲲鹏。`,
    characterRestrictions: ['hongyun'],
    effects: [
      { type: 'set_flag', target: 'flag_hongyun_chased', value: true },
      { type: 'attribute_change', target: 'qiyun', value: -20 }
    ],
    autoNextId: 'node_hongyun_death'
  },
  {
    id: 'node_hongyun_death',
    chapter: '专属剧情',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '红云陨落',
    content: `你面对鲲鹏，心中满是悲凉。

「鲲鹏……吾不过是让座……」

「让座？」鲲鹏冷笑，「你让吾在众人面前丢脸，这因果，今日便了结！」

鲲鹏手持混沌钟，向你攻来。你虽然是大能，但面对混沌钟的威压，你根本无法抵挡。

「轰——！！」

混沌钟的攻击，击穿了你的护体神光。你的身躯开始崩裂。

「吾……不过是善良……」

「善良？」鲲鹏怒吼，「在洪荒，善良就是愚蠢！你让座，失去了鸿蒙紫气；你善良，换来了死亡！」

你的身躯在混沌钟的力量下化为齑粉。但你的元神，却被镇元子救下。

「红云道友！」镇元子悲愤地怒吼，「鲲鹏，吾必为你报仇！」

镇元子将你的残魂收入袖中，化作一道遁光，逃离了战场。

鲲鹏冷笑：「镇元子，你救得了他的残魂，救不了他的命。这因果，吾已了结！」

你——红云，陨落了。但你的善良，将永远被洪荒铭记。

「善良……真的是愚蠢吗……」

你的残魂在镇元子袖中，心中满是疑问。这洪荒，难道真的容不下善良？

「红云道友……」镇元子叹息，「吾当为你寻得重生之法……」

但你知道，这因果，或许永远无法了结。`,
    characterRestrictions: ['hongyun'],
    effects: [
      { type: 'set_flag', target: 'flag_hongyun_dead', value: true },
      { type: 'attribute_change', target: 'qiyun', value: -30 }
    ],
    autoNextId: 'node_phase4_choice'
  }
];

for (const node of hongyunDeathNodes) {
  const existing = data.storyNodes.find(n => n.id === node.id);
  if (!existing) {
    data.storyNodes.push(node);
    newNodeCount++;
    console.log('  ✅ 已添加节点: ' + node.id);
  }
}

// ==================== 更新版本号 ====================
data.meta.version = '4.14.0';
data.meta.lastUpdated = new Date().toISOString();

// ==================== 保存 ====================
const outputPath = path.join(__dirname, 'game_data_full_v4.14.0.json');
fs.writeFileSync(outputPath, JSON.stringify(data, null, 2), 'utf8');
console.log('\n[系统] 保存完成: ' + outputPath);
console.log('[系统] 新增节点数: ' + newNodeCount);

console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           洪荒神话 v4.14.0 设定完善修订完成！          ║');
console.log('╚════════════════════════════════════════════════════════╝');