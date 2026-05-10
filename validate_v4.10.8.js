#!/usr/bin/env node
/**
 * 洪荒神话 v4.10.8 验证脚本
 * 检查11个节点 content 字段字数是否达标
 */

const fs = require('fs');
const path = require('path');

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║           v4.10.8 紫霄宫节点扩充验证报告               ║');
console.log('╚════════════════════════════════════════════════════════╝');

const dataPath = path.join(__dirname, 'game_data_full_v4.10.8.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('\n【版本信息】');
console.log('版本: ' + data.meta.version);
console.log('节点总数: ' + data.storyNodes.length);

// 验证目标
const targets = [
  { id: 'node_phase3_first_lecture_pre', minLength: 300 },
  { id: 'node_phase3_pu_tuan_struggle', minLength: 400 },
  { id: 'node_phase3_first_lecture_content', minLength: 300 },
  { id: 'node_phase3_dijun_tian_qi', minLength: 300 },
  { id: 'node_phase3_wu_zu_first_hear', minLength: 300 },
  { id: 'node_phase3_houtu_enlighten', minLength: 400 },
  { id: 'node_phase3_six_ears', minLength: 250 },
  { id: 'node_phase3_fen_bao_yan', minLength: 400 },
  { id: 'node_phase3_buzhou_gourd', minLength: 500 },
  { id: 'node_phase3_hong_meng_zi_qi', minLength: 300 },
  { id: 'node_phase3_he_dao', minLength: 400 }
];

console.log('\n【字数统计】');
console.log('═'.repeat(70));

let passedCount = 0;
let failedCount = 0;
const results = [];

for (const target of targets) {
  const node = data.storyNodes.find(n => n.id === target.id);
  if (node) {
    const contentLength = node.content ? node.content.length : 0;
    const passed = contentLength >= target.minLength;

    console.log('\n节点: ' + target.id);
    console.log('标题: ' + node.title);
    console.log('实际字数: ' + contentLength);
    console.log('要求字数: >= ' + target.minLength);
    console.log('达标: ' + (passed ? '✅ 通过' : '❌ 未达标'));

    if (passed) passedCount++;
    else failedCount++;

    results.push({
      id: target.id,
      title: node.title,
      actualLength: contentLength,
      minLength: target.minLength,
      passed
    });
  } else {
    console.log('\n节点: ' + target.id);
    console.log('状态: ❌ 未找到');
    failedCount++;
    results.push({
      id: target.id,
      found: false,
      passed: false
    });
  }
}

console.log('\n' + '═'.repeat(70));
console.log('【汇总】');
console.log('═'.repeat(70));
console.log('验证节点数: ' + targets.length);
console.log('达标节点数: ' + passedCount);
console.log('未达标节点数: ' + failedCount);
console.log('达标率: ' + (passedCount / targets.length * 100).toFixed(1) + '%');

console.log('\n【字数排行】');
const sorted = results.filter(r => r.found !== false).sort((a, b) => b.actualLength - a.actualLength);
for (let i = 0; i < sorted.length; i++) {
  const r = sorted[i];
  console.log((i + 1) + '. ' + r.id + ' - ' + r.actualLength + '字 (要求' + r.minLength + '字) ' + (r.passed ? '✅' : '❌'));
}

console.log('\n' + '═'.repeat(70));
console.log('【最终结果】');
console.log('═'.repeat(70));

if (failedCount === 0) {
  console.log('✅ 全部验证通过！所有节点字数达标。');
} else {
  console.log('❌ 验证未通过。有 ' + failedCount + ' 个节点未达标。');
}

// 保存报告
const report = {
  timestamp: new Date().toISOString(),
  version: data.meta.version,
  totalNodes: data.storyNodes.length,
  checkedNodes: targets.length,
  passedNodes: passedCount,
  failedNodes: failedCount,
  passRate: (passedCount / targets.length * 100).toFixed(1) + '%',
  details: results,
  allPassed: failedCount === 0
};

fs.writeFileSync('validation_report_v4.10.8.json', JSON.stringify(report, null, 2));
console.log('\n报告已保存到 validation_report_v4.10.8.json');