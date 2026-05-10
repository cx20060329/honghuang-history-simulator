#!/usr/bin/env node
/**
 * 洪荒神话 v4.8 - 15角色全量自动化模拟验证脚本
 *
 * 功能：
 * 1. 依次为每个角色从 node_phase1_start 出发
 * 2. 按照第一个有效选项（或 autoNextId）自动走完一条完整路径
 * 3. 检测路径中的问题（选项全部被过滤、死循环等）
 * 4. 输出验证报告
 */

const fs = require('fs');
const path = require('path');

// ==================== 游戏状态模拟 ====================
class SimulatedState {
  constructor(character) {
    this.character = character;
    this.currentNodeId = 'node_phase1_start';
    this.attributes = {};
    this.items = [];
    this.relationships = {};
    this.flags = {};
    this.history = [];
    this.buffs = [];
    this.gameComplete = false;
    this.isDead = false;

    // 初始化属性
    for (const [name, config] of Object.entries(character.attributes)) {
      this.attributes[name] = config.default;
    }

    // 初始化物品
    if (character.startingItems) {
      this.items = [...character.startingItems];
    }

    // 初始化关系
    if (character.startingRelationships) {
      for (const rel of character.startingRelationships) {
        this.relationships[rel.characterId] = rel.value;
      }
    }
  }

  getAttribute(name) {
    return this.attributes[name] ?? 50;
  }

  modifyAttribute(name, delta) {
    const current = this.getAttribute(name);
    this.attributes[name] = Math.max(0, Math.min(100, current + delta));
  }

  hasItem(itemId) {
    return this.items.includes(itemId);
  }

  addItem(itemId) {
    if (!this.items.includes(itemId)) {
      this.items.push(itemId);
    }
  }

  removeItem(itemId) {
    const index = this.items.indexOf(itemId);
    if (index > -1) {
      this.items.splice(index, 1);
    }
  }

  getRelationship(characterId) {
    return this.relationships[characterId] || 0;
  }

  modifyRelationship(characterId, delta) {
    const current = this.getRelationship(characterId);
    this.relationships[characterId] = Math.max(-100, Math.min(100, current + delta));
  }

  getFlag(name) {
    return this.flags[name];
  }

  setFlag(name, value) {
    this.flags[name] = value;
  }

  hasFlag(name) {
    return this.flags.hasOwnProperty(name);
  }

  hasRoleTag(tag) {
    return this.character.role_tags && this.character.role_tags.includes(tag);
  }

  checkDeath() {
    const qiyun = this.getAttribute('qiyun');
    const daohang = this.getAttribute('daohang');
    if (qiyun <= 0 || daohang <= 0) {
      this.isDead = true;
      return true;
    }
    return false;
  }
}

// ==================== 条件检查 ====================
function checkConditions(conditions, state) {
  if (!conditions || conditions.length === 0) {
    return true;
  }

  for (const cond of conditions) {
    switch (cond.type) {
      case 'attribute': {
        const attrValue = state.getAttribute(cond.target);
        if (!compare(attrValue, cond.operator, cond.value)) {
          return false;
        }
        break;
      }

      case 'item': {
        const hasItem = state.hasItem(cond.target);
        if (cond.operator === 'has' && !hasItem) return false;
        if (cond.operator === 'not_has' && hasItem) return false;
        break;
      }

      case 'relationship': {
        const relValue = state.getRelationship(cond.target);
        if (!compare(relValue, cond.operator, cond.value)) {
          return false;
        }
        break;
      }

      case 'flag': {
        const flagValue = state.getFlag(cond.target);
        if (!compare(flagValue, cond.operator, cond.value)) {
          return false;
        }
        break;
      }

      case 'character': {
        if (cond.target !== state.character.id) {
          return false;
        }
        break;
      }

      case 'role_tag': {
        const hasTag = state.hasRoleTag(cond.target);
        if (cond.operator === 'has_tag' && !hasTag) return false;
        if (cond.operator === 'has_not_tag' && hasTag) return false;
        break;
      }

      default:
        // 未知条件类型，记录警告但不阻塞
        console.log(`  [警告] 未知条件类型: ${cond.type}`);
    }
  }

  return true;
}

function compare(a, op, b) {
  switch (op) {
    case '>=': return a >= b;
    case '<=': return a <= b;
    case '==': return a == b;
    case '!=': return a != b;
    case '>': return a > b;
    case '<': return a < b;
    case 'has': return !!a;
    case 'not_has': return !a;
    case 'has_tag': return !!a;
    case 'has_not_tag': return !a;
    default: return false;
  }
}

// ==================== 效果应用 ====================
function applyEffects(effects, state) {
  if (!effects) return;

  for (const effect of effects) {
    switch (effect.type) {
      case 'attribute_change':
        state.modifyAttribute(effect.target, effect.value);
        break;

      case 'add_item':
        state.addItem(effect.target);
        break;

      case 'remove_item':
        state.removeItem(effect.target);
        break;

      case 'relationship_change':
        state.modifyRelationship(effect.target, effect.value);
        break;

      case 'set_flag':
        state.setFlag(effect.target, effect.value);
        break;

      // 其他效果类型可以忽略（不影响路径）
    }
  }
}

// ==================== 主验证逻辑 ====================
function runSimulation(gameData, character) {
  const state = new SimulatedState(character);
  const visited = new Set();
  const path = [];
  const filteredNodes = [];
  let maxSteps = 500; // 防止无限循环
  let step = 0;

  while (!state.gameComplete && !state.isDead && step < maxSteps) {
    step++;

    // 查找当前节点
    const node = gameData.storyNodes.find(n => n.id === state.currentNodeId);
    if (!node) {
      return {
        success: false,
        error: `节点不存在: ${state.currentNodeId}`,
        path,
        filteredNodes
      };
    }

    // 记录路径
    path.push({
      nodeId: node.id,
      title: node.title,
      phase: node.phase,
      chapter: node.chapter
    });

    // 检测循环
    if (visited.has(node.id)) {
      // 允许某些节点的重访（如修炼节点）
      const visitCount = path.filter(p => p.nodeId === node.id).length;
      if (visitCount > 3) {
        return {
          success: false,
          error: `检测到死循环: 节点 ${node.id} 被访问超过3次`,
          path,
          filteredNodes
        };
      }
    }
    visited.add(node.id);

    // 应用节点效果
    if (node.effects) {
      applyEffects(node.effects, state);
    }

    // 检查死亡
    if (state.checkDeath()) {
      return {
        success: false,
        error: `角色死亡: 气运=${state.getAttribute('qiyun')}, 道行=${state.getAttribute('daohang')}`,
        path,
        filteredNodes
      };
    }

    // 检查是否为结局节点
    if (node.type === 'ending') {
      state.gameComplete = true;
      return {
        success: true,
        endingId: node.endingId || node.id,
        endingTitle: node.title,
        isHiddenEnding: node.isHiddenEnding || false,
        path,
        filteredNodes
      };
    }

    // 处理自动跳转
    if (node.autoNextId) {
      state.currentNodeId = node.autoNextId;
      continue;
    }

    // 处理选项
    if (node.choices && node.choices.length > 0) {
      // 过滤可用选项
      const availableChoices = node.choices.filter(choice => {
        return checkConditions(choice.conditions, state);
      });

      if (availableChoices.length === 0) {
        // 记录所有选项被过滤的情况
        filteredNodes.push({
          nodeId: node.id,
          nodeTitle: node.title,
          characterId: character.id,
          characterName: character.name,
          allChoices: node.choices.map(c => ({
            text: c.text,
            conditions: c.conditions
          }))
        });

        return {
          success: false,
          error: `所有选项被过滤: 节点 ${node.id}`,
          path,
          filteredNodes
        };
      }

      // 选择第一个有效选项
      const choice = availableChoices[0];

      // 应用选项效果
      if (choice.effects) {
        applyEffects(choice.effects, state);
      }

      // 检查死亡
      if (state.checkDeath()) {
        return {
          success: false,
          error: `选择后死亡: 气运=${state.getAttribute('qiyun')}, 道行=${state.getAttribute('daohang')}`,
          path,
          filteredNodes
        };
      }

      // 跳转到下一节点
      state.currentNodeId = choice.nextNodeId;
    } else {
      // 无选项且无自动跳转
      return {
        success: false,
        error: `节点无选项且无自动跳转: ${node.id}`,
        path,
        filteredNodes
      };
    }
  }

  if (step >= maxSteps) {
    return {
      success: false,
      error: `超过最大步数限制 (${maxSteps})`,
      path,
      filteredNodes
    };
  }

  return {
    success: false,
    error: '未知错误',
    path,
    filteredNodes
  };
}

// ==================== 分析路径 ====================
function analyzePath(path) {
  const phases = {
    phase1: path.filter(p => p.phase === 'dragon_phoenix_war' || p.chapter?.includes('龙汉') || p.chapter?.includes('初劫')),
    phase2: path.filter(p => p.phase === 'dao_demon_war' || p.chapter?.includes('道魔')),
    phase3: path.filter(p => p.phase === 'hongjun_lecture' || p.chapter?.includes('紫霄') || p.chapter?.includes('讲道')),
    phase4: path.filter(p => p.phase === 'wu_yao_rise' || p.chapter?.includes('巫妖崛起')),
    phase5: path.filter(p => p.phase === 'wu_yao_final' || p.chapter?.includes('巫妖决战') || p.chapter?.includes('终战'))
  };

  return {
    totalNodes: path.length,
    visitedZixiao: phases.phase3.length > 0,
    visitedWuyaoBattle: phases.phase4.length > 0 || phases.phase5.length > 0,
    phaseBreakdown: {
      '龙汉初劫': phases.phase1.length,
      '道魔之战': phases.phase2.length,
      '紫霄宫讲道': phases.phase3.length,
      '巫妖崛起': phases.phase4.length,
      '巫妖决战': phases.phase5.length
    }
  };
}

// ==================== 主程序 ====================
async function main() {
  console.log('╔════════════════════════════════════════════════════════╗');
  console.log('║     洪荒神话 v4.8 - 15角色全量自动化模拟验证          ║');
  console.log('╚════════════════════════════════════════════════════════╝');
  console.log('');

  // 加载游戏数据
  const dataPath = path.join(__dirname, 'game_data_full_v4.8_fixed.json');
  const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

  console.log(`[系统] 已加载游戏数据: ${gameData.storyNodes.length} 个节点, ${gameData.characters.length} 个角色`);
  console.log('');

  const results = [];
  const allFilteredNodes = [];

  // 遍历所有角色
  for (const character of gameData.characters) {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`[验证] 角色: ${character.name} (${character.id})`);
    console.log(`  角色标签: ${character.role_tags ? character.role_tags.join(', ') : '无'}`);
    console.log('');

    const result = runSimulation(gameData, character);
    const analysis = analyzePath(result.path);

    results.push({
      character,
      result,
      analysis
    });

    // 收集所有被过滤的节点
    allFilteredNodes.push(...result.filteredNodes);

    // 输出结果
    if (result.success) {
      console.log(`  ✅ 成功到达结局`);
      console.log(`  结局ID: ${result.endingId}`);
      console.log(`  结局标题: ${result.endingTitle}`);
      console.log(`  结局类型: ${result.isHiddenEnding ? '隐藏结局' : '正史结局'}`);
      console.log(`  经过的总节点数: ${analysis.totalNodes}`);
      console.log(`  经过紫霄宫章节: ${analysis.visitedZixiao ? '是' : '否'}`);
      console.log(`  经过巫妖对战章节: ${analysis.visitedWuyaoBattle ? '是' : '否'}`);
      console.log(`  章节分布:`);
      for (const [phase, count] of Object.entries(analysis.phaseBreakdown)) {
        console.log(`    - ${phase}: ${count} 个节点`);
      }
    } else {
      console.log(`  ❌ 验证失败`);
      console.log(`  错误: ${result.error}`);
      console.log(`  经过的节点数: ${analysis.totalNodes}`);
      if (result.path.length > 0) {
        console.log(`  最后访问节点: ${result.path[result.path.length - 1].nodeId}`);
      }
    }
  }

  // 汇总统计
  console.log('\n' + '='.repeat(60));
  console.log('【汇总报告】');
  console.log('='.repeat(60));

  const successCount = results.filter(r => r.result.success).length;
  const failCount = results.length - successCount;

  console.log(`\n总角色数: ${results.length}`);
  console.log(`成功到达结局: ${successCount}`);
  console.log(`验证失败: ${failCount}`);
  console.log(`通过率: ${(successCount / results.length * 100).toFixed(1)}%`);

  // 失败详情
  if (failCount > 0) {
    console.log('\n【失败角色详情】');
    for (const r of results.filter(r => !r.result.success)) {
      console.log(`\n  ${r.character.name} (${r.character.id}):`);
      console.log(`    错误: ${r.result.error}`);
      if (r.result.filteredNodes.length > 0) {
        console.log(`    被过滤节点:`);
        for (const fn of r.result.filteredNodes) {
          console.log(`      - ${fn.nodeId}: ${fn.nodeTitle}`);
        }
      }
    }
  }

  // 被过滤节点汇总
  if (allFilteredNodes.length > 0) {
    console.log('\n【选项全部被过滤的节点】');
    for (const fn of allFilteredNodes) {
      console.log(`\n  节点: ${fn.nodeId} - ${fn.nodeTitle}`);
      console.log(`  角色: ${fn.characterName} (${fn.characterId})`);
      console.log(`  所有选项条件:`);
      for (const choice of fn.allChoices) {
        console.log(`    - "${choice.text}"`);
        if (choice.conditions) {
          for (const cond of choice.conditions) {
            console.log(`      条件: ${JSON.stringify(cond)}`);
          }
        }
      }
    }
  }

  // 生成 Markdown 报告
  const reportPath = path.join(__dirname, 'validation_report_v4.8.md');
  let report = `# 洪荒神话 v4.8 验证报告

**验证时间**: ${new Date().toISOString()}
**游戏版本**: ${gameData.meta.version}
**总节点数**: ${gameData.storyNodes.length}
**总角色数**: ${gameData.characters.length}

## 汇总统计

| 指标 | 数值 |
|------|------|
| 总角色数 | ${results.length} |
| 成功到达结局 | ${successCount} |
| 验证失败 | ${failCount} |
| 通过率 | ${(successCount / results.length * 100).toFixed(1)}% |

## 各角色验证结果

| 角色 | 状态 | 结局 | 节点数 | 紫霄宫 | 巫妖对战 | 结局类型 |
|------|------|------|--------|--------|----------|----------|
`;

  for (const r of results) {
    const status = r.result.success ? '✅' : '❌';
    const ending = r.result.success ? r.result.endingTitle : r.result.error.substring(0, 30);
    const zixiao = r.analysis.visitedZixiao ? '✅' : '❌';
    const wuyao = r.analysis.visitedWuyaoBattle ? '✅' : '❌';
    const endingType = r.result.success ? (r.result.isHiddenEnding ? '隐藏' : '正史') : '-';
    report += `| ${r.character.name} | ${status} | ${ending} | ${r.analysis.totalNodes} | ${zixiao} | ${wuyao} | ${endingType} |\n`;
  }

  // 章节分布详情
  report += `\n## 章节分布详情\n\n`;
  for (const r of results) {
    if (r.result.success) {
      report += `### ${r.character.name}\n\n`;
      report += `| 章节 | 节点数 |\n|------|--------|\n`;
      for (const [phase, count] of Object.entries(r.analysis.phaseBreakdown)) {
        report += `| ${phase} | ${count} |\n`;
      }
      report += `\n`;
    }
  }

  // 失败详情
  if (failCount > 0) {
    report += `## 失败角色详情\n\n`;
    for (const r of results.filter(r => !r.result.success)) {
      report += `### ${r.character.name} (${r.character.id})\n\n`;
      report += `**错误**: ${r.result.error}\n\n`;
      if (r.result.path.length > 0) {
        report += `**路径**:\n`;
        for (const p of r.result.path.slice(-10)) {
          report += `- ${p.nodeId}: ${p.title}\n`;
        }
      }
      report += `\n`;
    }
  }

  // 被过滤节点详情
  if (allFilteredNodes.length > 0) {
    report += `## 选项全部被过滤的节点\n\n`;
    for (const fn of allFilteredNodes) {
      report += `### ${fn.nodeId} - ${fn.nodeTitle}\n\n`;
      report += `**角色**: ${fn.characterName} (${fn.characterId})\n\n`;
      report += `**选项条件**:\n`;
      for (const choice of fn.allChoices) {
        report += `- "${choice.text}"\n`;
        if (choice.conditions) {
          for (const cond of choice.conditions) {
            report += `  - ${JSON.stringify(cond)}\n`;
          }
        }
      }
      report += `\n`;
    }
  }

  fs.writeFileSync(reportPath, report, 'utf8');
  console.log(`\n[系统] 验证报告已保存: ${reportPath}`);

  // 返回失败数量用于后续处理
  return failCount;
}

// 运行
main().then(failCount => {
  process.exit(failCount > 0 ? 1 : 0);
}).catch(err => {
  console.error('[错误]', err);
  process.exit(1);
});
