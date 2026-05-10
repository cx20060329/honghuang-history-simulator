#!/usr/bin/env node
/**
 * 更新 index_final.html 中的 GAME_DATA 为 v4.14.0
 */

const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, 'index_final.html');
const dataPath = path.join(__dirname, 'game_data_full_v4.14.0.json');

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║           更新 index_final.html 游戏数据              ║');
console.log('╚════════════════════════════════════════════════════════╝');

// 读取游戏数据
const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
console.log('[系统] 游戏数据版本:', gameData.meta.version);
console.log('[系统] 节点数:', gameData.storyNodes.length);
console.log('[系统] 角色数:', gameData.characters.length);

// 读取HTML
let html = fs.readFileSync(htmlPath, 'utf8');

// 找到 GAME_DATA 的位置并替换
const startMarker = '    const GAME_DATA = {';
const endMarker = '    };';

const startIndex = html.indexOf(startMarker);
if (startIndex === -1) {
  console.error('[错误] 未找到 GAME_DATA 起始位置');
  process.exit(1);
}

// 找到对应的结束位置
let braceCount = 0;
let endIndex = startIndex;
let foundStart = false;

for (let i = startIndex; i < html.length; i++) {
  if (html[i] === '{') {
    braceCount++;
    foundStart = true;
  } else if (html[i] === '}') {
    braceCount--;
    if (foundStart && braceCount === 0) {
      endIndex = i + 1;
      break;
    }
  }
}

// 构建新的 GAME_DATA 字符串
const newGameDataStr = '    const GAME_DATA = ' + JSON.stringify(gameData, null, 2) + ';';

// 替换
const newHtml = html.substring(0, startIndex) + newGameDataStr + html.substring(endIndex);

// 写入
fs.writeFileSync(htmlPath, newHtml, 'utf8');

console.log('[系统] 更新完成！');
console.log('[系统] 新版本:', gameData.meta.version);
console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           index_final.html 更新完成！                 ║');
console.log('╚════════════════════════════════════════════════════════╝');
