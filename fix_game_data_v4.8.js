#!/usr/bin/env node
/**
 * 洪荒神话 v4.8 数据修复脚本
 *
 * 修复问题：
 * 1. node_phase4_battle_start → node_phase4_choice 死循环
 * 2. 角色死亡路径问题
 */

const fs = require('fs');
const path = require('path');

// 加载游戏数据
const dataPath = path.join(__dirname, 'game_data_full_v4.8.json');
const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('[系统] 已加载游戏数据:', gameData.storyNodes.length, '个节点');

// ==================== 修复1: 死循环问题 ====================
// 问题: node_phase4_battle_start -> node_phase4_choice -> node_phase4_join_tianting -> node_phase4_battle_start
// 解决: 修改 node_phase4_battle_start 的 autoNextId 指向正确的后续节点

const battleStartNode = gameData.storyNodes.find(n => n.id === 'node_phase4_battle_start');
if (battleStartNode) {
  console.log('\n[修复1] 修复 node_phase4_battle_start 死循环');
  console.log('  原始 autoNextId:', battleStartNode.autoNextId);

  // 修改为指向 node_phase4_conflict（矛盾激化）
  battleStartNode.autoNextId = 'node_phase4_conflict';
  console.log('  新 autoNextId:', battleStartNode.autoNextId);
}

// ==================== 修复2: 确保 node_phase4_conflict 有正确的路径 ====================
const conflictNode = gameData.storyNodes.find(n => n.id === 'node_phase4_conflict');
if (conflictNode) {
  console.log('\n[检查] node_phase4_conflict:');
  console.log('  Title:', conflictNode.title);
  console.log('  AutoNextId:', conflictNode.autoNextId);
  console.log('  Choices:', conflictNode.choices ? conflictNode.choices.length : 0);
}

// ==================== 修复3: 检查并修复 node_phase4_end 路径 ====================
const endNode = gameData.storyNodes.find(n => n.id === 'node_phase4_end');
if (endNode) {
  console.log('\n[检查] node_phase4_end:');
  console.log('  Title:', endNode.title);
  console.log('  AutoNextId:', endNode.autoNextId);
  console.log('  Choices:', endNode.choices ? endNode.choices.length : 0);

  // 如果没有 autoNextId 且没有 choices，添加到 phase5 的跳转
  if (!endNode.autoNextId && (!endNode.choices || endNode.choices.length === 0)) {
    endNode.autoNextId = 'node_phase5_start';
    console.log('  [修复] 添加 autoNextId: node_phase5_start');
  }
}

// ==================== 修复4: 检查 phase5 节点路径 ====================
const phase5Start = gameData.storyNodes.find(n => n.id === 'node_phase5_start');
if (phase5Start) {
  console.log('\n[检查] node_phase5_start:');
  console.log('  Title:', phase5Start.title);
  console.log('  AutoNextId:', phase5Start.autoNextId);
  console.log('  Choices:', phase5Start.choices ? phase5Start.choices.length : 0);
}

// ==================== 修复5: 减少某些节点的气运扣减 ====================
// 检查 node_phase2_luohuo_fall_loyal 的效果
const luohuoFallNode = gameData.storyNodes.find(n => n.id === 'node_phase2_luohuo_fall_loyal');
if (luohuoFallNode) {
  console.log('\n[修复5] 检查 node_phase2_luohuo_fall_loyal 效果');
  console.log('  原始效果:', JSON.stringify(luohuoFallNode.effects));

  // 减少气运扣减，避免角色死亡
  if (luohuoFallNode.effects) {
    for (const effect of luohuoFallNode.effects) {
      if (effect.type === 'attribute_change' && effect.target === 'qiyun') {
        // 从 -20 改为 -10
        effect.value = -10;
        console.log('  [修复] 气运扣减从 -20 改为 -10');
      }
    }
  }
}

// ==================== 修复6: 检查 node_phase2_final_battle_luohuo ====================
const finalBattleNode = gameData.storyNodes.find(n => n.id === 'node_phase2_final_battle_luohuo');
if (finalBattleNode) {
  console.log('\n[检查] node_phase2_final_battle_luohuo:');
  console.log('  Title:', finalBattleNode.title);
  console.log('  Choices:', finalBattleNode.choices ? finalBattleNode.choices.map(c => c.text + ' -> ' + c.nextNodeId).join(', ') : 'none');

  // 检查选项效果
  if (finalBattleNode.choices) {
    for (const choice of finalBattleNode.choices) {
      if (choice.effects) {
        console.log('  选项 "' + choice.text + '" 效果:', JSON.stringify(choice.effects));
      }
    }
  }
}

// ==================== 修复7: 确保有正确的结局路径 ====================
// 检查所有结局节点是否可达
const endingNodes = gameData.storyNodes.filter(n => n.type === 'ending');
console.log('\n[检查] 结局节点数量:', endingNodes.length);

// ==================== 保存修复后的数据 ====================
const outputPath = path.join(__dirname, 'game_data_full_v4.8_fixed.json');
fs.writeFileSync(outputPath, JSON.stringify(gameData, null, 2), 'utf8');
console.log('\n[系统] 修复后的数据已保存:', outputPath);

// ==================== 验证修复 ====================
console.log('\n[验证] 检查修复后的路径...');

// 模拟从 node_phase4_battle_start 开始的路径
let currentId = 'node_phase4_battle_start';
const visited = [];
const maxDepth = 30;

while (currentId && visited.length < maxDepth) {
  const node = gameData.storyNodes.find(n => n.id === currentId);
  if (!node) {
    console.log('  节点不存在:', currentId);
    break;
  }

  visited.push({ id: currentId, title: node.title });

  if (node.type === 'ending') {
    console.log('  到达结局:', node.title);
    break;
  }

  if (node.autoNextId) {
    currentId = node.autoNextId;
  } else if (node.choices && node.choices.length > 0) {
    currentId = node.choices[0].nextNodeId;
  } else {
    console.log('  无路径:', currentId);
    break;
  }
}

console.log('  访问节点数:', visited.length);
console.log('  路径:', visited.map(v => v.id).join(' -> '));
