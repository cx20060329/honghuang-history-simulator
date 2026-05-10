#!/usr/bin/env node
/**
 * 洪荒神话 - 数据合并与验证脚本
 *
 * 功能：
 * 1. 合并 new_story_nodes.json 到 game_data_full.json
 * 2. 检查所有 nextNodeId 引用完整性
 * 3. 检查节点 ID 唯一性
 * 4. 检查结局/里程碑节点完整性
 * 5. BFS 遍历检测孤立节点
 */

const fs = require('fs');
const path = require('path');

// 文件路径
const MAIN_DATA = './game_data_full.json';
const NEW_NODES = './new_story_nodes.json';
const OUTPUT_FILE = './game_data_full_v4.0.json';

// 颜色输出
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m'
};

function log(msg, color = 'reset') {
  console.log(`${colors[color]}${msg}${colors.reset}`);
}

// ==================== 主逻辑 ====================

function main() {
  log('\n═══════════════════════════════════════════════════════════', 'cyan');
  log('  洪荒神话 - 数据合并与验证工具 v4.0', 'cyan');
  log('═══════════════════════════════════════════════════════════\n', 'cyan');

  // 1. 读取数据
  log('📂 读取数据文件...', 'yellow');
  const mainData = JSON.parse(fs.readFileSync(MAIN_DATA, 'utf-8'));
  const newNodesData = JSON.parse(fs.readFileSync(NEW_NODES, 'utf-8'));

  const existingNodes = mainData.storyNodes || [];
  const newNodes = newNodesData.newNodes || [];

  log(`   - 现有节点: ${existingNodes.length}`, 'green');
  log(`   - 新增节点: ${newNodes.length}`, 'green');

  // 2. 合并节点
  log('\n🔄 合并节点...', 'yellow');

  // 创建 ID 映射，检测重复
  const nodeIdSet = new Set();
  const duplicateIds = [];

  existingNodes.forEach(node => {
    if (nodeIdSet.has(node.id)) {
      duplicateIds.push(node.id);
    }
    nodeIdSet.add(node.id);
  });

  const nodesToAdd = [];
  newNodes.forEach(node => {
    if (nodeIdSet.has(node.id)) {
      duplicateIds.push(node.id);
      log(`   ⚠️  节点 ID 重复: ${node.id}`, 'yellow');
    } else {
      nodeIdSet.add(node.id);
      nodesToAdd.push(node);
    }
  });

  if (duplicateIds.length > 0) {
    log(`   ⚠️  发现 ${duplicateIds.length} 个重复 ID，已跳过`, 'yellow');
  }

  // 合并
  const mergedNodes = [...existingNodes, ...nodesToAdd];
  mainData.storyNodes = mergedNodes;

  log(`   ✅ 合并完成，总节点数: ${mergedNodes.length}`, 'green');

  // 3. 收集所有节点 ID
  const allNodeIds = new Set(mergedNodes.map(n => n.id));

  // 4. 检查 nextNodeId 引用
  log('\n🔍 检查 nextNodeId 引用完整性...', 'yellow');

  const missingRefs = [];
  const refCounts = {};

  mergedNodes.forEach(node => {
    if (!node.choices) return;
    node.choices.forEach(choice => {
      const nextId = choice.nextNodeId;
      if (!nextId) return;

      refCounts[nextId] = (refCounts[nextId] || 0) + 1;

      if (!allNodeIds.has(nextId)) {
        missingRefs.push({
          fromNode: node.id,
          choiceId: choice.id,
          missingTarget: nextId
        });
      }
    });
  });

  if (missingRefs.length > 0) {
    log(`   ❌ 发现 ${missingRefs.length} 个缺失引用:`, 'red');
    missingRefs.forEach(ref => {
      log(`      ${ref.fromNode} -> ${ref.missingTarget} (choice: ${ref.choiceId})`, 'red');
    });

    // 创建占位节点
    log('\n🔧 创建占位节点...', 'yellow');
    const placeholderIds = new Set(missingRefs.map(r => r.missingTarget));

    placeholderIds.forEach(pid => {
      const placeholder = {
        id: pid,
        chapter: "待补充章节",
        phase: "unknown",
        type: "story",
        title: `【待完善】${pid}`,
        content: "此节点内容待补充。",
        effects: [],
        choices: [
          {
            id: `choice_${pid}_continue`,
            text: "继续",
            effects: [],
            nextNodeId: "node_phase1_start"
          }
        ]
      };
      mergedNodes.push(placeholder);
      allNodeIds.add(pid);
      log(`   ✅ 创建占位节点: ${pid}`, 'green');
    });

    mainData.storyNodes = mergedNodes;
  } else {
    log('   ✅ 所有 nextNodeId 引用完整', 'green');
  }

  // 5. 检查结局节点
  log('\n🔍 检查结局节点...', 'yellow');
  const endingIssues = [];
  mergedNodes.forEach(node => {
    if (node.type === 'ending' && !node.endingId) {
      endingIssues.push(node.id);
    }
  });

  if (endingIssues.length > 0) {
    log(`   ⚠️  ${endingIssues.length} 个结局节点缺少 endingId:`, 'yellow');
    endingIssues.forEach(id => log(`      ${id}`, 'yellow'));
  } else {
    log('   ✅ 所有结局节点都有 endingId', 'green');
  }

  // 6. 检查里程碑节点
  log('\n🔍 检查里程碑节点...', 'yellow');
  const milestoneIssues = [];
  mergedNodes.forEach(node => {
    if (node.type === 'milestone' && !node.milestone) {
      milestoneIssues.push(node.id);
    }
  });

  if (milestoneIssues.length > 0) {
    log(`   ⚠️  ${milestoneIssues.length} 个里程碑节点缺少 milestone:`, 'yellow');
    milestoneIssues.forEach(id => log(`      ${id}`, 'yellow'));
  } else {
    log('   ✅ 所有里程碑节点都有 milestone', 'green');
  }

  // 7. BFS 检测孤立节点
  log('\n🔍 BFS 遍历检测孤立节点...', 'yellow');

  const visited = new Set();
  const queue = ['node_phase1_start'];

  // 添加所有可能的起点（包括各阶段起点和支线起点）
  mergedNodes.forEach(node => {
    if (node.id.includes('_start') || node.id === 'node_phase1_start') {
      if (!visited.has(node.id)) {
        queue.push(node.id);
      }
    }
  });

  while (queue.length > 0) {
    const currentId = queue.shift();
    if (visited.has(currentId)) continue;
    visited.add(currentId);

    const node = mergedNodes.find(n => n.id === currentId);
    if (!node) continue;

    // 处理 autoNextId（自动跳转）
    if (node.autoNextId && !visited.has(node.autoNextId)) {
      queue.push(node.autoNextId);
    }

    // 处理 choices
    if (node.choices) {
      node.choices.forEach(choice => {
        const nextId = choice.nextNodeId;
        if (nextId && !visited.has(nextId)) {
          queue.push(nextId);
        }
      });
    }
  }

  const orphanNodes = mergedNodes.filter(n => !visited.has(n.id));

  if (orphanNodes.length > 0) {
    log(`   ⚠️  发现 ${orphanNodes.length} 个孤立节点（无法从起点到达）:`, 'yellow');
    orphanNodes.forEach(node => log(`      ${node.id} (${node.title || '无标题'})`, 'yellow'));
  } else {
    log('   ✅ 无孤立节点', 'green');
  }

  // 8. 更新 meta
  mainData.meta.version = '4.0.0';
  mainData.meta.lastUpdated = new Date().toISOString().split('T')[0];
  mainData.meta.totalNodes = mergedNodes.length;

  // 9. 保存文件
  log('\n💾 保存合并后的文件...', 'yellow');
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(mainData, null, 2), 'utf-8');
  log(`   ✅ 已保存到: ${OUTPUT_FILE}`, 'green');

  // 10. 输出统计
  log('\n═══════════════════════════════════════════════════════════', 'cyan');
  log('  📊 合并报告', 'cyan');
  log('═══════════════════════════════════════════════════════════', 'cyan');
  log(`  原始节点数: ${existingNodes.length}`, 'green');
  log(`  新增节点数: ${nodesToAdd.length}`, 'green');
  log(`  占位节点数: ${missingRefs.length > 0 ? new Set(missingRefs.map(r => r.missingTarget)).size : 0}`, missingRefs.length > 0 ? 'yellow' : 'green');
  log(`  最终节点数: ${mergedNodes.length}`, 'green');
  log(`  可达节点数: ${visited.size}`, 'green');
  log(`  孤立节点数: ${orphanNodes.length}`, orphanNodes.length > 0 ? 'yellow' : 'green');
  log('═══════════════════════════════════════════════════════════\n', 'cyan');

  // 返回状态
  const success = missingRefs.length === 0 && orphanNodes.length === 0;
  if (success) {
    log('✅ 验证通过！数据完整性良好。', 'green');
  } else {
    log('⚠️  验证完成，但存在问题需要关注。', 'yellow');
  }

  return success;
}

// 执行
try {
  main();
} catch (err) {
  log(`\n❌ 错误: ${err.message}`, 'red');
  console.error(err);
  process.exit(1);
}
