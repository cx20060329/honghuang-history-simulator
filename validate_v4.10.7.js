#!/usr/bin/env node
/**
 * 洪荒神话 v4.10.7 验证脚本
 * 检查：
 * 1. 不存在任何 content 为"此节点内容待补充"的节点
 * 2. 节点总数应与 v4.10.6 一致
 */

const fs = require('fs');
const path = require('path');

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║           v4.10.7 验证报告                             ║');
console.log('╚════════════════════════════════════════════════════════╝');

// 加载两个版本
const v4106Path = path.join(__dirname, 'game_data_full_v4.10.6.json');
const v4107Path = path.join(__dirname, 'game_data_full_v4.10.7.json');

const v4106 = JSON.parse(fs.readFileSync(v4106Path, 'utf8'));
const v4107 = JSON.parse(fs.readFileSync(v4107Path, 'utf8'));

console.log('\n【版本信息】');
console.log('v4.10.6 版本: ' + v4106.meta.version);
console.log('v4.10.7 版本: ' + v4107.meta.version);

// 检查1: 节点总数
console.log('\n【检查1: 节点总数】');
const v4106Count = v4106.storyNodes.length;
const v4107Count = v4107.storyNodes.length;
console.log('v4.10.6 节点数: ' + v4106Count);
console.log('v4.10.7 节点数: ' + v4107Count);

if (v4106Count === v4107Count) {
  console.log('✅ 节点总数一致');
} else {
  console.log('⚠️ 节点总数不一致 (差异: ' + (v4107Count - v4106Count) + ')');
}

// 检查2: 待补充内容
console.log('\n【检查2: 待补充内容】');
const incompleteNodes = [];

for (const node of v4107.storyNodes) {
  const contentIncomplete = node.content && (
    node.content.includes('待补充') ||
    node.content.includes('待完善') ||
    node.content.includes('TODO') ||
    node.content === '此节点内容待补充。'
  );

  const titleIncomplete = node.title && (
    node.title.startsWith('【待完善】') ||
    node.title.includes('待补充') ||
    node.title.includes('TODO')
  );

  if (contentIncomplete || titleIncomplete) {
    incompleteNodes.push({
      id: node.id,
      title: node.title,
      reason: contentIncomplete ? 'content待补充' : 'title待完善'
    });
  }
}

if (incompleteNodes.length === 0) {
  console.log('✅ 不存在任何待补充节点');
} else {
  console.log('❌ 发现 ' + incompleteNodes.length + ' 个待补充节点:');
  for (const node of incompleteNodes) {
    console.log('  - ' + node.id + ' (' + node.reason + ')');
  }
}

// 检查3: 补全节点详情
console.log('\n【检查3: 补全节点详情】');
const completedNodes = [
  'node_phase1_luohuo_escape',
  'node_phase1_luohuo_double_agent',
  'node_phase1_war_combat',
  'node_phase1_luohuo_escape_battle',
  'node_phase3_cushion',
  'node_phase4_confront_dijun',
  'node_phase4_wu_yao_tension',
  'node_phase3_after_treasure',
  'node_kunpeng_caught',
  'node_kunpeng_success',
  'node_kunpeng_result'
];

let validCount = 0;
for (const nodeId of completedNodes) {
  const node = v4107.storyNodes.find(n => n.id === nodeId);
  if (node) {
    const contentLength = node.content ? node.content.length : 0;
    const valid = contentLength >= 150 && !node.content.includes('待补充');
    console.log((valid ? '✅' : '❌') + ' ' + nodeId);
    console.log('   标题: ' + node.title);
    console.log('   内容长度: ' + contentLength + ' 字符');
    if (valid) validCount++;
  }
}

console.log('\n【检查4: 内容质量】');
console.log('补全节点数: ' + completedNodes.length);
console.log('合格节点数: ' + validCount);
console.log('合格率: ' + (validCount / completedNodes.length * 100).toFixed(1) + '%');

// 检查5: phase 字段
console.log('\n【检查5: phase 字段】');
const unknownPhaseNodes = v4107.storyNodes.filter(n => n.phase === 'unknown' || !n.phase);
console.log('unknown/空 phase 节点数: ' + unknownPhaseNodes.length);

// 最终结果
console.log('\n' + '═'.repeat(60));
console.log('【验证结果】');

const allPassed = incompleteNodes.length === 0 &&
                  v4106Count === v4107Count &&
                  validCount === completedNodes.length;

if (allPassed) {
  console.log('✅ 全部验证通过！');
  console.log('   - 无待补充节点');
  console.log('   - 节点总数一致');
  console.log('   - 所有补全节点内容合格 (>=150字)');
} else {
  console.log('❌ 验证未完全通过');
  if (incompleteNodes.length > 0) {
    console.log('   - 存在 ' + incompleteNodes.length + ' 个待补充节点');
  }
  if (v4106Count !== v4107Count) {
    console.log('   - 节点总数不一致');
  }
  if (validCount < completedNodes.length) {
    console.log('   - ' + (completedNodes.length - validCount) + ' 个补全节点内容不合格');
  }
}

console.log('═'.repeat(60));

// 保存报告
const report = {
  timestamp: new Date().toISOString(),
  version: v4107.meta.version,
  checks: {
    nodeCountMatch: v4106Count === v4107Count,
    noIncompleteNodes: incompleteNodes.length === 0,
    allCompletionsValid: validCount === completedNodes.length
  },
  stats: {
    v4106NodeCount: v4106Count,
    v4107NodeCount: v4107Count,
    completedNodes: completedNodes.length,
    validCompletions: validCount,
    incompleteNodesFound: incompleteNodes.length
  },
  passed: allPassed
};

fs.writeFileSync('validation_report_v4.10.7.json', JSON.stringify(report, null, 2));
console.log('\n报告已保存到 validation_report_v4.10.7.json');
