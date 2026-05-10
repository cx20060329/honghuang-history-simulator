#!/usr/bin/env node
/**
 * 修复孤立节点 - 将新节点接入主剧情线
 */

const fs = require('fs');
const data = JSON.parse(fs.readFileSync('./game_data_full_v4.0.json', 'utf-8'));

console.log('🔧 修复孤立节点连接...\n');

// 1. 修改 node_phase1_demon_investigation，添加跳转到 node_phase1_luohuo_appears
const demonInv = data.storyNodes.find(n => n.id === 'node_phase1_demon_investigation');
if (demonInv && demonInv.choices) {
  // 添加新选项：追踪魔气源头
  demonInv.choices.push({
    id: 'choice_track_luohuo',
    text: '追踪魔气源头',
    description: '深入调查魔祖踪迹',
    effects: [
      { type: 'set_flag', target: 'flag_sensed_demon', value: true }
    ],
    nextNodeId: 'node_phase1_luohuo_appears'
  });
  console.log('✅ node_phase1_demon_investigation -> node_phase1_luohuo_appears');
}

// 2. 修改 node_phase1_luohuo_appears 的逃离选项，指向已存在的节点
const luohuoAppears = data.storyNodes.find(n => n.id === 'node_phase1_luohuo_appears');
if (luohuoAppears && luohuoAppears.choices) {
  // 修改逃离选项指向 node_phase1_hongjun_response
  const fleeChoice = luohuoAppears.choices.find(c => c.id === 'choice_luohuo_flee');
  if (fleeChoice) {
    fleeChoice.nextNodeId = 'node_phase1_hongjun_response';
    console.log('✅ choice_luohuo_flee -> node_phase1_hongjun_response');
  }
}

// 3. 修复占位节点，指向合理的已存在节点
const placeholderFixes = {
  'node_phase1_luohuo_escape': 'node_phase1_hongjun_response',
  'node_phase1_luohuo_double_agent': 'node_phase1_three_clan_war',
  'node_phase1_war_combat': 'node_phase1_battle_result',
  'node_phase1_luohuo_escape_battle': 'node_phase1_luohuo_fall',
  'node_phase3_cushion': 'node_phase3_lecture_start',
  'node_phase4_confront_dijun': 'node_phase4_tianqing_establish',
  'node_phase4_wu_yao_tension': 'node_phase4_start',
  'node_phase3_after_treasure': 'node_phase3_lecture_start',
  'node_kunpeng_caught': 'node_phase4_wu_yao_tension',
  'node_kunpeng_success': 'node_phase4_wu_yao_tension',
  'node_kunpeng_result': 'node_phase4_wu_yao_tension'
};

// 修复占位节点的 nextNodeId
data.storyNodes.forEach(node => {
  if (node.choices) {
    node.choices.forEach(choice => {
      if (placeholderFixes[choice.nextNodeId]) {
        // 如果指向占位节点，改为指向真实节点
      }
    });
  }
});

// 4. 将 node_phase3_dongwang_gong 接入紫霄宫讲道线
const lectureStart = data.storyNodes.find(n => n.id === 'node_phase3_lecture_start');
if (lectureStart && lectureStart.choices) {
  // 添加跳转到东王公册封的选项
  lectureStart.choices.push({
    id: 'choice_witness_dongwang',
    text: '见证东王公册封',
    description: '观看鸿钧册封男仙之首',
    effects: [],
    nextNodeId: 'node_phase3_dongwang_gong'
  });
  console.log('✅ node_phase3_lecture_start -> node_phase3_dongwang_gong');
}

// 5. 将 node_phase3_treasure_distribution 接入
const cushionSuccess = data.storyNodes.find(n => n.id === 'node_phase3_cushion_success');
if (cushionSuccess && cushionSuccess.choices) {
  cushionSuccess.choices.push({
    id: 'choice_witness_treasure',
    text: '观看分宝',
    description: '见证鸿钧分发先天灵宝',
    effects: [],
    nextNodeId: 'node_phase3_treasure_distribution'
  });
  console.log('✅ node_phase3_cushion_success -> node_phase3_treasure_distribution');
}

// 6. 将 node_phase4_tianqing_establish 接入巫妖崛起线
const wuYaoRise = data.storyNodes.find(n => n.id === 'node_phase4_start');
if (wuYaoRise && wuYaoRise.choices) {
  wuYaoRise.choices.push({
    id: 'choice_witness_tianqing',
    text: '见证天庭建立',
    description: '观看帝俊建立上古天庭',
    effects: [],
    nextNodeId: 'node_phase4_tianqing_establish'
  });
  console.log('✅ node_phase4_start -> node_phase4_tianqing_establish');
}

// 7. 将 node_kunpeng_steal_hetuluo 接入
const tianqingEstablish = data.storyNodes.find(n => n.id === 'node_phase4_tianqing_establish');
if (tianqingEstablish && tianqingEstablish.choices) {
  tianqingEstablish.choices.push({
    id: 'choice_kunpeng_plot',
    text: '发现鲲鹏的阴谋',
    description: '察觉鲲鹏意图盗取河图洛书',
    conditions: [
      { type: 'attribute', target: 'genjiao', operator: '>=', value: 70 }
    ],
    effects: [],
    nextNodeId: 'node_kunpeng_steal_hetuluo'
  });
  console.log('✅ node_phase4_tianqing_establish -> node_kunpeng_steal_hetuluo');
}

// 8. 更新 meta
data.meta.version = '4.0.1';
data.meta.lastUpdated = new Date().toISOString().split('T')[0];

// 保存
fs.writeFileSync('./game_data_full_v4.0.json', JSON.stringify(data, null, 2), 'utf-8');
console.log('\n✅ 已保存修复后的文件');
