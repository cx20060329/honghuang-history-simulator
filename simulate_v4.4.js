#!/usr/bin/env node
/**
 * v4.4 三条路线完整模拟
 */

const fs = require('fs');
const data = JSON.parse(fs.readFileSync('./game_data_full_v4.4.json', 'utf8'));

const log = [];
function addLog(msg) {
  log.push(msg);
  console.log(msg);
}

// 游戏状态
class GameState {
  constructor() {
    this.character = { id: 'test', name: '测试角色' };
    this.currentNodeId = null;
    this.attributes = { genjiao: 80, qiyun: 70, daohang: 70, shengwang: 60, xinxing: 60 };
    this.relationships = {};
    this.flags = {};
    this.history = [];
    this.buffs = [];
  }

  getAttribute(name) {
    return Math.max(0, Math.min(100, this.attributes[name] || 50));
  }

  setAttribute(name, value) {
    this.attributes[name] = Math.max(0, Math.min(100, value));
  }

  modifyAttribute(name, delta) {
    this.setAttribute(name, this.getAttribute(name) + delta);
  }

  getRelationship(id) {
    return this.relationships[id] || 0;
  }

  modifyRelationship(id, delta) {
    this.relationships[id] = Math.max(-100, Math.min(100, this.getRelationship(id) + delta));
  }

  setFlag(name, value) {
    this.flags[name] = value;
  }

  getFlag(name) {
    return this.flags[name];
  }
}

function getNode(nodeId) {
  return data.storyNodes.find(n => n.id === nodeId);
}

function checkCondition(state, cond) {
  switch (cond.type) {
    case 'attribute':
      const attrVal = state.getAttribute(cond.target);
      switch (cond.operator) {
        case '>=': return attrVal >= cond.value;
        case '<=': return attrVal <= cond.value;
        case '>': return attrVal > cond.value;
        case '<': return attrVal < cond.value;
        default: return false;
      }
    case 'flag':
      return state.getFlag(cond.target) === cond.value;
    case 'relationship':
      const relVal = state.getRelationship(cond.target);
      switch (cond.operator) {
        case '>=': return relVal >= cond.value;
        default: return false;
      }
    default:
      return true;
  }
}

function getAvailableChoices(state, node) {
  if (!node?.choices) return [];
  return node.choices.filter(choice => {
    if (!choice.conditions) return true;
    return choice.conditions.every(cond => checkCondition(state, cond));
  });
}

function applyEffects(state, effects) {
  if (!effects) return;
  for (const effect of effects) {
    switch (effect.type) {
      case 'attribute_change':
        state.modifyAttribute(effect.target, effect.value);
        break;
      case 'relationship_change':
        state.modifyRelationship(effect.target, effect.value);
        break;
      case 'set_flag':
        state.setFlag(effect.target, effect.value);
        break;
    }
  }
}

function simulateRoute(routeName, startingFlags, targetNodes) {
  addLog('');
  addLog('═══════════════════════════════════════════════════════════');
  addLog(`  🎮 路线模拟: ${routeName}`);
  addLog('═══════════════════════════════════════════════════════════');

  const state = new GameState();

  // 设置初始标记
  for (const [key, value] of Object.entries(startingFlags)) {
    state.setFlag(key, value);
  }

  // 从 node_phase2_choice 开始
  state.currentNodeId = 'node_phase2_choice';

  let step = 0;
  const maxSteps = 30;
  const visitedNodes = [];
  let reachedEnding = false;
  let endingName = '';

  while (step < maxSteps && !reachedEnding) {
    step++;
    const node = getNode(state.currentNodeId);

    if (!node) {
      addLog(`  [错误] 找不到节点: ${state.currentNodeId}`);
      break;
    }

    visitedNodes.push(node.id);
    addLog(`  [步骤${step}] ${node.id} - ${node.title}`);

    // 检查是否到达结局
    if (node.type === 'ending') {
      reachedEnding = true;
      endingName = node.title;
      addLog(`  🏆 到达结局: ${endingName}`);
      break;
    }

    // 应用效果
    if (node.effects) {
      applyEffects(state, node.effects);
    }

    // 自动跳转
    if (node.autoNextId) {
      state.currentNodeId = node.autoNextId;
      continue;
    }

    // 选择选项
    const choices = getAvailableChoices(state, node);
    if (choices.length === 0) {
      addLog(`  [警告] 无可用选项`);
      break;
    }

    // 选择第一个可用选项（模拟默认选择）
    const choice = choices[0];
    addLog(`    选择: ${choice.text.substring(0, 30)}...`);

    // 应用选项效果
    if (choice.effects) {
      applyEffects(state, choice.effects);
    }

    state.currentNodeId = choice.nextNodeId;
  }

  // 检查是否触发了目标节点
  addLog('');
  addLog('  【触发检查】');
  for (const targetId of targetNodes) {
    const triggered = visitedNodes.includes(targetId);
    addLog(`    ${triggered ? '✅' : '❌'} ${targetId}`);
  }

  // 检查历史大事件
  addLog('');
  addLog('  【历史大事件】');
  const luohuoFall = visitedNodes.includes('node_phase2_luohuo_fall');
  addLog(`    ${luohuoFall ? '✅' : '❌'} 罗睺陨落`);

  // 最终属性
  addLog('');
  addLog('  【最终属性】');
  addLog(`    气运: ${state.getAttribute('qiyun')}`);
  addLog(`    道行: ${state.getAttribute('daohang')}`);
  addLog(`    声望: ${state.getAttribute('shengwang')}`);
  addLog(`    心性: ${state.getAttribute('xinxing')}`);

  return { visitedNodes, reachedEnding, endingName };
}

// ==================== 路线一：帮助罗睺 ====================
simulateRoute(
  '帮助罗睺',
  { flag_helped_luohuo: true },
  ['node_phase2_choice_luohuo_ally', 'ending_magic_path']
);

// ==================== 路线二：加入妖族 ====================
simulateRoute(
  '加入妖族',
  { flag_joined_yao: true },
  ['node_phase5_yao_final_choice', 'ending_yao_thief']
);

// ==================== 路线三：加入巫族 ====================
simulateRoute(
  '加入巫族',
  { flag_joined_wu: true },
  ['node_phase5_wu_final_choice', 'ending_wu_guardian']
);

// 保存日志
fs.writeFileSync('./v4.4_simulation_log.txt', log.join('\n'), 'utf8');
console.log('');
console.log('✅ 模拟日志已保存到 v4.4_simulation_log.txt');
