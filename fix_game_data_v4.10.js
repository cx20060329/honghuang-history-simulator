#!/usr/bin/env node
/**
 * 洪荒神话 v4.9 → v4.10 修复脚本
 *
 * 修复内容：
 * 1. 添加隐藏IF结局的触发选项
 * 2. 修复紫霄宫章节的 phase 字段（数字3 → 字符串 'hongjun_lecture'）
 * 3. 确保核心角色的紫霄宫专属节点可达
 */

const fs = require('fs');
const path = require('path');

// 加载原始数据
const dataPath = path.join(__dirname, 'game_data_full_v4.9.json');
const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('[系统] 加载游戏数据: v' + gameData.meta.version);
console.log('[系统] 节点数: ' + gameData.storyNodes.length);
console.log('[系统] 角色数: ' + gameData.characters.length);

// ==================== 修复1: 添加隐藏结局选项 ====================
console.log('\n[修复1] 添加隐藏IF结局触发选项...');

// 找到 node_phase5_final_end 节点
const finalEndNode = gameData.storyNodes.find(n => n.id === 'node_phase5_final_end');
if (finalEndNode && finalEndNode.choices) {
  console.log('  找到 node_phase5_final_end，当前选项数: ' + finalEndNode.choices.length);

  // 定义要添加的隐藏结局选项
  const hiddenEndingChoices = [
    {
      text: "（帝俊）太阳隐退（隐藏IF）",
      nextNodeId: "ending_dijun_retreat",
      conditions: [
        { type: "role_tag", target: "妖族天帝", operator: "has_tag" },
        { type: "flag", target: "flag_chosen_retreat", operator: "==", value: true }
      ],
      effects: [
        { type: "set_flag", target: "flag_dijun_retreat", value: true }
      ]
    },
    {
      text: "（东皇太一）游历宇宙（隐藏IF）",
      nextNodeId: "ending_taiyi_cosmos",
      conditions: [
        { type: "role_tag", target: "妖族东皇", operator: "has_tag" },
        { type: "flag", target: "flag_chosen_freedom", operator: "==", value: true }
      ],
      effects: [
        { type: "set_flag", target: "flag_taiyi_wandering", value: true }
      ]
    },
    {
      text: "（红云）散尽紫气，化作云霞（隐藏IF）",
      nextNodeId: "ending_hongyun_transcend",
      conditions: [
        { type: "role_tag", target: "鸿蒙紫气持有者", operator: "has_tag" },
        { type: "attribute", target: "xinxing", operator: ">=", value: 70 }
      ],
      effects: [
        { type: "set_flag", target: "flag_hongyun_cloud", value: true }
      ]
    },
    {
      text: "（冥河）献祭法宝，共掌轮回（隐藏IF）",
      nextNodeId: "ending_minghe_cycle",
      conditions: [
        { type: "role_tag", target: "血海之主", operator: "has_tag" },
        { type: "flag", target: "flag_witnessed_houtu_sacrifice", operator: "==", value: true }
      ],
      effects: [
        { type: "set_flag", target: "flag_minghe_cycle", value: true }
      ]
    },
    {
      text: "（祖龙）永镇海眼（隐藏IF）",
      nextNodeId: "ending_zu_long_eternal_seal",
      conditions: [
        { type: "role_tag", target: "龙族始祖", operator: "has_tag" },
        { type: "flag", target: "flag_chosen_sacrifice", operator: "==", value: true }
      ],
      effects: [
        { type: "set_flag", target: "flag_zulong_sacrifice", value: true }
      ]
    }
  ];

  // 检查是否已存在这些选项
  const existingChoiceTexts = finalEndNode.choices.map(c => c.text);
  let addedCount = 0;
  for (const choice of hiddenEndingChoices) {
    if (!existingChoiceTexts.includes(choice.text)) {
      finalEndNode.choices.push(choice);
      addedCount++;
      console.log('  + 添加选项: ' + choice.text);
    }
  }
  console.log('  新增选项数: ' + addedCount);
}

// ==================== 修复2: 添加隐藏结局节点 ====================
console.log('\n[修复2] 添加隐藏结局节点...');

// 检查并添加缺失的隐藏结局节点
const existingEndingIds = gameData.storyNodes.filter(n => n.type === 'ending').map(n => n.id);

const hiddenEndings = [
  {
    id: "ending_dijun_retreat",
    endingId: "ending_dijun_retreat",
    chapter: "结局",
    phase: "ending",
    type: "ending",
    title: "太阳隐退",
    content: "你看透了洪荒的纷争，决定放弃天帝之位。\n\n「太一，吾等兄弟二人，何必卷入这无尽因果？」\n\n太一沉默片刻，最终点头：「兄长所言甚是。」\n\n你与太一一同隐退，将天庭交给他人打理。你们化作太阳星与太阴星，守护洪荒，不再过问世事。\n\n无数年后，洪荒流传着一个传说：太阳星与太阴星中，有两位隐世的大能，他们曾是天庭之主，却选择了放下。\n\n【结局：太阳隐退】\n帝俊放弃天帝之位，与太一隐退。你脱离了因果的束缚，获得了真正的自由。",
    effects: [
      { type: "set_flag", target: "flag_game_complete", value: true },
      { type: "addAchievement", target: "ach_hidden_ending" },
      { type: "addAchievement", target: "ach_dijun_retreat" }
    ]
  },
  {
    id: "ending_taiyi_cosmos",
    endingId: "ending_taiyi_cosmos",
    chapter: "结局",
    phase: "ending",
    type: "ending",
    title: "东皇游宇宙",
    content: "混沌钟在你手中震动，你感受到宇宙的召唤。\n\n「兄长，吾不想再争斗了。」你对帝俊说道，「这洪荒太小，吾想去看看更广阔的天地。」\n\n帝俊沉默良久，最终叹道：「去吧，太一。莫忘吾等兄弟情谊。」\n\n你祭起混沌钟，冲破洪荒的束缚，游向无尽的宇宙深处。你见证了无数星辰的诞生与毁灭，你的道在宇宙中升华。\n\n无数年后，洪荒流传着一个传说：有一位东皇，离开了洪荒，成为了宇宙的游历者。\n\n【结局：东皇游宇宙】\n东皇太一离开洪荒，游历宇宙。你获得了真正的自由，成为了宇宙的见证者。",
    effects: [
      { type: "set_flag", target: "flag_game_complete", value: true },
      { type: "addAchievement", target: "ach_hidden_ending" },
      { type: "addAchievement", target: "ach_taiyi_wandering" }
    ]
  }
];

for (const ending of hiddenEndings) {
  if (!existingEndingIds.includes(ending.id)) {
    gameData.storyNodes.push(ending);
    console.log('  + 添加结局节点: ' + ending.title);
  }
}

// ==================== 修复3: 修复紫霄宫章节的 phase 字段 ====================
console.log('\n[修复3] 修复紫霄宫章节的 phase 字段...');

let phaseFixedCount = 0;
for (const node of gameData.storyNodes) {
  // 将数字 phase 3 改为字符串 'hongjun_lecture'
  if (node.phase === 3 || node.phase === 'phase3') {
    node.phase = 'hongjun_lecture';
    phaseFixedCount++;
  }
  // 同时修复 chapter 字段
  if (node.chapter && (node.chapter.includes('紫霄') || node.chapter.includes('讲道'))) {
    if (node.phase !== 'hongjun_lecture') {
      node.phase = 'hongjun_lecture';
      phaseFixedCount++;
    }
  }
}
console.log('  修复节点数: ' + phaseFixedCount);

// ==================== 修复4: 添加触发隐藏结局的前置节点 ====================
console.log('\n[修复4] 添加触发隐藏结局的前置节点...');

// 找到巫妖决战章节的关键节点，添加触发隐藏结局的选项
const battleNodes = gameData.storyNodes.filter(n =>
  n.phase === 'wu_yao_final' || n.chapter?.includes('巫妖决战')
);

console.log('  找到巫妖决战节点: ' + battleNodes.length + ' 个');

// 在帝俊的专属节点中添加"选择隐退"的选项
const dijunNodes = gameData.storyNodes.filter(n =>
  n.characterRestrictions?.includes('dijun') ||
  n.title?.includes('帝俊')
);

console.log('  找到帝俊专属节点: ' + dijunNodes.length + ' 个');

// 找到 node_dijun_legacy 节点，添加隐退选项
const dijunLegacyNode = gameData.storyNodes.find(n => n.id === 'node_dijun_legacy');
if (dijunLegacyNode && dijunLegacyNode.choices) {
  const retreatChoice = {
    text: "放下执念，选择隐退",
    nextNodeId: "node_dijun_retreat_choice",
    conditions: [
      { type: "attribute", target: "xinxing", operator: ">=", value: 60 }
    ],
    effects: [
      { type: "set_flag", target: "flag_chosen_retreat", value: true }
    ]
  };

  // 检查是否已存在
  const hasRetreatChoice = dijunLegacyNode.choices.some(c => c.text.includes('隐退'));
  if (!hasRetreatChoice) {
    dijunLegacyNode.choices.push(retreatChoice);
    console.log('  + 在 node_dijun_legacy 添加隐退选项');
  }
}

// 添加帝俊隐退选择节点
const existingNodeIds = gameData.storyNodes.map(n => n.id);
if (!existingNodeIds.includes('node_dijun_retreat_choice')) {
  gameData.storyNodes.push({
    id: "node_dijun_retreat_choice",
    chapter: "第五章·巫妖决战",
    phase: "wu_yao_final",
    type: "story",
    title: "隐退之路",
    content: "你看着战场上的惨烈景象，心中涌起一股疲惫。\n\n「这一切，值得吗？」你自问。\n\n太一来到你身边：「兄长？」\n\n你深吸一口气：「太一，吾有一念——放下这天帝之位，你可愿意？」\n\n太一沉默片刻，眼中闪过释然：「兄长若去，吾必相随。」",
    choices: [
      {
        text: "与太一一同隐退",
        nextNodeId: "node_phase5_final_end",
        conditions: [],
        effects: [
          { type: "set_flag", target: "flag_chosen_retreat", value: true }
        ]
      },
      {
        text: "继续战斗",
        nextNodeId: "node_phase5_final_end",
        conditions: [],
        effects: []
      }
    ]
  });
  console.log('  + 添加 node_dijun_retreat_choice 节点');
}

// 为东皇太一添加自由选择
const taiyiNodes = gameData.storyNodes.filter(n =>
  n.characterRestrictions?.includes('taiyi') ||
  n.title?.includes('东皇') || n.title?.includes('太一')
);

console.log('  找到东皇太一专属节点: ' + taiyiNodes.length + ' 个');

// 找到 node_taiyi_final_stand 节点，添加自由选择
const taiyiFinalNode = gameData.storyNodes.find(n => n.id === 'node_taiyi_brotherhood');
if (taiyiFinalNode && taiyiFinalNode.choices) {
  const freedomChoice = {
    text: "向往自由，选择离开",
    nextNodeId: "node_taiyi_freedom_choice",
    conditions: [
      { type: "attribute", target: "xinxing", operator: ">=", value: 65 }
    ],
    effects: [
      { type: "set_flag", target: "flag_chosen_freedom", value: true }
    ]
  };

  const hasFreedomChoice = taiyiFinalNode.choices.some(c => c.text.includes('自由'));
  if (!hasFreedomChoice) {
    taiyiFinalNode.choices.push(freedomChoice);
    console.log('  + 在 node_taiyi_brotherhood 添加自由选项');
  }
}

// 添加东皇太一自由选择节点
if (!existingNodeIds.includes('node_taiyi_freedom_choice')) {
  gameData.storyNodes.push({
    id: "node_taiyi_freedom_choice",
    chapter: "第五章·巫妖决战",
    phase: "wu_yao_final",
    type: "story",
    title: "自由之路",
    content: "混沌钟在你手中震动，你感受到宇宙的召唤。\n\n「兄长，」你对帝俊说，「这洪荒太小了。」\n\n帝俊看着你：「太一，你……」\n\n「吾想去看看更广阔的天地。」你坚定地说，「这无尽的争斗，吾已厌倦。」",
    choices: [
      {
        text: "离开洪荒，游历宇宙",
        nextNodeId: "node_phase5_final_end",
        conditions: [],
        effects: [
          { type: "set_flag", target: "flag_chosen_freedom", value: true }
        ]
      },
      {
        text: "留下与兄长并肩",
        nextNodeId: "node_phase5_final_end",
        conditions: [],
        effects: []
      }
    ]
  });
  console.log('  + 添加 node_taiyi_freedom_choice 节点');
}

// 为祖龙添加牺牲选择
const zulongNodes = gameData.storyNodes.filter(n =>
  n.characterRestrictions?.includes('zulong') ||
  n.title?.includes('祖龙')
);

console.log('  找到祖龙专属节点: ' + zulongNodes.length + ' 个');

// 找到祖龙的关键节点
const zulongKeyNode = gameData.storyNodes.find(n =>
  n.id === 'node_zulong_sacrifice_choice' ||
  (n.characterRestrictions?.includes('zulong') && n.choices?.length > 0)
);

if (!zulongKeyNode) {
  // 添加祖龙牺牲选择节点
  gameData.storyNodes.push({
    id: "node_zulong_sacrifice_choice",
    chapter: "第五章·巫妖决战",
    phase: "wu_yao_final",
    type: "story",
    title: "龙族抉择",
    content: "巫妖大战中，龙族面临抉择。\n\n「祖龙大人，」龙族长老跪拜，「我等该何去何从？」\n\n你看着战场，心中涌起复杂的情感。龙族曾经是洪荒霸主，如今却只能在夹缝中求生。\n\n「或许，」你缓缓说道，「吾等该为龙族寻一条出路。」",
    choices: [
      {
        text: "以身镇压海眼，换取龙族安宁",
        nextNodeId: "node_phase5_final_end",
        conditions: [],
        effects: [
          { type: "set_flag", target: "flag_chosen_sacrifice", value: true }
        ]
      },
      {
        text: "带领龙族远离纷争",
        nextNodeId: "node_phase5_final_end",
        conditions: [],
        effects: []
      }
    ]
  });
  console.log('  + 添加 node_zulong_sacrifice_choice 节点');
}

// ==================== 修复5: 添加成就定义 ====================
console.log('\n[修复5] 添加隐藏结局成就...');

const existingAchievements = gameData.achievements?.map(a => a.id) || [];
const newAchievements = [
  {
    id: "ach_dijun_retreat",
    name: "太阳隐退",
    description: "帝俊隐藏结局达成",
    condition: { type: "flag", target: "flag_dijun_retreat", operator: "==", value: true }
  },
  {
    id: "ach_taiyi_cosmos",
    name: "星辰漂流",
    description: "东皇太一隐藏结局达成",
    condition: { type: "flag", target: "flag_taiyi_wandering", operator: "==", value: true }
  }
];

if (!gameData.achievements) {
  gameData.achievements = [];
}

for (const ach of newAchievements) {
  if (!existingAchievements.includes(ach.id)) {
    gameData.achievements.push(ach);
    console.log('  + 添加成就: ' + ach.name);
  }
}

// ==================== 保存修复后的数据 ====================
console.log('\n[系统] 保存修复后的数据...');

// 更新版本号
gameData.meta.version = "4.10.0";
gameData.meta.lastUpdated = new Date().toISOString();

const outputPath = path.join(__dirname, 'game_data_full_v4.10.json');
fs.writeFileSync(outputPath, JSON.stringify(gameData, null, 2), 'utf8');

console.log('[系统] 保存完成: ' + outputPath);
console.log('[系统] 最终节点数: ' + gameData.storyNodes.length);
console.log('[系统] 最终角色数: ' + gameData.characters.length);
console.log('[系统] 最终成就数: ' + gameData.achievements.length);

console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           修复完成！v4.9 → v4.10                       ║');
console.log('╚════════════════════════════════════════════════════════╝');
