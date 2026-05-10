#!/usr/bin/env node
/**
 * 西王母气运问题诊断脚本
 */

const fs = require('fs');
const path = require('path');

// 加载游戏数据
const dataPath = path.join(__dirname, 'game_data_full_v4.10.json');
const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// 找到西王母
const xiwangmu = gameData.characters.find(c => c.id === 'xiwangmu');
console.log('西王母初始属性:');
console.log(JSON.stringify(xiwangmu.attributes, null, 2));

// 模拟西王母的路径，记录所有气运变化
class SimulatedState {
  constructor(character) {
    this.character = character;
    this.currentNodeId = 'node_phase1_start';
    this.attributes = {};
    this.flags = {};
    this.path = [];
    this.qiyunChanges = [];

    for (const [name, config] of Object.entries(character.attributes)) {
      this.attributes[name] = config.default;
    }
  }

  getAttribute(name) {
    return this.attributes[name] ?? 50;
  }

  modifyAttribute(name, delta) {
    const current = this.getAttribute(name);
    this.attributes[name] = Math.max(0, Math.min(100, current + delta));
    if (name === 'qiyun') {
      this.qiyunChanges.push({
        nodeId: this.currentNodeId,
        delta: delta,
        newValue: this.attributes[name]
      });
    }
  }

  hasRoleTag(tag) {
    return this.character.role_tags && this.character.role_tags.includes(tag);
  }

  checkConditions(conditions) {
    if (!conditions || conditions.length === 0) return true;
    for (const cond of conditions) {
      switch (cond.type) {
        case 'attribute': {
          const attrValue = this.getAttribute(cond.target);
          if (cond.operator === '>=' && attrValue < cond.value) return false;
          if (cond.operator === '<=' && attrValue > cond.value) return false;
          break;
        }
        case 'flag': {
          const flagValue = this.flags[cond.target];
          if (cond.operator === '==' && flagValue !== cond.value) return false;
          break;
        }
        case 'role_tag': {
          if (cond.operator === 'has_tag' && !this.hasRoleTag(cond.target)) return false;
          break;
        }
      }
    }
    return true;
  }

  applyEffects(effects) {
    if (!effects) return;
    for (const effect of effects) {
      if (effect.type === 'attribute_change') {
        this.modifyAttribute(effect.target, effect.value);
      } else if (effect.type === 'set_flag') {
        this.flags[effect.target] = effect.value;
      }
    }
  }
}

const state = new SimulatedState(xiwangmu);
console.log('\n初始气运: ' + state.getAttribute('qiyun'));

let step = 0;
let maxSteps = 100;

while (step < maxSteps) {
  step++;
  const node = gameData.storyNodes.find(n => n.id === state.currentNodeId);
  if (!node) {
    console.log('节点不存在: ' + state.currentNodeId);
    break;
  }

  state.path.push({ id: node.id, title: node.title, phase: node.phase });

  // 应用节点效果
  if (node.effects) {
    state.applyEffects(node.effects);
  }

  // 检查死亡
  if (state.getAttribute('qiyun') <= 0) {
    console.log('\n气运归零！节点: ' + node.id + ' - ' + node.title);
    break;
  }

  // 检查结局
  if (node.type === 'ending') {
    console.log('\n到达结局: ' + node.title);
    break;
  }

  // 自动跳转
  if (node.autoNextId) {
    state.currentNodeId = node.autoNextId;
    continue;
  }

  // 选择选项
  if (node.choices && node.choices.length > 0) {
    const availableChoices = node.choices.filter(c => state.checkConditions(c.conditions));
    if (availableChoices.length === 0) {
      console.log('\n所有选项被过滤: ' + node.id);
      break;
    }
    const choice = availableChoices[0];
    state.applyEffects(choice.effects);
    state.currentNodeId = choice.nextNodeId;
  } else {
    console.log('\n无选项无跳转: ' + node.id);
    break;
  }
}

console.log('\n气运变化记录:');
console.log('初始: ' + xiwangmu.attributes.qiyun.default);
for (const change of state.qiyunChanges) {
  console.log('  ' + change.nodeId + ': -' + Math.abs(change.delta) + ' → ' + change.newValue);
}
console.log('最终: ' + state.getAttribute('qiyun'));

console.log('\n路径节点:');
for (const p of state.path) {
  console.log('  ' + p.id + ' - ' + p.title + ' (phase: ' + p.phase + ')');
}