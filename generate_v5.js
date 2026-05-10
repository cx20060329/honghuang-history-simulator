#!/usr/bin/env node
/**
 * 生成 index_v5.html
 */

const fs = require('fs');
const path = require('path');

// 读取数据
const gameData = JSON.parse(fs.readFileSync('./game_data_full_v4.5.json', 'utf-8'));

console.log('═══════════════════════════════════════════════════════════');
console.log('  🌐 生成网页版游戏 v5');
console.log('═══════════════════════════════════════════════════════════\n');

console.log('📊 数据统计:');
console.log(`  - 节点数: ${gameData.storyNodes.length}`);
console.log(`  - 角色数: ${gameData.characters.length}`);
console.log(`  - 成就数: ${gameData.achievements.length}`);
console.log('');

// 读取旧HTML作为模板
let html = fs.readFileSync('./index_v4.html', 'utf8');

// 替换游戏数据
const dataStart = html.indexOf('const gameData = ');
const dataEnd = html.indexOf('};', dataStart) + 2;
const newDataStr = `const gameData = ${JSON.stringify(gameData, null, 0)}`;

html = html.substring(0, dataStart) + newDataStr + html.substring(dataEnd);

// 更新标题
html = html.replace(/<title>.*<\/title>/, '<title>洪荒：量劫之路 v4.5</title>');

// 保存
fs.writeFileSync('./index_v5.html', html, 'utf8');

console.log('✅ index_v5.html 已生成');
