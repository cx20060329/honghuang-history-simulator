#!/usr/bin/env node
/**
 * 验证 v4.4 历史干预后果
 * 模拟三条路线：帮助罗睺、加入妖族、加入巫族
 */

const fs = require('fs');
const data = JSON.parse(fs.readFileSync('./game_data_full_v4.4.json', 'utf8'));

console.log('═══════════════════════════════════════════════════════════');
console.log('  📋 v4.4 历史干预后果验证');
console.log('═══════════════════════════════════════════════════════════\n');

// 工具函数
function getNode(nodeId) {
  return data.storyNodes.find(n => n.id === nodeId);
}

function getChoices(node) {
  return node?.choices || [];
}

function hasCondition(choice, type, target) {
  return choice?.conditions?.some(c => c.type === type && c.target === target);
}

// ==================== 路线一：帮助罗睺 ====================
console.log('【路线一】帮助罗睺');
console.log('───────────────────────────────────────────────────────────');

const phase2Choice = getNode('node_phase2_choice');
const luohuoChoice = phase2Choice?.choices?.find(c =>
  c.id === 'choice_p2_luohuo_ally' ||
  hasCondition(c, 'flag', 'flag_helped_luohuo')
);

if (luohuoChoice) {
  console.log('  ✅ node_phase2_choice 有帮助罗睺的专属选项');
  console.log('    - 选项:', luohuoChoice.text);
  console.log('    - 跳转:', luohuoChoice.nextNodeId);

  // 检查专属节点链
  const luohuoAllyNode = getNode('node_phase2_choice_luohuo_ally');
  if (luohuoAllyNode) {
    console.log('  ✅ node_phase2_choice_luohuo_ally 存在');
    console.log('    - 选项数:', luohuoAllyNode.choices?.length);

    // 检查是否有"假意投靠鸿钧"选项
    const spyChoice = luohuoAllyNode.choices?.find(c => c.id === 'choice_luohuo_ally_spy');
    if (spyChoice) {
      console.log('  ✅ 有"假意投靠鸿钧，实则作为内应"选项');
    }
  }

  // 检查魔道结局
  const magicEnding = getNode('ending_magic_path');
  if (magicEnding) {
    console.log('  ✅ ending_magic_path（魔道遗孤结局）存在');
  }
} else {
  console.log('  ❌ 未找到帮助罗睺的专属选项');
}

console.log('');

// ==================== 路线二：加入妖族 ====================
console.log('【路线二】加入妖族');
console.log('───────────────────────────────────────────────────────────');

const phase5Choice = getNode('node_phase5_final_choice');
const yaoChoice = phase5Choice?.choices?.find(c =>
  hasCondition(c, 'flag', 'flag_joined_yao') && c.id?.includes('yao')
);

if (yaoChoice) {
  console.log('  ✅ node_phase5_final_choice 有妖族专属选项');
  console.log('    - 选项:', yaoChoice.text);
  console.log('    - 跳转:', yaoChoice.nextNodeId);
}

// 检查妖族专属节点
const yaoFinalChoice = getNode('node_phase5_yao_final_choice');
if (yaoFinalChoice) {
  console.log('  ✅ node_phase5_yao_final_choice 存在');
  const stealChoice = yaoFinalChoice.choices?.find(c => c.id === 'choice_yao_steal_hetu');
  if (stealChoice) {
    console.log('  ✅ 有"窃取河图洛书碎片逃离"选项');
  }
}

// 检查妖族结局
const yaoThiefEnding = getNode('ending_yao_thief');
const yaoLoyalistEnding = getNode('ending_yao_loyalist');
if (yaoThiefEnding) console.log('  ✅ ending_yao_thief（窃宝者结局）存在');
if (yaoLoyalistEnding) console.log('  ✅ ending_yao_loyalist（妖族忠臣结局）存在');

console.log('');

// ==================== 路线三：加入巫族 ====================
console.log('【路线三】加入巫族');
console.log('───────────────────────────────────────────────────────────');

const wuChoice = phase5Choice?.choices?.find(c =>
  hasCondition(c, 'flag', 'flag_joined_wu') && c.id?.includes('guardian')
);

if (wuChoice) {
  console.log('  ✅ node_phase5_final_choice 有巫族专属选项');
  console.log('    - 选项:', wuChoice.text);
  console.log('    - 跳转:', wuChoice.nextNodeId);
}

// 检查巫族专属节点
const wuFinalChoice = getNode('node_phase5_wu_final_choice');
if (wuFinalChoice) {
  console.log('  ✅ node_phase5_wu_final_choice 存在');
  const protectChoice = wuFinalChoice.choices?.find(c => c.id === 'choice_wu_protect_houtu');
  if (protectChoice) {
    console.log('  ✅ 有"掩护后土残魂，守护轮回"选项');
  }
}

// 检查巫族结局
const wuGuardianEnding = getNode('ending_wu_guardian');
const wuSurvivorEnding = getNode('ending_wu_survivor');
if (wuGuardianEnding) console.log('  ✅ ending_wu_guardian（轮回守护者结局）存在');
if (wuSurvivorEnding) console.log('  ✅ ending_wu_survivor（巫族遗脉结局）存在');

console.log('');

// ==================== 历史大事件验证 ====================
console.log('【历史大事件验证】');
console.log('───────────────────────────────────────────────────────────');

const luohuoFall = getNode('node_phase2_luohuo_fall');
if (luohuoFall) {
  console.log('  ✅ node_phase2_luohuo_fall（罗睺陨落）存在');
}

const wuYaoEnd = data.storyNodes.filter(n =>
  n.phase === 'wu_yao_final' && n.type === 'ending'
);
console.log('  ✅ 巫妖决战结局节点数:', wuYaoEnd.length);

console.log('');

// ==================== 新增节点统计 ====================
console.log('【新增节点统计】');
console.log('───────────────────────────────────────────────────────────');

const v44Nodes = data.storyNodes.filter(n =>
  n.id.includes('luohuo_ally') ||
  n.id.includes('spy') ||
  n.id.includes('wu_guardian') ||
  n.id.includes('yao_thief') ||
  n.id.includes('yao_loyalist') ||
  n.id.includes('magic_path') ||
  n.id.includes('_echo')
);

console.log('  v4.4 新增节点数:', v44Nodes.length);
console.log('  总节点数:', data.storyNodes.length);
console.log('  总成就数:', data.achievements.length);

console.log('');
console.log('═══════════════════════════════════════════════════════════');
console.log('  ✅ v4.4 验证完成');
console.log('═══════════════════════════════════════════════════════════');
