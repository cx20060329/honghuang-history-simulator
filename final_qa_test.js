#!/usr/bin/env node
/**
 * 洪荒神话 v4.10.4 最终QA回归测试
 *
 * 测试关键验证点：
 * 1. 帝俊开局：帝王专属选项优先
 * 2. 东皇太一开局：兄弟角色专属选项优先
 * 3. 帮助罗喉后：魔道专属选项优先
 * 4. 后土开局：慈悲本性专属选项
 * 5. 鲲鹏开局：趋利避害本性选项
 */

const fs = require('fs');
const path = require('path');

// 加载游戏数据
const dataPath = path.join(__dirname, 'game_data_full_v4.10.json');
const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║     洪荒神话 v4.10.4 最终QA回归测试                    ║');
console.log('╚════════════════════════════════════════════════════════╝');
console.log('');
console.log(`[系统] 游戏版本: ${gameData.meta.version}`);
console.log(`[系统] 节点数: ${gameData.storyNodes.length}`);
console.log('');

// ==================== 测试函数 ====================
function testCharacterStart(characterId, testName, expectedKeywords, forbiddenKeywords) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`[测试] ${testName}`);
  console.log('');

  const character = gameData.characters.find(c => c.id === characterId);
  if (!character) {
    console.log(`  ❌ 角色 ${characterId} 不存在`);
    return { pass: false, errors: [`角色 ${characterId} 不存在`] };
  }

  console.log(`  角色: ${character.name}`);
  console.log(`  标签: ${character.role_tags?.join(', ') || '无'}`);

  // 找到角色介绍节点（第一个有选项的节点）
  const introNode = gameData.storyNodes.find(n => n.id === 'node_phase1_character_intro');
  if (!introNode || !introNode.choices) {
    console.log(`  ❌ 角色介绍节点不存在或无选项`);
    return { pass: false, errors: ['角色介绍节点不存在'] };
  }

  // 模拟角色状态
  const state = {
    character: character,
    attributes: {},
    flags: {},
    hasRoleTag(tag) {
      return this.character.role_tags?.includes(tag);
    },
    getAttribute(name) {
      return this.attributes[name] || 50;
    },
    getFlag(name) {
      return this.flags[name];
    }
  };

  // 初始化属性
  for (const [name, config] of Object.entries(character.attributes)) {
    state.attributes[name] = config.default;
  }

  // 检查选项
  console.log(`\n  角色介绍节点选项分析:`);

  const availableChoices = [];
  const errors = [];

  for (const choice of introNode.choices) {
    let available = true;
    let reason = '';

    if (choice.conditions) {
      for (const cond of choice.conditions) {
        if (cond.type === 'character') {
          if (cond.target !== character.id) {
            available = false;
            reason = `角色限制: ${cond.target}`;
          }
        } else if (cond.type === 'role_tag') {
          if (cond.operator === 'has_tag' && !state.hasRoleTag(cond.target)) {
            available = false;
            reason = `缺少标签: ${cond.target}`;
          }
        } else if (cond.type === 'attribute') {
          const attrValue = state.getAttribute(cond.target);
          if (cond.operator === '>=' && attrValue < cond.value) {
            available = false;
            reason = `${cond.target}不足: ${attrValue} < ${cond.value}`;
          }
        } else if (cond.type === 'flag') {
          if (cond.operator === '==' && state.getFlag(cond.target) !== cond.value) {
            available = false;
            reason = `缺少flag: ${cond.target}`;
          }
        }
      }
    }

    if (available) {
      availableChoices.push(choice);
      console.log(`    ✅ ${choice.text}`);
    } else {
      console.log(`    ❌ ${choice.text} (${reason})`);
    }
  }

  // 检查是否有禁用选项被错误显示
  let pass = true;

  if (forbiddenKeywords && forbiddenKeywords.length > 0) {
    for (const forbidden of forbiddenKeywords) {
      const found = availableChoices.find(c => c.text.includes(forbidden));
      if (found) {
        errors.push(`禁用选项 "${forbidden}" 不应该可用`);
        pass = false;
      }
    }
  }

  // 检查期望的关键词是否在可用选项中
  if (expectedKeywords && expectedKeywords.length > 0) {
    for (const keyword of expectedKeywords) {
      const found = availableChoices.find(c => c.text.includes(keyword));
      if (!found) {
        errors.push(`期望的选项关键词 "${keyword}" 不可用`);
        pass = false;
      } else {
        console.log(`\n  ✅ 期望选项 "${keyword}" 可用`);
      }
    }
  }

  // 输出结果
  if (pass) {
    console.log(`\n  ✅ 测试通过`);
  } else {
    console.log(`\n  ❌ 测试失败:`);
    for (const err of errors) {
      console.log(`    - ${err}`);
    }
  }

  return { pass, errors, availableChoices };
}

// ==================== 测试道魔之战选项 ====================
function testLuohuoPath(characterId, testName, expectedKeywords) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`[测试] ${testName}`);
  console.log('');

  const character = gameData.characters.find(c => c.id === characterId);
  if (!character) {
    console.log(`  ❌ 角色 ${characterId} 不存在`);
    return { pass: false, errors: [`角色 ${characterId} 不存在`] };
  }

  console.log(`  角色: ${character.name}`);

  // 找到道魔之战选择节点
  const choiceNode = gameData.storyNodes.find(n => n.id === 'node_phase2_choice');
  if (!choiceNode) {
    console.log(`  ❌ 道魔之战选择节点不存在`);
    return { pass: false, errors: ['道魔之战选择节点不存在'] };
  }

  // 模拟已帮助罗喉的状态
  const state = {
    character: character,
    attributes: {},
    flags: { flag_was_luohuo_ally: true },
    hasRoleTag(tag) {
      return this.character.role_tags?.includes(tag);
    },
    getAttribute(name) {
      return this.attributes[name] || 50;
    },
    getFlag(name) {
      return this.flags[name];
    }
  };

  // 初始化属性
  for (const [name, config] of Object.entries(character.attributes)) {
    state.attributes[name] = config.default;
  }

  console.log(`\n  道魔之战选项分析 (已帮助罗喉):`);

  const availableChoices = [];
  const errors = [];

  if (choiceNode.choices) {
    for (const choice of choiceNode.choices) {
      let available = true;

      if (choice.conditions) {
        for (const cond of choice.conditions) {
          if (cond.type === 'role_tag') {
            if (cond.operator === 'has_tag' && !state.hasRoleTag(cond.target)) {
              available = false;
            }
          } else if (cond.type === 'flag') {
            if (cond.operator === '==' && state.getFlag(cond.target) !== cond.value) {
              available = false;
            }
          } else if (cond.type === 'attribute') {
            const attrValue = state.getAttribute(cond.target);
            if (cond.operator === '>=' && attrValue < cond.value) {
              available = false;
            }
          }
        }
      }

      if (available) {
        availableChoices.push(choice);
        console.log(`    ✅ ${choice.text}`);
      } else {
        console.log(`    ❌ ${choice.text}`);
      }
    }
  }

  // 检查期望的关键词
  let pass = true;
  if (expectedKeywords && expectedKeywords.length > 0) {
    for (const keyword of expectedKeywords) {
      const found = availableChoices.find(c => c.text.includes(keyword));
      if (!found) {
        errors.push(`期望的选项关键词 "${keyword}" 不可用`);
        pass = false;
      } else {
        console.log(`\n  ✅ 期望选项 "${keyword}" 可用`);
      }
    }
  }

  if (pass) {
    console.log(`\n  ✅ 测试通过`);
  } else {
    console.log(`\n  ❌ 测试失败:`);
    for (const err of errors) {
      console.log(`    - ${err}`);
    }
  }

  return { pass, errors, availableChoices };
}

// ==================== 执行测试 ====================
const testResults = [];

// 测试1: 帝俊开局
testResults.push({
  name: '帝俊开局',
  result: testCharacterStart(
    'dijun',
    '帝俊开局 - 帝王专属选项',
    ['太阳星', '天庭'], // 期望关键词
    [] // 无禁用选项
  )
});

// 测试2: 东皇太一开局
testResults.push({
  name: '东皇太一开局',
  result: testCharacterStart(
    'taiyi',
    '东皇太一开局 - 兄弟角色专属选项',
    ['东海', '混沌钟'], // 期望关键词
    [] // 无禁用选项
  )
});

// 测试3: 后土开局
testResults.push({
  name: '后土开局',
  result: testCharacterStart(
    'hou_tu',
    '后土开局 - 慈悲本性专属选项',
    ['孤魂野鬼', '行走大地'], // 期望关键词（匹配实际选项）
    [] // 无禁用选项
  )
});

// 测试4: 鲲鹏开局
testResults.push({
  name: '鲲鹏开局',
  result: testCharacterStart(
    'kunpeng',
    '鲲鹏开局 - 趋利避害本性选项',
    ['北海深渊', '河图洛书'], // 期望关键词（匹配实际选项）
    [] // 无禁用选项
  )
});

// 测试5: 帮助罗喉后的选项
testResults.push({
  name: '帮助罗喉后选项',
  result: testLuohuoPath(
    'xiwangmu',
    '西王母帮助罗喉后 - 魔道专属选项',
    ['魔道', '罗睺'] // 期望关键词
  )
});

// ==================== 汇总报告 ====================
console.log('\n' + '='.repeat(60));
console.log('【最终QA汇总报告】');
console.log('='.repeat(60));

const passCount = testResults.filter(r => r.result.pass).length;
const failCount = testResults.length - passCount;

console.log(`\n总测试数: ${testResults.length}`);
console.log(`通过: ${passCount}`);
console.log(`失败: ${failCount}`);
console.log(`通过率: ${(passCount / testResults.length * 100).toFixed(1)}%`);

if (failCount === 0) {
  console.log('\n✅ 所有测试通过，游戏可以上线！');
} else {
  console.log('\n❌ 存在测试失败，需要修复！');
  for (const r of testResults) {
    if (!r.result.pass) {
      console.log(`  - ${r.name}: ${r.result.errors?.join(', ')}`);
    }
  }
}

// 生成报告
const reportPath = path.join(__dirname, 'v4.10.4.FINAL_QA.md');
let report = `# 洪荒神话 v4.10.4 最终QA回归测试报告

**测试时间**: ${new Date().toISOString()}
**游戏版本**: ${gameData.meta.version}
**测试结果**: ${failCount === 0 ? '✅ 全部通过' : '❌ 存在失败'}

## 测试汇总

| 指标 | 数值 |
|------|------|
| 总测试数 | ${testResults.length} |
| 通过数 | ${passCount} |
| 失败数 | ${failCount} |
| 通过率 | ${(passCount / testResults.length * 100).toFixed(1)}% |

## 测试详情

`;

for (let i = 0; i < testResults.length; i++) {
  const r = testResults[i];
  report += `### ${i + 1}. ${r.name}\n`;
  report += `- **结果**: ${r.result.pass ? '✅ 通过' : '❌ 失败'}\n`;
  if (!r.result.pass && r.result.errors) {
    report += `- **错误**: ${r.result.errors.join(', ')}\n`;
  }
  report += '\n';
}

report += `## 结论

${failCount === 0 ? '✅ 所有测试通过，游戏可以上线！' : '❌ 存在测试失败，需要修复相应选项的 conditions 和分流逻辑。'}
`;

fs.writeFileSync(reportPath, report, 'utf8');
console.log(`\n[系统] QA报告已保存: ${reportPath}`);

// 返回退出码
process.exit(failCount > 0 ? 1 : 0);
