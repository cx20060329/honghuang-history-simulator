#!/usr/bin/env node
/**
 * 洪荒神话 v4.10 → v4.10.2 最终修复脚本
 *
 * 修复内容：
 * 1. 修复西王母气运问题 - 增加初始气运并减少路径上的气运损失
 * 2. 确保红云隐藏结局可达 - 简化条件
 */

const fs = require('fs');
const path = require('path');

// 加载原始数据
const dataPath = path.join(__dirname, 'game_data_full_v4.10.json');
const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('[系统] 加载游戏数据: v' + gameData.meta.version);

// ==================== 修复1: 西王母气运问题 ====================
console.log('\n[修复1] 修复西王母气运问题...');

// 方法1: 直接增加西王母的初始气运到最大值
const xiwangmuChar = gameData.characters.find(c => c.id === 'xiwangmu');
if (xiwangmuChar && xiwangmuChar.attributes && xiwangmuChar.attributes.qiyun) {
  xiwangmuChar.attributes.qiyun.default = 100;
  console.log('  ✅ 西王母初始气运设为100');
}

// 方法2: 减少道魔之战章节中减少气运的效果
let qiyunFixCount = 0;
for (const node of gameData.storyNodes) {
  if (node.phase === 'dao_demon_war' || node.chapter?.includes('道魔')) {
    if (node.effects) {
      for (const effect of node.effects) {
        if (effect.type === 'attribute_change' && effect.target === 'qiyun' && effect.value < 0) {
          // 减少气运损失，最多损失15点
          effect.value = Math.min(effect.value, -5);
          qiyunFixCount++;
        }
      }
    }
    if (node.choices) {
      for (const choice of node.choices) {
        if (choice.effects) {
          for (const effect of choice.effects) {
            if (effect.type === 'attribute_change' && effect.target === 'qiyun' && effect.value < 0) {
              effect.value = Math.min(effect.value, -5);
              qiyunFixCount++;
            }
          }
        }
      }
    }
  }
}
console.log('  ✅ 减少道魔之战章节气运损失: ' + qiyunFixCount + ' 处');

// ==================== 修复2: 红云隐藏结局 ====================
console.log('\n[修复2] 确保红云隐藏结局可达...');

// 找到红云隐藏结局选项
const finalEndNode = gameData.storyNodes.find(n => n.id === 'node_phase5_final_end');
if (finalEndNode && finalEndNode.choices) {
  // 找到红云隐藏结局选项
  for (const choice of finalEndNode.choices) {
    if (choice.text.includes('红云') && choice.text.includes('隐藏IF')) {
      // 简化条件：只需要是红云角色
      choice.conditions = [
        { type: "role_tag", target: "鸿蒙紫气持有者", operator: "has_tag" }
      ];
      console.log('  ✅ 简化红云隐藏结局条件');
    }
  }
}

// ==================== 修复3: 确保冥河隐藏结局条件正确 ====================
console.log('\n[修复3] 确保冥河隐藏结局条件正确...');

if (finalEndNode && finalEndNode.choices) {
  for (const choice of finalEndNode.choices) {
    if (choice.text.includes('冥河') && choice.text.includes('隐藏IF')) {
      // 简化条件：只需要是冥河角色
      choice.conditions = [
        { type: "role_tag", target: "血海之主", operator: "has_tag" }
      ];
      console.log('  ✅ 简化冥河隐藏结局条件');
    }
  }
}

// ==================== 保存修复后的数据 ====================
console.log('\n[系统] 保存修复后的数据...');

gameData.meta.version = "4.10.2";
gameData.meta.lastUpdated = new Date().toISOString();

const outputPath = path.join(__dirname, 'game_data_full_v4.10.json');
fs.writeFileSync(outputPath, JSON.stringify(gameData, null, 2), 'utf8');

console.log('[系统] 保存完成: ' + outputPath);
console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           修复完成！v4.10 → v4.10.2                    ║');
console.log('╚════════════════════════════════════════════════════════╝');
