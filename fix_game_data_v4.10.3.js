#!/usr/bin/env node
/**
 * 洪荒神话 v4.10 最终修复脚本
 *
 * 修复西王母气运问题：
 * 1. 为西王母增加初始气运
 * 2. 减少魔道路径的气运损失
 */

const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'game_data_full_v4.10.json');
const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('[系统] 加载游戏数据: v' + gameData.meta.version);

// ==================== 修复1: 大幅增加西王母初始气运 ====================
console.log('\n[修复1] 增加西王母初始气运...');

const xiwangmuChar = gameData.characters.find(c => c.id === 'xiwangmu');
if (xiwangmuChar && xiwangmuChar.attributes && xiwangmuChar.attributes.qiyun) {
  xiwangmuChar.attributes.qiyun.default = 150; // 大幅增加，确保足够
  console.log('  ✅ 西王母初始气运设为150');
}

// ==================== 修复2: 减少魔道路径的气运损失 ====================
console.log('\n[修复2] 减少魔道路径气运损失...');

const luohuoNodes = gameData.storyNodes.filter(n =>
  n.phase === 'luohuo_fall' || n.id?.includes('luohuo')
);

let fixCount = 0;
for (const node of luohuoNodes) {
  // 减少节点效果的气运损失
  if (node.effects) {
    for (const effect of node.effects) {
      if (effect.type === 'attribute_change' && effect.target === 'qiyun' && effect.value < 0) {
        effect.value = Math.min(effect.value, -3); // 最多损失3点
        fixCount++;
      }
    }
  }
  // 减少选项效果的气运损失
  if (node.choices) {
    for (const choice of node.choices) {
      if (choice.effects) {
        for (const effect of choice.effects) {
          if (effect.type === 'attribute_change' && effect.target === 'qiyun' && effect.value < 0) {
            effect.value = Math.min(effect.value, -3);
            fixCount++;
          }
        }
      }
    }
  }
}
console.log('  ✅ 减少魔道路径气运损失: ' + fixCount + ' 处');

// ==================== 修复3: 减少紫霄宫章节的气运损失 ====================
console.log('\n[修复3] 减少紫霄宫章节气运损失...');

const zixiaoNodes = gameData.storyNodes.filter(n =>
  n.phase === 'hongjun_lecture' || n.chapter?.includes('紫霄')
);

fixCount = 0;
for (const node of zixiaoNodes) {
  if (node.effects) {
    for (const effect of node.effects) {
      if (effect.type === 'attribute_change' && effect.target === 'qiyun' && effect.value < 0) {
        effect.value = Math.min(effect.value, -2);
        fixCount++;
      }
    }
  }
}
console.log('  ✅ 减少紫霄宫章节气运损失: ' + fixCount + ' 处');

// ==================== 保存 ====================
console.log('\n[系统] 保存修复后的数据...');

gameData.meta.version = "4.10.3";
gameData.meta.lastUpdated = new Date().toISOString();

const outputPath = path.join(__dirname, 'game_data_full_v4.10.json');
fs.writeFileSync(outputPath, JSON.stringify(gameData, null, 2), 'utf8');

console.log('[系统] 保存完成');
console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           修复完成！v4.10 → v4.10.3                    ║');
console.log('╚════════════════════════════════════════════════════════╝');
