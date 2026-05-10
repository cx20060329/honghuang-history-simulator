#!/usr/bin/env node
/**
 * 洪荒神话 v4.10 死循环修复脚本
 *
 * 修复所有跳转到 node_phase1_start 的节点，改为正确的下一章节
 */

const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'game_data_full_v4.10.json');
const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('[系统] 加载游戏数据: v' + gameData.meta.version);

// 定义需要修复的节点及其正确的跳转目标
const fixMap = {
  // 第一章节节点应该跳转到第二章
  'node_phase1_luohuo_escape': 'node_phase2_start',
  'node_phase1_luohuo_double_agent': 'node_phase2_start',
  'node_phase1_war_combat': 'node_phase1_end',
  'node_phase1_luohuo_escape_battle': 'node_phase2_start',

  // 紫霄宫节点应该跳转到下一阶段
  'node_phase3_cushion': 'node_phase3_third_lecture',
  'node_phase3_after_treasure': 'node_phase3_third_lecture',

  // 巫妖崛起节点应该跳转到巫妖决战
  'node_phase4_confront_dijun': 'node_phase4_end',
  'node_phase4_wu_yao_tension': 'node_phase4_end',

  // 鲲鹏节点应该跳转到正确位置
  'node_kunpeng_caught': 'node_phase5_final_choice',
  'node_kunpeng_success': 'node_phase5_final_choice',
  'node_kunpeng_result': 'node_phase5_final_choice'
};

let fixCount = 0;

for (const node of gameData.storyNodes) {
  if (node.choices) {
    for (const choice of node.choices) {
      if (choice.nextNodeId === 'node_phase1_start') {
        // 查找正确的跳转目标
        const correctTarget = fixMap[node.id];
        if (correctTarget) {
          choice.nextNodeId = correctTarget;
          console.log(`  ✅ 修复 ${node.id} -> ${correctTarget}`);
          fixCount++;
        } else {
          // 默认跳转到下一章节
          if (node.phase === 'dragon_phoenix_war' || node.phase === 1) {
            choice.nextNodeId = 'node_phase2_start';
          } else if (node.phase === 'hongjun_lecture' || node.phase === 'hongjun_lecture') {
            choice.nextNodeId = 'node_phase4_start';
          } else if (node.phase === 'wu_yao_rise' || node.phase === 4) {
            choice.nextNodeId = 'node_phase5_start';
          } else {
            choice.nextNodeId = 'node_phase5_final_choice';
          }
          console.log(`  ✅ 修复 ${node.id} -> ${choice.nextNodeId} (默认)`);
          fixCount++;
        }
      }
    }
  }
}

console.log(`\n[系统] 共修复 ${fixCount} 处死循环问题`);

// 保存
gameData.meta.version = "4.10.4";
gameData.meta.lastUpdated = new Date().toISOString();

const outputPath = path.join(__dirname, 'game_data_full_v4.10.json');
fs.writeFileSync(outputPath, JSON.stringify(gameData, null, 2), 'utf8');

console.log('[系统] 保存完成');
console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           修复完成！v4.10 → v4.10.4                    ║');
console.log('╚════════════════════════════════════════════════════════╝');
