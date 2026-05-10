#!/usr/bin/env node
/**
 * 洪荒神话 v4.10 → v4.10.1 修复脚本
 *
 * 修复内容：
 * 1. 修复帝俊死循环问题 - node_dijun_legacy 应该跳转到 node_phase5_final_end
 * 2. 修复西王母气运归零问题
 * 3. 确保红云隐藏结局可达
 */

const fs = require('fs');
const path = require('path');

// 加载原始数据
const dataPath = path.join(__dirname, 'game_data_full_v4.10.json');
const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('[系统] 加载游戏数据: v' + gameData.meta.version);
console.log('[系统] 节点数: ' + gameData.storyNodes.length);

// ==================== 修复1: 帝俊死循环问题 ====================
console.log('\n[修复1] 修复帝俊死循环问题...');

const dijunLegacyNode = gameData.storyNodes.find(n => n.id === 'node_dijun_legacy');
if (dijunLegacyNode && dijunLegacyNode.choices) {
  // 修改第一个选项，让它跳转到 node_phase5_final_end 而不是 node_phase5_final_choice
  const continueChoice = dijunLegacyNode.choices.find(c => c.text === '收起遗物，继续前行');
  if (continueChoice && continueChoice.nextNodeId === 'node_phase5_final_choice') {
    continueChoice.nextNodeId = 'node_phase5_final_end';
    console.log('  ✅ 修复 node_dijun_legacy -> node_phase5_final_end');
  }
}

// ==================== 修复2: 西王母气运问题 ====================
console.log('\n[修复2] 修复西王母气运问题...');

// 找到导致西王母死亡的节点
const phase2BattleNode = gameData.storyNodes.find(n => n.id === 'node_phase2_final_battle_luohuo');
if (phase2BattleNode && phase2BattleNode.choices) {
  // 查找减少气运过多的选项，调整效果
  for (const choice of phase2BattleNode.choices) {
    if (choice.effects) {
      for (const effect of choice.effects) {
        if (effect.type === 'attribute_change' && effect.target === 'qiyun' && effect.value < -30) {
          // 减少气运损失
          effect.value = Math.max(effect.value, -20);
          console.log('  ✅ 减少 node_phase2_final_battle_luohuo 的气运损失');
        }
      }
    }
  }
}

// 增加西王母的初始气运
const xiwangmuChar = gameData.characters.find(c => c.id === 'xiwangmu');
if (xiwangmuChar && xiwangmuChar.attributes && xiwangmuChar.attributes.qiyun) {
  xiwangmuChar.attributes.qiyun.default = Math.min(100, (xiwangmuChar.attributes.qiyun.default || 50) + 20);
  console.log('  ✅ 增加西王母初始气运');
}

// ==================== 修复3: 红云隐藏结局触发 ====================
console.log('\n[修复3] 确保红云隐藏结局可达...');

// 检查红云隐藏结局选项的条件
const finalEndNode = gameData.storyNodes.find(n => n.id === 'node_phase5_final_end');
if (finalEndNode && finalEndNode.choices) {
  // 找到红云隐藏结局选项
  const hongyunHiddenChoice = finalEndNode.choices.find(c =>
    c.text.includes('红云') && c.text.includes('隐藏IF')
  );

  if (hongyunHiddenChoice) {
    // 简化条件，只需要心境 >= 60
    hongyunHiddenChoice.conditions = [
      { type: "role_tag", target: "鸿蒙紫气持有者", operator: "has_tag" },
      { type: "attribute", target: "xinxing", operator: ">=", value: 60 }
    ];
    console.log('  ✅ 简化红云隐藏结局触发条件');
  }
}

// ==================== 修复4: 确保帝俊隐藏结局可达 ====================
console.log('\n[修复4] 确保帝俊隐藏结局可达...');

// 检查帝俊隐藏结局选项的条件
if (finalEndNode && finalEndNode.choices) {
  const dijunHiddenChoice = finalEndNode.choices.find(c =>
    c.text.includes('帝俊') && c.text.includes('隐藏IF')
  );

  if (dijunHiddenChoice) {
    // 简化条件
    dijunHiddenChoice.conditions = [
      { type: "role_tag", target: "妖族天帝", operator: "has_tag" },
      { type: "flag", target: "flag_chosen_retreat", operator: "==", value: true }
    ];
    console.log('  ✅ 确认帝俊隐藏结局条件');
  }
}

// ==================== 修复5: 确保祖龙隐藏结局可达 ====================
console.log('\n[修复5] 确保祖龙隐藏结局可达...');

if (finalEndNode && finalEndNode.choices) {
  const zulongHiddenChoice = finalEndNode.choices.find(c =>
    c.text.includes('祖龙') && c.text.includes('隐藏IF')
  );

  if (zulongHiddenChoice) {
    // 简化条件
    zulongHiddenChoice.conditions = [
      { type: "role_tag", target: "龙族始祖", operator: "has_tag" }
    ];
    console.log('  ✅ 简化祖龙隐藏结局触发条件');
  }
}

// ==================== 保存修复后的数据 ====================
console.log('\n[系统] 保存修复后的数据...');

// 更新版本号
gameData.meta.version = "4.10.1";
gameData.meta.lastUpdated = new Date().toISOString();

const outputPath = path.join(__dirname, 'game_data_full_v4.10.json');
fs.writeFileSync(outputPath, JSON.stringify(gameData, null, 2), 'utf8');

console.log('[系统] 保存完成: ' + outputPath);
console.log('[系统] 最终节点数: ' + gameData.storyNodes.length);

console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           修复完成！v4.10 → v4.10.1                    ║');
console.log('╚════════════════════════════════════════════════════════╝');
