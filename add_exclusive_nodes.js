#!/usr/bin/env node
/**
 * 角色专属节点与动态内容添加脚本
 * 1. 为15个角色各增加1个专属支线节点
 * 2. 在里程碑节点添加 dynamic_content 效果
 */

const fs = require('fs');
const data = JSON.parse(fs.readFileSync('./game_data_full_v4.1.json', 'utf-8'));

console.log('═══════════════════════════════════════════════════════════');
console.log('  🎭 角色专属节点与动态内容添加');
console.log('═══════════════════════════════════════════════════════════\n');

// ==================== 1. 定义15个专属节点 ====================
const exclusiveNodes = [
  {
    id: 'node_dijun_legacy',
    chapter: '专属剧情',
    phase: 'wu_yao_final',
    type: 'story',
    title: '太一遗言',
    characterRestrictions: ['dijun'],
    content: `天庭废墟中，你找到了太一的遗物。

一块破碎的玉简，上面刻着太一的字迹：

「兄长，若你见此简，我已不在。混沌钟我已封印于太阳星深处，待有缘人取之。天庭虽灭，妖族不亡。望兄长珍重，来世……再做兄弟。」

你握着玉简，久久无言。太一，你的兄弟，你的左膀右臂，终究还是先你一步而去。

「太一……」你低声呢喃，「你放心，妖族的未来，我会守护。」

这是太一留给你的最后念想，也是你继续前行的动力。`,
    effects: [
      { type: 'attribute_change', target: 'xinxing', value: 10 },
      { type: 'set_flag', target: 'flag_found_legacy', value: true }
    ],
    choices: [
      { id: 'choice_continue_legacy', text: '收起遗物，继续前行', effects: [], nextNodeId: 'node_phase5_final_choice' }
    ]
  },
  {
    id: 'node_taiyi_memory',
    chapter: '专属剧情',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '初遇帝俊',
    characterRestrictions: ['taiyi'],
    content: `你于太阳星中化形而出，第一眼便看到了另一个身影。

那是一只三足金乌，周身金光缭绕，正站在太阳星最高处俯瞰洪荒。

「你是谁？」你开口问道。

那金乌转过身来，露出一张与你相似的俊美面容：「我是帝俊，这太阳星的主人。你呢？」

「我是……太一。」你思索片刻，给出了自己的名字。

帝俊笑了：「太一？好名字。你我同生于太阳星，便是兄弟。从今往后，这洪荒，我们一起闯。」

那一刻，你感受到了前所未有的温暖。这是你的兄长，你的亲人，你在这洪荒中唯一的依靠。`,
    effects: [
      { type: 'relationship_change', target: 'dijun', value: 30 },
      { type: 'set_flag', target: 'flag_met_dijun', value: true }
    ],
    choices: [
      { id: 'choice_with_brother', text: '与兄长并肩而行', effects: [], nextNodeId: 'node_phase1_choice' }
    ]
  },
  {
    id: 'node_laozi_huahu',
    chapter: '专属剧情',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '化胡之兆',
    characterRestrictions: ['laozi'],
    content: `你于首阳山闭关，忽然心有所感。

一道玄妙的气息从西方而来，那是……佛光？

「化胡为佛……」你喃喃自语，识海中浮现出一幅画面——未来，你将西出函谷关，化胡为佛，另立一道。

这是天道的安排，还是命运的玩笑？

「无为而无不为。」你缓缓睁开眼睛，「佛道之争，终将上演。而我，将在其中扮演怎样的角色？」

你看到了未来的影子，也看到了自己的命运。化胡为佛，这是你的机缘，还是你的劫数？`,
    effects: [
      { type: 'attribute_change', target: 'daohang', value: 15 },
      { type: 'set_flag', target: 'flag_sensed_huahu', value: true }
    ],
    choices: [
      { id: 'choice_continue_huahu', text: '继续闭关', effects: [], nextNodeId: 'node_phase4_wu_yao_tension' }
    ]
  },
  {
    id: 'node_yuanshi_debate',
    chapter: '专属剧情',
    phase: 'hongjun_lecture',
    type: 'story',
    title: '弟子之争',
    characterRestrictions: ['yuanshi'],
    content: `紫霄宫外，你与通天教主不期而遇。

「元始师兄。」通天开口道，「我截教欲广收门徒，不知师兄意下如何？」

你皱眉：「广收门徒？截教有教无类，固然是好。但良莠不齐，日后必有祸端。」

通天冷笑：「师兄这是在教训我？阐教门徒虽少，但个个根脚不凡。可洪荒之大，岂能只容得下根脚不凡之人？」

「通天！」你沉声道，「你我各立一教，本应相安无事。但你若收那些披毛戴角之辈，日后必为洪荒之患。」

「那是我的事。」通天拂袖而去，「师兄还是管好阐教吧。」

你望着通天的背影，心中隐隐不安。阐截之争，似乎已埋下祸根。`,
    effects: [
      { type: 'relationship_change', target: 'tongtian', value: -15 },
      { type: 'set_flag', target: 'flag_debated_tongtian', value: true }
    ],
    choices: [
      { id: 'choice_after_debate', text: '返回玉虚宫', effects: [], nextNodeId: 'node_phase3_after_treasure' }
    ]
  },
  {
    id: 'node_tongtian_first_disciple',
    chapter: '专属剧情',
    phase: 'hongjun_lecture',
    type: 'story',
    title: '首徒多宝',
    characterRestrictions: ['tongtian'],
    content: `紫霄宫外，一名青年向你跪拜。

「弟子多宝，愿拜入截教门下。」

你打量着这名青年，他的根脚虽不算顶尖，但胜在机缘深厚，且心性坚韧。

「多宝？」你微微一笑，「好名字。你既入我截教，便是我首徒。日后截教万仙来朝，你当为大师兄。」

多宝叩首：「弟子定不负老师厚望！」

你扶起多宝，心中已有计较。截教有教无类，广开法门，日后必将兴盛。而多宝，将是你的左膀右臂。

「走吧。」你开口道，「随我回金鳌岛。」

这是你收的第一个弟子，也是截教兴盛的开始。`,
    effects: [
      { type: 'attribute_change', target: 'shengwang', value: 10 },
      { type: 'set_flag', target: 'flag_got_duobao', value: true }
    ],
    choices: [
      { id: 'choice_with_duobao', text: '带着多宝离去', effects: [], nextNodeId: 'node_phase3_after_treasure' }
    ]
  },
  {
    id: 'node_kunpeng_secret',
    chapter: '专属剧情',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '河洛之秘',
    characterRestrictions: ['kunpeng'],
    content: `你潜伏于天庭外围，暗中观察河图洛书的运转。

帝俊虽然持有河图洛书，但他显然没有完全参透其中的奥妙。那两件至宝在他手中，不过是用来推演天机、镇压气运。

但你不同。你看到了河图洛书真正的秘密——那是周天星斗大阵的核心！

「原来如此……」你喃喃自语，「河图洛书，暗合周天之数。若能参透其中奥妙，便能布下周天星斗大阵，镇压天地！」

你悄悄记下河图洛书的运转规律，心中已有计较。帝俊，你的河图洛书，迟早是我的。

而当你参透这秘密之时，便是你崛起之日。`,
    effects: [
      { type: 'attribute_change', target: 'daohang', value: 20 },
      { type: 'set_flag', target: 'flag_learned_secret', value: true }
    ],
    choices: [
      { id: 'choice_continue_secret', text: '悄然离去', effects: [], nextNodeId: 'node_phase4_wu_yao_tension' }
    ]
  },
  {
    id: 'node_hongyun_friendship',
    chapter: '专属剧情',
    phase: 'hongjun_lecture',
    type: 'story',
    title: '镇元之交',
    characterRestrictions: ['hongyun'],
    content: `紫霄宫中，你将蒲团让给了鲲鹏。

身旁，镇元子大仙低声道：「红云道友，你这一让，怕是惹祸上身。」

你苦笑：「镇元子道友，我本性如此。见人有难，便忍不住相助。这一让，或许是我的劫数。」

镇元子叹道：「你心性太善。洪荒险恶，你这般心肠，迟早吃亏。」

「吃亏便吃亏。」你坦然道，「我红云一生行事，但求无愧于心。若因怕吃亏而见死不救，那还是我吗？」

镇元子沉默片刻，忽然道：「既如此，我镇元子愿与道友结交。日后若有难，可来万寿山找我。」

你心中一暖：「多谢道友。」

这是你在洪荒中交到的第一个真朋友，也是你日后最大的依靠。`,
    effects: [
      { type: 'relationship_change', target: 'zhenyuanzi', value: 30 },
      { type: 'set_flag', target: 'flag_met_zhenyuanzi', value: true }
    ],
    choices: [
      { id: 'choice_with_friend', text: '与镇元子并肩而立', effects: [], nextNodeId: 'node_phase3_cushion_success' }
    ]
  },
  {
    id: 'node_minghe_swords',
    chapter: '专属剧情',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '元屠阿鼻',
    characterRestrictions: ['minghe'],
    content: `血海之中，你以自身精血为引，炼制两柄杀剑。

「元屠、阿鼻！」

两柄血红色的长剑缓缓成型，剑身之上，无数冤魂在哀嚎。这是你以杀证道的至宝，也是阿修罗族的镇族之器。

「元屠主杀伐，阿鼻主吞噬。」你喃喃自语，「两剑合璧，便是圣人也要忌惮三分。」

你握住两剑，感受着其中蕴含的恐怖力量。这是你成圣的希望，也是你复仇的利器。

「巫妖两族……」你眼中闪过寒光，「你们的好日子，不多了。」

元屠阿鼻双剑已成，你的杀道，也终于有了根基。`,
    effects: [
      { type: 'attribute_change', target: 'daohang', value: 25 },
      { type: 'set_flag', target: 'flag_got_swords', value: true }
    ],
    choices: [
      { id: 'choice_with_swords', text: '收起双剑', effects: [], nextNodeId: 'node_phase4_wu_yao_tension' }
    ]
  },
  {
    id: 'node_xiwangmu_trade',
    chapter: '专属剧情',
    phase: 'hongjun_lecture',
    type: 'story',
    title: '私下交易',
    characterRestrictions: ['xiwangmu'],
    content: `紫霄宫后，你私下找到了东王公。

「东王公，我有一事相商。」

东王公微微挑眉：「王母请讲。」

「你我各为男女仙之首，本应各司其职。但我瑶池缺一门护教大阵，听闻你有先天阵法心得……」

东王公笑了：「王母想要我的阵法心得？这可不是小事。」

「我愿以蟠桃园的三千年蟠桃百枚为酬。」你开出道价。

东王公沉吟片刻，点头道：「成交。」

这是一场公平的交易，也是你与东王公之间唯一的交集。谁知日后，这竟成了你最后的回忆。`,
    effects: [
      { type: 'attribute_change', target: 'qiyun', value: 10 },
      { type: 'set_flag', target: 'flag_traded_dongwang', value: true }
    ],
    choices: [
      { id: 'choice_after_trade', text: '完成交易', effects: [], nextNodeId: 'node_phase3_after_treasure' }
    ]
  },
  {
    id: 'node_changxi_nightmare',
    chapter: '专属剧情',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '十日噩梦',
    characterRestrictions: ['changxi'],
    content: `你于太阴星中惊醒，满身冷汗。

「那个梦……」

梦中，十个太阳同时出现在天空，炙烤大地，生灵涂炭。而那十个太阳，正是帝俊与你所生的十只金乌！

「这是……预兆？」你喃喃自语，心中惊恐不已。

你立刻推演天机，却发现那未来一片模糊，仿佛被什么力量遮蔽。

「十日同出……」你低声道，「这是天劫，还是人祸？」

你决定将此事告知帝俊，但又怕他不信。毕竟，这只是一个梦……

但你知道，太阴一脉，天生便有预知之能。你的梦，从来不是无的放矢。`,
    effects: [
      { type: 'attribute_change', target: 'qiyun', value: -5 },
      { type: 'set_flag', target: 'flag_had_nightmare', value: true }
    ],
    choices: [
      { id: 'choice_warn_dijun', text: '告知帝俊', effects: [], nextNodeId: 'node_phase4_wu_yao_tension' }
    ]
  },
  {
    id: 'node_nuwa_hesitation',
    chapter: '专属剧情',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '造人前的犹豫',
    characterRestrictions: ['nuwa'],
    content: `你立于黄土之上，手中捏着一团泥巴。

「造人……」

这是你心中的想法，也是天道的启示。但你却犹豫了。

「若造出人来，他们能否在这洪荒中生存？巫妖两族虎视眈眈，人族……会不会成为他们的牺牲品？」

你想起那些弱小的先天生灵，他们在巫妖两族的夹缝中艰难求生，随时可能被灭族。

「不。」你摇了摇头，「正因为如此，我才要造人。人族虽弱，但胜在繁衍迅速，且有大智慧。他们或许能在这洪荒中，走出一条不同的路。」

你下定决心，开始捏土造人。这是你的责任，也是你的机缘。`,
    effects: [
      { type: 'attribute_change', target: 'xinxing', value: 15 },
      { type: 'set_flag', target: 'flag_decided_create', value: true }
    ],
    choices: [
      { id: 'choice_create_human', text: '开始造人', effects: [], nextNodeId: 'node_nuwa_create_human' }
    ]
  },
  {
    id: 'node_houtu_compassion',
    chapter: '专属剧情',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '孤魂之触',
    characterRestrictions: ['houtu'],
    content: `你行走于大地之上，忽然感受到一股悲凉的气息。

那是无数孤魂野鬼，他们在天地间飘荡，无处可去，无法超生。

「你们……」你伸出手，试图触碰那些孤魂，但他们却如烟雾般散开。

「我们……无归处……」一个微弱的声音在你识海中响起，「天地无轮回，我们……永世飘荡……」

你心中一颤。这些孤魂，是巫妖大战中陨落的生灵，他们没有轮回，没有来世，只能在天地间永恒地飘荡。

「这太残忍了……」你喃喃自语，「生者有来处，死者有归处。这些生灵……为何不能有来世？」

那一刻，你心中萌生了一个念头——若能建立轮回，让这些孤魂有归处，该多好。

这是轮回之道的萌芽，也是你日后化身轮回的契机。`,
    effects: [
      { type: 'attribute_change', target: 'xinxing', value: 20 },
      { type: 'set_flag', target: 'flag_sensed_ghosts', value: true }
    ],
    choices: [
      { id: 'choice_continue_compassion', text: '继续前行', effects: [], nextNodeId: 'node_phase4_wu_yao_tension' }
    ]
  },
  {
    id: 'node_yuanfeng_words',
    chapter: '专属剧情',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '涅槃遗言',
    characterRestrictions: ['yuanfeng'],
    content: `三族大战，凤族节节败退。你知道，涅槃的时候到了。

「孩子们。」你召集凤族所有成员，「我将涅槃，在涅槃之火中重生。但在我重生之前，你们要记住——」

「凤族不灭，涅槃永存。我们或许会失败，但绝不会消亡。」

「在这洪荒中，弱肉强食是铁律。但凤族，有自己的骄傲。我们宁可涅槃而死，也不愿屈膝而生。」

「等我重生之日，凤族必将再次崛起！」

你望向不死火山的方向，那里有你的涅槃之地。这是你对凤族的最后嘱托，也是你对未来的承诺。

「记住我的话。」你振翅高飞，「凤族……永存！」`,
    effects: [
      { type: 'attribute_change', target: 'qiyun', value: 10 },
      { type: 'set_flag', target: 'flag_left_words', value: true }
    ],
    choices: [
      { id: 'choice_to_nirvana', text: '前往不死火山', effects: [], nextNodeId: 'node_phase1_end' }
    ]
  },
  {
    id: 'node_zulong_seal',
    chapter: '专属剧情',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '龙泉封印',
    characterRestrictions: ['zulong'],
    content: `三族大战，龙族损失惨重。你知道，是时候做出决断了。

「我将在龙泉洞封印自己，以龙族气运镇压四海。」

你的决定震惊了所有龙族，但他们都知道，这是唯一的办法。

「龙王！」一条老龙跪地，「您不能……」

「这是我必须做的。」你沉声道，「龙族的未来，在你们手中。我封印自己，是为了保全龙族。若我继续参战，龙族必将灭族。」

你来到龙泉洞，开始布置封印大阵。当你完成的那一刻，龙族的气运将被镇压，四海也将恢复平静。

「等我苏醒之日……」你缓缓闭上眼睛，「龙族，必将再次崛起。」

这是你的牺牲，也是龙族的希望。`,
    effects: [
      { type: 'attribute_change', target: 'qiyun', value: 15 },
      { type: 'set_flag', target: 'flag_sealed_self', value: true }
    ],
    choices: [
      { id: 'choice_complete_seal', text: '完成封印', effects: [], nextNodeId: 'node_phase1_end' }
    ]
  },
  {
    id: 'node_qilin_succession',
    chapter: '专属剧情',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '麒麟印传承',
    characterRestrictions: ['qilin'],
    content: `三族大战，麒麟一族几乎灭族。你知道，是时候传承麒麟印了。

「麒麟印，是我族的至宝，也是我族的气运所在。」

你召集仅存的麒麟族人，手中浮现出一枚玉印。

「此印名为麒麟印，蕴含我族万年气运。今日，我将它传给你们中最有潜力的那一位。」

你选中了一头年轻的麒麟，他的根脚虽不算顶尖，但胜在心性坚韧，且有大机缘。

「接过此印，便是麒麟一族的希望。你要记住，麒麟一族虽然没落，但绝不消亡。」

那年轻麒麟跪地接过麒麟印，眼中满是泪水：「老祖……」

「去吧。」你挥手道，「洪荒之大，自有你的机缘。麒麟一族的未来，在你手中。」

这是你最后的传承，也是麒麟一族最后的希望。`,
    effects: [
      { type: 'attribute_change', target: 'shengwang', value: 10 },
      { type: 'set_flag', target: 'flag_passed_seal', value: true }
    ],
    choices: [
      { id: 'choice_after_succession', text: '目送他离去', effects: [], nextNodeId: 'node_phase1_end' }
    ]
  }
];

// ==================== 2. 添加专属节点 ====================
console.log('📝 添加专属节点...');
exclusiveNodes.forEach(node => {
  const existing = data.storyNodes.find(n => n.id === node.id);
  if (!existing) {
    data.storyNodes.push(node);
    console.log(`  ✅ ${node.id} (${node.characterRestrictions[0]})`);
  } else {
    console.log(`  ⚠️  ${node.id} 已存在，跳过`);
  }
});

// ==================== 3. 在主线节点添加跳转到专属节点的选项 ====================
console.log('\n📝 添加专属节点跳转...');

const jumpMappings = [
  { from: 'node_phase5_final_choice', to: 'node_dijun_legacy', character: 'dijun', text: '寻找太一的遗物' },
  { from: 'node_phase1_character_intro', to: 'node_taiyi_memory', character: 'taiyi', text: '回忆与帝俊的初遇' },
  { from: 'node_phase4_start', to: 'node_laozi_huahu', character: 'laozi', text: '闭关感悟' },
  { from: 'node_phase3_lecture_start', to: 'node_yuanshi_debate', character: 'yuanshi', text: '与通天论道' },
  { from: 'node_phase3_lecture_start', to: 'node_tongtian_first_disciple', character: 'tongtian', text: '在宫外收徒' },
  { from: 'node_phase4_start', to: 'node_kunpeng_secret', character: 'kunpeng', text: '暗中窥探河图洛书' },
  { from: 'node_phase3_cushion_success', to: 'node_hongyun_friendship', character: 'hongyun', text: '与镇元子交谈' },
  { from: 'node_phase4_start', to: 'node_minghe_swords', character: 'minghe', text: '炼制杀剑' },
  { from: 'node_phase3_lecture_start', to: 'node_xiwangmu_trade', character: 'xiwangmu', text: '与东王公交易' },
  { from: 'node_phase4_start', to: 'node_changxi_nightmare', character: 'changxi', text: '从噩梦中惊醒' },
  { from: 'node_phase4_start', to: 'node_nuwa_hesitation', character: 'nuwa', text: '造人前的思考' },
  { from: 'node_phase4_start', to: 'node_houtu_compassion', character: 'houtu', text: '感受孤魂的悲凉' },
  { from: 'node_phase1_three_clan_war', to: 'node_yuanfeng_words', character: 'yuanfeng', text: '对凤族留下遗言' },
  { from: 'node_phase1_three_clan_war', to: 'node_zulong_seal', character: 'zulong', text: '决定封印自己' },
  { from: 'node_phase1_three_clan_war', to: 'node_qilin_succession', character: 'qilin', text: '传承麒麟印' }
];

jumpMappings.forEach(mapping => {
  const fromNode = data.storyNodes.find(n => n.id === mapping.from);
  if (fromNode) {
    fromNode.choices = fromNode.choices || [];
    const existingChoice = fromNode.choices.find(c => c.nextNodeId === mapping.to);
    if (!existingChoice) {
      fromNode.choices.push({
        id: `choice_${mapping.to}`,
        text: mapping.text,
        conditions: [{ type: 'character', target: mapping.character }],
        effects: [],
        nextNodeId: mapping.to
      });
      console.log(`  ✅ ${mapping.from} -> ${mapping.to} (${mapping.character})`);
    }
  }
});

// ==================== 4. 添加 dynamic_content 效果 ====================
console.log('\n📝 添加动态内心独白...');

const dynamicContents = {
  'node_phase1_three_clan_war': {
    dijun: '「三族相争，正是妖族崛起之机……」',
    taiyi: '「兄长，我们何时出手？」',
    hongyun: '「生灵涂炭，吾心不忍……」',
    minghe: '「血流成河，正是修行好时机。」',
    nuwa: '「这些生灵……太无辜了。」',
    houtu: '「若能建立轮回，他们便有来世……」'
  },
  'node_phase1_luohuo_fall': {
    dijun: '「鸿钧成圣，妖族当如何自处？」',
    laozi: '「圣人出世，大道可期。」',
    yuanshi: '「道祖成圣，阐教当兴。」',
    tongtian: '「圣人门下，截教亦有一席之地。」',
    kunpeng: '「圣人……我鲲鹏何时能成圣？」',
    minghe: '「鸿钧以功德成圣，我以杀证道，殊途同归。」'
  },
  'node_phase4_tianqing_establish': {
    dijun: '「天庭既立，妖族当兴！」',
    taiyi: '「兄长大业已成，我当辅之。」',
    kunpeng: '「天庭……河图洛书……」',
    hongyun: '「帝俊野心勃勃，洪荒恐不太平。」',
    minghe: '「妖族崛起，阿修罗族当如何？」',
    houtu: '「巫妖对立，生灵何辜？」'
  }
};

Object.keys(dynamicContents).forEach(nodeId => {
  const node = data.storyNodes.find(n => n.id === nodeId);
  if (node) {
    node.effects = node.effects || [];
    const existingDynamic = node.effects.find(e => e.type === 'dynamic_content');
    if (!existingDynamic) {
      node.effects.push({
        type: 'dynamic_content',
        contents: dynamicContents[nodeId]
      });
      console.log(`  ✅ ${nodeId} 添加动态内容`);
    }
  }
});

// ==================== 5. 更新 meta ====================
data.meta.version = '4.2.0';
data.meta.lastUpdated = new Date().toISOString().split('T')[0];
data.meta.totalNodes = data.storyNodes.length;

// ==================== 6. 保存 ====================
fs.writeFileSync('./game_data_full_v4.2.json', JSON.stringify(data, null, 2), 'utf-8');

console.log('\n═══════════════════════════════════════════════════════════');
console.log('  📊 完成报告');
console.log('═══════════════════════════════════════════════════════════');
console.log(`  总节点数: ${data.storyNodes.length}`);
console.log(`  专属节点: ${exclusiveNodes.length}`);
console.log(`  动态内容节点: ${Object.keys(dynamicContents).length}`);
console.log(`  输出文件: game_data_full_v4.2.json`);
console.log('═══════════════════════════════════════════════════════════');
