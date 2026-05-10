#!/usr/bin/env node
/**
 * 洪荒神话 v4.8 → v4.9 全面修复脚本
 *
 * 核心修复目标：
 * 1. 确保所有角色都能进入紫霄宫章节
 * 2. 解决结局同质化问题
 * 3. 实现角色专属结局分流
 */

const fs = require('fs');
const path = require('path');

// 加载游戏数据
const dataPath = path.join(__dirname, 'game_data_full_v4.8.json');
const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('='.repeat(60));
console.log('洪荒神话 v4.8 → v4.9 全面修复脚本');
console.log('='.repeat(60));
console.log('\n[系统] 已加载游戏数据:', gameData.storyNodes.length, '个节点');

// ==================== 修复1: 打通剧情流程 ====================
console.log('\n' + '='.repeat(60));
console.log('【修复1】打通剧情流程 - 确保所有角色进入紫霄宫');
console.log('='.repeat(60));

// 1.1 修改 node_phase2_luohuo_fall_loyal - 不再直接跳到结局
const luohuoFallLoyal = gameData.storyNodes.find(n => n.id === 'node_phase2_luohuo_fall_loyal');
if (luohuoFallLoyal) {
  console.log('\n[修复] node_phase2_luohuo_fall_loyal');
  console.log('  原始 autoNextId:', luohuoFallLoyal.autoNextId);

  // 修改内容，添加过渡叙事
  luohuoFallLoyal.content = `罗睺陨落，魔道覆灭。

你作为魔道盟友，虽然幸存，但已身负重伤，道基受损。

鸿钧成圣，紫霄宫开，天道感召。

「吾将在紫霄宫开坛讲道，有缘者皆可来听。」鸿钧的声音传遍洪荒。

尽管你曾与魔为伍，但大道无情亦有情。你决定前往紫霄宫，或许那里有你寻求的救赎……`;

  // 修改效果 - 减少气运扣减
  luohuoFallLoyal.effects = [
    { type: 'attribute_change', target: 'daohang', value: -15 },
    { type: 'attribute_change', target: 'qiyun', value: -10 },
    { type: 'set_flag', target: 'flag_was_luohuo_ally', value: true },
    { type: 'set_flag', target: 'flag_phase2_complete', value: true }
  ];

  // 修改跳转 - 指向紫霄宫
  luohuoFallLoyal.autoNextId = 'node_phase3_start';

  console.log('  新 autoNextId:', luohuoFallLoyal.autoNextId);
  console.log('  已添加过渡叙事');
}

// 1.2 修改 node_phase2_spy_attack_result
const spyAttackResult = gameData.storyNodes.find(n => n.id === 'node_phase2_spy_attack_result');
if (spyAttackResult) {
  console.log('\n[修复] node_phase2_spy_attack_result');
  console.log('  原始 autoNextId:', spyAttackResult.autoNextId);

  spyAttackResult.content = `你的致命一击重创了鸿钧，但罗睺最终还是陨落了。

魔道覆灭，而你作为内应，虽然立下大功，却也身负重伤。

鸿钧成圣，紫霄宫开。尽管你曾是双面间谍，但大道无情亦有情。

你决定前往紫霄宫，或许那里有你寻求的答案……`;

  spyAttackResult.effects = [
    { type: 'attribute_change', target: 'daohang', value: -10 },
    { type: 'attribute_change', target: 'qiyun', value: -15 },
    { type: 'set_flag', target: 'flag_was_double_agent', value: true },
    { type: 'set_flag', target: 'flag_phase2_complete', value: true }
  ];

  spyAttackResult.autoNextId = 'node_phase3_start';

  console.log('  新 autoNextId:', spyAttackResult.autoNextId);
}

// 1.3 检查并修复所有可能跳到 ending_magic_path 的路径
const magicEndingNodes = gameData.storyNodes.filter(n =>
  n.autoNextId === 'ending_magic_path' ||
  (n.choices && n.choices.some(c => c.nextNodeId === 'ending_magic_path'))
);

console.log('\n[检查] 指向 ending_magic_path 的节点:', magicEndingNodes.length);
for (const node of magicEndingNodes) {
  console.log('  -', node.id, ':', node.title);

  // 修改 autoNextId
  if (node.autoNextId === 'ending_magic_path') {
    node.autoNextId = 'node_phase3_start';
    console.log('    [修复] autoNextId 改为 node_phase3_start');
  }

  // 修改 choices
  if (node.choices) {
    for (const choice of node.choices) {
      if (choice.nextNodeId === 'ending_magic_path') {
        choice.nextNodeId = 'node_phase3_start';
        console.log('    [修复] choice nextNodeId 改为 node_phase3_start');
      }
    }
  }
}

// 1.4 确保 node_phase2_end 正确设置
const phase2End = gameData.storyNodes.find(n => n.id === 'node_phase2_end');
if (phase2End) {
  console.log('\n[检查] node_phase2_end');
  console.log('  autoNextId:', phase2End.autoNextId);

  // 移除 flag_game_complete 标记
  if (phase2End.effects) {
    phase2End.effects = phase2End.effects.filter(e =>
      !(e.type === 'set_flag' && e.target === 'flag_game_complete')
    );
  }
  console.log('  已移除 flag_game_complete 标记');
}

// ==================== 修复2: 结局多样化 ====================
console.log('\n' + '='.repeat(60));
console.log('【修复2】结局多样化 - 实现角色专属结局');
console.log('='.repeat(60));

// 2.1 修改 node_phase5_final_end - 实现结局分流
const phase5FinalEnd = gameData.storyNodes.find(n => n.id === 'node_phase5_final_end');
if (phase5FinalEnd) {
  console.log('\n[修复] node_phase5_final_end - 添加角色专属结局选项');

  // 创建新的选项列表
  phase5FinalEnd.choices = [
    // 帝俊专属结局
    {
      text: '（妖皇）以身祭阵，与巫族同归于尽',
      nextNodeId: 'ending_dijun_sacrifice',
      conditions: [
        { type: 'role_tag', target: '妖族天帝', operator: 'has_tag' }
      ],
      effects: [
        { type: 'set_flag', target: 'flag_dijun_sacrifice', value: true }
      ]
    },
    {
      text: '（妖皇）统御洪荒，成就霸业',
      nextNodeId: 'ending_dijun_dominate',
      conditions: [
        { type: 'role_tag', target: '妖族天帝', operator: 'has_tag' },
        { type: 'attribute', target: 'daohang', operator: '>=', value: 80 }
      ],
      effects: []
    },
    // 东皇太一专属结局
    {
      text: '（东皇）与兄同生共死',
      nextNodeId: 'ending_taiyi_final_stand',
      conditions: [
        { type: 'role_tag', target: '妖族东皇', operator: 'has_tag' }
      ],
      effects: []
    },
    // 三清专属结局
    {
      text: '（三清）立教成圣',
      nextNodeId: 'ending_laozi_sage',
      conditions: [
        { type: 'role_tag', target: '三清之首', operator: 'has_tag' },
        { type: 'flag', target: 'flag_was_luohuo_ally', operator: '!=', value: true }
      ],
      effects: []
    },
    {
      text: '（三清）化凡传道',
      nextNodeId: 'ending_laozi_mortal_teacher',
      conditions: [
        { type: 'role_tag', target: '三清之首', operator: 'has_tag' },
        { type: 'flag', target: 'flag_was_luohuo_ally', operator: '==', value: true }
      ],
      effects: []
    },
    {
      text: '（元始）阐教正统',
      nextNodeId: 'ending_yuan_shi_chan_jiao',
      conditions: [
        { type: 'role_tag', target: '阐教之主', operator: 'has_tag' }
      ],
      effects: []
    },
    {
      text: '（通天）截教覆灭',
      nextNodeId: 'ending_tongtian_jie_jiao',
      conditions: [
        { type: 'role_tag', target: '截教之主', operator: 'has_tag' }
      ],
      effects: []
    },
    // 女娲专属结局
    {
      text: '（女娲）功德成圣',
      nextNodeId: 'ending_nuwa_saint',
      conditions: [
        { type: 'role_tag', target: '造人者', operator: 'has_tag' }
      ],
      effects: []
    },
    // 后土专属结局
    {
      text: '（后土）化身轮回',
      nextNodeId: 'ending_hou_tu_reincarnation',
      conditions: [
        { type: 'role_tag', target: '轮回化身者', operator: 'has_tag' }
      ],
      effects: []
    },
    // 鲲鹏专属结局
    {
      text: '（鲲鹏）盗宝遁逃',
      nextNodeId: 'ending_kunpeng_escape',
      conditions: [
        { type: 'role_tag', target: '妖师', operator: 'has_tag' }
      ],
      effects: []
    },
    // 红云专属结局
    {
      text: '（红云）让座之劫',
      nextNodeId: 'ending_hongyun_tribulation',
      conditions: [
        { type: 'role_tag', target: '鸿蒙紫气持有者', operator: 'has_tag' }
      ],
      effects: []
    },
    // 冥河专属结局
    {
      text: '（冥河）血海不枯',
      nextNodeId: 'ending_minghe_blood_sea',
      conditions: [
        { type: 'role_tag', target: '血海之主', operator: 'has_tag' }
      ],
      effects: []
    },
    // 西王母专属结局
    {
      text: '（西王母）瑶池之主',
      nextNodeId: 'ending_xiwangmu_queen',
      conditions: [
        { type: 'role_tag', target: '女仙之首', operator: 'has_tag' }
      ],
      effects: []
    },
    // 常羲专属结局
    {
      text: '（常羲）太阴守望',
      nextNodeId: 'ending_changxi_mourning',
      conditions: [
        { type: 'role_tag', target: '太阴女神', operator: 'has_tag' }
      ],
      effects: []
    },
    // 祖龙专属结局
    {
      text: '（祖龙）永镇海眼',
      nextNodeId: 'ending_zu_long_eternal_seal',
      conditions: [
        { type: 'role_tag', target: '龙族始祖', operator: 'has_tag' }
      ],
      effects: []
    },
    // 元凤专属结局
    {
      text: '（元凤）凤凰涅槃',
      nextNodeId: 'ending_yuan_feng_nirvana',
      conditions: [
        { type: 'role_tag', target: '凤凰始祖', operator: 'has_tag' }
      ],
      effects: []
    },
    // 始麒麟专属结局
    {
      text: '（始麒麟）麒麟退隐',
      nextNodeId: 'ending_shi_qi_lin_retreat',
      conditions: [
        { type: 'role_tag', target: '麒麟始祖', operator: 'has_tag' }
      ],
      effects: []
    },
    // 默认结局
    {
      text: '飞升成圣',
      nextNodeId: 'ending_ascend',
      conditions: [],
      effects: []
    }
  ];

  console.log('  已添加', phase5FinalEnd.choices.length, '个结局选项');
}

// 2.2 修改 node_phase5_final_choice - 确保能到达 node_phase5_final_end
const phase5FinalChoice = gameData.storyNodes.find(n => n.id === 'node_phase5_final_choice');
if (phase5FinalChoice) {
  console.log('\n[检查] node_phase5_final_choice');
  console.log('  当前 choices:', phase5FinalChoice.choices ? phase5FinalChoice.choices.length : 0);

  // 确保有通向 node_phase5_final_end 的选项
  if (phase5FinalChoice.choices) {
    const hasFinalEnd = phase5FinalChoice.choices.some(c => c.nextNodeId === 'node_phase5_final_end');
    if (!hasFinalEnd) {
      phase5FinalChoice.choices.push({
        text: '投入最终决战',
        nextNodeId: 'node_phase5_final_end',
        conditions: [],
        effects: []
      });
      console.log('  [修复] 添加了通向 node_phase5_final_end 的选项');
    }
  }
}

// ==================== 修复3: 确保章节完整性 ====================
console.log('\n' + '='.repeat(60));
console.log('【修复3】章节完整性 - 添加过渡叙事');
console.log('='.repeat(60));

// 3.1 修改 node_phase3_start - 添加强制叙事
const phase3Start = gameData.storyNodes.find(n => n.id === 'node_phase3_start');
if (phase3Start) {
  console.log('\n[修复] node_phase3_start - 添加强制叙事');

  phase3Start.content = `鸿钧成圣，紫霄宫开，天道感召。

「吾将在紫霄宫开坛讲道，有缘者皆可来听。」

鸿钧的声音传遍洪荒，所有先天大能皆心有所感。无论你之前的选择如何，无论你曾与何人为伍，大道无情亦有情——紫霄宫的讲道，是所有洪荒生灵都无法错过的机缘。

你踏上了前往紫霄宫的路途……`;

  console.log('  已添加强制叙事');
}

// 3.2 确保紫霄宫章节能正确过渡到第四章
const phase3End = gameData.storyNodes.find(n => n.id === 'node_phase3_end');
if (phase3End) {
  console.log('\n[检查] node_phase3_end');
  console.log('  autoNextId:', phase3End.autoNextId);

  if (!phase3End.autoNextId || phase3End.autoNextId === 'ending_magic_path') {
    phase3End.autoNextId = 'node_phase4_start';
    console.log('  [修复] autoNextId 改为 node_phase4_start');
  }
}

// ==================== 修复4: 更新版本号 ====================
console.log('\n' + '='.repeat(60));
console.log('【修复4】更新版本号');
console.log('='.repeat(60));

gameData.meta.version = '4.9.0';
gameData.meta.lastUpdated = new Date().toISOString().split('T')[0];
gameData.meta.description = '洪荒神话文字游戏完整剧本 - 多结局版本（修复版）';

console.log('  版本:', gameData.meta.version);
console.log('  更新日期:', gameData.meta.lastUpdated);

// ==================== 保存修复后的数据 ====================
const outputPath = path.join(__dirname, 'game_data_full_v4.9.json');
fs.writeFileSync(outputPath, JSON.stringify(gameData, null, 2), 'utf8');
console.log('\n[系统] 修复后的数据已保存:', outputPath);

console.log('\n' + '='.repeat(60));
console.log('修复完成！');
console.log('='.repeat(60));
