/**
 * 洪荒神话 v4.16.2 全角色自动模拟测试
 * 模拟15个角色从起点到结局的完整流程
 */
const fs = require('fs');
const d = JSON.parse(fs.readFileSync('game_data_full.json', 'utf8'));
const allNodes = d.storyNodes;
const nodeMap = {}; // id -> node
for (const key of Object.keys(allNodes)) {
  nodeMap[allNodes[key].id] = allNodes[key];
}

// Phase routing map
const phaseStarts = {
  'dragon_phoenix_war': 'node_phase1_start',
  'luohuo_fall': 'node_phase2_start',
  'hongjun_lecture': 'node_phase3_start',
  'wu_yao_rise': 'node_phase4_start',
  'wu_yao_final': 'node_phase5_start',
  'wu_yao_war': 'node_phase5_start'
};

// Phase transition endings -> next phase
const phaseTransitions = {
  'ending_phase1_hongjun': 'luohuo_fall',
  'ending_phase1_solo': 'luohuo_fall',
  'ending_phase1_power': 'luohuo_fall',
  'ending_phase2': 'hongjun_lecture',
  'ending_phase3': 'wu_yao_rise',
  'ending_phase4': 'wu_yao_final'
};

const characters = d.characters;
const results = {};
let totalDeadEnds = 0;

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║   全角色自动模拟测试 v4.16.2                           ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

for (const char of characters) {
  const charId = char.id;
  const charName = char.name;

  let currentNodeId = phaseStarts['dragon_phoenix_war'];
  let phase = 'dragon_phoenix_war';
  let visited = new Set();
  let path = [];
  let maxSteps = 200;
  let steps = 0;
  let deadEnd = false;
  let reachedEnding = false;
  let endingType = '';
  let exclusiveNodesVisited = 0;

  while (steps < maxSteps && currentNodeId && !reachedEnding) {
    steps++;

    // Detect loops
    const visitKey = currentNodeId + '@' + charId;
    if (visited.has(visitKey) && visited.size > 1) {
      // Allow revisiting if it's a phase transition point
      if (!currentNodeId.startsWith('ending_phase')) {
        break; // Real loop detected
      }
    }
    visited.add(visitKey);
    path.push(currentNodeId);

    // Check if this is an ending
    const ending = d.endings.find(e => e.id === currentNodeId);
    if (ending && !currentNodeId.startsWith('ending_phase')) {
      reachedEnding = true;
      endingType = ending.type || 'unknown';
      break;
    }

    // Check phase transition
    if (phaseTransitions[currentNodeId]) {
      const nextPhase = phaseTransitions[currentNodeId];
      phase = nextPhase;
      currentNodeId = phaseStarts[nextPhase];
      continue;
    }

    // Get current node
    let node = nodeMap[currentNodeId];
    if (!node) {
      // Try to find as an ending
      const endingCheck = d.endings.find(e => e.id === currentNodeId);
      if (endingCheck) {
        reachedEnding = true;
        endingType = endingCheck.type || 'unknown';
        break;
      }
      deadEnd = true;
      totalDeadEnds++;
      break;
    }

    // Check character restrictions - if node requires a different character, try to find alternative path
    if (node.characterRestrictions && node.characterRestrictions.length > 0) {
      if (!node.characterRestrictions.includes(charId)) {
        // This node is not for our character - but how did we get here?
        // We need to backtrack or just treat as dead-end.
        // Actually, the game engine would only route here if this IS our character.
        // Since we're simulating one character, skip restricted nodes not for us.
        deadEnd = true;
        totalDeadEnds++;
        break;
      } else {
        exclusiveNodesVisited++;
      }
    }

    // Follow path
    let nextId = null;

    // If node has choices, pick the first valid one for this character
    if (node.choices && node.choices.length > 0) {
      // Filter choices by character conditions
      let validChoices = node.choices.filter(ch => {
        if (!ch.nextNodeId) return false;
        // Check character conditions
        if (ch.conditions && ch.conditions.length > 0) {
          for (const cond of ch.conditions) {
            // Character restriction: only allow if player IS this character
            if (cond.type === 'character') {
              if (cond.operator === '==' && charId !== cond.target) return false;
              if (cond.operator === '!=' && charId === cond.target) return false;
            }
            // Relationship conditions: skip for simulation (we don't track them)
            if (cond.type === 'relationship') {
              return false; // Skip relationship-gated choices to avoid false routing
            }
            // Flag conditions: assume 50% met for path diversity
            if (cond.type === 'flag') {
              return Math.random() > 0.5;
            }
            // Attribute conditions: assume met if reasonable
            if (cond.type === 'attribute') {
              return true;
            }
          }
        }
        return true;
      });

      // If no valid choices with conditions met, use unconditional choices
      if (validChoices.length === 0) {
        validChoices = node.choices.filter(ch => {
          if (!ch.nextNodeId) return false;
          if (!ch.conditions || ch.conditions.length === 0) return true;
          // Only include choices that don't have character restrictions
          const hasCharCond = ch.conditions.some(c => c.type === 'character');
          return !hasCharCond;
        });
      }

      if (validChoices.length === 0) {
        validChoices = node.choices.filter(ch => ch.nextNodeId);
      }

      if (validChoices.length === 0) {
        deadEnd = true;
        totalDeadEnds++;
        break;
      }

      // Pick first valid (deterministic for reproducibility)
      const picked = validChoices[0];
      nextId = picked.nextNodeId;
    } else if (node.autoNextId) {
      nextId = node.autoNextId;
    } else {
      // No choices and no autoNextId - check if it's an ending
      deadEnd = true;
      totalDeadEnds++;
      break;
    }

    currentNodeId = nextId;
  }

  const status = reachedEnding ? '✅ 通关' : (deadEnd ? '❌ 死档' : '⚠️ 超步数');

  results[charId] = {
    name: charName,
    status: status,
    steps: steps,
    pathLength: path.length,
    exclusiveNodes: exclusiveNodesVisited,
    ending: reachedEnding ? endingType : 'N/A',
    endNode: path[path.length - 1] || 'N/A',
    pathSample: path.slice(0, 8).join(' → ') + (path.length > 8 ? ' → ...' : '')
  };

  console.log('  ' + status + ' ' + charName.padEnd(6) + ' | ' + String(steps).padStart(3) + '步 | 专属:' + exclusiveNodesVisited + ' | 结局:' + (reachedEnding ? endingType : 'N/A').padEnd(8) + ' | ' + path.slice(0, 5).join('→'));
}

// Summary
console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║                   模拟结果汇总                         ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

let passCount = 0;
let failCount = 0;
for (const char of characters) {
  const r = results[char.id];
  if (r.status === '✅ 通关') passCount++;
  else failCount++;
}

console.log('通关: ' + passCount + '/' + characters.length);
console.log('失败: ' + failCount);
console.log('死档总数: ' + totalDeadEnds);

// Detailed results
console.log('\n【详细结果】');
for (const char of characters) {
  const r = results[char.id];
  console.log(r.status + ' ' + r.name.padEnd(8) + ' | ' + r.steps + '步 | 专属' + r.exclusiveNodes + ' | ' + r.ending.padEnd(10) + ' | ' + r.pathSample);
}

// Save report
const report = {
  version: d.meta.version,
  timestamp: new Date().toISOString(),
  totalCharacters: characters.length,
  passCount, failCount, totalDeadEnds,
  results: Object.entries(results).map(([id, r]) => ({ id, ...r }))
};
fs.writeFileSync('simulation_report_v4.16.2.json', JSON.stringify(report, null, 2));
console.log('\n报告已保存: simulation_report_v4.16.2.json');

process.exit(failCount > 0 ? 1 : 0);
