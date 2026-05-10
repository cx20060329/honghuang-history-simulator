#!/usr/bin/env node
/**
 * 洪荒神话 v4.11.1 → v4.12.0 剧本全面增强
 *
 * 修改内容：
 * A3. 红云让座因果 - 鲲鹏夺紫气细节
 * B1. 后羿射日事件
 * B2. 共工怒触不周山
 * B3. 女娲补天过程
 * B4. 周天星斗 vs 都天神煞大阵对决
 * B5. 祖龙巡视海眼专属事件
 * B6. 元凤涅槃修炼专属事件
 * B7. 帝俊/太一兄弟情深互动
 * C1. 祖龙龙族朝贡细化
 * C2. 太一远离战场高光内心独白
 * C3. 红云善有善报宿命感
 */

const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'game_data_full_v4.11.1.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║           洪荒神话 v4.12.0 剧本全面增强               ║');
console.log('╚════════════════════════════════════════════════════════╝');

console.log('\n[系统] 加载游戏数据: v' + data.meta.version);
console.log('[系统] 节点数: ' + data.storyNodes.length);

let newNodeCount = 0;

// ==================== A3. 红云让座因果 - 鲲鹏夺紫气 ====================
console.log('\n【A3】红云让座因果 - 鲲鹏夺紫气');

const puTuanNode = data.storyNodes.find(n => n.id === 'node_phase3_pu_tuan_struggle');
if (puTuanNode) {
  // 扩充内容，强调鲲鹏记恨红云
  puTuanNode.content = `紫霄宫内，大殿正中摆放着六个蒲团。

这六个蒲团看似普通，实则蕴含着无穷奥秘。鸿钧道祖尚未现身，但众人已经意识到——这六个蒲团，代表着六个圣位！

「六个蒲团……六个圣位……」帝俊眼中闪过野心，「吾兄弟二人，当占其二！」

东皇太一附和：「兄长说得对！吾等乃先天大能，岂能落于人后？」

老子淡然一笑，并未争抢。他早已看透因果，圣位虽好，但因果缠身，未必是福。

元始天尊则冷哼一声：「吾乃盘古正宗，圣位当属吾！」

通天教主剑眉一挑：「二兄何必如此？圣位有缘者得之。」

女娲静静站在一旁，她对圣位并无执念。她心中所想，是创造一个新的种族。

接引、准提二位西方道人面露愁容。他们西方贫瘠，若能得圣位，西方教便有崛起之机。

「道友，吾西方贫苦，若能得圣位，必当普度众生。」接引向众人恳求。

但帝俊、太一、元始天尊等人并未理会。

**鲲鹏**站在角落，他的目光阴冷地扫过众人。他注意到红云站在一旁，似乎对圣位并无执念。

「红云……」鲲鹏心中暗道，「此人看似善良，实则愚蠢。若能利用他……」

就在众人争执不下时，红云忽然开口：「鲲鹏道友势单力薄，吾愿让出蒲团。」

鲲鹏大怒：「红云！你这是羞辱吾吗？吾乃北海之主，岂需要你让位！」

但红云的让位，却让出了第七个位置——那是原本属于红云的鸿蒙紫气！

**鸿钧道祖现身，开始分发鸿蒙紫气。**

三清各得一道，女娲得一道，接引、准提各得一道。第七道鸿蒙紫气，原本应给红云……

但就在此时，鲲鹏忽然出手！

「红云，你既让位，这鸿蒙紫气便与你有缘无分！」

鲲鹏一掌拍出，将红云震退，那道鸿蒙紫气被他强行夺走！

红云大惊：「鲲鹏！你——」

「哼！」鲲鹏冷笑，「红云，你让座是假，博取名声是真。今日吾便让你知道，善良在洪荒，是最愚蠢的选择！」

红云脸色苍白，他没想到自己的善意，竟换来这样的结果。

这一幕，被在场众人看在眼里。帝俊与太一交换了一个眼神，似乎在思考什么。

最终，六个蒲团被帝俊、太一、老子、元始、通天、女娲占据。接引、准提空手而归，西方教的崛起之路，注定艰难。

而红云，因为让座，失去了圣位，也埋下了日后被鲲鹏追杀的因果。

你站在一旁，目睹了这场蒲团之争。洪荒的因果，在这里悄然交织。红云的善良，将为他带来杀身之祸；鲲鹏的野心，将让他成为窃宝者。而帝俊与太一的圣位，也将成为他们陨落的伏笔。`;

  // 添加鲲鹏夺紫气的效果
  if (puTuanNode.effects) {
    puTuanNode.effects.push({ type: 'set_flag', target: 'flag_kunpeng_stole_ziqi', value: true });
  }

  console.log('  ✅ 已扩充蒲团之争节点，添加鲲鹏夺紫气细节');
}

// ==================== B1. 后羿射日事件 ====================
console.log('\n【B1】后羿射日事件');

const houYiNodes = [
  {
    id: 'node_ten_sun_rise',
    chapter: '第四章·巫妖崛起',
    phase: 'wu_yao_rise',
    type: 'milestone',
    title: '十金乌出世',
    content: `天庭建立后，帝俊与太一的实力大增。

帝俊有十子，乃是十只三足金乌，化身为十个太阳。他们平日里在汤谷沐浴，由羲和女神照看。

但这一日，十金乌忽然齐出汤谷，同时出现在天空之中！

十个太阳同时照耀，洪荒大地顿时陷入酷热之中。江河干涸，草木枯萎，无数生灵在烈日下哀嚎。

「这是怎么回事？！」帝俊大惊，「吾儿为何同时出世？」

东皇太一皱眉：「兄长，此事蹊跷。莫非有人暗中挑拨？」

十金乌在天空中嬉戏，他们年幼无知，不知自己的行为已造成洪荒大劫。

巫族大地上，无数巫民在烈日下挣扎。

「十日齐出！这是妖族的毒计！」共工怒吼，「吾必灭之！」

后羿手持射日弓，站在巫族城头。他的眼中燃烧着怒火。

「十日……吾便射落九日！」

后羿拉开射日弓，九支神箭同时搭在弦上。这射日弓乃是盘古所赐，专克金乌之火。

「嗖——！」

九道箭光划破天际，直取九只金乌！`,
    effects: [
      { type: 'set_flag', target: 'flag_ten_sun_crisis', value: true }
    ],
    autoNextId: 'node_houyi_shoot_sun'
  },
  {
    id: 'node_houyi_shoot_sun',
    chapter: '第四章·巫妖崛起',
    phase: 'wu_yao_rise',
    type: 'battle',
    title: '后羿射日',
    content: `后羿的九支神箭，如同九道流星，划破天际。

「嗖——嗖——嗖——」

九只金乌在箭光中陨落，化作九团火球，坠入洪荒大地。他们的惨叫声响彻天地，让无数生灵为之颤抖。

「吾儿——！！」帝俊发出撕心裂肺的惨叫。

他眼睁睁看着自己的九个儿子被后羿射落，那痛苦如同万箭穿心。

东皇太一怒吼：「后羿！吾必杀你！！」

但后羿已经收起射日弓，冷冷地望着天空。

「妖族欺人太甚，十日齐出，害死无数生灵。吾今日射落九日，乃是替天行道！」

第十只金乌——最小的那只，瑟瑟发抖地躲在云层之中。后羿的箭已经对准了他。

「且慢！」嫦娥忽然出现，她挡在第十只金乌面前。

「后羿，杀戮已够。这最后一只金乌，便放过他吧。」

后羿沉默片刻，最终放下了射日弓。

「嫦娥……既然你求情，吾便放过这最后一只金乌。但妖族与巫族的仇恨，今日已结下！」

帝俊抱着第九只金乌的尸体，他的眼中满是仇恨。

「后羿……巫族……吾必让你们血债血偿！！」

这一日，被称为「金乌之劫」。九只金乌陨落，帝俊与巫族结下不死不休的仇恨。

而你，目睹了这一切。你知道，这只是巫妖大战的序幕……`,
    effects: [
      { type: 'set_flag', target: 'flag_nine_sun_killed', value: true },
      { type: 'attribute_change', target: 'qiyun', value: -10 }
    ],
    autoNextId: 'node_phase4_conflict'
  }
];

for (const node of houYiNodes) {
  const existing = data.storyNodes.find(n => n.id === node.id);
  if (!existing) {
    data.storyNodes.push(node);
    newNodeCount++;
    console.log('  ✅ 已添加节点: ' + node.id);
  }
}

// ==================== B2. 共工怒触不周山 ====================
console.log('\n【B2】共工怒触不周山');

const gongGongNodes = [
  {
    id: 'node_gonggong_battle',
    chapter: '第四章·巫妖崛起',
    phase: 'wu_yao_rise',
    type: 'battle',
    title: '共工战祝融',
    content: `金乌之劫后，巫妖两族的矛盾愈发激化。

水神共工与火神祝融，本是同族，却因理念不同而势同水火。共工主张与妖族死战，祝融则认为应先积蓄力量。

「祝融！你怕了妖族吗？！」共工怒吼。

祝融冷哼：「吾不是怕，而是不想做无谓的牺牲。」

「无谓的牺牲？！」共工大怒，「吾儿后羿射落九日，你却说无谓？！」

两人一言不合，便在天庭脚下大战起来。

共工驾驭洪水，祝融操控烈焰。水火相撞，天地变色。

「共工！你疯了！」祝融怒喝，「吾等皆是巫族，何必自相残杀？！」

「自相残杀？是你背叛了巫族！」共工疯狂地攻击，「今日吾便杀了你这叛徒！」

战斗持续了三天三夜。最终，共工不敌祝融，被击退。

「可恶……可恶！！」共工满身伤痕，他的眼中满是疯狂，「吾不甘心……吾不甘心！！」`,
    effects: [
      { type: 'set_flag', target: 'flag_gonggong_defeated', value: true }
    ],
    autoNextId: 'node_gonggong_buzhou'
  },
  {
    id: 'node_gonggong_buzhou',
    chapter: '第四章·巫妖崛起',
    phase: 'wu_yao_rise',
    type: 'milestone',
    title: '怒触不周山',
    content: `共工战败后，他的心中满是绝望与愤怒。

「吾乃水神，竟败于祝融之手……吾有何颜面见巫族先祖？！」

共工仰天怒吼，他的目光落在不周山上。

不周山，乃是天地的支柱，连接着天庭与洪荒大地。帝俊的天庭，便建立在不周山之巅。

「既然吾无法战胜妖族，那便毁了这天地的支柱！让妖族的天庭，一同坠落！」

共工化作一道洪流，以必死的决心，撞向不周山！

「共工！不要——！！」祝融大惊，但已经来不及了。

「轰隆——！！！」

一声惊天动地的巨响，不周山——这天地的支柱，竟被共工撞断！

天庭剧烈摇晃，无数宫殿崩塌。帝俊与太一惊恐地望着这一切。

「不周山……断了？！」帝俊难以置信。

天空裂开一道巨大的缝隙，天河之水倾泻而下。洪荒大地顿时陷入一片汪洋之中。

无数生灵在天河之水中挣扎，哀嚎声响彻天地。

「共工……你这个疯子！！」祝融悲愤地怒吼。

但共工已经陨落，他的身躯化作江河，永远地融入了洪荒大地。

这一天，被称为「不周山之劫」。天塌地陷，洪荒陷入前所未有的灾难之中。

而你，目睹了这一切。你知道，接下来，便是女娲补天……`,
    effects: [
      { type: 'set_flag', target: 'flag_buzhou_broken', value: true },
      { type: 'attribute_change', target: 'qiyun', value: -20 }
    ],
    autoNextId: 'node_nuwa_patch_sky'
  }
];

for (const node of gongGongNodes) {
  const existing = data.storyNodes.find(n => n.id === node.id);
  if (!existing) {
    data.storyNodes.push(node);
    newNodeCount++;
    console.log('  ✅ 已添加节点: ' + node.id);
  }
}

// ==================== B3. 女娲补天过程扩充 ====================
console.log('\n【B3】女娲补天过程扩充');

const nuwaPatchNode = data.storyNodes.find(n => n.id === 'node_nuwa_patch_sky');
if (nuwaPatchNode) {
  nuwaPatchNode.content = `不周山断裂，天河之水倾泻而下，洪荒大地陷入前所未有的灾难之中。

无数生灵在天河之水中挣扎，哀嚎声响彻天地。妖族与巫族都陷入了恐慌。

「必须补天……」女娲娘娘站在不周山之巅，她的眼中满是坚定。

女娲开始炼石补天。她采集五色神石——赤、橙、黄、绿、青，在烈火中熔炼。

「五色石，补天缺……」女娲低吟，她的元神在燃烧，为洪荒众生贡献着自己的力量。

七七四十九天后，五色石终于炼成。女娲将五色石抛向天空，那裂开的缝隙开始慢慢愈合。

但天河之水仍在倾泻，女娲知道，仅靠五色石还不够。

「必须斩断天柱……」

女娲找到了一只巨大的神龟——那是东海的鳌。她斩下鳌的四足，作为新的天柱，撑起天空。

「鳌足为柱，天地可安……」

女娲将鳌足立于四方，天空终于稳定下来。但她知道，还有最后一步。

「芦灰止水……」

女娲采集芦苇，烧成灰烬，撒向大地。那芦灰遇水则凝，将天河之水尽数止住。

「补天……终于完成了……」

女娲疲惫地站在不周山之巅，她的元神几乎耗尽。但她看着洪荒大地逐渐恢复平静，心中满是欣慰。

「吾以功德补天，今日便功德成圣！」

天降无量功德，女娲娘娘在功德中证得混元道果，成为洪荒第二位圣人！

「女娲娘娘功德无量！」无数生灵跪拜，感谢女娲的补天之恩。

而你，目睹了这一切。女娲的牺牲与成圣，让你对「圣人」二字有了更深的理解。`;

  console.log('  ✅ 已扩充女娲补天节点');
}

// ==================== B4. 周天星斗 vs 都天神煞大阵 ====================
console.log('\n【B4】周天星斗 vs 都天神煞大阵');

const zhouTianNode = data.storyNodes.find(n => n.id === 'node_phase5_yao_ending');
if (zhouTianNode) {
  zhouTianNode.content = `巫妖决战，终于来临。

帝俊立于天庭之巅，他手持河图洛书，身后是三百六十五位妖神。

「今日，吾便以周天星斗大阵，与巫族决一死战！」

帝俊一挥手，三百六十五位妖神各归其位，化作三百六十五颗星辰。河图洛书在帝俊手中旋转，将三百六十五颗星辰连接成一座绝世大阵。

**周天星斗大阵**，以星辰之力，镇压天地。每一颗星辰都蕴含着无穷的力量，三百六十五颗星辰齐出，足以毁灭洪荒！

「巫族，今日便是你们的末日！」帝俊怒吼。

但巫族并未退缩。十二祖巫齐聚，他们手牵手，开始召唤盘古真身。

「盘古父神，请赐吾等力量！」

十二祖巫的元神融合，一尊高达万丈的盘古真身缓缓浮现。那真身手持开天斧，威压如山。

**都天神煞大阵**，以十二祖巫之力，召唤盘古真身。这真身拥有盘古一成的力量，足以开天辟地！

「妖族，今日便是天庭的覆灭之时！」后土怒喝。

两大阵法在天庭上空碰撞！

周天星斗大阵的星辰之力，与都天神煞大阵的盘古之力，在空中激烈交锋。天地震动，日月无光。

「轰隆——！！」

每一次碰撞，都有无数星辰陨落，都有无数巫民牺牲。这场大战，惨烈无比。

帝俊以身祭阵，他的元神融入周天星斗大阵，让大阵的威力再增一筹。

「太一，吾弟……吾先走一步……」帝俊的声音在太一心中响起。

东皇太一泪流满面：「兄长——！！」

但战斗仍在继续。盘古真身挥动开天斧，将周天星斗大阵撕裂。无数妖神陨落，天庭摇摇欲坠。

最终，十二祖巫几乎全灭，只剩后土一人。而妖族，帝俊陨落，太一殉道。

巫妖两族，同归于尽。

而你，在这场大战中，扮演了怎样的角色？`;

  console.log('  ✅ 已扩充巫妖决战节点，添加两大阵法对决');
}

// ==================== B5. 祖龙巡视海眼专属事件 ====================
console.log('\n【B5】祖龙巡视海眼专属事件');

const zuLongNodes = [
  {
    id: 'node_zulong_patrol_seaeye_1',
    chapter: '专属剧情',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '巡视海眼（一）',
    content: `作为祖龙，你时常巡视四海，确保龙族的安全。

这一日，你来到了东海海眼。这里是洪荒最神秘的地方之一，传说中连接着无尽深渊。

「海眼……」你凝视着那深不见底的漩涡，「吾当确保此处安全。」

你潜入海眼，发现其中竟有异动。一股古老的力量在深处涌动，似乎有什么东西正在苏醒。

「这是……」你心中一惊，「莫非是上古时代的遗留？」

你决定深入探查。在海眼深处，你发现了一座古老的祭坛。祭坛上刻着龙族的文字，记载着一个惊人的秘密。

「龙族气运不绝，但需永镇海眼……否则洪荒将有大劫……」

你心中一凛。原来龙族的使命，不仅仅是称霸四海，更是守护这海眼，防止深渊中的恐怖降临。

「吾当铭记……」你默默记下这一切。

【巡视海眼 1/3】`,
    characterRestrictions: ['zu_long'],
    effects: [
      { type: 'set_flag', target: 'flag_seaeye_patrol_1', value: true },
      { type: 'attribute_change', target: 'daohang', value: 5 }
    ],
    choices: [
      { text: '继续巡视', effects: [], nextNodeId: 'node_phase4_choice' },
      { text: '返回龙宫', effects: [], nextNodeId: 'node_phase4_choice' }
    ]
  },
  {
    id: 'node_zulong_patrol_seaeye_2',
    chapter: '专属剧情',
    phase: 'wu_yao_final',
    type: 'story',
    title: '巡视海眼（二）',
    content: `巫妖大战在即，你再次来到东海海眼。

这一次，海眼的异动更加剧烈。那深渊中的力量似乎在呼唤你。

「祖龙……祖龙……」

你听到一个古老的声音在呼唤你。你潜入海眼深处，来到那座古老的祭坛前。

祭坛上的文字开始发光，一股力量涌入你的体内。

「龙族始祖，你终于来了……」

一个虚影在祭坛上浮现。那是上古龙族的先祖，他的眼中满是沧桑。

「吾乃龙族第一代始祖。吾等龙族，乃是盘古父神的血脉后裔。但龙汉初劫后，吾等便被天道诅咒，必须永镇海眼……」

「永镇海眼？」你问道。

「是的。海眼之下，封印着上古时代的恐怖。若不镇压，洪荒将有大劫。吾等龙族，便是这天道的守护者。」

虚影渐渐消散，但你心中的使命更加坚定。

「吾当为龙族，永镇海眼……」

【巡视海眼 2/3】`,
    characterRestrictions: ['zu_long'],
    effects: [
      { type: 'set_flag', target: 'flag_seaeye_patrol_2', value: true },
      { type: 'attribute_change', target: 'daohang', value: 10 }
    ],
    choices: [
      { text: '继续深入', effects: [], nextNodeId: 'node_zulong_patrol_seaeye_3' },
      { text: '返回备战', effects: [], nextNodeId: 'node_phase5_final_choice' }
    ]
  },
  {
    id: 'node_zulong_patrol_seaeye_3',
    chapter: '专属剧情',
    phase: 'wu_yao_final',
    type: 'story',
    title: '巡视海眼（三）',
    content: `你决定深入海眼，探寻那上古的秘密。

在祭坛之下，你发现了一个巨大的封印。那封印上刻着盘古的符文，散发着无穷的力量。

「这是盘古父神的封印……」你心中一震。

封印之下，你感受到一股恐怖的力量在挣扎。那力量古老而邪恶，似乎来自盘古开天之前的混沌时代。

「若不镇压，洪荒将有大劫……」

你明白了龙族的使命。龙族气运不绝，是因为龙族承担着守护洪荒的重任。

「吾愿永镇海眼，守护洪荒！」

你将自身的力量注入封印，封印开始发光，那恐怖的力量被重新镇压。

「祖龙，你做出了正确的选择。」上古龙族先祖的声音再次响起，「龙族气运，将因你而延续。」

你感受到体内的力量在增长，龙族的气运也在稳固。

【巡视海眼 3/3 - 永镇海眼结局已解锁】`,
    characterRestrictions: ['zu_long'],
    effects: [
      { type: 'set_flag', target: 'flag_seaeye_patrol_3', value: true },
      { type: 'set_flag', target: 'flag_zulong_seal_ready', value: true },
      { type: 'attribute_change', target: 'daohang', value: 15 },
      { type: 'attribute_change', target: 'qiyun', value: 20 }
    ],
    autoNextId: 'node_phase5_final_choice'
  }
];

for (const node of zuLongNodes) {
  const existing = data.storyNodes.find(n => n.id === node.id);
  if (!existing) {
    data.storyNodes.push(node);
    newNodeCount++;
    console.log('  ✅ 已添加节点: ' + node.id);
  }
}

// ==================== B6. 元凤涅槃修炼专属事件 ====================
console.log('\n【B6】元凤涅槃修炼专属事件');

const yuanFengNodes = [
  {
    id: 'node_yuanfeng_nirvana_1',
    chapter: '专属剧情',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '涅槃修炼（一）',
    content: `作为元凤，你在不死火山中修炼，感悟涅槃之道。

龙汉初劫中，你身受重伤，不得不涅槃重生。如今，你正在恢复力量，为凤族寻得一线生机。

「涅槃之火，焚尽旧躯，方得新生……」

你盘坐在不死火山的核心，让涅槃之火淬炼你的身躯。那火焰虽然炽热，但你却感到无比舒适。

「凤族虽不能称霸洪荒，但涅槃之道，可让凤族血脉永存……」

在修炼中，你感悟到了涅槃的真谛——不是逃避，而是重生。

「吾当为凤族，守住这涅槃之火……」

【涅槃修炼 1/3】`,
    characterRestrictions: ['yuan_feng'],
    effects: [
      { type: 'set_flag', target: 'flag_nirvana_1', value: true },
      { type: 'attribute_change', target: 'daohang', value: 5 }
    ],
    autoNextId: 'node_phase4_choice'
  },
  {
    id: 'node_yuanfeng_nirvana_2',
    chapter: '专属剧情',
    phase: 'wu_yao_final',
    type: 'story',
    title: '涅槃修炼（二）',
    content: `巫妖大战在即，你再次进入不死火山，进行第二次涅槃修炼。

这一次，你感受到了更深层次的涅槃之道。

「涅槃非终点，而是起点……」

在涅槃之火中，你看到了凤族的过去与未来。龙汉初劫的惨烈，凤族几乎全灭。但你看到了希望——凤族的血脉，将在涅槃中延续。

「吾当为凤族，守住这血脉……」

你的涅槃之火更加炽热，你的力量也在恢复。

「涅槃之火，永不熄灭……」

【涅槃修炼 2/3】`,
    characterRestrictions: ['yuan_feng'],
    effects: [
      { type: 'set_flag', target: 'flag_nirvana_2', value: true },
      { type: 'attribute_change', target: 'daohang', value: 10 }
    ],
    choices: [
      { text: '继续修炼', effects: [], nextNodeId: 'node_yuanfeng_nirvana_3' },
      { text: '返回备战', effects: [], nextNodeId: 'node_phase5_final_choice' }
    ]
  },
  {
    id: 'node_yuanfeng_nirvana_3',
    chapter: '专属剧情',
    phase: 'wu_yao_final',
    type: 'story',
    title: '涅槃修炼（三）',
    content: `你决定进行第三次涅槃修炼，这是最深层次的涅槃。

在涅槃之火中，你完全放下了自我，与凤凰之道融为一体。

「吾即是涅槃，涅槃即是吾……」

你感受到自己的生命在燃烧，但那燃烧不是死亡，而是重生。

「凤族血脉，将在涅槃中永存……」

当涅槃之火散去，你发现自己已经完全恢复，甚至比龙汉初劫之前更加强大。

「涅槃之道，吾已悟透。」

你展开双翼，那双翼上燃烧着涅槃之火，照亮了整个不死火山。

「凤族虽不能称霸洪荒，但涅槃之火，永不熄灭！」

【涅槃修炼 3/3 - 凤凰涅槃结局已解锁】`,
    characterRestrictions: ['yuan_feng'],
    effects: [
      { type: 'set_flag', target: 'flag_nirvana_3', value: true },
      { type: 'set_flag', target: 'flag_yuanfeng_nirvana_ready', value: true },
      { type: 'attribute_change', target: 'daohang', value: 15 },
      { type: 'attribute_change', target: 'qiyun', value: 20 }
    ],
    autoNextId: 'node_phase5_final_choice'
  }
];

for (const node of yuanFengNodes) {
  const existing = data.storyNodes.find(n => n.id === node.id);
  if (!existing) {
    data.storyNodes.push(node);
    newNodeCount++;
    console.log('  ✅ 已添加节点: ' + node.id);
  }
}

// ==================== B7. 帝俊/太一兄弟情深互动 ====================
console.log('\n【B7】帝俊/太一兄弟情深互动');

// 为帝俊添加"与太一商议"选项
const dijunLegacyNode = data.storyNodes.find(n => n.id === 'node_dijun_legacy');
if (dijunLegacyNode && dijunLegacyNode.choices) {
  // 检查是否已有"与太一商议"选项
  const hasConsult = dijunLegacyNode.choices.some(c => c.text.includes('太一') && c.text.includes('商议'));
  if (!hasConsult) {
    dijunLegacyNode.choices.unshift({
      text: '与太一商议',
      description: '【兄弟情深】吾与太一，同生共死',
      conditions: [{ type: 'character', target: 'dijun' }],
      effects: [{ type: 'set_flag', target: 'flag_consulted_taiyi', value: true }],
      nextNodeId: 'node_dijun_taiyi_consult'
    });
    console.log('  ✅ 已为帝俊添加"与太一商议"选项');
  }
}

// 添加帝俊与太一商议节点
const dijunTaiyiNodes = [
  {
    id: 'node_dijun_taiyi_consult',
    chapter: '第五章·巫妖决战',
    phase: 'wu_yao_final',
    type: 'story',
    title: '兄弟商议',
    content: `你找到了太一，将眼前的困境告诉他。

「兄长……」太一沉默片刻，「吾与兄长，同生于太阳星。无论兄长做何选择，太一必相随。」

你看着太一，心中涌起一股暖流。这洪荒之中，唯有太一，是你真正的兄弟。

「太一，吾在想……这天帝之位，是否值得？」

太一惊讶地看着你：「兄长何出此言？」

「巫妖大战，死伤无数。吾儿九金乌被后羿射落……吾心中，满是仇恨。但太一，你可知吾心中，更多的是疲惫。」

太一沉默了。他知道，帝俊这些年的压力有多大。天庭建立，巫族虎视眈眈，每一次决策都关乎妖族的存亡。

「兄长……」太一低声道，「若兄长想退，太一愿随兄长隐退。」

你拍了拍太一的肩膀：「太一，吾有你这样的兄弟，此生无憾。」

两人沉默了片刻，最终，你做出了决定。`,
    characterRestrictions: ['dijun'],
    effects: [
      { type: 'attribute_change', target: 'xinxing', value: 10 }
    ],
    choices: [
      { text: '继续战斗，为妖族而战', effects: [], nextNodeId: 'node_phase5_final_end' },
      { text: '放下执念，选择隐退', effects: [{ type: 'set_flag', target: 'flag_chosen_retreat', value: true }], nextNodeId: 'node_dijun_retreat_choice' }
    ]
  }
];

for (const node of dijunTaiyiNodes) {
  const existing = data.storyNodes.find(n => n.id === node.id);
  if (!existing) {
    data.storyNodes.push(node);
    newNodeCount++;
    console.log('  ✅ 已添加节点: ' + node.id);
  }
}

// ==================== C1. 祖龙龙族朝贡细化 ====================
console.log('\n【C1】祖龙龙族朝贡细化');

const zuLongTributeNodes = [
  {
    id: 'node_zulong_tribute_choice',
    chapter: '专属剧情',
    phase: 'wu_yao_rise',
    type: 'choice',
    title: '龙族朝贡',
    content: `天庭建立后，帝俊向四海龙族发出邀请，希望龙族能够朝贡天庭。

作为祖龙，你必须做出决定。

「龙族……该何去何从？」

龙汉初劫后，龙族元气大伤。若不朝贡，恐得罪天庭；若朝贡，又恐被妖族利用。

你的九子——囚牛、睚眦、嘲风、蒲牢、狻猊、霸下、狴犴、负负屃、螭吻——都站在你面前，等待你的决定。

「父王，吾等听候差遣。」囚牛恭敬道。`,
    characterRestrictions: ['zu_long'],
    effects: [],
    choices: [
      { text: '亲身前往天庭', description: '【龙族尊严】吾当亲自前往', conditions: [], effects: [{ type: 'set_flag', target: 'flag_zulong_personal_tribute', value: true }], nextNodeId: 'node_zulong_tianting_visit' },
      { text: '派九子前往', description: '【龙族血脉】让吾子代为朝贡', conditions: [], effects: [{ type: 'set_flag', target: 'flag_zulong_sons_tribute', value: true }], nextNodeId: 'node_zulong_sons_tianting' },
      { text: '婉拒朝贡', description: '【龙族独立】吾族不臣服于妖族', conditions: [], effects: [{ type: 'set_flag', target: 'flag_zulong_refuse_tribute', value: true }], nextNodeId: 'node_phase4_choice' }
    ]
  },
  {
    id: 'node_zulong_tianting_visit',
    chapter: '专属剧情',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '亲赴天庭',
    content: `你决定亲身前往天庭，以示龙族的诚意。

当你化作万丈龙身，腾云驾雾来到天庭时，帝俊亲自出迎。

「祖龙道友，欢迎来到天庭。」帝俊面带微笑，但眼中却闪过一丝算计。

「帝俊道友。」你点头致意，「龙族愿与天庭交好。」

帝俊将你请入天庭大殿，开始商谈龙族与天庭的合作。

「祖龙道友，吾有一提议。」帝俊缓缓道，「龙族若能归顺天庭，吾愿封你为四海龙王，统御四海。」

你心中一凛。归顺天庭？那龙族岂不是成为妖族的附庸？

「帝俊道友，龙族虽愿交好，但归顺之事，恕难从命。」

帝俊的笑容僵了一瞬，但很快恢复：「祖龙道友不必急于回答，可回去考虑。」

你知道，这次会面，帝俊已经将龙族视为潜在的威胁。龙族必须更加小心。`,
    characterRestrictions: ['zu_long'],
    effects: [
      { type: 'relationship_change', target: 'dijun', value: 5 },
      { type: 'attribute_change', target: 'shengwang', value: 10 }
    ],
    autoNextId: 'node_phase4_choice'
  },
  {
    id: 'node_zulong_sons_tianting',
    chapter: '专属剧情',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '九子朝贡',
    content: `你派九子前往天庭，代为朝贡。

你的九子——囚牛、睚眦、嘲风、蒲牢、狻猊、霸下、狴犴、负屃、螭吻——化作人形，前往天庭。

帝俊在天庭大殿接见了他们。

「龙族九子……」帝俊打量着你的儿子们，「果然是人中龙凤。」

九子恭敬地行礼：「吾等代父王前来朝贡，愿天庭与龙族永世交好。」

帝俊满意地点头：「好。吾便封你们九人为四海龙王，辅佐天庭。」

你的九子虽然被封为四海龙王，但你知道，这只是帝俊的笼络之计。龙族必须保持警惕。`,
    characterRestrictions: ['zu_long'],
    effects: [
      { type: 'set_flag', target: 'flag_nine_sons_kings', value: true },
      { type: 'attribute_change', target: 'shengwang', value: 5 }
    ],
    autoNextId: 'node_phase4_choice'
  }
];

for (const node of zuLongTributeNodes) {
  const existing = data.storyNodes.find(n => n.id === node.id);
  if (!existing) {
    data.storyNodes.push(node);
    newNodeCount++;
    console.log('  ✅ 已添加节点: ' + node.id);
  }
}

// ==================== C2. 太一远离战场高光内心独白 ====================
console.log('\n【C2】太一远离战场高光内心独白');

// 扩充 node_taiyi_freedom_choice 节点
const taiyiFreedomNode = data.storyNodes.find(n => n.id === 'node_taiyi_freedom_choice');
if (taiyiFreedomNode) {
  taiyiFreedomNode.content = `混沌钟在你手中震动，你感受到宇宙的召唤。

「兄长，」你对帝俊说，「这洪荒太小了。」

帝俊看着你：「太一，你……」

「吾想去看看更广阔的天地。」你坚定地说，「这无尽的争斗，吾已厌倦。」

**你的内心独白：**

「吾乃东皇太一，生于太阳星，与兄长帝俊并肩作战千万年。吾曾以为，战斗便是吾的宿命。但今日，吾终于明白——战士的终点，不是死亡，而是悟道。」

「这洪荒的因果，吾已看透。巫妖之战，不过是天道轮回的一环。吾若继续战斗，不过是因果的奴隶。」

「吾选择放下。放下这天庭，放下这东皇之名，放下这无尽的争斗。吾要去看看那混沌之外的宇宙，去追寻那真正的大道。」

「兄长，吾不后悔与你并肩作战的岁月。但今日，吾选择自己的道路。」

「混沌钟，随吾去追寻那无尽的星空吧。」

你望向帝俊，眼中满是释然：「兄长，吾去也。这洪荒的因果，吾已了结。」

帝俊沉默了片刻，最终点头：「太一……去吧。追寻你自己的道。」

你转身，化作一道金光，冲入混沌之中。混沌钟在你身后嗡鸣，仿佛在告别这洪荒的一切。`;

  console.log('  ✅ 已扩充太一远离战场内心独白');
}

// ==================== C3. 红云善有善报宿命感 ====================
console.log('\n【C3】红云善有善报宿命感');

// 为红云添加隐藏变量 compassion 的效果
const hongyunNodes = data.storyNodes.filter(n =>
  n.characterRestrictions && n.characterRestrictions.includes('hongyun')
);

// 在红云的专属节点中添加 compassion 效果
hongyunNodes.forEach(node => {
  if (node.effects) {
    const hasCompassion = node.effects.some(e => e.target === 'compassion');
    if (!hasCompassion) {
      node.effects.push({ type: 'attribute_change', target: 'compassion', value: 5 });
    }
  }
});

// 添加红云善有善报的专属节点
const hongyunGoodNodes = [
  {
    id: 'node_hongyun_good_karma',
    chapter: '专属剧情',
    phase: 'wu_yao_final',
    type: 'story',
    title: '善有善报',
    content: `你的善良，终于得到了回报。

在巫妖大战的混乱中，你曾帮助过的生灵，如今纷纷前来相助。

「红云道友，吾等来助你！」无数你曾帮助过的生灵，挡在你面前，保护你免受战火的波及。

你看着他们，心中满是感动：「吾不过是举手之劳……」

「不，道友。」一个你曾救过的小妖说道，「道友的善良，吾等铭记于心。今日，吾等愿为道友挡下一切！」

你感受到一股温暖的力量涌入体内。那是你积累的善意，化作了护佑你的力量。

「原来……善良真的会有回报……」

你明白了，这洪荒之中，因果循环。你种下的善因，终将结出善果。`,
    characterRestrictions: ['hongyun'],
    effects: [
      { type: 'attribute_change', target: 'qiyun', value: 30 },
      { type: 'set_flag', target: 'flag_good_karma', value: true }
    ],
    autoNextId: 'node_phase5_final_choice'
  }
];

for (const node of hongyunGoodNodes) {
  const existing = data.storyNodes.find(n => n.id === node.id);
  if (!existing) {
    data.storyNodes.push(node);
    newNodeCount++;
    console.log('  ✅ 已添加节点: ' + node.id);
  }
}

// ==================== 更新版本号 ====================
data.meta.version = '4.12.0';
data.meta.lastUpdated = new Date().toISOString();

// ==================== 保存 ====================
const outputPath = path.join(__dirname, 'game_data_full_v4.12.0.json');
fs.writeFileSync(outputPath, JSON.stringify(data, null, 2), 'utf8');
console.log('\n[系统] 保存完成: ' + outputPath);
console.log('[系统] 新增节点数: ' + newNodeCount);

console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           洪荒神话 v4.12.0 剧本全面增强完成！          ║');
console.log('╚════════════════════════════════════════════════════════╝');