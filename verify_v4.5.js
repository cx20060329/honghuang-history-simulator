#!/usr/bin/env node
/**
 * 验证 v4.5 结局节点
 */

const fs = require('fs');
const data = JSON.parse(fs.readFileSync('./game_data_full_v4.5.json', 'utf8'));

console.log('═══════════════════════════════════════════════════════════');
console.log('  📋 v4.5 结局节点验证');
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

// 15个角色列表
const characters = [
  { id: 'dijun', name: '帝俊' },
  { id: 'taiyi', name: '东皇太一' },
  { id: 'laozi', name: '老子' },
  { id: 'yuan_shi', name: '元始天尊' },
  { id: 'tongtian', name: '通天教主' },
  { id: 'kunpeng', name: '鲲鹏' },
  { id: 'hongyun', name: '红云' },
  { id: 'minghe', name: '冥河' },
  { id: 'xiwangmu', name: '西王母' },
  { id: 'changxi', name: '常羲' },
  { id: 'nuwa', name: '女娲' },
  { id: 'hou_tu', name: '后土' },
  { id: 'yuan_feng', name: '元凤' },
  { id: 'zu_long', name: '祖龙' },
  { id: 'shi_qi_lin', name: '始麒麟' }
];

// 验证1: 每个角色是否有2个结局
console.log('【验证1】每个角色是否有2个结局');
console.log('───────────────────────────────────────────────────────────');

characters.forEach(char => {
  const endings = data.storyNodes.filter(n =>
    n.type === 'ending' && n.id && n.id.startsWith(`ending_${char.id}`)
  );
  assert(endings.length >= 2, `${char.name} 有 ${endings.length} 个结局节点`);
});

console.log('');

// 验证2: 每个结局节点是否有 endingId
console.log('【验证2】每个结局节点是否有 endingId');
console.log('───────────────────────────────────────────────────────────');

const allEndings = data.storyNodes.filter(n => n.type === 'ending');
allEndings.forEach(ending => {
  assert(ending.endingId === ending.id, `${ending.id} endingId 正确`);
});

console.log('');

// 验证3: 每个结局节点 content 是否 >= 200字
console.log('【验证3】每个结局节点 content 是否 >= 200字');
console.log('───────────────────────────────────────────────────────────');

allEndings.forEach(ending => {
  const contentLength = (ending.content || '').length;
  assert(contentLength >= 200, `${ending.id} content ${contentLength}字`);
});

console.log('');

// 验证4: 每个结局节点是否有 flag_game_complete
console.log('【验证4】每个结局节点是否有 flag_game_complete');
console.log('───────────────────────────────────────────────────────────');

allEndings.forEach(ending => {
  const hasFlag = ending.effects?.some(e =>
    e.type === 'set_flag' && e.target === 'flag_game_complete' && e.value === true
  );
  assert(hasFlag, `${ending.id} 有 flag_game_complete`);
});

console.log('');

// 验证5: 结局节点总数
console.log('【验证5】结局节点统计');
console.log('───────────────────────────────────────────────────────────');

console.log(`  结局节点总数: ${allEndings.length}`);
console.log(`  正史结局数: ${allEndings.filter(e => !e.id.includes('seclusion') && !e.id.includes('wandering') && !e.id.includes('void') && !e.id.includes('transcend') && !e.id.includes('cycle') && !e.id.includes('wanderer') && !e.id.includes('revenge') && !e.id.includes('mortal') && !e.id.includes('living') && !e.id.includes('empire') && !e.id.includes('eternal') && !e.id.includes('omen') && !e.id.includes('forgiveness') && !e.id.includes('isolation')).length}`);
console.log(`  隐藏结局数: ${allEndings.length - allEndings.filter(e => !e.id.includes('seclusion') && !e.id.includes('wandering') && !e.id.includes('void') && !e.id.includes('transcend') && !e.id.includes('cycle') && !e.id.includes('wanderer') && !e.id.includes('revenge') && !e.id.includes('mortal') && !e.id.includes('living') && !e.id.includes('empire') && !e.id.includes('eternal') && !e.id.includes('omen') && !e.id.includes('forgiveness') && !e.id.includes('isolation')).length}`);

console.log('');

// 验证总结
console.log('═══════════════════════════════════════════════════════════');
console.log('  📊 验证结果');
console.log('═══════════════════════════════════════════════════════════');
console.log(`  通过: ${passed}`);
console.log(`  失败: ${failed}`);
console.log('═══════════════════════════════════════════════════════════');

if (failed === 0) {
  console.log('\n✅ 所有验证通过！');
} else {
  console.log('\n❌ 存在失败的验证，请检查。');
  process.exit(1);
}
