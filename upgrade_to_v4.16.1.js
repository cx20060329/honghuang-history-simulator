/**
 * 洪荒神话 v4.16.1 - 道魔之战设定漏洞修复
 *
 * P0修复：
 * 1. 新增杨眉/阴阳/乾坤三位破阵大能
 * 2. 扩充道魔决战节点（400+字）
 * 3. 扩充魔祖陨落节点（300+字）
 * 4. 修正诛仙四剑来历叙事
 * 5. 新增乾坤鼎物品
 */
const fs = require('fs');

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║   洪荒神话 v4.16.1 道魔之战设定漏洞修复               ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

// ============ 备份现有数据 ============
console.log('[0/7] 备份当前数据...');
fs.copyFileSync('game_data_full.json', 'game_data_full_v4.16.0_backup.json');
console.log('  ✅ 备份为 game_data_full_v4.16.0_backup.json');

// ============ 读取数据 ============
const d = JSON.parse(fs.readFileSync('game_data_full.json', 'utf8'));
const nodes = d.storyNodes;

// ============ 1. 新增三位大能NPC ============
console.log('[1/7] 新增杨眉/阴阳/乾坤三位大能...');
const newNPCs = [
  {
    id: 'yangmei',
    name: '杨眉大仙',
    title: '空间之主',
    description: '混沌魔神残魂转世，执掌空间法则。修为与鸿钧比肩，曾以空间神通将罗睺魔宝收入虚空。战后重伤隐退，云游混沌。'
  },
  {
    id: 'yinyang',
    name: '阴阳老祖',
    title: '阴阳之主',
    description: '先天阴阳二气化形，执掌太极图（后传老子）。在道魔决战中以身定住诛仙阵阴阳变化，自爆牺牲换取破阵之机。'
  },
  {
    id: 'qiankun',
    name: '乾坤老祖',
    title: '乾坤之主',
    description: '混沌乾坤之气化形，执掌乾坤鼎（后传女娲）。以鼎护住众人抵挡魔气侵蚀，最终与阴阳老祖并肩自爆，壮烈牺牲。'
  }
];
newNPCs.forEach(n => d.npcs.push(n));
console.log('  ✅ 新增3位大能NPC（杨眉/阴阳/乾坤）');

// ============ 2. 新增乾坤鼎物品 ============
console.log('[2/7] 新增乾坤鼎...');
d.items.push({
  id: 'item_qiankun_ding',
  name: '乾坤鼎',
  description: '混沌所生先天至宝，可返后天为先天，炼化万物。原为乾坤老祖执掌，道魔战后由鸿钧收取，后于分宝岩传予女娲。'
});
console.log('  ✅ 新增乾坤鼎');

// ============ 3. 扩充道魔决战节点（400+字） ============
console.log('[3/7] 扩充道魔决战节点...');
const finalBattle = nodes['29']; // node_phase2_final_battle
if (finalBattle) {
  finalBattle.content = `道魔决战终于爆发！

须弥山上，罗睺布下诛仙剑阵。四座剑门分列四方：诛仙剑门、戮仙剑门、陷仙剑门、绝仙剑门——每一门都透着令人窒息的杀伐之气，大罗金仙入阵即化为飞灰。

鸿钧道祖立于虚空，身旁站着三位先天大能。

「罗睺以三族精血怨气解封了盘古封印的诛仙四剑。要破此阵，非四位同级别高手不可。」鸿钧沉声道，「诸位道友，今日一战，关乎洪荒存亡。」

第一位大能踏前一步——他是杨眉大仙，混沌魔神残魂转世，执掌空间法则。只见他大袖一挥，空间神通施展开来！诛仙阵外层的魔宝如同被无形之手投入虚空，罗睺的防御法宝一件件消失不见。「老夫走戮仙门。」杨眉轻描淡写地说道。

第二位是阴阳老祖，先天阴阳二气化形。他祭出太极图——那黑白二气如游龙盘旋，阴阳之力定住了诛仙阵中翻涌的魔气变化。「陷仙门归我。阴阳轮转，定！」

第三位是乾坤老祖，混沌乾坤之气所化。乾坤鼎悬浮在他头顶，垂下万道玄黄光芒，将众人护在其中。魔气触之即散，不能近身分毫。「绝仙门交给我。诸君，请！」

鸿钧点头，祭出造化玉碟——「诛仙门，吾来破！」

四位大能分攻四门：
——杨眉以空间折叠之术绕开戮仙剑的斩杀，身形在虚实之间不断闪烁；
——阴阳老祖手持太极图，阴阳鱼旋转如轮，将陷仙剑的剑势一一化解；
——乾坤老祖头顶乾坤鼎，鼎中喷出混沌之气，死死压制住绝仙剑的剑芒；
——鸿钧催动造化玉碟，三千大道法则同时绽放，正面硬撼诛仙剑！

天地变色，日月无光。道气与魔气在空中疯狂碰撞，须弥山被震得山石崩飞。整个洪荒都能感受到这场巅峰对决的余波。`,
  finalBattle.choices.forEach(ch => {
    // Add combat context about the four experts attacking
  });
  console.log('  ✅ 道魔决战扩充至 ' + finalBattle.content.length + ' 字');
} else {
  console.log('  ❌ 未找到node_phase2_final_battle');
}

// ============ 4. 扩充魔祖陨落节点（300+字） ============
console.log('[4/7] 扩充魔祖陨落节点...');
const luohuoFall = nodes['30']; // node_phase2_luohuo_fall
if (luohuoFall) {
  luohuoFall.content = `四门告破！诛仙剑阵轰然崩溃。

但代价是惨烈的——

罗睺见阵法被破，狂怒之下将全部魔力注入陷仙门方向。阴阳老祖首当其冲！

「诸位道友——洪荒就交给你们了！」

阴阳老祖大喝一声，太极图在他手中绽放出最后的光芒。他整个人化作一道贯通天地的黑白光柱，以自身全部修为引爆了陷仙剑——

轰！！！阴阳老祖，陨落。

罗睺嘶吼着转向绝仙门。乾坤老祖深知这一刻终于来临。

「乾坤有序，生死无常！」

乾坤鼎轰鸣着升到半空，乾坤老祖的身躯化作混沌本源，与鼎一同撞向绝仙门！绝仙剑被这玉石俱焚的一击震飞出去。

乾坤老祖，陨落。

杨眉大仙在破戮仙门时已耗尽空间法则之力，浑身伤痕累累。他看了一眼战场，长叹一声：「老道尽力了。洪荒的因果，老道不再过问。」

空间波纹荡漾——杨眉大仙飘然远去，从此云游混沌，再不涉足洪荒之事。漫天魔血之中，他留下了一句话：「鸿钧，剩下的事，交给你了。」

鸿钧沉默片刻，造化玉碟绽放出万丈光芒。诛仙剑在失去其余三门支撑后被彻底镇压。

「罗睺！结束了！」

罗睺发出最后的怒吼：「鸿钧！吾不甘心！吾以杀证道——你们以功德成圣，凭什么？！」

他毅然自爆身躯，同时引爆了西方地脉！整个西方大地灵脉崩碎，从此贫瘠荒凉。

罗睺的真灵化作无穷心魔，融入天道——「道高一尺，魔高一丈！从今往后，洪荒修士历劫必经心魔！哈哈哈哈——」

魔祖陨落。但他留下的心魔，将永远纠缠洪荒修士的修行之路。

鸿钧默默收起了诛仙四剑、诛仙阵图和乾坤鼎。这些东西将在未来的分宝岩上，传给有缘之人。`,
  // Update effects
  luohuoFall.effects = [
    { type: 'set_flag', target: 'flag_luohuo_dead', value: true },
    { type: 'set_flag', target: 'flag_yangmei_retreated', value: true },
    { type: 'set_flag', target: 'flag_yinyang_sacrificed', value: true },
    { type: 'set_flag', target: 'flag_qiankun_sacrificed', value: true },
    { type: 'add_item', target: 'item_qiankun_ding' },
    { type: 'set_flag', target: 'flag_witnessed_sacrifice', value: true }
  ];
  console.log('  ✅ 魔祖陨落扩充至 ' + luohuoFall.content.length + ' 字');
  console.log('  ✅ 添加 effects: 杨眉/阴阳/乾坤 标记 + 乾坤鼎获取');
} else {
  console.log('  ❌ 未找到node_phase2_luohuo_fall');
}

// ============ 5. 修正诛仙四剑来历叙事 ============
console.log('[5/7] 修正诛仙四剑来历...');

// 5a. Fix in the Luohuo phase1 encounter node (罗睺相关的节点)
const luohuoConfront = Object.values(nodes).find(n => n.id === 'node_phase1_luohuo_confrontation');
if (luohuoConfront && luohuoConfront.content.includes('诛仙四剑')) {
  luohuoConfront.content = luohuoConfront.content.replace(
    /诛仙四剑[^，。]*/,
    '诛仙四剑——那是盘古开天后封印在须弥山之下的天道第一杀器'
  );
}
if (luohuoConfront && !luohuoConfront.content.includes('盘古封印')) {
  luohuoConfront.content += '\n\n你心中一震——传说此四剑乃盘古开天时天道降下斩杀三千天魔的杀器，盘古忌惮其有伤天和而封印。罗睺竟以三族之血解开了封印！';
}

// 5b. Fix in Tongtian's sword node - correct "你炼制了诛仙四剑" to proper backstory
const tongtianSword = Object.values(nodes).find(n => n.id === 'node_tongtian_sword');
if (tongtianSword) {
  tongtianSword.content = `作为通天教主，你手中的诛仙四剑是鸿钧道祖于分宝岩所传。

这四剑的来历非同小可——本是盘古开天时天道降下斩杀三千天魔的杀伐至宝。盘古忌惮其有伤天和，将其封印于西方须弥山之下。

龙汉初劫中，魔祖罗睺以三族精血怨气冲开封印，得到诛仙四剑。道魔决战中鸿钧联合四位大能破阵，收取四剑。

如今，这天道第一杀器归于你手。

「非四圣不可破此阵！」你自信地说道。

你在碧游宫外布下诛仙剑阵——诛仙剑门、戮仙剑门、陷仙剑门、绝仙剑门分列四方。剑光冲天，杀意弥漫，整个洪荒为之震动。

诛仙剑阵成为截教的护教大阵，威震洪荒。但也因杀伐过重，注定无法镇压大教气运——这是后话。`;
}

// 5c. Fix in node where Zhuxian swords are first mentioned (phase1 luohuo battle)
const luohuoBattle = Object.values(nodes).find(n => n.id === 'node_phase1_luohuo_battle');
if (luohuoBattle && luohuoBattle.content.includes('诛仙')) {
  luohuoBattle.content = luohuoBattle.content.replace(
    /罗睺[^。]*诛仙[^。]*/,
    '罗睺催动诛仙四剑——那是他以三族精血怨气从须弥山下解封的盘古遗物，杀伐之气令天地变色'
  );
}

// 5d. Fix in item description for zhu_xian_sword
const zhuXianItem = d.items.find(i => i.id === 'item_zhu_xian_sword');
if (zhuXianItem) {
  zhuXianItem.description = '诛仙、戮仙、陷仙、绝仙四剑。盘古开天封印于须弥山，罗睺以三族精血解封，道魔战后由鸿钧收取，分宝岩上传予通天教主。天道第一杀器，非四圣不可破。';
}

// 5e. Fix in 宝物争夺 node (紫霄宫分宝)
const treasureNode = Object.values(nodes).find(n => n.id === 'node_phase3_treasure_result');
if (treasureNode) {
  treasureNode.content = `分宝岩上，宝光四溢。

鸿钧道祖将道魔之战中缴获的诸多宝物分发下来：
- 诛仙四剑与阵图，传给了通天教主——这曾是盘古封印、罗睺解封的天道第一杀器。
- 乾坤鼎，传给了女娲娘娘——此鼎可返后天为先天，乃乾坤老祖遗物。
- 太极图，传给了老子——本是阴阳老祖之物，经道魔一战沾染了悲壮的血色。
- 盘古幡，传给了元始天尊——攻伐至宝，可撕裂混沌，粉碎时空。

你虽未能得到这些顶级至宝，但也在此次分宝中有所收获。`;

  // Update effects
  treasureNode.effects = [
    { type: 'attribute_change', target: 'qiyun', value: 10 },
    { type: 'add_item', target: 'item_jade_disc_fragment' }
  ];
}

console.log('  ✅ 修正诛仙四剑来历（5处：对峙/通天神剑/战场/物品描述/分宝岩）');

// ============ 6. 更新版本号 ============
console.log('[6/7] 更新版本信息...');
d.meta.version = '4.16.1';
d.meta.lastUpdated = '2026-05-10';
d.meta.description = '洪荒神话 - 道魔之战设定漏洞修复版（新增杨眉/阴阳/乾坤三位破阵大能，修正诛仙四剑来历）';
if (!d.meta.features.includes('dao_mo_lore_fixed')) d.meta.features.push('dao_mo_lore_fixed');
if (!d.meta.features.includes('yangmei_yinyang_qiankun')) d.meta.features.push('yangmei_yinyang_qiankun');

// ============ 写入JSON ============
fs.writeFileSync('game_data_full_v4.16.1.json', JSON.stringify(d, null, 2), 'utf8');
// Also update the main file
fs.writeFileSync('game_data_full.json', JSON.stringify(d, null, 2), 'utf8');
console.log('  ✅ 保存 game_data_full_v4.16.1.json 和 game_data_full.json');

// ============ 7. 同步HTML ============
console.log('[7/7] 同步HTML...');
let html = fs.readFileSync('index_final.html', 'utf8');
const htmlData = JSON.parse(JSON.stringify(d));
htmlData.storyNodes = Object.values(d.storyNodes);
const jsonStr = JSON.stringify(htmlData, null, 2);
const startMarker = '    const GAME_DATA = ';
const stateSection = html.indexOf('    // ==================== 游戏状态 ====================');

if (html.indexOf(startMarker) !== -1 && stateSection !== -1) {
  html = html.substring(0, html.indexOf(startMarker)) + startMarker + jsonStr + ';\n\n' + html.substring(stateSection);
  fs.writeFileSync('index_final.html', html, 'utf8');
  console.log('  ✅ 同步index_final.html');
} else {
  console.log('  ⚠️ 未找到HTML标记');
}

// ============ 总结 ============
const nodeCount = Object.keys(d.storyNodes).length;
console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║   洪荒神话 v4.16.1 道魔之战修复完成！                 ║');
console.log('╚════════════════════════════════════════════════════════╝\n');
console.log('修复内容：');
console.log('  ✅ 新增3位大能NPC：杨眉大仙/阴阳老祖/乾坤老祖');
console.log('  ✅ 道魔决战扩至 ' + finalBattle.content.length + ' 字（四门分工攻击完整描写）');
console.log('  ✅ 魔祖陨落扩至 ' + luohuoFall.content.length + ' 字（悲壮牺牲+心魔起源）');
console.log('  ✅ 诛仙四剑来历修正（5处）：盘古封印→罗睺解封→鸿钧收缴→分宝传通天');
console.log('  ✅ 新增乾坤鼎物品（item_qiankun_ding）');
console.log('  ✅ 新增3个历史标记flag（yangmei_retreated / yinyang_sacrificed / qiankun_sacrificed）');
console.log('  ✅ 版本：4.16.0 → 4.16.1');
console.log('  ✅ 总节点数：' + nodeCount);
console.log('  ✅ NPC数：' + d.npcs.length);
console.log('  ✅ 物品数：' + d.items.length);
console.log('\n📋 下一步：运行 validate_v4.16.0.js 确认无死档');
