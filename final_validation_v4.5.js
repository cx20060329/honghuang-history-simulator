#!/usr/bin/env node
/**
 * v4.5 最终整合验证
 * - 检查所有节点跳转关系
 * - 遍历15个角色路径
 * - 生成路径总结
 */

const fs = require('fs');
const data = JSON.parse(fs.readFileSync('./game_data_full_v4.5.json', 'utf8'));

const log = [];
function addLog(msg) {
  log.push(msg);
  console.log(msg);
}

// ==================== 1. 节点跳转检查 ====================
addLog('═══════════════════════════════════════════════════════════');
addLog('  📋 节点跳转完整性检查');
addLog('═══════════════════════════════════════════════════════════\n');

const nodeIds = new Set(data.storyNodes.map(n => n.id));
const missingRefs = new Set();
const deadEnds = [];

data.storyNodes.forEach(node => {
  // 检查 choices 的 nextNodeId
  if (node.choices) {
    node.choices.forEach(choice => {
      if (choice.nextNodeId && !nodeIds.has(choice.nextNodeId)) {
        missingRefs.add(choice.nextNodeId);
      }
    });
  }
  // 检查 autoNextId
  if (node.autoNextId && !nodeIds.has(node.autoNextId)) {
    missingRefs.add(node.autoNextId);
  }
  // 检查死节点（非结局节点且无跳转）
  if (node.type !== 'ending' && !node.choices && !node.autoNextId) {
    deadEnds.push(node.id);
  }
});

addLog(`  节点总数: ${data.storyNodes.length}`);
addLog(`  缺失引用: ${missingRefs.size === 0 ? '无' : [...missingRefs].join(', ')}`);
addLog(`  死节点: ${deadEnds.length === 0 ? '无' : deadEnds.join(', ')}`);

// ==================== 2. 15个角色路径遍历 ====================
addLog('\n═══════════════════════════════════════════════════════════');
addLog('  🎮 15个角色路径遍历');
addLog('═══════════════════════════════════════════════════════════\n');

const characters = data.characters;

function getNode(nodeId) {
  return data.storyNodes.find(n => n.id === nodeId);
}

function checkCondition(cond, state) {
  switch (cond.type) {
    case 'attribute':
      const attrVal = state.attributes[cond.target] || 50;
      switch (cond.operator) {
        case '>=': return attrVal >= cond.value;
        case '<=': return attrVal <= cond.value;
        case '>': return attrVal > cond.value;
        case '<': return attrVal < cond.value;
        default: return true;
      }
    case 'flag':
      return state.flags[cond.target] === cond.value;
    case 'character':
      return cond.target === state.characterId;
    case 'relationship':
      const relVal = state.relationships[cond.target] || 0;
      switch (cond.operator) {
        case '>=': return relVal >= cond.value;
        default: return true;
      }
    default:
      return true;
  }
}

function getAvailableChoices(node, state) {
  if (!node.choices) return [];
  return node.choices.filter(choice => {
    if (!choice.conditions) return true;
    return choice.conditions.every(cond => checkCondition(cond, state));
  });
}

function applyEffects(effects, state) {
  if (!effects) return;
  effects.forEach(effect => {
    switch (effect.type) {
      case 'attribute_change':
        state.attributes[effect.target] = Math.max(0, Math.min(100, (state.attributes[effect.target] || 50) + effect.value));
        break;
      case 'set_flag':
        state.flags[effect.target] = effect.value;
        break;
      case 'relationship_change':
        state.relationships[effect.target] = (state.relationships[effect.target] || 0) + effect.value;
        break;
      case 'addAchievement':
        if (!state.achievements.includes(effect.target)) {
          state.achievements.push(effect.target);
        }
        break;
    }
  });
}

const pathResults = [];

characters.forEach(char => {
  const state = {
    characterId: char.id,
    attributes: {},
    relationships: {},
    flags: {},
    achievements: []
  };

  // 初始化属性
  if (char.attributes) {
    Object.entries(char.attributes).forEach(([name, config]) => {
      state.attributes[name] = config.default;
    });
  }

  // 初始化关系
  if (char.startingRelationships) {
    char.startingRelationships.forEach(rel => {
      state.relationships[rel.characterId] = rel.value;
    });
  }

  let currentNodeId = 'node_phase1_start';
  const visitedNodes = [];
  let steps = 0;
  const maxSteps = 100;
  let ending = null;

  while (steps < maxSteps && currentNodeId) {
    steps++;
    const node = getNode(currentNodeId);
    if (!node) {
      addLog(`  [错误] ${char.name}: 找不到节点 ${currentNodeId}`);
      break;
    }

    visitedNodes.push(node.id);

    // 应用节点效果
    if (node.effects) {
      applyEffects(node.effects, state);
    }

    // 检查是否到达结局
    if (node.type === 'ending') {
      ending = node;
      // 应用结局效果
      if (node.effects) {
        applyEffects(node.effects, state);
      }
      break;
    }

    // 自动跳转
    if (node.autoNextId) {
      currentNodeId = node.autoNextId;
      continue;
    }

    // 选择选项
    const choices = getAvailableChoices(node, state);
    if (choices.length === 0) {
      addLog(`  [警告] ${char.name}: 无可用选项 at ${node.id}`);
      break;
    }

    const choice = choices[0];
    if (choice.effects) {
      applyEffects(choice.effects, state);
    }
    currentNodeId = choice.nextNodeId;
  }

  const isHidden = ending && (
    ending.id.includes('seclusion') || ending.id.includes('wandering') ||
    ending.id.includes('void') || ending.id.includes('transcend') ||
    ending.id.includes('cycle') || ending.id.includes('wanderer') ||
    ending.id.includes('revenge') || ending.id.includes('mortal') ||
    ending.id.includes('living') || ending.id.includes('empire') ||
    ending.id.includes('eternal') || ending.id.includes('omen') ||
    ending.id.includes('forgiveness') || ending.id.includes('isolation')
  );

  pathResults.push({
    name: char.name,
    id: char.id,
    nodes: visitedNodes.length,
    endingId: ending?.id || '无',
    endingTitle: ending?.title || '无',
    isHidden: isHidden,
    achievements: state.achievements
  });

  addLog(`  ${char.name}: ${visitedNodes.length}节点 → ${ending?.title || '未到达结局'} ${isHidden ? '(隐藏)' : '(正史)'}`);
});

// ==================== 3. 路径总结表 ====================
addLog('\n═══════════════════════════════════════════════════════════');
addLog('  📊 15条角色路径总结');
addLog('═══════════════════════════════════════════════════════════\n');

addLog('| 角色 | 节点数 | 结局 | 类型 | 成就数 |');
addLog('|------|--------|------|------|--------|');
pathResults.forEach(r => {
  addLog(`| ${r.name} | ${r.nodes} | ${r.endingTitle.substring(0, 8)} | ${r.isHidden ? '隐藏' : '正史'} | ${r.achievements.length} |`);
});

// ==================== 4. 统计信息 ====================
addLog('\n═══════════════════════════════════════════════════════════');
addLog('  📈 项目统计');
addLog('═══════════════════════════════════════════════════════════\n');

const endings = data.storyNodes.filter(n => n.type === 'ending');
const hiddenEndings = endings.filter(e =>
  e.id.includes('seclusion') || e.id.includes('wandering') ||
  e.id.includes('void') || e.id.includes('transcend') ||
  e.id.includes('cycle') || e.id.includes('wanderer') ||
  e.id.includes('revenge') || e.id.includes('mortal') ||
  e.id.includes('living') || e.id.includes('empire') ||
  e.id.includes('eternal') || e.id.includes('omen') ||
  e.id.includes('forgiveness') || e.id.includes('isolation')
);

addLog(`  版本: v4.5`);
addLog(`  总节点数: ${data.storyNodes.length}`);
addLog(`  总结局数: ${endings.length}`);
addLog(`  正史结局: ${endings.length - hiddenEndings.length}`);
addLog(`  隐藏结局: ${hiddenEndings.length}`);
addLog(`  总成就数: ${data.achievements.length}`);
addLog(`  可玩角色: ${characters.length}`);

const reachedEnding = pathResults.filter(r => r.endingId !== '无').length;
addLog(`\n  路径可达性: ${reachedEnding}/15 角色可到达结局`);

// 保存日志
fs.writeFileSync('./v4.5_final_validation.txt', log.join('\n'), 'utf8');
console.log('\n✅ 验证日志已保存到 v4.5_final_validation.txt');
