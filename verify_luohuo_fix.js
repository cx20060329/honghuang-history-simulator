#!/usr/bin/env node
/**
 * 验证慈悲角色无法帮助罗睺
 */

const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'game_data_full_v4.10.5.json');
const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║     罗睺合作条件验证                                    ║');
console.log('╚════════════════════════════════════════════════════════╝');
console.log('');

// 检查角色标签
const cibeiRoles = ['nuwa', 'hou_tu', 'laozi'];
const testRoles = gameData.characters.filter(c => cibeiRoles.includes(c.id));

console.log('【慈悲角色检查】\n');

for (const char of testRoles) {
  console.log(`角色: ${char.name} (${char.id})`);
  console.log(`  标签: ${char.role_tags?.join(', ') || '无'}`);
  console.log(`  初始心性: ${char.attributes?.xinxing?.default || 50}`);

  // 检查是否会被阻止
  const has慈悲 = char.role_tags?.includes('慈悲立场');
  const has圣人 = char.role_tags?.includes('未来圣人');
  const has清静 = char.role_tags?.includes('清静无为');
  const 心性 = char.attributes?.xinxing?.default || 50;

  const blocked = has慈悲 || has圣人 || has清静 || 心性 > 40;

  console.log(`  慈悲立场: ${has慈悲 ? '是' : '否'}`);
  console.log(`  未来圣人: ${has圣人 ? '是' : '否'}`);
  console.log(`  清静无为: ${has清静 ? '是' : '否'}`);
  console.log(`  心性 <= 40: ${心性 <= 40 ? '是' : '否'}`);
  console.log(`  结果: ${blocked ? '✅ 被阻止帮助罗睺' : '❌ 可以帮助罗睺'}`);
  console.log('');
}

// 检查非慈悲角色
console.log('【非慈悲角色检查】\n');

const feicibeiRoles = ['minghe', 'kunpeng'];
const testRoles2 = gameData.characters.filter(c => feicibeiRoles.includes(c.id));

for (const char of testRoles2) {
  console.log(`角色: ${char.name} (${char.id})`);
  console.log(`  标签: ${char.role_tags?.join(', ') || '无'}`);
  console.log(`  初始心性: ${char.attributes?.xinxing?.default || 50}`);

  const has慈悲 = char.role_tags?.includes('慈悲立场');
  const has圣人 = char.role_tags?.includes('未来圣人');
  const has清静 = char.role_tags?.includes('清静无为');
  const 心性 = char.attributes?.xinxing?.default || 50;

  const blocked = has慈悲 || has圣人 || has清静 || 心性 > 40;

  console.log(`  结果: ${blocked ? '❌ 被阻止帮助罗睺' : '✅ 可以帮助罗睺'}`);
  console.log('');
}

console.log('验证完成！');
