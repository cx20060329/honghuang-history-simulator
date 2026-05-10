#!/usr/bin/env node
/**
 * 洪荒神话 v4.10 → v4.10.5 罗睺合作条件修复脚本
 *
 * 修复内容：
 * 1. 帮助罗睺的选项必须排除慈悲角色
 * 2. 条件：心性 <= 40 且不持有"慈悲立场"、"未来圣人"、"清静无为"等role_tags
 */

const fs = require('fs');
const path = require('path');

// 加载数据
const dataPath = path.join(__dirname, 'game_data_full_v4.10.json');
const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('[系统] 加载游戏数据: v' + gameData.meta.version);
console.log('[系统] 节点数: ' + gameData.storyNodes.length);

let fixCount = 0;

// 遍历所有节点
for (const node of gameData.storyNodes) {
  if (!node.choices) continue;

  for (const choice of node.choices) {
    // 检查是否是帮助罗睺的选项
    const isLuohuoHelpChoice =
      choice.id?.includes('luohuo_help') ||
      choice.id?.includes('intervention_help_luohuo') ||
      choice.text?.includes('协助罗睺') ||
      choice.text?.includes('帮助罗睺');

    if (isLuohuoHelpChoice) {
      console.log(`\n[修复] 节点 ${node.id} - 选项: ${choice.text}`);

      // 设置新的条件：心性 <= 40 且不持有慈悲相关标签
      choice.conditions = [
        {
          "type": "attribute",
          "target": "xinxing",
          "operator": "<=",
          "value": 40
        },
        {
          "type": "role_tag",
          "target": "慈悲立场",
          "operator": "has_not_tag"
        },
        {
          "type": "role_tag",
          "target": "未来圣人",
          "operator": "has_not_tag"
        },
        {
          "type": "role_tag",
          "target": "清静无为",
          "operator": "has_not_tag"
        }
      ];

      // 更新选项文本，增加"你感觉这就是你的道"
      if (!choice.text.includes('你感觉这就是你的道')) {
        choice.text = choice.text + '（你感觉这就是你的道）';
      }

      console.log('  ✅ 已修复条件');
      fixCount++;
    }
  }
}

// 更新版本号
gameData.meta.version = "4.10.5";
gameData.meta.lastUpdated = new Date().toISOString();

// 保存
const outputPath = path.join(__dirname, 'game_data_full_v4.10.5.json');
fs.writeFileSync(outputPath, JSON.stringify(gameData, null, 2), 'utf8');

console.log(`\n[系统] 共修复 ${fixCount} 处罗睺合作选项`);
console.log('[系统] 保存完成: ' + outputPath);
console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           修复完成！v4.10 → v4.10.5                    ║');
console.log('╚════════════════════════════════════════════════════════╝');
