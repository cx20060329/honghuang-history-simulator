#!/usr/bin/env node
/**
 * 升级游戏数据到 v4.3
 * - 15个角色专属开局节点
 * - 动态分流逻辑
 * - 角色身份筛选选项
 */

const fs = require('fs');
const data = JSON.parse(fs.readFileSync('./game_data_full_v4.2.json', 'utf8'));

// 更新元数据
data.meta.version = '4.3.0';
data.meta.lastUpdated = '2026-05-09';
data.meta.description = '洪荒神话文字游戏完整剧本 - 角色专属开局版本';

// 15个角色专属开局节点
const exclusiveStartNodes = [
  // 帝俊
  {
    id: 'node_dijun_first_court',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '天庭雏形',
    content: `太阳星中，金乌振翅。

你与太一并肩立于太阳星最高处，俯瞰洪荒大地。三族争霸的烽烟已起，天地间杀气弥漫。

「兄长，」太一开口，混沌钟在他手中嗡鸣，「三族相争，正是吾等崛起之机。」

你点头，目光深邃：「不错。龙族霸占水域，凤族盘踞火山，麒麟行走大地。吾等当建天庭，统御周天星斗，以制衡三族。」

你展开河图洛书，星图在空中流转。这是你从太阳星深处所得的至宝，蕴含周天星斗之秘。

「先建天庭雏形，」你说道，「待时机成熟，吾等便为洪荒之主。」

太一咧嘴一笑：「有兄长运筹帷幄，何愁大业不成？」`,
    characterRestrictions: ['dijun'],
    effects: [
      { type: 'relationship_change', target: 'taiyi', value: 15 },
      { type: 'attribute_change', target: 'shengwang', value: 10 },
      { type: 'set_flag', target: 'flag_tian_ting_vision', value: true }
    ],
    autoNextId: 'node_phase1_choice_leader'
  },
  // 东皇太一
  {
    id: 'node_taiyi_first_battle',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '混沌钟鸣',
    content: `东海之滨，妖族叛乱。

你手持混沌钟，立于云端。下方是数百妖族叛徒，他们妄图投靠龙族，背叛你兄长帝俊建立的天庭雏形。

「东皇在上，」叛首跪地求饶，「吾等愿降——」

「晚了。」你冷声道。

混沌钟一震，钟声如雷，震得叛妖们元神恍惚。你一指点出，太一真火席卷而下，将叛乱者尽数镇压。

这是你第一次动用混沌钟镇压叛乱。钟声回荡，传遍洪荒。

帝俊从天庭赶来，看着你的背影：「太一，做得好。」

你转身：「兄长，叛乱已平。但三族势大，吾等还需更多力量。」

「来日方长。」帝俊拍拍你的肩，「有你在，吾无忧矣。」`,
    characterRestrictions: ['taiyi'],
    effects: [
      { type: 'relationship_change', target: 'dijun', value: 20 },
      { type: 'attribute_change', target: 'daohang', value: 8 },
      { type: 'attribute_change', target: 'shengwang', value: 5 },
      { type: 'set_flag', target: 'flag_first_battle_taiyi', value: true }
    ],
    autoNextId: 'node_phase1_choice_leader'
  },
  // 老子
  {
    id: 'node_laozi_first_meditation',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '不周悟道',
    content: `不周山深处，万籁俱寂。

你盘坐于一方青石之上，闭目冥想。三族争霸的喧嚣被隔绝在山外，你的心神沉入大道的海洋。

「道可道，非常道……」

你低声吟诵，感悟着天地间最本源的法则。不周山是盘古脊梁所化，蕴含着开天辟地的道韵。

恍惚间，你仿佛看到盘古开天的景象——清气上升为天，浊气下沉为地。阴阳分判，万物化生。

「原来如此……」

你睁开眼，眼中有一丝明悟。无为而治，顺应天道，方是长久之道。

三族相争，终将自取灭亡。而你，只需静观其变，待时而动。`,
    characterRestrictions: ['laozi'],
    effects: [
      { type: 'attribute_change', target: 'daohang', value: 15 },
      { type: 'attribute_change', target: 'xinxing', value: 10 },
      { type: 'set_flag', target: 'flag_laozi_enlightenment', value: true }
    ],
    autoNextId: 'node_phase1_choice_neutral'
  },
  // 元始天尊
  {
    id: 'node_yuanshi_first_standard',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '收徒之规',
    content: `昆仑山巅，玉虚宫中。

你端坐于云床之上，面前是数位前来拜师的先天神魔。他们各怀心思，有的真心求道，有的只是趋炎附势。

「收徒，当有规矩。」你开口，声音如洪钟大吕。

你展开一卷玉简，上面写着你的收徒标准：

「第一，根脚清白，非妖非巫。第二，心性坚定，不畏艰难。第三，悟性上佳，能参大道。」

你扫视众人：「符合此三者，方可入我门下。」

众人面面相觑，有人退缩，有人坚定。

你心中暗自盘算：三族争霸，洪荒将乱。吾当收徒传道，为日后量劫做准备。只有根正苗红的弟子，方能承载阐教道统。`,
    characterRestrictions: ['yuan_shi'],
    effects: [
      { type: 'attribute_change', target: 'shengwang', value: 10 },
      { type: 'attribute_change', target: 'xinxing', value: 5 },
      { type: 'set_flag', target: 'flag_yuanshi_standard', value: true }
    ],
    autoNextId: 'node_phase1_choice_neutral'
  },
  // 通天教主
  {
    id: 'node_tongtian_first_accept',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '披毛戴角',
    content: `东海之滨，碧游宫前。

你看着面前跪拜的生灵——它身披鳞甲，头生双角，是典型的披毛戴角之辈。

「你是何物？」你问道。

「回上仙，」它恭敬答道，「吾乃蛟龙与麒麟混血，被三族所弃，无处容身。」

你沉默片刻。元始师兄曾言，收徒当择根脚清白者。但你心中另有想法——大道五十，天衍四九，遁去其一。披毛戴角者，亦有向道之心。

「起来吧，」你说道，「你既有机缘来到此处，便是与我有缘。从今日起，你便是我截教门下。」

它大喜过望：「多谢师尊！」

你望着它远去的背影，心中暗道：截取一线生机，方为截教真意。`,
    characterRestrictions: ['tongtian'],
    effects: [
      { type: 'attribute_change', target: 'qiyun', value: 5 },
      { type: 'attribute_change', target: 'xinxing', value: -5 },
      { type: 'set_flag', target: 'flag_tongtian_first_disciple', value: true }
    ],
    autoNextId: 'node_phase1_choice_neutral'
  },
  // 鲲鹏
  {
    id: 'node_kunpeng_first_ambition',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '北海深渊',
    content: `北海深渊，万丈之下。

你化作鲲鱼，在黑暗的深海中游弋。这里是你的领地，远离洪荒纷争。

但你心中有一团火，从未熄灭。

恍惚间，你看到水面之上浮现两道幻影——河图与洛书。那是天定帝皇之宝，蕴含周天星斗之秘。

「河图洛书……」

你化作大鹏，振翅冲天。幻影消散，但你已看清——那两件至宝，在太阳星中。

帝俊手持河图洛书，建立天庭。而你，空有妖师之名，却只能屈居其下。

「终有一日，」你暗暗发誓，「我要取回属于我的一切。」`,
    characterRestrictions: ['kunpeng'],
    effects: [
      { type: 'attribute_change', target: 'daohang', value: 10 },
      { type: 'attribute_change', target: 'xinxing', value: -5 },
      { type: 'set_flag', target: 'flag_kunpeng_ambition', value: true }
    ],
    autoNextId: 'node_phase1_choice_neutral'
  },
  // 红云
  {
    id: 'node_hongyun_first_kindness',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '古道热肠',
    content: `洪荒某处，散修聚集之地。

你行经此地，看到一群散修正被龙族追杀。他们修为低微，根本不是龙族的对手。

「饶命啊！」散修们哭喊。

龙族将领冷笑：「蝼蚁也敢挡路？」

你叹了口气，红云翻涌，挡在散修面前。

「这位道友，」你拱手道，「他们不过是无心之失，何必赶尽杀绝？」

龙族将领看到你的红云法相，脸色一变：「你是红云老祖？」

「正是。还请道友高抬贵手。」

龙族将领权衡片刻，终于收兵离去。散修们跪地谢恩，你只是摆摆手：「不必如此，举手之劳罢了。」

你并未意识到，这第一次无私的帮助，已为你种下了因果。`,
    characterRestrictions: ['hongyun'],
    effects: [
      { type: 'attribute_change', target: 'shengwang', value: 10 },
      { type: 'attribute_change', target: 'qiyun', value: 5 },
      { type: 'set_flag', target: 'flag_hongyun_kindness', value: true }
    ],
    autoNextId: 'node_phase1_choice_neutral'
  },
  // 冥河
  {
    id: 'node_minghe_first_blood',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '血海初生',
    content: `幽冥血海，无边无际。

你从血海深处缓缓升起，这是你第一次凝聚形体。血海中的怨气、煞气、死气汇聚成你的身躯。

「我是谁？」

你看着自己的双手，鲜红如血。血海中传来无数亡魂的哀嚎，那是三族争霸中死去的生灵。

「吾乃冥河。」

你明悟了自己的身份——血海之主，幽冥之灵。

「血海不枯，冥河不死。」

你从血海中炼出两件至宝：元屠、阿鼻。两剑在手，你感受到血海的力量源源不断。

三族争霸，死伤无数。血海在扩大，你的力量也在增长。

「量劫将至，」你冷笑，「吾当趁势而起。」`,
    characterRestrictions: ['minghe'],
    effects: [
      { type: 'attribute_change', target: 'daohang', value: 10 },
      { type: 'attribute_change', target: 'xinxing', value: -10 },
      { type: 'set_flag', target: 'flag_minghe_awaken', value: true }
    ],
    autoNextId: 'node_phase1_choice_neutral'
  },
  // 西王母
  {
    id: 'node_xiwangmu_first_covenant',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '昆仑之约',
    content: `昆仑山巅，瑶池之畔。

你与东王公对坐，两人都是先天神魔中的顶尖存在。

「三族争霸，洪荒将乱。」东王公开口，「吾等当有所作为。」

你点头：「男属阳，女属阴。你主东方，我主西方。你我联手，可镇昆仑。」

「善。」东王公伸出手，「以此昆仑为证，你我共守洪荒秩序。」

你握住他的手：「一言为定。」

这是你与东王公的第一次约定。昆仑瑶池，从此成为洪荒中立的圣地。

你并未想到，这个约定，将在未来的量劫中经受怎样的考验。`,
    characterRestrictions: ['xiwangmu'],
    effects: [
      { type: 'relationship_change', target: 'dongwanggong', value: 20 },
      { type: 'attribute_change', target: 'shengwang', value: 10 },
      { type: 'set_flag', target: 'flag_kunlun_covenant', value: true }
    ],
    autoNextId: 'node_phase1_choice_neutral'
  },
  // 常羲
  {
    id: 'node_changxi_first_dream',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '日月之梦',
    content: `太阴星上，清冷孤寂。

你躺在月桂树下，陷入沉眠。在梦中，你看到了奇异的景象——

十二轮明月当空，清辉洒满洪荒。而在另一侧，十轮烈日并出，灼烧大地。

「十二月……十日……」

你惊醒，冷汗浸湿了衣衫。这个梦境，是预兆还是妄想？

帝俊有十子，为金乌化身。而你，是太阴女神，与羲和共同掌管太阴星。

「若十日同出，洪荒将成炼狱。」

你望向远处的太阳星，心中隐隐不安。或许，你该做些什么。

但此刻，你只能静静等待，等待那个命运的时刻。`,
    characterRestrictions: ['changxi'],
    effects: [
      { type: 'attribute_change', target: 'qiyun', value: 5 },
      { type: 'attribute_change', target: 'xinxing', value: 5 },
      { type: 'set_flag', target: 'flag_changxi_prophecy', value: true }
    ],
    autoNextId: 'node_phase1_choice_neutral'
  },
  // 女娲
  {
    id: 'node_nuwa_first_compassion',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '悲悯之心',
    content: `洪荒某处，战场遗址。

你行经此地，看到遍地尸骸。三族争霸，死伤无数。那些弱小的生灵，在战火中化为灰烬。

一只小兽从尸堆中爬出，浑身是血，奄奄一息。

你蹲下身，将它捧在手心。你的造化之道流转，小兽的伤势缓缓愈合。

「三族相争，」你轻声道，「苦的却是这些无辜的生灵。」

你抬头望向天际，龙吟凤鸣依旧。三族为争洪荒霸主，不惜一切代价。

「若有一日，」你心中暗道，「我能创造一种生灵，让他们不再受战火之苦……」

这个念头一旦升起，便再难平息。造化之道，在你心中种下了种子。`,
    characterRestrictions: ['nuwa'],
    effects: [
      { type: 'attribute_change', target: 'qiyun', value: 10 },
      { type: 'attribute_change', target: 'xinxing', value: 15 },
      { type: 'set_flag', target: 'flag_nuwa_compassion', value: true }
    ],
    autoNextId: 'node_phase1_choice_neutral'
  },
  // 后土
  {
    id: 'node_houtu_first_tour',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '大地之行',
    content: `洪荒大地，你缓缓行走。

作为巫族十二祖巫之一，你掌管大地之力。每一步落下，都能感受到大地的脉动。

但今日，你感受到了别样的东西。

「这是……」

你停下脚步，看到一群孤魂野鬼在荒野中游荡。他们没有归宿，没有归处，只是漫无目的地飘荡。

「三族争霸，死伤无数。」你喃喃道，「他们的魂魄，竟无处安息。」

你尝试用大地之力引导他们，但收效甚微。幽冥血海在吞噬这些孤魂，让他们永世不得超生。

「若能有一处，让亡魂安息……」

这个念头在你心中生根。或许，这就是你命中注定的使命。`,
    characterRestrictions: ['hou_tu'],
    effects: [
      { type: 'attribute_change', target: 'xinxing', value: 10 },
      { type: 'attribute_change', target: 'daohang', value: 5 },
      { type: 'set_flag', target: 'flag_houtu_insight', value: true }
    ],
    autoNextId: 'node_phase1_choice_leader'
  },
  // 元凤
  {
    id: 'node_yuanfeng_first_rule',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '凤族长老会',
    content: `不死火山，凤族圣地。

你端坐于最高处的凤凰台上，下方是凤族十二长老。三族争霸已进入白热化，龙族与麒麟族激战正酣。

「族长，」一位长老开口，「龙族势大，吾等当如何抉择？」

你环视众人，声音清冷：「凤族不参与龙麟之争。」

「可是——」

「吾意已决。」你站起身，凤鸣之声响彻不死火山，「凤族当保全实力，静观其变。若龙麟两败俱伤，吾等再出手不迟。」

长老们面面相觑，但无人敢反驳你的决定。

你心中暗叹：三族争霸，注定是一场悲剧。但凤族，必须活下去。`,
    characterRestrictions: ['yuan_feng'],
    effects: [
      { type: 'attribute_change', target: 'shengwang', value: 10 },
      { type: 'attribute_change', target: 'daohang', value: 5 },
      { type: 'set_flag', target: 'flag_yuanfeng_council', value: true }
    ],
    autoNextId: 'node_phase1_choice_leader'
  },
  // 祖龙
  {
    id: 'node_zulong_first_assembly',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '龙宫议事',
    content: `东海深处，龙宫大殿。

你端坐于龙椅之上，下方是龙族九位太子。他们是你的血脉，也是龙族未来的希望。

「父皇，」大太子敖广上前，「麒麟族已侵入东海边缘，吾等当如何应对？」

你龙目微张，威严如山：「麒麟族欺人太甚。传令下去，集结龙族大军，准备迎战。」

「是！」

你站起身，龙吟之声传遍四海：「龙族霸占水域亿万载，岂容他族染指？此战，吾等必胜！」

九位太子齐声应和：「龙族必胜！」

你心中却有一丝隐忧。三族争霸，没有赢家。但龙族，已无退路。`,
    characterRestrictions: ['zu_long'],
    effects: [
      { type: 'attribute_change', target: 'shengwang', value: 10 },
      { type: 'attribute_change', target: 'daohang', value: 5 },
      { type: 'set_flag', target: 'flag_zulong_assembly', value: true }
    ],
    autoNextId: 'node_phase1_choice_leader'
  },
  // 始麒麟
  {
    id: 'node_qilin_first_parade',
    chapter: '第一章·龙汉初劫',
    phase: 'dragon_phoenix_war',
    type: 'story',
    title: '巡视大地',
    content: `中央大地，麒麟领地。

你率领麒麟族精锐，巡视各族。作为走兽之长，麒麟族统治着洪荒大地上的万千生灵。

「族长，」一位将领报告，「龙族在东海集结大军，似有西进之意。」

你沉吟片刻：「龙族野心勃勃，妄图染指大地。传令各族，加强戒备。」

「是！」

你继续巡视，看到大地上的走兽们对麒麟族敬畏有加。这是你引以为傲的统治——麒麟仁德，万兽归心。

但你也知道，三族争霸的战火，迟早会烧到这片土地。

「吾当守护大地，」你暗暗发誓，「不让龙凤染指分毫。」`,
    characterRestrictions: ['shi_qi_lin'],
    effects: [
      { type: 'attribute_change', target: 'shengwang', value: 10 },
      { type: 'attribute_change', target: 'xinxing', value: 5 },
      { type: 'set_flag', target: 'flag_qilin_parade', value: true }
    ],
    autoNextId: 'node_phase1_choice_leader'
  }
];

// 族长/领袖专用选择节点
const leaderChoiceNode = {
  id: 'node_phase1_choice_leader',
  chapter: '第一章·龙汉初劫',
  phase: 'dragon_phoenix_war',
  type: 'choice',
  title: '领袖抉择',
  content: '作为一族之长，你肩负着族人的命运。三族争霸的战火已燃，你的每一个决定都将影响族群的存亡。\n\n你该如何抉择？',
  choices: [
    {
      id: 'choice_leader_rally',
      text: '召集部族密议',
      description: '与族中长老商议对策',
      effects: [
        { type: 'attribute_change', target: 'shengwang', value: 5 },
        { type: 'attribute_change', target: 'daohang', value: 3 }
      ],
      nextNodeId: 'node_phase1_sense_demon'
    },
    {
      id: 'choice_leader_patrol',
      text: '巡视领地',
      description: '亲自查看边境防务',
      effects: [
        { type: 'attribute_change', target: 'daohang', value: 5 },
        { type: 'attribute_change', target: 'qiyun', value: 3 }
      ],
      nextNodeId: 'node_phase1_sense_demon'
    },
    {
      id: 'choice_leader_wait',
      text: '静观其变，积蓄实力',
      description: '不急于介入，保存力量',
      effects: [
        { type: 'attribute_change', target: 'daohang', value: 8 },
        { type: 'attribute_change', target: 'shengwang', value: -3 }
      ],
      nextNodeId: 'node_phase1_wait_result'
    },
    {
      id: 'choice_leader_intervene',
      text: '感知命运的走向，尝试干预历史',
      description: '进入历史干预选择',
      conditions: [
        { type: 'attribute', target: 'daohang', operator: '>=', value: 60 }
      ],
      effects: [
        { type: 'attribute_change', target: 'qiyun', value: -5 }
      ],
      nextNodeId: 'node_intervention_choice'
    }
  ]
};

// 中立先天神魔选择节点
const neutralChoiceNode = {
  id: 'node_phase1_choice_neutral',
  chapter: '第一章·龙汉初劫',
  phase: 'dragon_phoenix_war',
  type: 'choice',
  title: '初入洪荒',
  content: '你初次行走于洪荒大地，感受到天地间充沛的灵气。远处传来阵阵龙吟凤鸣，三族的势力范围清晰可见。\n\n你该如何抉择？',
  choices: [
    {
      id: 'choice_neutral_explore',
      text: '独自游历，观察局势',
      description: '保持中立，积蓄实力',
      effects: [
        { type: 'attribute_change', target: 'daohang', value: 5 }
      ],
      nextNodeId: 'node_phase1_sense_demon'
    },
    {
      id: 'choice_neutral_secluded',
      text: '寻一处洞府，闭关修炼',
      description: '远离纷争，专注修行',
      effects: [
        { type: 'attribute_change', target: 'daohang', value: 10 },
        { type: 'attribute_change', target: 'shengwang', value: -5 }
      ],
      nextNodeId: 'node_phase1_secluded'
    },
    {
      id: 'choice_neutral_intervene',
      text: '感知命运的走向，尝试干预历史',
      description: '进入历史干预选择',
      conditions: [
        { type: 'attribute', target: 'daohang', operator: '>=', value: 60 }
      ],
      effects: [
        { type: 'attribute_change', target: 'qiyun', value: -5 }
      ],
      nextNodeId: 'node_intervention_choice'
    }
  ]
};

// 修改 node_phase1_character_intro，添加动态分流
const charIntroNode = data.storyNodes.find(n => n.id === 'node_phase1_character_intro');
if (charIntroNode) {
  charIntroNode.choices = [
    // 帝俊
    {
      id: 'choice_dijun_start',
      text: '太阳星中，天庭雏形',
      conditions: [{ type: 'character', target: 'dijun' }],
      nextNodeId: 'node_dijun_first_court'
    },
    // 东皇太一
    {
      id: 'choice_taiyi_start',
      text: '东海之滨，混沌钟鸣',
      conditions: [{ type: 'character', target: 'taiyi' }],
      nextNodeId: 'node_taiyi_first_battle'
    },
    // 老子
    {
      id: 'choice_laozi_start',
      text: '不周山深处，感悟大道',
      conditions: [{ type: 'character', target: 'laozi' }],
      nextNodeId: 'node_laozi_first_meditation'
    },
    // 元始天尊
    {
      id: 'choice_yuanshi_start',
      text: '昆仑山巅，制定收徒标准',
      conditions: [{ type: 'character', target: 'yuan_shi' }],
      nextNodeId: 'node_yuanshi_first_standard'
    },
    // 通天教主
    {
      id: 'choice_tongtian_start',
      text: '东海碧游宫，收下第一个弟子',
      conditions: [{ type: 'character', target: 'tongtian' }],
      nextNodeId: 'node_tongtian_first_accept'
    },
    // 鲲鹏
    {
      id: 'choice_kunpeng_start',
      text: '北海深渊，窥见河图洛书幻影',
      conditions: [{ type: 'character', target: 'kunpeng' }],
      nextNodeId: 'node_kunpeng_first_ambition'
    },
    // 红云
    {
      id: 'choice_hongyun_start',
      text: '古道热肠，第一次无私帮助',
      conditions: [{ type: 'character', target: 'hongyun' }],
      nextNodeId: 'node_hongyun_first_kindness'
    },
    // 冥河
    {
      id: 'choice_minghe_start',
      text: '血海深处，初次凝聚形体',
      conditions: [{ type: 'character', target: 'minghe' }],
      nextNodeId: 'node_minghe_first_blood'
    },
    // 西王母
    {
      id: 'choice_xiwangmu_start',
      text: '昆仑瑶池，与东王公的约定',
      conditions: [{ type: 'character', target: 'xiwangmu' }],
      nextNodeId: 'node_xiwangmu_first_covenant'
    },
    // 常羲
    {
      id: 'choice_changxi_start',
      text: '太阴星上，梦见十二月与十日',
      conditions: [{ type: 'character', target: 'changxi' }],
      nextNodeId: 'node_changxi_first_dream'
    },
    // 女娲
    {
      id: 'choice_nuwa_start',
      text: '洪荒大地，悲悯生灵之苦',
      conditions: [{ type: 'character', target: 'nuwa' }],
      nextNodeId: 'node_nuwa_first_compassion'
    },
    // 后土
    {
      id: 'choice_houtu_start',
      text: '行走大地，看到孤魂野鬼',
      conditions: [{ type: 'character', target: 'hou_tu' }],
      nextNodeId: 'node_houtu_first_tour'
    },
    // 元凤
    {
      id: 'choice_yuanfeng_start',
      text: '不死火山，召集凤族长老',
      conditions: [{ type: 'character', target: 'yuan_feng' }],
      nextNodeId: 'node_yuanfeng_first_rule'
    },
    // 祖龙
    {
      id: 'choice_zulong_start',
      text: '东海龙宫，召集龙族太子',
      conditions: [{ type: 'character', target: 'zu_long' }],
      nextNodeId: 'node_zulong_first_assembly'
    },
    // 始麒麟
    {
      id: 'choice_qilin_start',
      text: '中央大地，巡视走兽各族',
      conditions: [{ type: 'character', target: 'shi_qi_lin' }],
      nextNodeId: 'node_qilin_first_parade'
    }
  ];
}

// 添加新节点
data.storyNodes.push(...exclusiveStartNodes, leaderChoiceNode, neutralChoiceNode);

// 更新节点总数
data.meta.totalNodes = data.storyNodes.length;

// 保存
fs.writeFileSync('./game_data_full_v4.3.json', JSON.stringify(data, null, 2), 'utf8');

console.log('═══════════════════════════════════════════════════════════');
console.log('  ✅ game_data_full_v4.3.json 已生成');
console.log('═══════════════════════════════════════════════════════════');
console.log('  新增节点:', exclusiveStartNodes.length + 2);
console.log('  总节点数:', data.storyNodes.length);
console.log('═══════════════════════════════════════════════════════════');
