#!/usr/bin/env node
const fs = require('fs');
const data = JSON.parse(fs.readFileSync('./game_data_full_v4.7.json', 'utf8'));

const zixiaoNodes = [
  // 第一次讲道
  { id: 'node_phase3_first_lecture_pre', phase: 3, type: 'story', title: '紫霄宫开，众生齐聚', content: '道魔之战落幕，鸿钧成圣。混沌深处，一座紫气缭绕的宫殿缓缓浮现——紫霄宫。一道金光传遍洪荒：「吾将于紫霄宫开坛讲道，有缘者皆可来听。」洪荒震动，无数大能纷纷前往。你也踏上了前往紫霄宫的路途。', autoNextId: 'node_phase3_pu_tuan_struggle' },
  { id: 'node_phase3_pu_tuan_struggle', phase: 3, type: 'story', title: '蒲团之争', content: '紫霄宫内，六个蒲团静静摆放。帝俊、太一、老子、元始、通天、女娲、接引、准提、鲲鹏、红云等人齐聚。争夺蒲团时，红云见鲲鹏势单力薄，主动让出蒲团。鲲鹏却因此记恨红云，认为这是羞辱。最终，帝俊、太一、老子、元始、通天、女娲占据六个蒲团。', choices: [{ text: '占据一个蒲团', nextNodeId: 'node_phase3_first_lecture_content', conditions: [{ type: 'role_tag', target: '未来圣人', operator: 'has_tag' }], effects: [{ type: 'set_flag', target: 'flag_got_cushion', value: true }] }, { text: '让出蒲团，站立听道', nextNodeId: 'node_phase3_first_lecture_content', effects: [] }] },
  { id: 'node_phase3_first_lecture_content', phase: 3, type: 'story', title: '鸿钧开讲', content: '鸿钧端坐高台，开始讲道。第一次讲道，鸿钧传授的是大罗金仙的法门——如何斩断因果、超脱轮回。大道之音在紫霄宫回荡，众人如痴如醉。你感受到道行的飞速提升，对天地大道有了更深的理解。', effects: [{ type: 'attribute_change', target: 'daohang', value: 10 }], autoNextId: 'node_phase3_dijun_tian_qi' },
  { id: 'node_phase3_dijun_tian_qi', phase: 3, type: 'story', title: '帝俊启奏', content: '讲道间隙，帝俊上前启奏：「道祖，吾与太一欲建立天庭，统御洪荒万族，不知可否？」鸿钧微微点头：「天庭当立，但需顺应天道。」帝俊大喜，太一亦是振奋。这一幕，被在场众人看在眼里。', autoNextId: 'node_phase3_wu_zu_first_hear' },
  { id: 'node_phase3_wu_zu_first_hear', phase: 3, type: 'story', title: '祖巫听道', content: '十二祖巫也来听道，但他们对鸿钧所讲的大罗金仙法门并不感兴趣。巫族没有元神，无法修炼元神之道。后土若有所思，似乎在思考巫族的出路。其他祖巫则只是粗略听讲，并无太多收获。', autoNextId: 'node_phase3_first_lecture_end' },
  { id: 'node_phase3_first_lecture_end', phase: 3, type: 'milestone', title: '第一次讲道结束', content: '鸿钧宣布第一次讲道结束，三千年后再开讲坛。众人散去，各自返回洪荒。你带着对大道的感悟，踏上了归途。这三千年，将是洪荒格局剧变的时期。', autoNextId: 'node_phase3_interval_1_start' },
  // 第一次间隔期
  { id: 'node_phase3_interval_1_start', phase: 3, type: 'story', title: '间隔期开始', content: '第一次讲道结束后，洪荒进入了一个相对平静的时期。但这平静之下，暗流涌动。帝俊和太一开始筹备建立天庭，十二祖巫也在思考巫族的未来。', autoNextId: 'node_phase3_dongwang_conflict' },
  { id: 'node_phase3_dongwang_conflict', phase: 3, type: 'story', title: '东王公与西王母', content: '鸿钧降下法旨，封东王公为男仙之首，西王母为女仙之首，统领洪荒散仙。东王公因此骄傲自大，引起诸多大能不满。西王母则淡然处之，专心修炼。你注意到，帝俊对东王公的态度颇为不善。', autoNextId: 'node_phase3_tian_ting_establish' },
  { id: 'node_phase3_tian_ting_establish', phase: 3, type: 'story', title: '天庭建立', content: '帝俊与太一正式建立天庭，自号妖皇与东皇。天庭旗帜升起，无数妖族前来归附。鲲鹏被封为妖师，地位崇高。洪荒震动，天庭成为洪荒最强势力。你看到，巫族对此颇为不满。', autoNextId: 'node_phase3_wu_zu_found' },
  { id: 'node_phase3_wu_zu_found', phase: 3, type: 'story', title: '巫族创立', content: '十二祖巫在盘古殿商议后，决定正式创立巫族。巫族不修元神，专修肉身，以力证道。后土提议巫族应与妖族和平共处，但其他祖巫对此嗤之以鼻。巫族与天庭的矛盾，开始显现。', autoNextId: 'node_phase3_interval_1_end' },
  { id: 'node_phase3_interval_1_end', phase: 3, type: 'milestone', title: '间隔期结束', content: '三千年转瞬即逝。紫霄宫再次开启，鸿钧将进行第二次讲道。你再次踏上前往紫霄宫的路途，心中期待着更深的大道感悟。', autoNextId: 'node_phase3_second_lecture_pre' },
  // 第二次讲道
  { id: 'node_phase3_second_lecture_pre', phase: 3, type: 'story', title: '第二次讲道开启', content: '紫霄宫再次开启，众人齐聚。这一次，鸿钧将传授更深奥的法门。你注意到，后土独自一人前来，其他祖巫并未到场。冥河老祖也来了，他似乎对这次讲道格外期待。', autoNextId: 'node_phase3_second_lecture_content' },
  { id: 'node_phase3_second_lecture_content', phase: 3, type: 'story', title: '斩三尸证道法', content: '鸿钧开始讲道，这一次传授的是斩三尸证道之法。善念、恶念、执念，三尸斩尽，方可成圣。大道之音再次在紫霄宫回荡，众人如醍醐灌顶。你感受到对成圣之路有了更清晰的认识。', effects: [{ type: 'attribute_change', target: 'daohang', value: 15 }], autoNextId: 'node_phase3_houtu_enlighten' },
  { id: 'node_phase3_houtu_enlighten', phase: 3, type: 'story', title: '后土悟道', content: '后土独自听道，她对斩三尸之法颇有感悟。但她心中仍有疑惑——巫族无元神，如何斩三尸？她开始思考，是否有一条适合巫族的证道之路。一个关于轮回的想法，在她心中萌芽。', autoNextId: 'node_phase3_six_ears' },
  { id: 'node_phase3_six_ears', phase: 3, type: 'story', title: '六耳猕猴', content: '讲道过程中，一只六耳猕猴偷偷潜入紫霄宫听道。鸿钧察觉后，淡淡说道：「不入流者，不得听道。」六耳猕猴被逐出紫霄宫，但它记住了鸿钧所讲的大道。这只猴子，日后将有大因果。', autoNextId: 'node_phase3_second_lecture_end' },
  { id: 'node_phase3_second_lecture_end', phase: 3, type: 'milestone', title: '第二次讲道结束', content: '鸿钧宣布第二次讲道结束，再过三千年，将进行第三次讲道。众人散去，各自修炼。你带着斩三尸的法门，开始思考自己的证道之路。', autoNextId: 'node_phase3_interval_2_start' },
  // 第二次间隔期
  { id: 'node_phase3_interval_2_start', phase: 3, type: 'story', title: '第二次间隔期', content: '第二次讲道结束后，洪荒再次进入动荡期。天庭与巫族的矛盾日益加深，小规模冲突不断。冥河老祖在血海中修炼，似乎在酝酿什么。', autoNextId: 'node_phase3_kill_dongwang' },
  { id: 'node_phase3_kill_dongwang', phase: 3, type: 'story', title: '帝俊斩杀东王公', content: '帝俊以天庭之名，召见东王公。东王公傲慢前来，却被帝俊当场斩杀。男仙之首陨落，洪荒震动。西王母对此保持沉默，但她的眼中闪过一丝寒意。天庭的霸道，引起了更多大能的不满。', effects: [{ type: 'set_flag', target: 'flag_dongwang_killed', value: true }], autoNextId: 'node_phase3_wu_yao_friction' },
  { id: 'node_phase3_wu_yao_friction', phase: 3, type: 'story', title: '巫妖摩擦', content: '天庭与巫族的冲突日益频繁。妖族仗着天庭之势，欺压巫族。巫族则以力证道，不甘示弱。小规模战斗不断，双方都有伤亡。后土试图调解，但收效甚微。洪荒，正在走向更大的动荡。', autoNextId: 'node_phase3_minghe_asura_creation' },
  { id: 'node_phase3_minghe_asura_creation', phase: 3, type: 'story', title: '阿修罗族诞生', content: '冥河老祖在幽冥血海中，以血海污秽之物，创造了阿修罗一族。阿修罗族生性好战，以杀伐为乐。冥河老祖以杀伐证道，阿修罗族成为他的助力。洪荒又多了一大势力。', effects: [{ type: 'set_flag', target: 'flag_asura_created', value: true }], autoNextId: 'node_phase3_interval_2_end' },
  { id: 'node_phase3_interval_2_end', phase: 3, type: 'milestone', title: '间隔期结束', content: '三千年再次过去。紫霄宫第三次开启，这将是鸿钧最后一次讲道。洪荒大能齐聚，期待着成圣的机缘。你也踏上了前往紫霄宫的路途。', autoNextId: 'node_phase3_third_lecture_pre' },
  // 第三次讲道
  { id: 'node_phase3_third_lecture_pre', phase: 3, type: 'story', title: '第三次讲道开启', content: '紫霄宫第三次开启，这是鸿钧最后一次讲道。洪荒大能齐聚，气氛庄重。鸿钧端坐高台，开始讲述成圣的三条道路：以力证道、斩三尸证道、功德证道。', autoNextId: 'node_phase3_third_lecture_content' },
  { id: 'node_phase3_third_lecture_content', phase: 3, type: 'story', title: '成圣三条路', content: '鸿钧详细讲解成圣的三条道路。以力证道最难，需以绝对力量打破天道束缚；斩三尸证道需斩去善念、恶念、执念；功德证道则需积累无量功德。鸿钧收下六位弟子：老子、元始、通天、女娲、接引、准提。', effects: [{ type: 'attribute_change', target: 'daohang', value: 20 }], autoNextId: 'node_phase3_hong_meng_zi_qi' },
  { id: 'node_phase3_hong_meng_zi_qi', phase: 3, type: 'story', title: '鸿蒙紫气', content: '鸿钧取出七道鸿蒙紫气，赐予七位有缘者。老子、元始、通天、女娲、接引、准提各得一道。最后一道，鸿钧赐予了红云。红云大喜，但他不知道，这道鸿蒙紫气将给他带来杀身之祸。', effects: [{ type: 'set_flag', target: 'flag_hongmeng_ziqi_given', value: true }], autoNextId: 'node_phase3_fen_bao_yan' },
  { id: 'node_phase3_fen_bao_yan', phase: 3, type: 'story', title: '分宝岩分宝', content: '鸿钧取出分宝岩，将无数先天灵宝分给众人。帝俊得河图洛书，太一得东皇钟，三清各得至宝，女娲得山河社稷图，接引准提也得西方教至宝。洪荒大能各有所得，宝光璀璨。', autoNextId: 'node_phase3_buzhou_gourd' },
  { id: 'node_phase3_buzhou_gourd', phase: 3, type: 'story', title: '不周山葫芦', content: '鸿钧最后取出七个葫芦，分别对应赤橙黄绿青蓝紫七色。这些葫芦日后将孕育出七位大能。鸿钧将葫芦分配给在场众人，每个葫芦都有大因果。你注意到，帝俊和太一对此格外关注。', autoNextId: 'node_phase3_he_dao' },
  { id: 'node_phase3_he_dao', phase: 3, type: 'milestone', title: '鸿钧合道', content: '鸿钧宣布讲道结束，随后以身合道，成为天道的一部分。紫霄宫缓缓隐去，众人散去。洪荒进入新的时代，圣人时代即将来临。你带着满满的收获，踏上了归途。前方，是巫妖大战的序幕。', effects: [{ type: 'set_flag', target: 'flag_hongjun_hedao', value: true }], autoNextId: 'node_phase3_end' },
  { id: 'node_phase3_end', phase: 3, type: 'milestone', title: '紫霄宫时代结束', content: '紫霄宫三次讲道结束，鸿钧合道。洪荒格局已定，天庭与巫族的矛盾日益激化。圣人时代即将来临，巫妖大战的序幕已经拉开。你站在洪荒的十字路口，准备迎接新的挑战。', autoNextId: 'node_phase4_start' }
];

zixiaoNodes.forEach(node => {
  if (!data.storyNodes.find(n => n.id === node.id)) {
    data.storyNodes.push(node);
  }
});

const phase2End = data.storyNodes.find(n => n.id === 'node_phase2_end');
if (phase2End) phase2End.autoNextId = 'node_phase3_first_lecture_pre';

data.meta.version = '4.8.0';
data.meta.totalNodes = data.storyNodes.length;

fs.writeFileSync('./game_data_full_v4.8.json', JSON.stringify(data, null, 2));
console.log('✅ 已添加', zixiaoNodes.length, '个紫霄宫节点');
console.log('总节点数:', data.storyNodes.length);
