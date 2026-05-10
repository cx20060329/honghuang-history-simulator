#!/usr/bin/env node
/**
 * 验证 v4.3 角色专属开局
 */

const fs = require('fs');
const data = JSON.parse(fs.readFileSync('./game_data_full_v4.3.json', 'utf8'));

console.log('═══════════════════════════════════════════════════════════');
console.log('  📋 v4.3 角色专属开局验证');
console.log('═══════════════════════════════════════════════════════════\n');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ ${message}`);
    passed++;
  } else {
    console.log(`  ❌ ${message}`);
    failed++;
  }
}

// 15个角色ID
const characters = [
  'dijun', 'taiyi', 'laozi', 'yuan_shi', 'tongtian',
  'kunpeng', 'hongyun', 'minghe', 'xiwangmu', 'changxi',
  'nuwa', 'hou_tu', 'yuan_feng', 'zu_long', 'shi_qi_lin'
];

// 15个专属开局节点ID
const exclusiveNodes = [
  'node_dijun_first_court',
  'node_taiyi_first_battle',
  'node_laozi_first_meditation',
  'node_yuanshi_first_standard',
  'node_tongtian_first_accept',
  'node_kunpeng_first_ambition',
  'node_hongyun_first_kindness',
  'node_minghe_first_blood',
  'node_xiwangmu_first_covenant',
  'node_changxi_first_dream',
  'node_nuwa_first_compassion',
  'node_houtu_first_tour',
  'node_yuanfeng_first_rule',
  'node_zulong_first_assembly',
  'node_qilin_first_parade'
];

// 验证1: 15个专属开局节点是否存在
console.log('【验证1】专属开局节点存在性');
exclusiveNodes.forEach(nodeId => {
  const node = data.storyNodes.find(n => n.id === nodeId);
  assert(node !== undefined, `${nodeId} 存在`);
});
console.log('');

// 验证2: 每个专属节点是否有 characterRestrictions
console.log('【验证2】专属节点角色限制');
exclusiveNodes.forEach(nodeId => {
  const node = data.storyNodes.find(n => n.id === nodeId);
  assert(node && node.characterRestrictions && node.characterRestrictions.length > 0,
    `${nodeId} 有 characterRestrictions`);
});
console.log('');

// 验证3: node_phase1_character_intro 是否有分流选项
console.log('【验证3】角色分流选项');
const charIntro = data.storyNodes.find(n => n.id === 'node_phase1_character_intro');
characters.forEach(charId => {
  const choice = charIntro?.choices?.find(c =>
    c.conditions?.some(cond => cond.type === 'character' && cond.target === charId)
  );
  assert(choice !== undefined, `${charId} 有分流选项`);
});
console.log('');

// 验证4: 祖龙在 node_phase1_choice_leader 中不包含"拜访龙族"
console.log('【验证4】族长选项筛选');
const leaderChoice = data.storyNodes.find(n => n.id === 'node_phase1_choice_leader');
const hasDragonVisit = leaderChoice?.choices?.some(c =>
  c.text.includes('拜访龙族') || c.text.includes('拜访凤族')
);
assert(!hasDragonVisit, '族长选项不包含"拜访龙族/凤族"');
console.log('');

// 验证5: 中立角色选项
console.log('【验证5】中立角色选项');
const neutralChoice = data.storyNodes.find(n => n.id === 'node_phase1_choice_neutral');
const hasExplore = neutralChoice?.choices?.some(c => c.text.includes('独自游历'));
const hasSecluded = neutralChoice?.choices?.some(c => c.text.includes('闭关修炼'));
assert(hasExplore, '中立选项包含"独自游历"');
assert(hasSecluded, '中立选项包含"闭关修炼"');
console.log('');

// 验证6: 专属节点跳转到正确的选择节点
console.log('【验证6】专属节点跳转');
const leaderChars = ['dijun', 'taiyi', 'hou_tu', 'yuan_feng', 'zu_long', 'shi_qi_lin'];
const neutralChars = ['laozi', 'yuan_shi', 'tongtian', 'kunpeng', 'hongyun', 'minghe', 'xiwangmu', 'changxi', 'nuwa'];

// 检查族长角色跳转到 leader choice
leaderChars.forEach(charId => {
  const nodeId = exclusiveNodes.find(id => id.includes(charId.replace('_', '')) || id.includes(charId));
  if (nodeId) {
    const node = data.storyNodes.find(n => n.id === nodeId);
    const nextId = node?.autoNextId;
    assert(nextId === 'node_phase1_choice_leader',
      `${charId} 专属节点跳转到 leader choice`);
  }
});

// 检查中立角色跳转到 neutral choice
neutralChars.forEach(charId => {
  const nodeId = exclusiveNodes.find(id => id.includes(charId.replace('_', '')) || id.includes(charId));
  if (nodeId) {
    const node = data.storyNodes.find(n => n.id === nodeId);
    const nextId = node?.autoNextId;
    assert(nextId === 'node_phase1_choice_neutral',
      `${charId} 专属节点跳转到 neutral choice`);
  }
});
console.log('');

// 验证总结
console.log('═══════════════════════════════════════════════════════════');
console.log('  📊 验证结果');
console.log('═══════════════════════════════════════════════════════════');
console.log(`  通过: ${passed}`);
console.log(`  失败: ${failed}`);
console.log('═══════════════════════════════════════════════════════════');

if (failed === 0) {
  console.log('\n✅ 所有验证通过！');
} else {
  console.log('\n❌ 存在失败的验证，请检查。');
  process.exit(1);
}
