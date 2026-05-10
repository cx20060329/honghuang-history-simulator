#!/usr/bin/env node
/**
 * 升级游戏数据到 v4.4
 * - 历史干预后果增强
 * - 三条路线专属节点和结局
 * - 巫妖立场专属选项
 */

const fs = require('fs');
const data = JSON.parse(fs.readFileSync('./game_data_full_v4.3.json', 'utf8'));

// 更新元数据
data.meta.version = '4.4.0';
data.meta.lastUpdated = '2026-05-09';
data.meta.description = '洪荒神话文字游戏完整剧本 - 历史干预后果增强版';

// ==================== 新增节点 ====================

const newNodes = [
  // ===== 罗睺路线专属节点 =====

  // 帮助罗睺后的专属选择节点（替换 node_phase2_choice）
  {
    id: 'node_phase2_choice_luohuo_ally',
    chapter: '第二章·道魔之战',
    phase: 'luohuo_fall',
    type: 'choice',
    title: '魔道盟友的抉择',
    content: `道魔之战即将来临，而你已是罗睺的暗中盟友。

罗睺传音于你：「吾之盟友，时机已到。鸿钧那老道正在召集人手，吾要你在关键时刻给予他致命一击。」

你该如何抉择？`,
    characterRestrictions: [],
    conditions: [{ type: 'flag', target: 'flag_helped_luohuo', operator: '==', value: true }],
    choices: [
      {
        id: 'choice_luohuo_ally_fight',
        text: '与罗睺并肩作战，至死不渝',
        description: '彻底站在魔道一边',
        effects: [
          { type: 'relationship_change', target: 'luohuo', value: 30 },
          { type: 'relationship_change', target: 'hongjun', value: -50 },
          { type: 'set_flag', target: 'flag_luohuo_loyal', value: true },
          { type: 'attribute_change', target: 'xinxing', value: -30 },
          { type: 'attribute_change', target: 'daohang', value: 20 }
        ],
        nextNodeId: 'node_phase2_luohuo_camp_loyal'
      },
      {
        id: 'choice_luohuo_ally_spy',
        text: '假意投靠鸿钧，实则作为内应',
        description: '双面间谍之路',
        effects: [
          { type: 'set_flag', target: 'flag_double_agent', value: true },
          { type: 'relationship_change', target: 'hongjun', value: 20 },
          { type: 'attribute_change', target: 'xinxing', value: -10 }
        ],
        nextNodeId: 'node_phase2_hongjun_camp_spy'
      },
      {
        id: 'choice_luohuo_ally_betray',
        text: '在关键时刻背叛罗睺，向鸿钧投诚',
        description: '临阵倒戈',
        conditions: [{ type: 'attribute', target: 'xinxing', operator: '>=', value: 40 }],
        effects: [
          { type: 'set_flag', target: 'flag_betrayed_luohuo', value: true },
          { type: 'relationship_change', target: 'hongjun', value: 30 },
          { type: 'attribute_change', target: 'qiyun', value: -20 }
        ],
        nextNodeId: 'node_phase2_hongjun_camp'
      }
    ]
  },

  // 罗睺忠诚路线
  {
    id: 'node_phase2_luohuo_camp_loyal',
    chapter: '第二章·道魔之战',
    phase: 'luohuo_fall',
    type: 'story',
    title: '魔道死士',
    content: `你来到罗睺的领地，魔气弥漫。

罗睺亲自迎接你：「很好，你没有让吾失望。从今以后，你便是吾座下第一魔将。」

他赐予你一瓶魔血，那是他精血所化。饮下后，你的道行大增，但心性也受到侵蚀。

「道魔决战在即，」罗睺说道，「吾要你随吾一同，毁灭鸿钧那老道！」`,
    effects: [
      { type: 'attribute_change', target: 'daohang', value: 15 },
      { type: 'attribute_change', target: 'xinxing', value: -20 },
      { type: 'add_buff', target: 'debuff_magic_blood', duration: 999 }
    ],
    autoNextId: 'node_phase2_final_battle_luohuo'
  },

  // 双面间谍路线
  {
    id: 'node_phase2_hongjun_camp_spy',
    chapter: '第二章·道魔之战',
    phase: 'luohuo_fall',
    type: 'story',
    title: '双面间谍',
    content: `你来到鸿钧的营地，表面上是投靠道门。

鸿钧道人看着你，眼中似有深意：「你来了。」

你心中一凛——他是否看穿了你的伪装？

「去吧，」鸿钧说道，「在决战中，做你该做的事。」

他的话语模棱两可，让你更加不安。但罗睺的命令在耳：「在关键时刻，给予鸿钧致命一击。」

你究竟该听谁的？`,
    effects: [
      { type: 'relationship_change', target: 'hongjun', value: 10 },
      { type: 'attribute_change', target: 'xinxing', value: -5 }
    ],
    autoNextId: 'node_phase2_final_battle_spy'
  },

  // 罗睺路线专属决战
  {
    id: 'node_phase2_final_battle_luohuo',
    chapter: '第二章·道魔之战',
    phase: 'luohuo_fall',
    type: 'battle',
    title: '魔道决战',
    milestone: 'milestone_luohuo_battle_magic',
    content: `道魔决战爆发！

你站在罗睺身边，与鸿钧率领的道门众人对抗。诛仙四剑在你手中嗡鸣，魔气环绕你的周身。

「杀！」罗睺大喝，诛仙剑阵展开。

鸿钧以造化玉碟镇压，两股力量在空中碰撞。你冲入战场，与道门弟子厮杀。

但鸿钧的力量远超想象。罗睺渐渐不支，诛仙剑阵被破。

「吾不甘心！」罗睺怒吼。

你该如何抉择？`,
    choices: [
      {
        id: 'choice_luohuo_die_with',
        text: '与罗睺共存亡',
        effects: [
          { type: 'set_flag', target: 'flag_died_with_luohuo', value: true },
          { type: 'attribute_change', target: 'qiyun', value: -40 },
          { type: 'attribute_change', target: 'shengwang', value: 30 }
        ],
        nextNodeId: 'node_phase2_luohuo_fall_loyal'
      },
      {
        id: 'choice_luohuo_escape',
        text: '趁乱逃离战场',
        effects: [
          { type: 'set_flag', target: 'flag_escaped_luohuo_battle', value: true },
          { type: 'attribute_change', target: 'qiyun', value: -10 },
          { type: 'attribute_change', target: 'shengwang', value: -20 }
        ],
        nextNodeId: 'node_phase2_luohuo_fall'
      }
    ]
  },

  // 双面间谍决战
  {
    id: 'node_phase2_final_battle_spy',
    chapter: '第二章·道魔之战',
    phase: 'luohuo_fall',
    type: 'battle',
    title: '抉择时刻',
    milestone: 'milestone_spy_choice',
    content: `道魔决战爆发！

你混在道门阵营中，等待罗睺的信号。鸿钧与罗睺在空中激战，天地变色。

「现在！」罗睺传音。

这是你抉择的时刻——是忠于罗睺，在背后偷袭鸿钧？还是背叛罗睺，向道门投诚？`,
    choices: [
      {
        id: 'choice_spy_attack_hongjun',
        text: '偷袭鸿钧',
        effects: [
          { type: 'set_flag', target: 'flag_attacked_hongjun', value: true },
          { type: 'attribute_change', target: 'qiyun', value: -30 },
          { type: 'attribute_change', target: 'daohang', value: 10 }
        ],
        nextNodeId: 'node_phase2_spy_attack_result'
      },
      {
        id: 'choice_spy_attack_luohuo',
        text: '反戈一击，攻击罗睺',
        effects: [
          { type: 'set_flag', target: 'flag_betrayed_luohuo_final', value: true },
          { type: 'attribute_change', target: 'qiyun', value: 20 },
          { type: 'attribute_change', target: 'xinxing', value: -10 }
        ],
        nextNodeId: 'node_phase2_spy_betrayal_result'
      },
      {
        id: 'choice_spy_do_nothing',
        text: '按兵不动，观望局势',
        effects: [
          { type: 'set_flag', target: 'flag_spy_hesitated', value: true }
        ],
        nextNodeId: 'node_phase2_luohuo_fall'
      }
    ]
  },

  // 偷袭鸿钧结果
  {
    id: 'node_phase2_spy_attack_result',
    chapter: '第二章·道魔之战',
    phase: 'luohuo_fall',
    type: 'story',
    title: '致命一击',
    content: `你从背后偷袭鸿钧！

但鸿钧仿佛早有预料，造化玉碟一转，你的攻击被化解。

「吾早知你有异心。」鸿钧淡淡道。

他一掌将你击飞，你身受重伤。但你的偷袭也分散了鸿钧的注意力，让罗睺得以喘息。

最终，罗睺还是陨落了。而你，因为魔气侵蚀，被鸿钧镇压。`,
    effects: [
      { type: 'attribute_change', target: 'daohang', value: -20 },
      { type: 'attribute_change', target: 'qiyun', value: -10 }
    ],
    autoNextId: 'ending_magic_path'
  },

  // 背叛罗睺结果
  {
    id: 'node_phase2_spy_betrayal_result',
    chapter: '第二章·道魔之战',
    phase: 'luohuo_fall',
    type: 'story',
    title: '临阵倒戈',
    content: `你反戈一击，攻击罗睺！

罗睺没想到你会背叛，猝不及防下被你击中。

「你……」罗睺怒视你，「吾看错你了！」

但他的怒火很快消散，因为鸿钧的造化玉碟已经落下。罗睺陨落，而你因为临阵倒戈，获得了一些道门弟子的认可。

但鸿钧看你的眼神，依然带着审视。`,
    effects: [
      { type: 'relationship_change', target: 'hongjun', value: 20 },
      { type: 'attribute_change', target: 'shengwang', value: 10 }
    ],
    autoNextId: 'node_phase2_luohuo_fall'
  },

  // 罗睺忠诚结局
  {
    id: 'node_phase2_luohuo_fall_loyal',
    chapter: '第二章·道魔之战',
    phase: 'luohuo_fall',
    type: 'story',
    title: '魔祖陨落',
    content: `你与罗睺并肩作战，直到最后一刻。

鸿钧的造化玉碟落下，罗睺身陨。你也被重创，魔气在体内肆虐。

「吾之盟友……」罗睺临死前看向你，「记住……魔道……不灭……」

你被鸿钧镇压，但因为魔气侵蚀，你已无法回归正道。`,
    effects: [
      { type: 'attribute_change', target: 'daohang', value: -30 },
      { type: 'attribute_change', target: 'qiyun', value: -20 }
    ],
    autoNextId: 'ending_magic_path'
  },

  // 魔道遗孤结局
  {
    id: 'ending_magic_path',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '魔道遗孤',
    content: `罗睺陨落后，你因为魔气侵蚀，被鸿钧镇压。

但鸿钧并未取你性命，而是将你放逐至西方。

「你虽助纣为虐，但吾不杀你。」鸿钧道，「去西方，自生自灭吧。」

你带着一身魔气，隐于西方。你的道行大损，但魔道之心不灭。

世人称你为「魔道遗孤」，一个被洪荒遗弃的存在。

但你心中明白——魔道不灭，终有一日，你会卷土重来。

【结局：魔道遗孤】
你成为罗睺的追随者，在魔祖陨落后被放逐西方。虽然道行大损，但魔道之心永存。`,
    effects: [
      { type: 'addAchievement', target: 'ach_magic_orphan' }
    ]
  },

  // ===== 巫族路线专属节点 =====

  // 巫族专属最终选择
  {
    id: 'node_phase5_wu_final_choice',
    chapter: '第五章·巫妖决战',
    phase: 'wu_yao_final',
    type: 'choice',
    title: '巫族的最后抉择',
    content: `巫妖决战在即，你作为巫族的一员，面临最终抉择。

后土已化身轮回，共工怒触不周山。巫族已是强弩之末。

但你的战斗意志依然燃烧。你该如何抉择？`,
    conditions: [{ type: 'flag', target: 'flag_joined_wu', operator: '==', value: true }],
    choices: [
      {
        id: 'choice_wu_fight_to_end',
        text: '为巫族战至最后一刻',
        effects: [
          { type: 'attribute_change', target: 'shengwang', value: 20 },
          { type: 'attribute_change', target: 'qiyun', value: -30 }
        ],
        nextNodeId: 'node_phase5_wu_ending'
      },
      {
        id: 'choice_wu_protect_houtu',
        text: '掩护后土残魂，守护轮回',
        description: '保护巫族最后的遗产',
        conditions: [{ type: 'attribute', target: 'xinxing', operator: '>=', value: 50 }],
        effects: [
          { type: 'set_flag', target: 'flag_protected_houtu', value: true },
          { type: 'attribute_change', target: 'qiyun', value: 10 },
          { type: 'attribute_change', target: 'xinxing', value: 20 }
        ],
        nextNodeId: 'node_phase5_wu_guardian'
      },
      {
        id: 'choice_wu_retreat',
        text: '带领巫族残部撤退',
        description: '保存巫族血脉',
        conditions: [{ type: 'attribute', target: 'daohang', operator: '>=', value: 60 }],
        effects: [
          { type: 'set_flag', target: 'flag_wu_retreat', value: true },
          { type: 'attribute_change', target: 'shengwang', value: -10 }
        ],
        nextNodeId: 'ending_wu_survivor'
      }
    ]
  },

  // 守护后土残魂
  {
    id: 'node_phase5_wu_guardian',
    chapter: '第五章·巫妖决战',
    phase: 'wu_yao_final',
    type: 'story',
    title: '轮回守护者',
    content: `你选择守护后土的残魂，保护轮回之地。

在巫妖决战的最激烈时刻，你冲入轮回之地，以自身之力护住后土留下的轮回法则。

妖族大军试图破坏轮回，但被你一一击退。

「后土祖巫虽已陨落，」你对着妖族大喝，「但轮回不可断！」

你的坚持，让轮回得以保全。无数亡魂因此有了归宿。

战后，你成为轮回之地的守护者，被后人称为「轮回守护者」。`,
    effects: [
      { type: 'attribute_change', target: 'daohang', value: 20 },
      { type: 'attribute_change', target: 'xinxing', value: 10 }
    ],
    autoNextId: 'ending_wu_guardian'
  },

  // 巫族守护者结局
  {
    id: 'ending_wu_guardian',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '轮回守护者',
    content: `巫妖之战后，你成为轮回之地的守护者。

后土化身轮回，为洪荒生灵提供了归宿。而你，守护着这份遗产。

无数年后，轮回之地成为洪荒最重要的所在。每一个亡魂，都要经过你的审视。

你见证了无数生命的轮回，也见证了洪荒的变迁。

「后土祖巫，」你常常对着轮回低语，「吾没有辜负你的托付。」

【结局：轮回守护者】
你守护着后土留下的轮回，成为洪荒最重要的存在之一。巫族虽已凋零，但你的守护让轮回永存。`,
    effects: [
      { type: 'addAchievement', target: 'ach_reincarnation_guardian' }
    ]
  },

  // 巫族幸存者结局
  {
    id: 'ending_wu_survivor',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '巫族遗脉',
    content: `你带领巫族残部撤退，保存了巫族的血脉。

巫妖之战后，巫族几乎灭绝。但你的远见，让一小部分巫族得以幸存。

你们隐居在洪荒边缘，远离纷争。

「只要巫族血脉不断，」你对族人说，「终有一日，我们会重回洪荒。」

无数年后，巫族的后裔在洪荒边缘繁衍生息，成为新的势力。

【结局：巫族遗脉】
你保存了巫族的血脉，让巫族得以延续。虽然不再是洪荒霸主，但巫族从未真正消亡。`,
    effects: [
      { type: 'addAchievement', target: 'ach_wu_survivor' }
    ]
  },

  // ===== 妖族路线专属节点 =====

  // 妖族专属最终选择
  {
    id: 'node_phase5_yao_final_choice',
    chapter: '第五章·巫妖决战',
    phase: 'wu_yao_final',
    type: 'choice',
    title: '妖族的最后抉择',
    content: `巫妖决战在即，你作为妖族的一员，面临最终抉择。

帝俊已陨，太一独木难支。妖族已是强弩之末。

但你的战斗意志依然燃烧。你该如何抉择？`,
    conditions: [{ type: 'flag', target: 'flag_joined_yao', operator: '==', value: true }],
    choices: [
      {
        id: 'choice_yao_fight_to_end',
        text: '为妖族战至最后一刻',
        effects: [
          { type: 'attribute_change', target: 'shengwang', value: 20 },
          { type: 'attribute_change', target: 'qiyun', value: -30 }
        ],
        nextNodeId: 'node_phase5_yao_ending'
      },
      {
        id: 'choice_yao_steal_hetu',
        text: '窃取河图洛书碎片逃离',
        description: '带走妖族最后的至宝',
        conditions: [{ type: 'attribute', target: 'daohang', operator: '>=', value: 70 }],
        effects: [
          { type: 'set_flag', target: 'flag_stole_hetu', value: true },
          { type: 'attribute_change', target: 'qiyun', value: -20 },
          { type: 'attribute_change', target: 'daohang', value: 20 }
        ],
        nextNodeId: 'node_phase5_yao_thief'
      },
      {
        id: 'choice_yao_protect_taiyi',
        text: '掩护东皇太一撤退',
        description: '保护妖族最后的皇者',
        conditions: [{ type: 'relationship', target: 'taiyi', operator: '>=', value: 50 }],
        effects: [
          { type: 'set_flag', target: 'flag_protected_taiyi', value: true },
          { type: 'attribute_change', target: 'shengwang', value: 10 }
        ],
        nextNodeId: 'ending_yao_loyalist'
      }
    ]
  },

  // 窃取河图洛书
  {
    id: 'node_phase5_yao_thief',
    chapter: '第五章·巫妖决战',
    phase: 'wu_yao_final',
    type: 'story',
    title: '盗宝逃离',
    content: `你趁乱潜入天庭，窃取了河图洛书的碎片。

这是帝俊留下的至宝，蕴含周天星斗之秘。

「有了此物，」你暗道，「吾便有东山再起的资本。」

你悄然离开战场，隐入洪荒深处。妖族的覆灭与你无关，你只在乎自己的利益。

无数年后，你凭借河图洛书碎片，成为一方霸主。但你的名声，也永远带着「窃宝者」的污点。`,
    effects: [
      { type: 'attribute_change', target: 'shengwang', value: -20 },
      { type: 'attribute_change', target: 'daohang', value: 30 }
    ],
    autoNextId: 'ending_yao_thief'
  },

  // 妖族盗宝者结局
  {
    id: 'ending_yao_thief',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '窃宝者',
    content: `巫妖之战后，你凭借河图洛书碎片，成为一方霸主。

你建立了自己的势力，以周天星斗之法修炼，道行大进。

但你的名声永远带着污点——「窃宝者」，一个在妖族危难时选择逃离的人。

你不在乎这些。在洪荒，实力才是硬道理。

【结局：窃宝者】
你窃取了河图洛书碎片，成为一方霸主。虽然名声有污，但你的实力不容小觑。`,
    effects: [
      { type: 'addAchievement', target: 'ach_yao_thief' }
    ]
  },

  // 妖族忠诚者结局
  {
    id: 'ending_yao_loyalist',
    chapter: '结局',
    phase: 'ending',
    type: 'ending',
    title: '妖族忠臣',
    content: `你选择掩护东皇太一撤退，成为妖族最后的忠臣。

在巫妖决战的最激烈时刻，你挡在太一身前，为他争取撤退的时间。

「走！」你大喝，「妖族不可无主！」

太一深深看了你一眼，带着残部撤离。而你，独自面对巫族大军。

你战至最后一刻，身陨道消。但你的牺牲，让妖族保留了最后的火种。

无数年后，妖族后裔传颂着你的事迹——「妖族忠臣」，一个在危难时选择牺牲的人。

【结局：妖族忠臣】
你为保护东皇太一而牺牲，成为妖族传颂的英雄。虽然身陨，但你的精神永存。`,
    effects: [
      { type: 'addAchievement', target: 'ach_yao_loyalist' }
    ]
  },

  // ===== 其他历史干预回响 =====

  // 帮助帝俊斩杀东王公的回响
  {
    id: 'node_dijun_kill_dongwang_echo',
    chapter: '第四章·巫妖崛起',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '旧日因果',
    content: `你想起当年帮助帝俊斩杀东王公的往事。

那件事让你获得了帝俊的信任，但也种下了因果。

西王母找到你：「当年是你帮助帝俊杀了我夫君。」

她眼中没有仇恨，只有疲惫：「因果循环，报应不爽。如今帝俊已陨，你作何感想？」

你沉默。当年的选择，是对是错？`,
    conditions: [{ type: 'flag', target: 'flag_helped_dijun_kill_dongwang', operator: '==', value: true }],
    effects: [
      { type: 'relationship_change', target: 'xiwangmu', value: -20 },
      { type: 'attribute_change', target: 'xinxing', value: -5 }
    ],
    autoNextId: 'node_phase4_choice'
  },

  // 帮助鲲鹏盗宝的回响
  {
    id: 'node_kunpeng_theft_echo',
    chapter: '第四章·巫妖崛起',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '盗宝余波',
    content: `你想起当年帮助鲲鹏盗取河图洛书的往事。

鲲鹏因此获得帝俊信任，成为妖师。而你，也得到了一份好处。

但如今，鲲鹏在帝俊陨落后选择逃离，背叛了妖族。

「当年若非你相助，」有人对你说，「鲲鹏如何能盗得至宝？」

你无言以对。当年的选择，如今看来，是助纣为虐吗？`,
    conditions: [{ type: 'flag', target: 'flag_helped_kunpeng_theft', operator: '==', value: true }],
    effects: [
      { type: 'attribute_change', target: 'shengwang', value: -10 },
      { type: 'attribute_change', target: 'qiyun', value: -5 }
    ],
    autoNextId: 'node_phase4_choice'
  },

  // 帮助冥河的回响
  {
    id: 'node_minghe_blood_echo',
    chapter: '第四章·巫妖崛起',
    phase: 'wu_yao_rise',
    type: 'story',
    title: '血海因果',
    content: `你想起当年帮助冥河壮大血海的往事。

冥河因此获得力量，血海更加浩瀚。无数亡魂被血海吞噬，永世不得超生。

「血海不枯，冥河不死。」

你当年种下的因果，如今已长成参天大树。冥河的血海成为洪荒最大的隐患之一。

你是否后悔当年的选择？`,
    conditions: [{ type: 'flag', target: 'flag_helped_minghe', operator: '==', value: true }],
    effects: [
      { type: 'attribute_change', target: 'xinxing', value: -10 },
      { type: 'attribute_change', target: 'daohang', value: 5 }
    ],
    autoNextId: 'node_phase4_choice'
  }
];

// ==================== 新增成就 ====================

const newAchievements = [
  { id: 'ach_magic_orphan', name: '魔道遗孤', description: '成为罗睺的追随者，在魔祖陨落后被放逐西方' },
  { id: 'ach_reincarnation_guardian', name: '轮回守护者', description: '守护后土留下的轮回，成为洪荒最重要的存在之一' },
  { id: 'ach_wu_survivor', name: '巫族遗脉', description: '保存巫族的血脉，让巫族得以延续' },
  { id: 'ach_yao_thief', name: '窃宝者', description: '窃取河图洛书碎片，成为一方霸主' },
  { id: 'ach_yao_loyalist', name: '妖族忠臣', description: '为保护东皇太一而牺牲，成为妖族传颂的英雄' }
];

// ==================== 修改现有节点 ====================

// 修改 node_phase2_choice，添加帮助罗睺的条件分支
const phase2Choice = data.storyNodes.find(n => n.id === 'node_phase2_choice');
if (phase2Choice) {
  // 添加帮助罗睺的专属选项
  phase2Choice.choices.unshift({
    id: 'choice_p2_luohuo_ally',
    text: '（魔道盟友）与罗睺并肩作战',
    description: '你已帮助过罗睺，这是你的宿命',
    conditions: [
      { type: 'flag', target: 'flag_helped_luohuo', operator: '==', value: true }
    ],
    effects: [
      { type: 'set_flag', target: 'flag_luohuo_path', value: true }
    ],
    nextNodeId: 'node_phase2_choice_luohuo_ally'
  });
}

// 修改 node_phase5_final_choice，添加巫妖专属选项
const phase5Choice = data.storyNodes.find(n => n.id === 'node_phase5_final_choice');
if (phase5Choice) {
  // 巫族专属选项
  phase5Choice.choices.push({
    id: 'choice_p5_wu_guardian',
    text: '（巫族专属）掩护后土残魂，守护轮回',
    description: '保护巫族最后的遗产',
    conditions: [
      { type: 'flag', target: 'flag_joined_wu', operator: '==', value: true },
      { type: 'attribute', target: 'xinxing', operator: '>=', value: 50 }
    ],
    effects: [
      { type: 'set_flag', target: 'flag_wu_guardian_path', value: true }
    ],
    nextNodeId: 'node_phase5_wu_final_choice'
  });

  // 妖族专属选项
  phase5Choice.choices.push({
    id: 'choice_p5_yao_thief',
    text: '（妖族专属）窃取河图洛书碎片逃离',
    description: '带走妖族最后的至宝',
    conditions: [
      { type: 'flag', target: 'flag_joined_yao', operator: '==', value: true },
      { type: 'attribute', target: 'daohang', operator: '>=', value: 70 }
    ],
    effects: [
      { type: 'set_flag', target: 'flag_yao_thief_path', value: true }
    ],
    nextNodeId: 'node_phase5_yao_final_choice'
  });
}

// ==================== 添加新内容 ====================

data.storyNodes.push(...newNodes);
data.achievements.push(...newAchievements);
data.meta.totalNodes = data.storyNodes.length;

// ==================== 保存 ====================

fs.writeFileSync('./game_data_full_v4.4.json', JSON.stringify(data, null, 2), 'utf8');

console.log('═══════════════════════════════════════════════════════════');
console.log('  ✅ game_data_full_v4.4.json 已生成');
console.log('═══════════════════════════════════════════════════════════');
console.log('  新增节点:', newNodes.length);
console.log('  新增成就:', newAchievements.length);
console.log('  总节点数:', data.storyNodes.length);
console.log('═══════════════════════════════════════════════════════════');
