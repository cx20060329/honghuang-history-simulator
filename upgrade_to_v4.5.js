#!/usr/bin/env node
/**
 * 升级游戏数据到 v4.5
 * - 15个角色各2个结局（正史+隐藏IF）
 * - 严苛触发条件
 * - 新增成就
 */

const fs = require('fs');
const data = JSON.parse(fs.readFileSync('./game_data_full_v4.4.json', 'utf8'));

// 更新元数据
data.meta.version = '4.5.0';
data.meta.lastUpdated = '2026-05-09';
data.meta.description = '洪荒神话文字游戏完整剧本 - 多结局版本';

// ==================== 新增成就 ====================
const newAchievements = [
  { id: 'ach_ending_ascend', name: '飞升者', description: '达成任意飞升类结局' },
  { id: 'ach_ending_fall', name: '陨落者', description: '达成任意陨落类结局' },
  { id: 'ach_ending_seclusion', name: '隐退者', description: '达成任意隐退类结局' },
  { id: 'ach_ending_dominate', name: '霸主', description: '达成任意称霸类结局' },
  { id: 'ach_hidden_ending', name: '命运分歧', description: '解锁任意一个隐藏IF结局' },
  { id: 'ach_all_hidden', name: '因果圆满', description: '解锁所有隐藏IF结局' },
  { id: 'ach_dijun_choice', name: '妖皇的抉择', description: '帝俊专属隐藏结局达成' },
  { id: 'ach_hongyun_cloud', name: '红云化霞', description: '红云隐藏结局达成' },
  { id: 'ach_minghe_cycle', name: '血海轮回', description: '冥河隐藏结局达成' },
  { id: 'ach_zulong_sacrifice', name: '龙祖的牺牲', description: '祖龙隐藏结局达成' },
  { id: 'ach_taiyi_wandering', name: '星辰漂流', description: '东皇太一隐藏结局达成' },
  { id: 'ach_laozi_mortal', name: '无名老者', description: '老子隐藏结局达成' },
  { id: 'ach_yuanshi_isolation', name: '玉虚封闭', description: '元始天尊隐藏结局达成' },
  { id: 'ach_tongtian_forgiveness', name: '截教火种', description: '通天教主隐藏结局达成' },
  { id: 'ach_kunpeng_void', name: '北冥深渊', description: '鲲鹏隐藏结局达成' },
  { id: 'ach_xiwangmu_wanderer', name: '云游女仙', description: '西王母隐藏结局达成' },
  { id: 'ach_changxi_revenge', name: '太阴复仇', description: '常羲隐藏结局达成' },
  { id: 'ach_nuwa_mother', name: '人族之母', description: '女娲隐藏结局达成' },
  { id: 'ach_houtu_living', name: '活圣人', description: '后土隐藏结局达成' },
  { id: 'ach_yuanfeng_empire', name: '凤族重振', description: '元凤隐藏结局达成' },
  { id: 'ach_qilin_omen', name: '祥瑞之兽', description: '始麒麟隐藏结局达成' }
];

// ==================== 15个角色的结局节点 ====================
const endingNodes = [
  // ===== 帝俊 =====
  {
    id: 'ending_dijun_sacrifice',
    endingId: 'ending_dijun_sacrifice',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '妖皇陨落',
    content: `巫妖决战，天崩地裂。

你站在周天星斗大阵的核心，看着下方巫族大军如潮水般涌来。帝江、共工、祝融……十二祖巫齐至，誓要毁灭天庭。

「陛下，」太一在你身旁，「吾等兄弟二人，今日便是终局。」

你点头：「不错。巫族虽强，但吾有周天星斗大阵。」

你祭出河图洛书，星斗大阵运转，无数星辰坠落，与巫族大军同归于尽。但祖巫的力量远超想象，大阵渐渐不支。

「太一，」你看着弟弟，「你走吧。」

「不！」太一怒吼，「吾与兄长同生共死！」

你苦笑：「傻弟弟……」

最终，你以身祭阵，引爆了周天星斗大阵。漫天星辰坠落，巫族大军几乎全灭。而你，妖皇帝俊，在这场大战中陨落。

你的身躯化作太阳星的一部分，永远照耀洪荒。太一继承你的遗志，成为妖族最后的守护者。

【结局：妖皇陨落】
帝俊以身祭阵，与巫族同归于尽。妖族虽败，但你的牺牲让妖族保留了最后的火种。洪荒历史上，永远铭记着妖皇帝俊的名字。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_fall' }
    ]
  },
  {
    id: 'ending_dijun_seclusion',
    endingId: 'ending_dijun_seclusion',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '隐退太阳星',
    content: `巫妖决战的号角已经吹响，但你选择了另一条路。

「太一，」你看着弟弟，「吾等兄弟二人，何必卷入这无尽的纷争？」

太一愣住：「兄长，吾等是天庭之主……」

「天庭？」你摇头，「不过是因果枷锁罢了。三族争霸，道魔之战，巫妖决战……洪荒的纷争永无止境。吾等若继续卷入，终将陨落。」

你展开河图洛书，带着太一飞向太阳星深处。在那里，你建立了隐居之所，远离洪荒纷争。

「从今以后，」你说道，「吾等只是太阳星中的两个普通修士，不再过问洪荒之事。」

太一沉默良久，终于点头：「听兄长的。」

无数年后，巫妖两族在决战中双双陨落。而你与太一，在太阳星中安然无恙，成为洪荒传说中"消失的妖皇"。

【结局：隐退太阳星】
帝俊放弃天庭，与太一隐居太阳星。虽然妖族在巫妖大战中覆灭，但你保全了兄弟二人的性命。这是对命运的抗争，也是对自我的救赎。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_seclusion' },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_dijun_choice' }
    ]
  },

  // ===== 东皇太一 =====
  {
    id: 'ending_taiyi_final_stand',
    endingId: 'ending_taiyi_final_stand',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '东皇殉道',
    content: `帝俊已陨，天庭已灭。

你独自站在天庭废墟之上，混沌钟在手中嗡鸣。下方是无数巫族大军，十二祖巫中的幸存者虎视眈眈。

「帝江！」你大喝，「来战！」

帝江冷笑：「东皇太一，你已是强弩之末，何必挣扎？」

「挣扎？」你狂笑，「吾乃东皇！纵死，也要拉你们陪葬！」

混沌钟一震，钟声如雷。你冲入巫族大军，以一敌百。混沌钟的威能全开，无数巫族在你手下陨落。

但祖巫的力量太过强大。祝融的火焰、共工的水流、帝江的空间……你渐渐不支。

「兄长……」你望向太阳星的方向，「太一来陪你了……」

最终，你在巫族大军的围攻下力竭而亡。混沌钟失落，东皇太一陨落。妖族最后的皇者，就此消逝。

【结局：东皇殉道】
东皇太一为守护妖族最后的尊严，独自面对巫族大军，力竭而亡。你的勇气被后人传颂，成为妖族永恒的传说。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_fall' }
    ]
  },
  {
    id: 'ending_taiyi_wandering',
    endingId: 'ending_taiyi_wandering',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '星辰漂流',
    content: `巫妖决战，混沌钟碎裂。

你看着手中破碎的混沌钟，那是你最强的法宝，也是你身份的象征。如今，它已化为碎片。

「罢了……」你叹息。

你的元神从破碎的躯壳中飞出，带着混沌钟的碎片，向宇宙深处漂流。你没有选择陨落，也没有选择苟活，而是选择了另一种存在方式。

你的元神化作一颗游离的星辰，在宇宙中漫无目的地漂流。你见证了无数世界的诞生与毁灭，见证了洪荒之外的广阔天地。

「或许，」你自语，「这才是真正的自由。」

无数年后，洪荒中流传着一个传说：在宇宙的边缘，有一颗神秘的星辰，它不属于任何星系，却蕴含着强大的力量。那是东皇太一的元神，永恒地漂流着。

【结局：星辰漂流】
东皇太一的元神化作游离星辰，在宇宙中永恒漂流。你脱离了洪荒的因果，获得了另一种形式的永生。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_taiyi_wandering' }
    ]
  },

  // ===== 老子 =====
  {
    id: 'ending_laozi_sage',
    endingId: 'ending_laozi_sage',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '太清圣人',
    content: `巫妖大战后，洪荒百废待兴。

你在人族中行走，看到这个新生的种族在废墟中挣扎。他们弱小，却充满希望。

「人族……」你沉思，「或许，这是洪荒的未来。」

你在昆仑山立下人教，以"无为而治"为宗旨。你的教义传遍洪荒，人族开始兴盛。

后来，你西出函谷关，化胡为佛，创立佛教一脉。你的道法影响了整个洪荒，成为三清之一——太清道德天尊。

「道可道，非常道。」你骑青牛西去，留下五千言《道德经》，成为洪荒修士必读的经典。

你证得圣位，成为洪荒第一圣人。你的道法，影响了无数后来者。

【结局：太清圣人】
老子立人教、化胡为佛，成为太清圣人。你的道法传承万世，成为洪荒最重要的思想之一。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_ascend' }
    ]
  },
  {
    id: 'ending_laozi_mortal_teacher',
    endingId: 'ending_laozi_mortal_teacher',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '无名老者',
    content: `巫妖大战后，你看到了圣位的诱惑。

但你也看到了因果的可怕——成圣者，永受天道束缚。你不想成为天道的傀儡。

「圣位……」你叹息，「不过是另一种枷锁。」

你做出了一个惊人的决定：放弃圣位，化作无名老者，在人族中默默传道。

你隐姓埋名，在人族村落中生活。你教他们耕种、织布、治病、修身。你的道法，通过最朴实的方式传承下去。

无数年后，人族中流传着一个传说：有一位无名老者，他教给人族生存的智慧，然后悄然离去，不知所踪。

你找到了另一种"道"——不是高高在上的圣人，而是融入众生的凡人。

【结局：无名老者】
老子放弃圣位，化作无名老者，在人族中默默传道千年。你找到了真正的"道"——不在天上，而在人间。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_seclusion' },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_laozi_mortal' }
    ]
  },

  // ===== 元始天尊 =====
  {
    id: 'ending_yuanshi_chan_jiao',
    endingId: 'ending_yuanshi_chan_jiao',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '阐教正统',
    content: `巫妖大战后，你回到昆仑山，建立阐教。

你收下十二金仙为徒，传授道法。阐教成为洪荒最正统的道门传承，影响力遍及四海。

「阐教者，」你教导弟子，「阐扬大道，教化众生。」

你的弟子们各有所长：广成子精通攻伐，赤精子擅长炼丹，玉鼎真人剑术无双……十二金仙成为洪荒最强大的修士团体之一。

封神之战后，阐教虽然损失惨重，但依然保持正统地位。你坐镇昆仑，统御四方，成为洪荒最有影响力的圣人之一。

【结局：阐教正统】
元始天尊建立阐教，十二金仙镇守四方。阐教成为洪荒最正统的道门传承，影响力延续万世。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_dominate' }
    ]
  },
  {
    id: 'ending_yuanshi_isolation',
    endingId: 'ending_yuanshi_isolation',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '玉虚封闭',
    content: `封神之战，阐教与截教对决。

你看着通天在诛仙阵前疯狂，看着无数截教弟子陨落。你开始质疑：这就是"正统"的代价吗？

「师兄，」通天在阵前怒吼，「你口口声声说阐教正统，却用如此卑鄙的手段对付吾截教！」

你沉默。你知道他说的是事实——联合外人、算计同门，这真的是"道"吗？

封神之战后，你做出了一个决定：封闭玉虚宫，不再收徒。

「从今以后，」你宣布，「阐教不再参与洪荒纷争。」

你独自坐在玉虚宫中，闭关修炼。十二金仙各自离去，阐教名存实亡。你用这种方式，表达对封神之战的忏悔。

【结局：玉虚封闭】
元始天尊因封神之事与通天决裂，最终选择封闭玉虚宫。阐教虽存，但已不复往日辉煌。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_seclusion' },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_yuanshi_isolation' }
    ]
  },

  // ===== 通天教主 =====
  {
    id: 'ending_tongtian_jie_jiao',
    endingId: 'ending_tongtian_jie_jiao',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '截教覆灭',
    content: `封神之战，截教覆灭。

你站在诛仙阵前，看着无数弟子陨落。多宝被擒，金灵战死，三霄陨落……截教万仙来朝的盛况，如今只剩一片废墟。

「两位师兄……」你望向老子和元始，「你们好狠的心！」

老子叹息：「通天，这是天数。」

「天数？」你狂笑，「吾截教弟子何罪之有？披毛戴角便是罪吗？」

你祭出诛仙四剑，与阐教、佛教联军决战。但双拳难敌四手，诛仙阵被破，你身受重伤。

最终，鸿钧出手，将你带回紫霄宫禁闭。截教，就此覆灭。

【结局：截教覆灭】
通天教主在封神之战中失败，截教万仙陨落。你的理想——"有教无类"——在洪荒的因果洪流中化为泡影。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_fall' }
    ]
  },
  {
    id: 'ending_tongtian_forgiveness',
    endingId: 'ending_tongtian_forgiveness',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '截教火种',
    content: `诛仙阵前，你看着两位师兄。

「大师兄，二师兄，」你开口，「吾截教弟子何罪之有？」

老子沉默，元始冷哼。但你的话，触动了老子的心。

「通天，」老子终于开口，「你若愿收手，吾可保你截教一线生机。」

你看着手中诛仙四剑，这是你最强的法宝，也是你最后的依仗。但你也知道，继续下去，截教将彻底覆灭。

「好。」你收回诛仙四剑，「吾认输。」

封神之战后，截教虽然损失惨重，但保留了一线火种。无当圣母、金灵圣母等弟子幸存，截教道统得以延续。

你被带回紫霄宫禁闭，但你的心中没有遗憾——截教，没有灭亡。

【结局：截教火种】
通天教主在诛仙阵前主动认输，保全了截教最后的火种。虽然你被禁闭，但截教道统得以延续。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_tongtian_forgiveness' }
    ]
  },

  // ===== 鲲鹏 =====
  {
    id: 'ending_kunpeng_escape',
    endingId: 'ending_kunpeng_escape',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '妖师逃亡',
    content: `巫妖决战，你选择了逃离。

当帝俊以身祭阵、太一力战而亡时，你早已离开了战场。你带着从帝俊那里盗取的河图洛书碎片，逃回北海深渊。

「妖师？」你冷笑，「不过是个笑话罢了。」

你在北海深渊中闭关，不再参与洪荒纷争。世人唾弃你的临阵脱逃，但你不在乎。

「活着，」你自语，「才是最重要的。」

无数年后，你依然在北海深渊中修炼。你的道行在增长，但你的名声永远带着污点——"逃兵"、"窃贼"、"小人"。

你不在乎这些。在洪荒，实力才是硬道理。

【结局：妖师逃亡】
鲲鹏在巫妖决战中临阵脱逃，遭世人唾弃。但你保全了性命，在北海深渊中继续修炼。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_seclusion' }
    ]
  },
  {
    id: 'ending_kunpeng_void',
    endingId: 'ending_kunpeng_void',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '北冥深渊',
    content: `你吞噬了太多因果业力。

帮助罗睺、盗取河图洛书、临阵脱逃……这些因果在你体内积累，最终引发了异变。

「这是……」你看着自己的身体，正在发生诡异的变化。

你的身躯开始膨胀，吞噬周围的一切——海水、生灵、甚至光线。你变成了一个巨大的黑洞般的存在。

「原来如此……」你明悟，「这就是吾的道。」

你不再需要食物，不再需要修炼。你只需要吞噬——吞噬因果，吞噬业力，吞噬一切。

无数年后，北海深渊变成了一个禁地。那里有一个黑洞般的存在，吞噬着一切靠近的东西。那是鲲鹏，或者说，是鲲鹏的异化形态。

【结局：北冥深渊】
鲲鹏因吞噬过多因果业力，化为黑洞般的存在。你成为洪荒最诡异的存在之一，永世困于北海深渊。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_kunpeng_void' }
    ]
  },

  // ===== 红云 =====
  {
    id: 'ending_hongyun_tribulation',
    endingId: 'ending_hongyun_tribulation',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '红云陨落',
    content: `紫霄宫中，你让出了座位。

「这位道友，请坐。」你微笑着对准提说。

你不知道，这个善意的举动，为你埋下了杀身之祸。

封神之战后，鲲鹏和冥河联手围杀你。他们觊觎你身上的鸿蒙紫气——那是成圣的机缘。

「红云，」鲲鹏冷笑，「交出鸿蒙紫气，吾可饶你一命。」

「做梦！」你怒喝。

你奋力抵抗，但双拳难敌四手。最终，你在鲲鹏和冥河的围攻下陨落。

你的元神转世，成为后来的云中子。而你的善良，成为洪荒中永恒的传说。

【结局：红云陨落】
红云因让座之恩遭人嫉恨，最终被鲲鹏冥河围杀。你的善良被后人传颂，也警示着洪荒修士——善良，有时是致命的。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_fall' }
    ]
  },
  {
    id: 'ending_hongyun_transcend',
    endingId: 'ending_hongyun_transcend',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '红云化霞',
    content: `你看着手中的鸿蒙紫气，那是成圣的机缘。

但你也看到了因果的可怕——成圣者，永受天道束缚。你不想成为天道的傀儡。

「鸿蒙紫气……」你叹息，「不过是枷锁罢了。」

你做出了一个惊人的决定：主动散尽鸿蒙紫气。

「既然这东西引来无数纷争，」你自语，「那吾便将它散去。」

鸿蒙紫气从你体内飞出，散向洪荒各地。你的身躯开始消散，化作漫天云霞。

「原来如此……」你明悟，「这才是吾的道。」

你不再需要成圣，不再需要因果。你化作洪荒的云霞，随风飘荡，自由自在。

无数年后，洪荒中流传着一个传说：每当夕阳西下，天边的红霞便是红云老祖的化身，他在用另一种方式，守护着洪荒。

【结局：红云化霞】
红云主动散尽鸿蒙紫气，化作漫天云霞。你脱离了因果的束缚，获得了真正的自由。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_hongyun_cloud' }
    ]
  },

  // ===== 冥河 =====
  {
    id: 'ending_minghe_blood_sea',
    endingId: 'ending_minghe_blood_sea',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '血海不枯',
    content: `你坐镇血海，冷眼旁观洪荒纷争。

「血海不枯，冥河不死。」这是你的信条。

无数修士想要剿灭血海，但都失败了。你的血海越来越浩瀚，力量也越来越强大。

封神之战后，你依然在血海中修炼。你等待着时机，等待着成圣的机缘。

「终有一日，」你自语，「吾会成为血海之主，统御幽冥。」

无数年后，血海依然是洪荒最恐怖的禁地之一。而你，冥河老祖，依然在那里，等待着属于你的时机。

【结局：血海不枯】
冥河坐镇血海，虽未成圣但始终不死。你成为洪荒最持久的势力之一，血海永远存在。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_dominate' }
    ]
  },
  {
    id: 'ending_minghe_cycle',
    endingId: 'ending_minghe_cycle',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '血海轮回',
    content: `后土化身轮回的那一刻，你做出了一个惊人的决定。

「后土道友，」你出现在她面前，「吾愿助你一臂之力。」

后土惊讶：「冥河？你为何……」

「吾在血海中见证了太多亡魂的痛苦，」你叹息，「或许，吾也该做些什么。」

你祭出元屠、阿鼻双剑，将它们融入轮回之中。你的身躯也开始消散，化作血海轮回的一部分。

「从今以后，」你说道，「血海便是轮回的一部分。吾与你共掌幽冥。」

后土深深看了你一眼：「多谢。」

你与后土一起，成为轮回的守护者。血海不再是恐怖的禁地，而是亡魂归宿的一部分。

【结局：血海轮回】
冥河主动献祭法宝，与后土共掌轮回。你找到了真正的"道"——不是毁灭，而是救赎。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_minghe_cycle' }
    ]
  },

  // ===== 西王母 =====
  {
    id: 'ending_xiwangmu_queen',
    endingId: 'ending_xiwangmu_queen',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '瑶池之主',
    content: `巫妖大战后，你坐镇瑶池，成为女仙之首。

你定期举办蟠桃会，邀请洪荒众仙。蟠桃的仙果，让无数修士趋之若鹜。

「瑶池，」你自语，「便是吾的道场。」

你的影响力遍及洪荒，成为洪荒最重要的势力之一。无数女仙以你为榜样，前来瑶池拜师。

你虽然没有成圣，但你的地位堪比圣人。瑶池，成为洪荒最神圣的地方之一。

【结局：瑶池之主】
西王母坐镇瑶池，成为女仙之首。蟠桃会永续，瑶池成为洪荒最重要的势力之一。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_dominate' }
    ]
  },
  {
    id: 'ending_xiwangmu_wanderer',
    endingId: 'ending_xiwangmu_wanderer',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '云游女仙',
    content: `你看着瑶池的繁华，心中却感到空虚。

「这就是吾要的生活吗？」你自问，「坐镇瑶池，举办蟠桃会，等待成圣的机缘？」

你摇了摇头。这不是你想要的。

「吾要寻找自己的道。」

你做出了一个惊人的决定：放弃瑶池之主的身份，化为普通女仙，云游洪荒。

你离开了瑶池，开始了漫长的旅程。你见证了洪荒的变迁，见证了无数修士的崛起与陨落。

「原来如此……」你明悟，「道，不在高处，而在脚下。」

无数年后，洪荒中流传着一个传说：有一位云游女仙，她行遍洪荒，寻找着突破圣位之法。那是西王母，一个放弃了权势的追寻者。

【结局：云游女仙】
西王母放弃瑶池之主的身份，化为云游女仙。你放弃了权势，但获得了自由。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_xiwangmu_wanderer' }
    ]
  },

  // ===== 常羲 =====
  {
    id: 'ending_changxi_mourning',
    endingId: 'ending_changxi_mourning',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '太阴守望',
    content: `帝俊陨落的消息传来，你悲痛欲绝。

「帝俊……」你望着太阳星的方向，泪流满面。

你回到太阴星，独自抚养十二月。你将所有的爱都倾注在他们身上，用这种方式纪念帝俊。

「从今以后，」你说道，「吾便守在太阴星，不再离开。」

无数年后，太阴星成为洪荒最清冷的地方。你独自在那里，永远守望着太阳星的方向。

帝俊已逝，但你的守望永存。

【结局：太阴守望】
常羲在帝俊陨落后，独自抚养十二月，永世守望太阴星。你的爱情，成为洪荒最凄美的传说。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_seclusion' }
    ]
  },
  {
    id: 'ending_changxi_revenge',
    endingId: 'ending_changxi_revenge',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '太阴复仇',
    content: `帝俊陨落，你的心也死了。

取而代之的，是无尽的仇恨。

「巫族……」你冷冷地说，「吾要你们血债血偿。」

你开始修炼太阴杀伐之道，这是太阴星最禁忌的法门。你的道行飞速提升，但你的心性也在急剧下降。

「为了帝俊，」你自语，「吾愿意付出一切。」

你离开太阴星，开始追杀当年围攻帝俊的巫族余脉。一个又一个巫族死在你手中，你的名字成为巫族的噩梦。

「常羲……」幸存的巫族颤抖着说，「她是复仇女神……」

你不在乎这些。你只知道，每杀一个巫族，你就离帝俊更近一步。

无数年后，你成为洪荒最令人恐惧的存在之一。你是复仇者，是太阴杀星，是巫族的噩梦。

【结局：太阴复仇】
常羲为帝俊复仇，修炼太阴杀伐之道，追杀巫族余脉。你成为复仇的化身，永世不悔。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_changxi_revenge' }
    ]
  },

  // ===== 女娲 =====
  {
    id: 'ending_nuwa_saint',
    endingId: 'ending_nuwa_saint',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '女娲圣人',
    content: `你造人、补天，功德圆满。

「恭喜女娲娘娘，功德成圣！」洪荒众仙齐声恭贺。

你成为洪荒第一位圣人，地位超然。你的人族成为洪荒的主角，你的补天之功被万世传颂。

「这便是圣位吗？」你感受着体内的力量，「原来如此强大。」

你坐镇娲皇宫，受人族膜拜。你的道法影响整个洪荒，成为人族的保护神。

无数年后，人族兴盛，成为洪荒的主宰。而你，女娲娘娘，永远被铭记为人族之母。

【结局：女娲圣人】
女娲造人补天，功德成圣。你成为洪荒第一位圣人，人族永远铭记你的恩德。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_ascend' }
    ]
  },
  {
    id: 'ending_nuwa_mortal_mother',
    endingId: 'ending_nuwa_mortal_mother',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '人族之母',
    content: `你造出了人族，看着他们在大地上繁衍生息。

「这些孩子……」你心中涌起一股暖流，「是吾的血脉，也是吾的责任。」

你可以选择成圣，成为高高在上的神明。但你选择了另一条路。

「吾不愿成为高高在上的圣人，」你说道，「吾只想陪伴这些孩子。」

你放弃了圣位，选择作为人族之母，在人族中生活。你教他们耕种、织布、治病、修身。你用最朴实的方式，守护着他们。

「母亲……」人族亲切地称呼你。

无数年后，人族中流传着一个传说：有一位慈祥的女子，她创造了人族，又选择留在人族中，陪伴他们成长。那是女娲，人族永远的母亲。

【结局：人族之母】
女娲放弃圣位，选择作为人族之母生活。你放弃了神明的身份，但获得了人族永恒的爱戴。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_nuwa_mother' }
    ]
  },

  // ===== 后土 =====
  {
    id: 'ending_houtu_reincarnation',
    endingId: 'ending_houtu_reincarnation',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '轮回之主',
    content: `你看着洪荒中游荡的孤魂野鬼，心中充满了悲悯。

「这些亡魂，」你叹息，「无处安息，永世不得超生。」

你做出了一个决定：化身轮回，为亡魂提供归宿。

「吾愿以身化轮回，」你宣布，「让洪荒生灵，死后有归处。」

你的身躯开始消散，化作六道轮回。天、人、阿修罗、畜生、饿鬼、地狱——六道轮回就此诞生。

「后土祖巫！」其他祖巫惊呼。

「这是吾的选择，」你微笑，「吾找到了真正的道。」

你成为轮回之主，功德成圣。洪荒生灵死后，终于有了归宿。

【结局：轮回之主】
后土化身轮回，功德成圣。你成为地府至尊，洪荒生灵永远铭记你的恩德。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_ascend' }
    ]
  },
  {
    id: 'ending_houtu_living_saint',
    endingId: 'ending_houtu_living_saint',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '活圣人',
    content: `在化身轮回的最后关头，女娲出现了。

「后土，」她说，「吾不忍见你消散。」

她将一块女娲石融入你的元神，保留了你的一缕神识。

「如此，」女娲说，「你便可保留意识，成为行走在人间的'活圣人'。」

你感激地看着女娲：「多谢姐姐。」

轮回依然诞生，但你没有消散。你保留了一缕神识，成为洪荒唯一的"活圣人"——拥有圣人的力量，却行走在人间。

你选择在人族中行走，用你的力量帮助众生。你成为洪荒最特殊的存在——既是圣人，又是凡人。

【结局：活圣人】
后土在女娲帮助下保留神识，成为行走在人间的"活圣人"。你找到了另一种存在方式——既超脱，又入世。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_houtu_living' }
    ]
  },

  // ===== 元凤 =====
  {
    id: 'ending_yuanfeng_nirvana',
    endingId: 'ending_yuanfeng_nirvana',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '凤凰涅槃',
    content: `三族争霸，凤族损失惨重。

你选择涅槃重生，以换取凤族的延续。火焰包裹你的身躯，你在痛苦中重生。

「涅槃……」你感受着新生的力量，「吾回来了。」

但涅槃的代价是巨大的——你的元气大伤，再也无法恢复巅峰。你退隐不死火山，守护着凤族最后的领地。

「只要吾还在，」你说道，「凤族便不会灭亡。」

无数年后，不死火山依然是凤族的圣地。你守护着那里，等待着凤族再次崛起的那一天。

【结局：凤凰涅槃】
元凤涅槃重生，但元气大伤。你退隐不死火山，守护着凤族最后的希望。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_seclusion' }
    ]
  },
  {
    id: 'ending_yuanfeng_phoenix_empire',
    endingId: 'ending_yuanfeng_phoenix_empire',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '凤族重振',
    content: `你在涅槃前，将一缕残魂留在凤凰卵中。

「吾的孩子，」你低语，「你将继承吾的意志，重振凤族。」

千年后，孔雀大明王破壳而出。你的残魂在他体内觉醒，借他的躯体重获新生。

「吾回来了……」你感受着新生的力量，「凤族，将再次崛起。」

你以孔雀之躯行走洪荒，暗中积蓄力量。你的目标是——让凤族重回洪荒霸主之位。

「这一次，」你自语，「吾不会再失败。」

无数年后，凤族在你的领导下重新崛起，成为洪荒重要的势力之一。

【结局：凤族重振】
元凤的残魂在孔雀大明王身上觉醒，借孔雀之躯重振凤族。你找到了另一种延续的方式。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_yuanfeng_empire' }
    ]
  },

  // ===== 祖龙 =====
  {
    id: 'ending_zulong_seal',
    endingId: 'ending_zulong_seal',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '龙族困守',
    content: `三族争霸后，龙族元气大伤。

你被镇压于龙泉洞，龙角被削，困守四海。曾经霸占水域的龙族，如今只能苟延残喘。

「吾的孩子们……」你叹息，「是吾连累了你们。」

你被困在龙泉洞中，无法离开。你的力量在流逝，但你的意志依然坚定。

「终有一日，」你自语，「龙族会再次崛起。」

无数年后，四海龙王继承你的遗志，守护着龙族最后的领地。而你，祖龙，永远被困在龙泉洞中，成为龙族的守护神。

【结局：龙族困守】
祖龙被镇压于龙泉洞，困守四海。龙族虽然衰落，但你的意志永远守护着他们。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_fall' }
    ]
  },
  {
    id: 'ending_zulong_eternal_seal',
    endingId: 'ending_zulong_eternal_seal',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '永镇海眼',
    content: `共工怒触不周山，四海海眼震裂。

海水倒灌，洪荒面临灭顶之灾。你看着这一切，做出了一个决定。

「吾愿以身镇海眼，」你宣布，「换取龙族后裔的永久平安。」

你飞向震裂的海眼，将你的龙躯化作封印。你的身躯与海眼融为一体，永远镇守在那里。

「父亲！」龙族太子们惊呼。

「这是吾的选择，」你微笑，「龙族，要好好活下去。」

你的牺牲，换来了龙族的平安。从此，四海海眼被你的龙躯封印，洪荒不再有水患。

无数年后，龙族依然传颂着你的事迹——祖龙永镇海眼，守护着龙族的未来。

【结局：永镇海眼】
祖龙自愿永镇海眼，换取龙族后裔的永久平安。你的牺牲，成为龙族永恒的荣耀。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_zulong_sacrifice' }
    ]
  },

  // ===== 始麒麟 =====
  {
    id: 'ending_qilin_retreat',
    endingId: 'ending_qilin_retreat',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '麒麟退隐',
    content: `三族争霸后，麒麟族几乎灭绝。

你带着残存的族人，退隐中央大地。曾经统治走兽的麒麟族，如今只剩下寥寥数人。

「吾的族人……」你叹息，「是吾连累了你们。」

你选择隐居，不再参与洪荒纷争。你的族人逐渐凋零，但你的血脉得以延续。

「只要麒麟族还在，」你自语，「便有希望。」

无数年后，麒麟族虽然不再是洪荒霸主，但依然存在。你守护着他们，等待着麒麟族再次崛起的那一天。

【结局：麒麟退隐】
始麒麟退隐中央大地，麒麟族几乎灭绝。但你守护着最后的族人，等待着希望。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_ending_seclusion' }
    ]
  },
  {
    id: 'ending_qilin_omen_bearer',
    endingId: 'ending_qilin_omen_bearer',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '祥瑞之兽',
    content: `你感受到了生命的尽头。

「吾的一生，」你回顾，「争霸、战争、失败……这些真的是吾想要的吗？」

你摇了摇头。你想要的，是和平，是祥和，是洪荒的安宁。

「吾愿将麒麟祥瑞之气，散布于洪荒。」

你做出了一个决定：将你体内的麒麟祥瑞之气散布到整个洪荒。从此，麒麟不再是争霸的种族，而是"天下太平"的预兆兽。

「从今以后，」你宣布，「麒麟只在新帝明君降生时现世，为洪荒带来祥瑞。」

你的身躯消散，化作无数祥瑞之气。麒麟族虽然凋零，但你的精神永存。

无数年后，每当有明君降生，麒麟便会现世。那是你的化身，永远守护着洪荒的和平。

【结局：祥瑞之兽】
始麒麟将祥瑞之气散布洪荒，麒麟成为"天下太平"的预兆兽。你找到了另一种存在方式——不再是霸主，而是守护者。`,
    effects: [
      { type: 'set_flag', target: 'flag_game_complete', value: true },
      { type: 'addAchievement', target: 'ach_hidden_ending' },
      { type: 'addAchievement', target: 'ach_qilin_omen' }
    ]
  }
];

// ==================== 添加结局节点到数据 ====================
data.storyNodes.push(...endingNodes);
data.achievements.push(...newAchievements);
data.meta.totalNodes = data.storyNodes.length;

// ==================== 保存 ====================
fs.writeFileSync('./game_data_full_v4.5.json', JSON.stringify(data, null, 2), 'utf8');

console.log('═══════════════════════════════════════════════════════════');
console.log('  ✅ game_data_full_v4.5.json 已生成');
console.log('═══════════════════════════════════════════════════════════');
console.log('  新增结局节点:', endingNodes.length);
console.log('  新增成就:', newAchievements.length);
console.log('  总节点数:', data.storyNodes.length);
console.log('═══════════════════════════════════════════════════════════');
