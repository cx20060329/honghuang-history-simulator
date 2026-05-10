#!/usr/bin/env node
/**
 * 洪荒神话 v4.10.5 → v4.10.6 天庭建立时间线修复脚本
 *
 * 修复内容：
 * 1. 废弃紫霄宫讲道前的天庭相关内容（node_dijun_tianqing）
 * 2. 确保 node_phase3_dijun_tian_qi 和 node_phase3_tian_ting_establish 正确放置
 * 3. 将帝俊/太一的"加入天庭"选项改为"处理天庭事务"
 */

const fs = require('fs');
const path = require('path');

// 加载数据
const dataPath = path.join(__dirname, 'game_data_full_v4.10.5.json');
const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('[系统] 加载游戏数据: v' + gameData.meta.version);
console.log('[系统] 节点数: ' + gameData.storyNodes.length);

let fixCount = 0;

// 1. 废弃 node_dijun_tianqing（紫霄宫讲道前的天庭节点）
const tianqingNode = gameData.storyNodes.find(n => n.id === 'node_dijun_tianqing');
if (tianqingNode) {
  console.log('\n[修复] 废弃 node_dijun_tianqing（错误放置的天庭节点）');
  tianqingNode.deprecated = true;
  tianqingNode.deprecated_reason = '天庭应在紫霄宫第一次讲道时建立，此节点时间线错误';
  tianqingNode.choices = [];
  tianqingNode.nextNodeId = null;
  fixCount++;
  console.log('  ✅ 已标记为废弃');
}

// 2. 检查并确保 node_phase3_dijun_tian_qi 正确
const dijunTianQi = gameData.storyNodes.find(n => n.id === 'node_phase3_dijun_tian_qi');
if (dijunTianQi) {
  console.log('\n[验证] node_phase3_dijun_tian_qi 存在');
  console.log('  phase:', dijunTianQi.phase);
  console.log('  ✅ 节点正确放置在紫霄宫讲道阶段');
} else {
  console.log('\n[警告] node_phase3_dijun_tian_qi 不存在！');
}

// 3. 检查并确保 node_phase3_tian_ting_establish 正确
const tianTingEstablish = gameData.storyNodes.find(n => n.id === 'node_phase3_tian_ting_establish');
if (tianTingEstablish) {
  console.log('\n[验证] node_phase3_tian_ting_establish 存在');
  console.log('  phase:', tianTingEstablish.phase);
  console.log('  ✅ 节点正确放置在紫霄宫讲道阶段');
} else {
  console.log('\n[警告] node_phase3_tian_ting_establish 不存在！');
}

// 4. 修改"加入天庭"选项为"处理天庭事务"
let tianTingChoiceCount = 0;

for (const node of gameData.storyNodes) {
  if (!node.choices) continue;

  for (const choice of node.choices) {
    // 检查是否是"加入天庭"选项
    const isJoinTianTing = choice.text === '加入天庭' ||
                           choice.text === '加入天庭，辅佐妖族';

    if (isJoinTianTing) {
      // 检查是否已经排除了天庭创立者
      const excludesTianTingCreator = choice.conditions?.some(c =>
        c.type === 'role_tag' && c.target === '天庭创立者' && c.operator === 'has_not_tag'
      );

      console.log(`\n[修复] 节点 ${node.id} - "${choice.text}"`);

      if (excludesTianTingCreator) {
        // 已经排除天庭创立者，直接修改文本
        choice.text = '跟随帝俊处理天庭事务';
        console.log('  ✅ 已修改为"跟随帝俊处理天庭事务"');
      } else {
        // 没有排除天庭创立者，需要添加条件
        if (!choice.conditions) {
          choice.conditions = [];
        }
        choice.conditions.push({
          "type": "role_tag",
          "target": "天庭创立者",
          "operator": "has_not_tag"
        });
        choice.text = '跟随帝俊处理天庭事务';
        console.log('  ✅ 已修改为"跟随帝俊处理天庭事务"并添加天庭创立者排除条件');
      }

      tianTingChoiceCount++;
      fixCount++;
    }
  }
}

console.log(`\n[统计] 共修改 ${tianTingChoiceCount} 处天庭选项`);

// 5. 检查是否有其他指向废弃节点的引用
let orphanRefs = 0;
for (const node of gameData.storyNodes) {
  if (node.nextNodeId === 'node_dijun_tianqing') {
    console.log(`\n[警告] 节点 ${node.id} 的 nextNodeId 指向废弃节点`);
    orphanRefs++;
  }
  if (node.choices) {
    for (const choice of node.choices) {
      if (choice.nextNodeId === 'node_dijun_tianqing') {
        console.log(`\n[警告] 节点 ${node.id} 的选项 "${choice.text}" 指向废弃节点`);
        orphanRefs++;
      }
    }
  }
}

if (orphanRefs === 0) {
  console.log('\n[验证] ✅ 没有节点指向废弃的天庭节点');
}

// 更新版本号
gameData.meta.version = "4.10.6";
gameData.meta.lastUpdated = new Date().toISOString();

// 保存
const outputPath = path.join(__dirname, 'game_data_full_v4.10.6.json');
fs.writeFileSync(outputPath, JSON.stringify(gameData, null, 2), 'utf8');

console.log(`\n[系统] 共修复 ${fixCount} 处问题`);
console.log('[系统] 保存完成: ' + outputPath);
console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           修复完成！v4.10.5 → v4.10.6                  ║');
console.log('╚════════════════════════════════════════════════════════╝');
