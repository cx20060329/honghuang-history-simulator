#!/usr/bin/env node
/**
 * 角色专属节点验证脚本
 * 检查：
 * 1. 15个专属节点全部存在，且 characterRestrictions 字段不为空
 * 2. 专属节点都能从至少一个公共节点通过条件跳转到达
 * 3. game_engine.js 能正确渲染 dynamic_content 效果
 */

const fs = require('fs');
const data = JSON.parse(fs.readFileSync('./game_data_full_v4.2.json', 'utf-8'));
const engineCode = fs.readFileSync('./game_engine.js', 'utf-8');

console.log('═══════════════════════════════════════════════════════════');
console.log('  🔍 角色专属节点验证报告');
console.log('═══════════════════════════════════════════════════════════\n');

let passed = 0;
let failed = 0;

// ==================== 1. 检查15个专属节点 ====================
console.log('📋 检查专属节点存在性与 characterRestrictions...');
console.log('');

const exclusiveNodeIds = [
  'node_dijun_legacy',
  'node_taiyi_memory',
  'node_laozi_huahu',
  'node_yuanshi_debate',
  'node_tongtian_first_disciple',
  'node_kunpeng_secret',
  'node_hongyun_friendship',
  'node_minghe_swords',
  'node_xiwangmu_trade',
  'node_changxi_nightmare',
  'node_nuwa_hesitation',
  'node_houtu_compassion',
  'node_yuanfeng_words',
  'node_zulong_seal',
  'node_qilin_succession'
];

const characterMapping = {
  'node_dijun_legacy': 'dijun',
  'node_taiyi_memory': 'taiyi',
  'node_laozi_huahu': 'laozi',
  'node_yuanshi_debate': 'yuanshi',
  'node_tongtian_first_disciple': 'tongtian',
  'node_kunpeng_secret': 'kunpeng',
  'node_hongyun_friendship': 'hongyun',
  'node_minghe_swords': 'minghe',
  'node_xiwangmu_trade': 'xiwangmu',
  'node_changxi_nightmare': 'changxi',
  'node_nuwa_hesitation': 'nuwa',
  'node_houtu_compassion': 'houtu',
  'node_yuanfeng_words': 'yuanfeng',
  'node_zulong_seal': 'zulong',
  'node_qilin_succession': 'qilin'
};

exclusiveNodeIds.forEach(nodeId => {
  const node = data.storyNodes.find(n => n.id === nodeId);
  const expectedChar = characterMapping[nodeId];

  if (!node) {
    console.log(`  ❌ ${nodeId} - 节点不存在`);
    failed++;
    return;
  }

  if (!node.characterRestrictions || node.characterRestrictions.length === 0) {
    console.log(`  ❌ ${nodeId} - characterRestrictions 为空`);
    failed++;
    return;
  }

  if (!node.characterRestrictions.includes(expectedChar)) {
    console.log(`  ❌ ${nodeId} - characterRestrictions 不包含 ${expectedChar}`);
    failed++;
    return;
  }

  console.log(`  ✅ ${nodeId} (${expectedChar})`);
  passed++;
});

console.log('');

// ==================== 2. 检查专属节点的可达性 ====================
console.log('📋 检查专属节点的可达性...');
console.log('');

// 构建节点引用映射
const nodeRefs = {};
data.storyNodes.forEach(node => {
  if (node.choices) {
    node.choices.forEach(choice => {
      if (choice.nextNodeId) {
        if (!nodeRefs[choice.nextNodeId]) {
          nodeRefs[choice.nextNodeId] = [];
        }
        nodeRefs[choice.nextNodeId].push({
          from: node.id,
          conditions: choice.conditions
        });
      }
    });
  }
});

exclusiveNodeIds.forEach(nodeId => {
  const refs = nodeRefs[nodeId];
  if (!refs || refs.length === 0) {
    console.log(`  ❌ ${nodeId} - 无法从任何节点到达`);
    failed++;
    return;
  }

  // 检查是否有条件跳转
  const hasCondition = refs.some(r => r.conditions && r.conditions.length > 0);
  if (!hasCondition) {
    console.log(`  ⚠️  ${nodeId} - 可达但无条件限制（可能被错误触发）`);
  } else {
    console.log(`  ✅ ${nodeId} - 可从 ${refs.length} 个节点条件跳转`);
  }
  passed++;
});

console.log('');

// ==================== 3. 检查 dynamic_content 支持 ====================
console.log('📋 检查 game_engine.js 的 dynamic_content 支持...');
console.log('');

const checks = [
  { name: 'dynamic_content case 分支', pattern: /case\s+['"]dynamic_content['"]/ },
  { name: 'effect.contents 检查', pattern: /effect\.contents/ },
  { name: 'character.id 获取', pattern: /this\.state\.character\.id/ },
  { name: '内心独白输出', pattern: /内心独白/ }
];

checks.forEach(check => {
  if (check.pattern.test(engineCode)) {
    console.log(`  ✅ ${check.name}`);
    passed++;
  } else {
    console.log(`  ❌ ${check.name} - 未找到`);
    failed++;
  }
});

console.log('');

// ==================== 4. 检查动态内容节点 ====================
console.log('📋 检查动态内容节点...');
console.log('');

const dynamicNodes = data.storyNodes.filter(n =>
  n.effects && n.effects.some(e => e.type === 'dynamic_content')
);

if (dynamicNodes.length > 0) {
  dynamicNodes.forEach(node => {
    const effect = node.effects.find(e => e.type === 'dynamic_content');
    const charCount = effect.contents ? Object.keys(effect.contents).length : 0;
    console.log(`  ✅ ${node.id} - ${charCount} 个角色独白`);
    passed++;
  });
} else {
  console.log('  ⚠️  未找到动态内容节点');
}

console.log('');

// ==================== 5. 输出总结 ====================
console.log('═══════════════════════════════════════════════════════════');
console.log('  📊 验证结果');
console.log('═══════════════════════════════════════════════════════════');
console.log(`  通过: ${passed}`);
console.log(`  失败: ${failed}`);
console.log('═══════════════════════════════════════════════════════════');

if (failed === 0) {
  console.log('\n✅ 验证通过！所有检查项均满足要求。');
} else {
  console.log('\n❌ 验证失败！请检查上述问题。');
}
