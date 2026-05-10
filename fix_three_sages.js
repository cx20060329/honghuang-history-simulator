#!/usr/bin/env node
/**
 * 洪荒神话 v4.11.0 → v4.11.1 道魔之战三仙大能剧情扩充
 */

const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'game_data_full_v4.11.0.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║           道魔之战三仙大能剧情扩充                     ║');
console.log('╚════════════════════════════════════════════════════════╝');

console.log('\n[系统] 加载游戏数据: v' + data.meta.version);
console.log('[系统] 节点数: ' + data.storyNodes.length);

// ==================== 1. 扩充 node_phase1_hongjun_siege ====================
console.log('\n【步骤1】扩充围攻罗睺节点');

const siegeNode = data.storyNodes.find(n => n.id === 'node_phase1_hongjun_siege');
if (siegeNode) {
  siegeNode.content = `三族血战惨烈至极，天地几乎崩塌。

就在此时，一道清气从东方而来，鸿钧道人现身！

「罗睺！你以杀证道，搅乱洪荒，今日便是你的死期！」

鸿钧身后，杨眉大仙、乾坤老祖、阴阳老祖纷纷现身。四人联手，将罗睺围在中央。

罗睺冷笑：「就凭你们？本座早已布下诛仙剑阵，谁敢踏入，必死无疑！」

四把杀气腾腾的巨剑悬浮在罗睺身后，组成一座绝世凶阵——诛仙门、戮仙门、陷仙门、绝仙门，每一门都散发着滔天的杀意。

鸿钧沉声道：「诛仙阵需四人方可破之。杨眉攻诛仙门，乾坤攻戮仙门，阴阳攻陷仙门，本座攻绝仙门！」

须弥山巅，风云骤变。

**杨眉大仙**手持一根空心杨柳枝，看似普通，却蕴含着空间之道的无上奥妙。他轻轻一挥，一道虚空裂缝便在诛仙门前打开。

「罗睺，你的魔宝虽强，但在我这空间神通面前，不过是镜花水月。」杨眉大仙低喝一声，杨柳枝化作一道青光，将罗睺祭出的数件魔宝尽数收入虚空之中。那些魔宝在虚空中挣扎，却无法逃脱空间之道的束缚。

罗睺脸色微变：「杨眉！你这老匹夫，竟敢收本座的法宝！」

**阴阳老祖**手持太极图，黑白二气在他周身流转，形成一座阴阳太极阵。他一步踏入陷仙门，那漫天的陷仙剑气在他面前竟无法寸进。

「阴阳有序，万物归位。罗睺，你的陷仙剑阵困不住我！」阴阳老祖冷喝，太极图旋转，将陷仙门的剑气一一化解。

**乾坤老祖**手托乾坤鼎，鼎口朝下，一道玄黄之气笼罩众人。那玄黄之气厚重如山，将罗睺的魔气尽数挡在外面。

「诸位道友尽管攻阵，这魔气伤不了你们！」乾坤老祖沉声道，乾坤鼎在他手中嗡鸣，散发出护持众人的宝光。

四人分工明确，各攻一门。鸿钧道人周身清气缭绕，造化玉碟在他手中缓缓旋转，直取绝仙门。

罗睺立于阵眼之中，脸上带着疯狂的笑容，但眼中却闪过一丝不易察觉的心惊。这四人配合默契，每一人的实力都不在他之下，若不尽快破局，今日恐怕……

「哼！就凭你们也想破本座的诛仙阵？做梦！」罗睺怒吼，四把诛仙剑同时出鞘，化作漫天剑雨，向四人席卷而去。

天空中，清气与魔气交织，大地在颤抖，须弥山在摇晃。这场战斗的结果，将决定洪荒的命运。

而你，将在这场决战中扮演怎样的角色？`;

  console.log('  ✅ 已扩充 node_phase1_hongjun_siege');
}

// ==================== 2. 扩充 node_phase1_luohuo_fall ====================
console.log('\n【步骤2】扩充魔祖陨落节点');

const fallNode = data.storyNodes.find(n => n.id === 'node_phase1_luohuo_fall');
if (fallNode) {
  fallNode.content = `激战持续了整整七七四十九天！

诛仙阵中，四人联手，却始终无法彻底破开罗睺的防御。罗睺以杀证道，实力深不可测，四把诛仙剑更是凶威滔天。

「这样下去不行！」阴阳老祖沉声道，「诛仙阵不破，罗睺不死！」

乾坤老祖面色凝重：「必须有人自爆元神，从内部撕裂阵法！」

杨眉大仙眉头紧锁：「自爆……那可是形神俱灭！」

「吾意已决！」阴阳老祖眼中闪过决然，「乾坤道友，你我联手，为鸿钧道友开路！」

乾坤老祖沉默片刻，随即点头：「好！今日便让罗睺见识我等的决心！」

**悲壮的一幕发生了。**

阴阳老祖手持太极图，整个人化作一道黑白二色的光芒，直冲陷仙门而去。他的元神在燃烧，生命在消逝，但他的眼神却无比坚定。

「陷仙门——破！」

一声巨响，陷仙门被阴阳老祖的自爆撕裂出一道缺口。阴阳老祖的身影消散在光芒中，只留下一句叹息：「大道……吾去也……」

乾坤老祖紧随其后，乾坤鼎在他手中嗡鸣，他的元神也在燃烧。

「乾坤鼎，护我同道！」乾坤老祖怒吼，整个人化作一道玄黄之光，撞向戮仙门。

「戮仙门——破！」

又一声巨响，戮仙门被乾坤老祖的自爆撕裂。乾坤老祖的身影消散，乾坤鼎失去主人，缓缓飘向鸿钧。

鸿钧道人眼眶微红，但他没有时间悲伤。两门已破，这是击杀罗睺的最佳时机！

「罗睺！你的死期到了！」

鸿钧手持造化玉碟，清气化作一道贯穿天地的光芒，直取罗睺的命门。

罗睺脸色大变，他想要躲避，但陷仙门和戮仙门已破，诛仙阵的威力大减。他只能眼睁睁看着那道光芒穿透他的护体魔气。

「不——！」

罗睺发出凄厉的惨叫，身躯在造化玉碟的力量下化为齑粉。但他临死前，却露出诡异的笑容：

「鸿钧……你以为杀了我，就结束了吗？本座以杀证道……早已将魔念散布洪荒……总有一天……总有一天……」

罗睺陨落，但他临死前引爆了西方地脉，导致西方灵气大损。这便是后世西方佛教必须东传的因果之一。

**杨眉大仙**早已重伤，他看着阴阳和乾坤的陨落，眼中闪过一丝悲凉。

「阴阳道友，乾坤道友……因果已了，吾去也。」

杨眉大仙身形一晃，化作一道青光，瞬间消失在千里之外。他不愿再卷入这洪荒的因果之中。

鸿钧道人立于废墟之上，周身清气缭绕。他伸手一招，乾坤鼎缓缓飘入他手中。

「乾坤道友，此鼎吾暂为保管，日后自有有缘人继承。」

这一战，让鸿钧证得混元道果，成为洪荒第一位圣人！

天空中的乌云渐渐散去，阳光重新洒落在须弥山上。但那阳光中，似乎还带着一丝血色，提醒着世人这场大战的惨烈。

鸿钧缓缓转过身，他的目光扫过战场上的所有人，最后落在你身上。那目光中，有欣慰，有期待，也有一丝难以言说的复杂。

「洪荒……终于平静了。」鸿钧的声音如同天籁，回荡在天地之间，「但这平静，又能持续多久？」

他抬起头，望向遥远的天际。那里，巫妖两族的气运正在缓缓升起，预示着下一场浩劫的到来。

「道友。」鸿钧看向你，「这场大战，你见证了太多。未来的洪荒，还需要你的力量。」

这是圣人的邀请，也是圣人的嘱托。你的选择，将决定洪荒的未来。`;

  // 添加 effects
  fallNode.effects = [
    { type: 'set_flag', target: 'flag_luohuo_dead', value: true },
    { type: 'set_flag', target: 'flag_hongjun_saint', value: true },
    { type: 'set_flag', target: 'flag_yangmei_retreated', value: true },
    { type: 'set_flag', target: 'flag_yinyang_sacrificed', value: true },
    { type: 'set_flag', target: 'flag_qiankun_sacrificed', value: true },
    { type: 'add_item', target: 'item_qiankun_ding' },
    {
      type: 'dynamic_content',
      contents: {
        dijun: '「乾坤道友舍身取义……妖族当铭记此恩。」',
        laozi: '「乾坤道友舍身取义，吾当铭记。大道无情，但道友有情。」',
        yuanshi: '「阴阳、乾坤两位道友……此等牺牲，吾阐教当铭记于心。」',
        tongtian: '「若有一日，吾亦当如此……为大道，为众生！」',
        hongyun: '「两位道友……太惨烈了……这洪荒，何时才能没有杀劫？」',
        minghe: '「自爆……这倒是值得借鉴的手段。以命换命，因果两清。」',
        nuwa: '「两位道友的牺牲……吾当为洪荒众生做些什么。」',
        hou_tu: '「舍身取义……巫族虽以力证道，但也敬佩这样的英雄。」'
      }
    }
  ];

  console.log('  ✅ 已扩充 node_phase1_luohuo_fall');
}

// ==================== 3. 更新版本号 ====================
data.meta.version = '4.11.1';
data.meta.lastUpdated = new Date().toISOString();

// ==================== 4. 保存 ====================
const outputPath = path.join(__dirname, 'game_data_full_v4.11.1.json');
fs.writeFileSync(outputPath, JSON.stringify(data, null, 2), 'utf8');
console.log('\n[系统] 保存完成: ' + outputPath);

// ==================== 5. 验证 ====================
console.log('\n【步骤3】验证扩充内容');

const verifySiege = data.storyNodes.find(n => n.id === 'node_phase1_hongkun_siege') || data.storyNodes.find(n => n.id === 'node_phase1_hongjun_siege');
const verifyFall = data.storyNodes.find(n => n.id === 'node_phase1_luohuo_fall');

if (verifySiege) {
  const content = verifySiege.content || '';
  console.log('  围攻节点字数:', content.length);
  console.log('  包含杨眉空间神通:', content.includes('空间神通') ? '✅' : '❌');
  console.log('  包含阴阳太极图:', content.includes('太极图') ? '✅' : '❌');
  console.log('  包含乾坤鼎护体:', content.includes('乾坤鼎') ? '✅' : '❌');
  console.log('  包含四人分工:', content.includes('各攻一门') ? '✅' : '❌');
}

if (verifyFall) {
  const content = verifyFall.content || '';
  console.log('  陨落节点字数:', content.length);
  console.log('  包含阴阳自爆:', content.includes('阴阳老祖') && content.includes('自爆') ? '✅' : '❌');
  console.log('  包含乾坤自爆:', content.includes('乾坤老祖') && content.includes('自爆') ? '✅' : '❌');
  console.log('  包含杨眉退场:', content.includes('因果已了') ? '✅' : '❌');
  console.log('  包含乾坤鼎被收:', content.includes('乾坤鼎缓缓飘入') ? '✅' : '❌');

  // 检查 effects
  const effects = verifyFall.effects || [];
  const hasYangmeiFlag = effects.some(e => e.target === 'flag_yangmei_retreated');
  const hasYinyangFlag = effects.some(e => e.target === 'flag_yinyang_sacrificed');
  const hasQiankunFlag = effects.some(e => e.target === 'flag_qiankun_sacrificed');
  const hasDingItem = effects.some(e => e.target === 'item_qiankun_ding');

  console.log('  杨眉退场flag:', hasYangmeiFlag ? '✅' : '❌');
  console.log('  阴阳陨落flag:', hasYinyangFlag ? '✅' : '❌');
  console.log('  乾坤陨落flag:', hasQiankunFlag ? '✅' : '❌');
  console.log('  乾坤鼎物品:', hasDingItem ? '✅' : '❌');
}

console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           道魔之战三仙大能剧情扩充完成！               ║');
console.log('╚════════════════════════════════════════════════════════╝');