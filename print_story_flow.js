#!/usr/bin/env node
/**
 * 洪荒神话 v4.10.6 完整剧情流程输出
 */

const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'game_data_full_v4.10.6.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('╔════════════════════════════════════════════════════════════════╗');
console.log('║           洪荒神话 v4.10.6 完整剧情流程                        ║');
console.log('╚════════════════════════════════════════════════════════════════╝');

// 按阶段分组
const phaseOrder = ['dragon_phoenix_war', 'hongjun_lecture', 'wu_yao_rise', 'wu_yao_final'];
const phaseNames = {
  'dragon_phoenix_war': '第一章·龙汉初劫',
  'hongjun_lecture': '第二章·紫霄宫讲道',
  'wu_yao_rise': '第三章·巫妖崛起',
  'wu_yao_final': '第四章·巫妖决战'
};

for (const phaseKey of phaseOrder) {
  const phaseName = phaseNames[phaseKey];
  const nodes = data.storyNodes.filter(n => n.phase === phaseKey && !n.deprecated);

  console.log('\n' + '═'.repeat(70));
  console.log('【' + phaseName + '】共 ' + nodes.length + ' 个节点');
  console.log('═'.repeat(70));

  // 按类型分组
  const milestones = nodes.filter(n => n.type === 'milestone');
  const choices = nodes.filter(n => n.type === 'choice');
  const battles = nodes.filter(n => n.type === 'battle');
  const stories = nodes.filter(n => n.type === 'story');
  const endings = nodes.filter(n => n.type === 'ending');

  // 输出里程碑节点
  if (milestones.length > 0) {
    console.log('\n【里程碑事件】');
    for (const node of milestones) {
      console.log('  ● ' + node.title);
      if (node.content) {
        const summary = node.content.substring(0, 80).replace(/\n/g, ' ');
        console.log('    ' + summary + '...');
      }
    }
  }

  // 输出关键选择节点
  if (choices.length > 0) {
    console.log('\n【关键选择】');
    for (const node of choices) {
      console.log('  ● ' + node.title);
      if (node.choices) {
        for (let i = 0; i < Math.min(node.choices.length, 5); i++) {
          const choice = node.choices[i];
          let condStr = '';
          if (choice.conditions && choice.conditions.length > 0) {
            condStr = ' [' + choice.conditions.map(c => {
              if (c.type === 'character') return c.target;
              if (c.type === 'role_tag') return c.target;
              if (c.type === 'attribute') return c.target;
              return '';
            }).filter(x => x).join('/') + ']';
          }
          console.log('    ' + (i + 1) + '. ' + choice.text + condStr);
        }
        if (node.choices.length > 5) {
          console.log('    ... 共 ' + node.choices.length + ' 个选项');
        }
      }
    }
  }

  // 输出战斗节点
  if (battles.length > 0) {
    console.log('\n【战斗事件】');
    for (const node of battles) {
      console.log('  ● ' + node.title);
    }
  }

  // 输出结局
  if (endings.length > 0) {
    console.log('\n【本章结局】');
    for (const node of endings) {
      console.log('  ● ' + node.title);
    }
  }
}

// 输出角色专属剧情
console.log('\n\n' + '═'.repeat(70));
console.log('【角色专属剧情一览】');
console.log('═'.repeat(70));

const characters = data.characters;
for (const char of characters) {
  const charNodes = data.storyNodes.filter(n =>
    !n.deprecated &&
    n.characterRestrictions &&
    n.characterRestrictions.includes(char.id)
  );
  if (charNodes.length > 0) {
    console.log('\n' + char.name + ' (' + char.id + '): ' + charNodes.length + ' 个专属节点');
    for (const node of charNodes) {
      console.log('  ● ' + node.title + ' (' + node.type + ')');
    }
  }
}

// 输出所有结局
console.log('\n\n' + '═'.repeat(70));
console.log('【全部结局列表】共 ' + data.storyNodes.filter(n => n.type === 'ending' && !n.deprecated).length + ' 个');
console.log('═'.repeat(70));

const allEndings = data.storyNodes.filter(n => n.type === 'ending' && !n.deprecated);
const publicEndings = allEndings.filter(n => !n.characterRestrictions);
const charEndings = allEndings.filter(n => n.characterRestrictions);

console.log('\n【公共结局】');
for (const node of publicEndings) {
  console.log('  ● ' + node.title);
}

console.log('\n【角色专属结局】');
for (const node of charEndings) {
  const charNames = node.characterRestrictions.map(id => {
    const char = data.characters.find(c => c.id === id);
    return char ? char.name : id;
  }).join('/');
  console.log('  ● ' + node.title + ' [' + charNames + ']');
}

// 输出隐藏结局
console.log('\n\n' + '═'.repeat(70));
console.log('【隐藏结局触发条件】');
console.log('═'.repeat(70));

const hiddenEndings = [
  { title: '魔道遗孤', condition: '帮助罗睺 + 心性≤40 + 无慈悲立场/未来圣人/清静无为标签' },
  { title: '轮回守护者', condition: 'flag_helped_houtu = true (帮助过后土)' },
  { title: '窃宝者', condition: 'flag_stole_hetuluo = true (窃取河图洛书)' },
  { title: '妖族忠臣', condition: 'flag_helped_dijun = true (帮助过帝俊)' },
  { title: '太阳隐退', condition: '帝俊专属 + 特定选择' }
];

for (const ending of hiddenEndings) {
  console.log('\n  ● ' + ending.title);
  console.log('    触发条件: ' + ending.condition);
}

console.log('\n\n' + '═'.repeat(70));
console.log('【统计信息】');
console.log('═'.repeat(70));
console.log('  总节点数: ' + data.storyNodes.filter(n => !n.deprecated).length);
console.log('  有效节点: ' + data.storyNodes.filter(n => !n.deprecated).length);
console.log('  废弃节点: ' + data.storyNodes.filter(n => n.deprecated).length);
console.log('  角色数量: ' + data.characters.length);
console.log('  成就数量: ' + data.achievements.length);
console.log('  结局数量: ' + allEndings.length);

console.log('\n验证完成！');
