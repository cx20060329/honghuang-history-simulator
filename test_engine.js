#!/usr/bin/env node
/**
 * 游戏引擎单元测试
 * 1. 属性衰减机制测试
 * 2. 求救选项测试
 * 3. Buff 持续回合测试
 */

const { GameState, CONFIG } = require('./game_engine_v4.2.js');

console.log('═══════════════════════════════════════════════════════════');
console.log('  🧪 游戏引擎单元测试');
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

function assertEqual(actual, expected, message) {
  if (actual === expected) {
    console.log(`  ✅ ${message} (期望: ${expected}, 实际: ${actual})`);
    passed++;
  } else {
    console.log(`  ❌ ${message} (期望: ${expected}, 实际: ${actual})`);
    failed++;
  }
}

// ==================== 测试 1: 属性衰减机制 ====================
console.log('📋 测试 1: 属性衰减机制');
console.log('');

const state1 = new GameState();
state1.character = { id: 'test', attributes: {} };
state1.attributes = {
  genjiao: 80,
  qiyun: 70,
  daohang: 60,
  shengwang: 50,
  xinxing: 40
};

// 模拟 5 次 gameLoop 调用
console.log('  模拟 5 次节点访问...');
for (let i = 0; i < 5; i++) {
  state1.incrementNodeCounter();
}

const counter = state1.attritionCounter;
assertEqual(counter, 5, '节点计数器应为 5');

// 应用衰减
const changes = state1.applyAttrition();
console.log(`  衰减变化: ${JSON.stringify(changes)}`);

assertEqual(state1.attributes.qiyun, 69, '气运应从 70 衰减到 69');
assertEqual(state1.attributes.daohang, 59, '道行应从 60 衰减到 59');
assertEqual(state1.attributes.shengwang, 49, '声望应从 50 衰减到 49');
assertEqual(state1.attributes.xinxing, 39, '心性应从 40 衰减到 39');
assertEqual(state1.attributes.genjiao, 80, '根脚不应衰减');

console.log('');

// ==================== 测试 2: 求救选项效果 ====================
console.log('📋 测试 2: 求救选项效果');
console.log('');

const state2 = new GameState();
state2.character = { id: 'test', attributes: {} };
state2.attributes = {
  genjiao: 80,
  qiyun: 30,
  daohang: 60,
  shengwang: 50,
  xinxing: 50
};
state2.relationships = {
  hongjun: 70  // 满足求救条件
};

// 模拟求救效果
const helpEffects = [
  { type: 'attribute_change', target: 'qiyun', value: 20 },
  { type: 'attribute_change', target: 'xinxing', value: -5 },
  { type: 'add_buff', target: 'debuff_karma_shackle', duration: 999 }
];

console.log('  应用求救效果...');
helpEffects.forEach(effect => {
  if (effect.type === 'attribute_change') {
    state2.modifyAttribute(effect.target, effect.value);
  } else if (effect.type === 'add_buff') {
    state2.addBuff(effect.target, effect.duration, {
      name: '因果枷锁',
      description: '求救留下的因果',
      attribute: 'xinxing',
      value: -5,
      isDebuff: true
    });
  }
});

assertEqual(state2.attributes.qiyun, 50, '气运应恢复到 50 (30+20)');
assertEqual(state2.attributes.xinxing, 45, '心性应降低到 45 (50-5)');
assert(state2.buffs.length > 0, '应获得因果枷锁 debuff');
assertEqual(state2.buffs[0].id, 'debuff_karma_shackle', 'debuff ID 应为因果枷锁');

console.log('');

// ==================== 测试 3: Buff 持续回合测试 ====================
console.log('📋 测试 3: Buff 持续回合测试');
console.log('');

const state3 = new GameState();
state3.character = { id: 'test', attributes: {} };
state3.attributes = { genjiao: 80, qiyun: 70, daohang: 60, shengwang: 50, xinxing: 40 };

// 添加 duration=5 的 Buff
state3.addBuff('buff_hongjun_blessing', 5, {
  name: '鸿钧祝福',
  attribute: 'daohang',
  value: 20,
  isDebuff: false
});

console.log('  初始 Buff 状态:');
console.log(`    - buff_hongjun_blessing: duration=${state3.buffs[0].duration}`);

// 模拟 5 轮回合
console.log('  模拟 5 轮回合...');
for (let i = 0; i < 5; i++) {
  state3.tickBuffs();
  console.log(`    第 ${i + 1} 轮后: duration=${state3.buffs.length > 0 ? state3.buffs[0].duration : '已过期'}`);
}

assert(state3.buffs.length === 0, '第 5 轮后 Buff 应过期');

// 测试 duration=6 的 Buff
console.log('');
console.log('  测试 duration=6 的 Buff...');

state3.addBuff('buff_test', 6, {
  name: '测试 Buff',
  attribute: 'qiyun',
  value: 10,
  isDebuff: false
});

for (let i = 0; i < 5; i++) {
  state3.tickBuffs();
}

assert(state3.buffs.length > 0, '第 5 轮后 Buff 应仍存在');
assertEqual(state3.buffs[0].duration, 1, '第 5 轮后 duration 应为 1');

state3.tickBuffs();
assert(state3.buffs.length === 0, '第 6 轮后 Buff 应过期');

console.log('');

// ==================== 测试 4: 属性边界检查 ====================
console.log('📋 测试 4: 属性边界检查');
console.log('');

const state4 = new GameState();
state4.character = { id: 'test', attributes: {} };
state4.attributes = { genjiao: 80, qiyun: 70, daohang: 60, shengwang: 50, xinxing: 40 };

// 测试超过 100
state4.setAttribute('qiyun', 150);
assertEqual(state4.attributes.qiyun, 100, '属性应被限制在 100');

// 测试低于 0
state4.setAttribute('daohang', -50);
assertEqual(state4.attributes.daohang, 0, '属性应被限制在 0');

// 测试 modifyAttribute 边界
state4.setAttribute('shengwang', 95);
state4.modifyAttribute('shengwang', 10);
assertEqual(state4.attributes.shengwang, 100, '修改后属性应被限制在 100');

state4.setAttribute('xinxing', 5);
state4.modifyAttribute('xinxing', -10);
assertEqual(state4.attributes.xinxing, 0, '修改后属性应被限制在 0');

console.log('');

// ==================== 测试总结 ====================
console.log('═══════════════════════════════════════════════════════════');
console.log('  📊 测试结果');
console.log('═══════════════════════════════════════════════════════════');
console.log(`  通过: ${passed}`);
console.log(`  失败: ${failed}`);
console.log('═══════════════════════════════════════════════════════════');

if (failed === 0) {
  console.log('\n✅ 所有测试通过！');
} else {
  console.log('\n❌ 存在失败的测试，请检查。');
  process.exit(1);
}
