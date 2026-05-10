#!/usr/bin/env node
/**
 * 洪荒神话 v4.14.0 全角色路径验证
 */

const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'game_data_full_v4.14.0.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║           洪荒神话 v4.14.0 全角色路径验证             ║');
console.log('╚════════════════════════════════════════════════════════╝');

console.log('\n[系统] 游戏数据版本:', data.meta.version);
console.log('[系统] 节点数:', data.storyNodes.length);
console.log('[系统] 角色数:', data.characters.length);

const characters = data.characters.map(c => c.id);
const nodes = data.storyNodes;

// 检查每个角色的专属节点
console.log('\n【角色专属节点统计】');
let totalExclusive = 0;

for (const char of characters) {
  const exclusiveNodes = nodes.filter(n =>
    n.characterRestrictions && n.characterRestrictions.includes(char)
  );
  totalExclusive += exclusiveNodes.length;
  console.log(`  ${char}: ${exclusiveNodes.length} 个专属节点`);
}

console.log(`\n[总计] 专属节点: ${totalExclusive} 个`);

// 检查每个角色是否有起始节点
console.log('\n【角色起始节点检查】');
const startNode = nodes.find(n => n.id === 'node_phase1_character_intro');

if (startNode && startNode.choices) {
  for (const char of characters) {
    const hasStartChoice = startNode.choices.some(c => {
      if (c.conditions) {
        return c.conditions.some(cond =>
          cond.type === 'role_tag' && cond.target === char
        );
      }
      return false;
    });
    console.log(`  ${char}: ${hasStartChoice ? '✅ 有起始选项' : '⚠️ 无起始选项'}`);
  }
}

// 检查每个角色是否有结局节点
console.log('\n【角色结局节点检查】');
const endingNodes = nodes.filter(n => n.type === 'ending');

for (const char of characters) {
  const charEndings = endingNodes.filter(n =>
    n.characterRestrictions && n.characterRestrictions.includes(char)
  );
  console.log(`  ${char}: ${charEndings.length} 个专属结局`);
}

// 检查节点连接完整性
console.log('\n【节点连接完整性检查】');
let brokenLinks = 0;
const nodeIds = new Set(nodes.map(n => n.id));

for (const node of nodes) {
  // 检查 autoNextId
  if (node.autoNextId && !nodeIds.has(node.autoNextId)) {
    console.log(`  ⚠️ ${node.id}: autoNextId "${node.autoNextId}" 不存在`);
    brokenLinks++;
  }

  // 检查 choices 中的 nextNodeId
  if (node.choices) {
    for (const choice of node.choices) {
      if (choice.nextNodeId && !nodeIds.has(choice.nextNodeId)) {
        console.log(`  ⚠️ ${node.id}: choice "${choice.id}" -> "${choice.nextNodeId}" 不存在`);
        brokenLinks++;
      }
    }
  }
}

if (brokenLinks === 0) {
  console.log('  ✅ 所有节点连接完整');
} else {
  console.log(`  ⚠️ 发现 ${brokenLinks} 个断裂连接`);
}

// 检查条件引用
console.log('\n【条件引用检查】');
let invalidConditions = 0;

for (const node of nodes) {
  if (node.choices) {
    for (const choice of node.choices) {
      if (choice.conditions) {
        for (const cond of choice.conditions) {
          if (cond.type === 'role_tag' && !characters.includes(cond.target)) {
            console.log(`  ⚠️ ${node.id}: 条件引用不存在的角色 "${cond.target}"`);
            invalidConditions++;
          }
        }
      }
    }
  }
}

if (invalidConditions === 0) {
  console.log('  ✅ 所有条件引用有效');
} else {
  console.log(`  ⚠️ 发现 ${invalidConditions} 个无效条件`);
}

// 统计各类型节点
console.log('\n【节点类型统计】');
const typeCount = {};
for (const node of nodes) {
  typeCount[node.type] = (typeCount[node.type] || 0) + 1;
}
for (const [type, count] of Object.entries(typeCount)) {
  console.log(`  ${type}: ${count} 个`);
}

// 统计各章节节点
console.log('\n【章节节点统计】');
const chapterCount = {};
for (const node of nodes) {
  if (node.chapter) {
    chapterCount[node.chapter] = (chapterCount[node.chapter] || 0) + 1;
  }
}
for (const [chapter, count] of Object.entries(chapterCount)) {
  console.log(`  ${chapter}: ${count} 个`);
}

console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           洪荒神话 v4.14.0 验证完成！                 ║');
console.log('╚════════════════════════════════════════════════════════╝');
