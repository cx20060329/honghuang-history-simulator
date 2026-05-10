/**
 * 洪荒神话 v4.16.0 全角色流程验证（修复版）
 */
const fs = require('fs');
const data = JSON.parse(fs.readFileSync('game_data_full.json', 'utf8'));
const nodes = data.storyNodes;
const nodeIds = new Set();
for (const key of Object.keys(nodes)) {
  if (nodes[key].id) nodeIds.add(nodes[key].id);
}
const endingIds = new Set(data.endings.map(e => e.id));
const itemIds = new Set(data.items.map(i => i.id));
const buffIds = new Set(Object.keys(data.buffTypes || {}));

let errors = 0;
let warnings = 0;

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║     洪荒神话 v4.16.0 全角色流程验证                    ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

// ======= 1. Node reference integrity =======
console.log('【1】节点引用完整性检查...');
let refErrors = 0;
for (const key of Object.keys(nodes)) {
  const node = nodes[key];
  if (node.choices) {
    for (const ch of node.choices) {
      if (ch.nextNodeId) {
        const exists = nodeIds.has(ch.nextNodeId) || endingIds.has(ch.nextNodeId);
        if (!exists) {
          console.log('  ❌ [' + key + '] ' + node.title + ' → "' + (ch.text||'').substring(0,30) + '" → 目标不存在: ' + ch.nextNodeId);
          refErrors++; errors++;
        }
      }
    }
  }
  if (node.autoNextId) {
    const exists = nodeIds.has(node.autoNextId) || endingIds.has(node.autoNextId);
    if (!exists) {
      console.log('  ❌ [' + key + '] ' + node.title + ' → autoNextId不存在: ' + node.autoNextId);
      refErrors++; errors++;
    }
  }
}
if (refErrors === 0) console.log('  ✅ 所有节点引用完整 (检查' + Object.keys(nodes).length + '个节点)');

// ======= 2. Character exclusive nodes & endings =======
console.log('\n【2】角色专属节点与结局检查...');
let charErrors = 0;
for (const char of data.characters) {
  if (char.exclusiveNodes) {
    for (const enId of char.exclusiveNodes) {
      if (!nodeIds.has(enId)) { console.log('  ❌ [' + char.name + '] 专属节点不存在: ' + enId); charErrors++; errors++; }
    }
  }
  if (char.endings) {
    for (const [ek, ev] of Object.entries(char.endings)) {
      if (ev.nodeId && !endingIds.has(ev.nodeId)) {
        console.log('  ❌ [' + char.name + '] 结局不存在: ' + ev.nodeId); charErrors++; errors++;
      }
    }
  }
}
if (charErrors === 0) console.log('  ✅ 所有角色专属节点与结局正确 (' + data.characters.length + '个角色)');

// ======= 3. Item references =======
console.log('\n【3】物品引用检查...');
let itemErrors = 0;
for (const char of data.characters) {
  if (char.startingItems) {
    for (const itemId of char.startingItems) {
      if (!itemIds.has(itemId)) {
        console.log('  ❌ [' + char.name + '] 物品不存在: ' + itemId);
        itemErrors++; errors++;
      }
    }
  }
}
if (itemErrors === 0) console.log('  ✅ 所有物品引用正确 (' + data.items.length + '件)');
else console.log('  ⚠️ ' + itemErrors + '个物品缺失 (需补充)');

// ======= 4. Buff references =======
console.log('\n【4】Buff引用检查...');
let buffErrors = 0;
for (const key of Object.keys(nodes)) {
  const node = nodes[key];
  let allEffects = [...(node.effects || [])];
  if (node.choices) for (const ch of node.choices) if (ch.effects) allEffects.push(...ch.effects);
  for (const eff of allEffects) {
    if (eff.type === 'add_buff' && eff.buffId && !buffIds.has(eff.buffId)) {
      console.log('  ⚠️ [' + key + '] ' + node.title + ' buff不存在: ' + eff.buffId);
      buffErrors++; warnings++;
    }
  }
}
if (buffErrors === 0) console.log('  ✅ 所有Buff引用正确 (' + Object.keys(data.buffTypes||{}).length + '个)');

// ======= 5. New node quality check =======
console.log('\n【5】新增节点质量检查...');
const newNodes = ['node_nuwa_turtle','node_nuwa_kill_dragon','node_hongyun_final_battle','node_hongyun_aftermath','node_buzhou_gourd','node_gourd_result','node_gonggong_buzhou','node_wu_yao_final_showdown'];
let qualityIssues = 0;
for (const nid of newNodes) {
  const node = Object.values(nodes).find(n => n.id === nid);
  if (!node) { console.log('  ❌ 新节点缺失: ' + nid); qualityIssues++; errors++; continue; }
  const issues = [];
  if (!node.content || node.content.length < 50) issues.push('内容过短(' + (node.content||'').length + '字)');
  if (node.type === 'story' && (!node.choices || node.choices.length === 0)) issues.push('剧情节点无选择');
  if (!node.chapter) issues.push('缺少chapter');
  if (!node.phase) issues.push('缺少phase');
  if (issues.length > 0) {
    console.log('  ⚠️ ' + node.title + ': ' + issues.join(', '));
    qualityIssues++; warnings++;
  } else {
    console.log('  ✅ ' + node.title + ' - OK (' + node.content.length + '字, ' + (node.choices||[]).length + '选择)');
  }
}

// ======= 6. Character reachability (simplified) =======
console.log('\n【6】主流程节点连接检查...');
// Check only main-flow nodes (non-character-restricted)
const mainNodes = Object.values(nodes).filter(n => !n.characterRestrictions || n.characterRestrictions.length === 0);
const mainReachable = new Set();
const mainQueue = ['node_phase1_start'];
let mi = 5000;
while (mainQueue.length > 0 && mi-- > 0) {
  const curr = mainQueue.shift();
  if (mainReachable.has(curr)) continue;
  mainReachable.add(curr);
  const node = Object.values(nodes).find(n => n.id === curr);
  if (!node) continue;
  if (node.choices) for (const ch of node.choices) {
    if (ch.nextNodeId && !mainReachable.has(ch.nextNodeId) && !ch.nextNodeId.startsWith('ending_')) {
      mainQueue.push(ch.nextNodeId);
    }
  }
  if (node.autoNextId && !mainReachable.has(node.autoNextId)) mainQueue.push(node.autoNextId);
}
const unvisitedMain = mainNodes.filter(n => !mainReachable.has(n.id));
if (unvisitedMain.length === 0) {
  console.log('  ✅ 所有主流程节点可抵达 (' + mainReachable.size + '/' + mainNodes.length + ')');
} else {
  console.log('  ⚠️ ' + unvisitedMain.length + '个主流程节点不可达 (可能是孤立节点)');
  unvisitedMain.slice(0,10).forEach(n => console.log('    - ' + n.id + ' ' + n.title));
  warnings += unvisitedMain.length;
}

// ======= 7. Character nodes reachability (via character routing) =======
console.log('\n【7】角色专属节点路由检查...');
let charRoutingOk = 0;
let charRoutingFail = 0;
for (const char of data.characters) {
  const charNodes = Object.values(nodes).filter(n =>
    n.characterRestrictions && n.characterRestrictions.includes(char.id)
  );
  const exclusiveNodes = char.exclusiveNodes || [];
  const totalCharNodes = charNodes.length + exclusiveNodes.length;
  if (totalCharNodes > 0) {
    // Check if any main-flow node leads TO these character nodes
    let hasEntry = false;
    for (const key of Object.keys(nodes)) {
      const srcNode = nodes[key];
      const allTargets = [];
      if (srcNode.choices) srcNode.choices.forEach(c => { if (c.nextNodeId) allTargets.push(c.nextNodeId); });
      if (srcNode.autoNextId) allTargets.push(srcNode.autoNextId);
      for (const tn of allTargets) {
        const targetNode = Object.values(nodes).find(n => n.id === tn);
        if (targetNode && targetNode.characterRestrictions && targetNode.characterRestrictions.includes(char.id)) {
          hasEntry = true;
          break;
        }
      }
      if (hasEntry) break;
    }
    if (hasEntry || totalCharNodes === 0) {
      charRoutingOk++;
    } else {
      console.log('  ⚠️ ' + char.name + ': ' + totalCharNodes + '个专属节点无入口路由');
      charRoutingFail++; warnings++;
    }
  }
}
if (charRoutingFail === 0) console.log('  ✅ 所有角色专属节点有路由入口');

// ======= 8. Data overview =======
console.log('\n【8】数据概览...');
console.log('  节点总数: ' + Object.keys(nodes).length);
console.log('  角色数: ' + data.characters.length);
console.log('  NPC数: ' + data.npcs.length + ' (祖巫: ' + data.npcs.filter(n => n.title && n.title.includes('祖巫')).length + ')');
console.log('  结局数: ' + data.endings.length);
console.log('  物品数: ' + data.items.length);
console.log('  成就数: ' + (data.achievements||[]).length);
console.log('  Buff数: ' + Object.keys(data.buffTypes||{}).length);
console.log('  时间线事件: ' + data.timeline.length);

// ======= Summary =======
console.log('\n╔════════════════════════════════════════════════════════╗');
if (errors === 0 && warnings === 0) {
  console.log('║  🎉 验证通过！零错误零警告                           ║');
} else {
  console.log('║  验证结果: ' + String(errors) + '个错误, ' + String(warnings) + '个警告'.padEnd(36) + '║');
}
console.log('╠════════════════════════════════════════════════════════╣');
console.log('║  节点: ' + String(Object.keys(nodes).length).padEnd(50) + '║');
console.log('║  新增节点: ' + String(Object.keys(nodes).length - 111).padEnd(46) + '║');
console.log('║  版本: v4.16.0'.padEnd(56) + '║');
console.log('╚════════════════════════════════════════════════════════╝');

// Save report
const report = {
  version: '4.16.0', timestamp: new Date().toISOString(),
  totalNodes: Object.keys(nodes).length, newNodes: Object.keys(nodes).length - 111,
  characters: data.characters.length, npcs: data.npcs.length,
  endings: data.endings.length, items: data.items.length,
  achievements: (data.achievements||[]).length,
  errors, warnings
};
fs.writeFileSync('validation_report_v4.16.0.json', JSON.stringify(report, null, 2));
console.log('\n报告已保存: validation_report_v4.16.0.json');
