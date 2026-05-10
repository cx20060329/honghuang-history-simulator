#!/usr/bin/env node
/**
 * 洪荒神话 v4.10.9 → v4.11.0 三族族长紫霄宫身份定位修复
 */

const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'game_data_full_v4.10.9.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║           三族族长紫霄宫身份定位修复                   ║');
console.log('╚════════════════════════════════════════════════════════╝');

console.log('\n[系统] 加载游戏数据: v' + data.meta.version);
console.log('[系统] 节点数: ' + data.storyNodes.length);

// ==================== 1. 为 node_phase3_first_lecture_pre 添加三族族长内心独白 ====================
console.log('\n【步骤1】添加三族族长内心独白');

const firstLecturePre = data.storyNodes.find(n => n.id === 'node_phase3_first_lecture_pre');
if (firstLecturePre) {
  firstLecturePre.dynamicContent = [
    {
      characterId: 'zu_long',
      innerMonologue: '道祖讲道，吾当为龙族寻一线生机。龙汉初劫虽已落幕，但龙族气运未绝。吾身为龙族之长，岂能弃族人于不顾？'
    },
    {
      characterId: 'yuan_feng',
      innerMonologue: '涅槃之火虽强，但天道之下，凤族又当何去何从？吾已涅槃重生，但凤族的未来，仍需吾来守护。'
    },
    {
      characterId: 'shi_qi_lin',
      innerMonologue: '麒麟仁德，却敌不过杀劫。或许道祖这里有答案……吾族虽退隐，但因果未断，吾当为麒麟族寻得安宁之道。'
    }
  ];
  console.log('  ✅ 已添加三族族长内心独白');
}

// ==================== 2. 创建三族族长专属节点 ====================
console.log('\n【步骤2】创建三族族长专属节点');

const newNodes = [
  {
    id: 'node_zulong_refuse_disciple',
    chapter: '第三章·紫霄宫讲道',
    phase: 'hongjun_lecture',
    type: 'story',
    title: '祖龙婉拒拜师',
    content: '鸿钧道祖目光扫过众人，最后落在你身上。\n\n「祖龙，你龙族气运不绝，可愿成为吾之弟子？」\n\n你心中一震。成为鸿钧弟子，意味着圣位有望，道行将突飞猛进。\n\n但你很快冷静下来。吾乃龙族之长，岂能弃族人于不顾？龙汉初劫虽已落幕，但龙族仍有无数族人需要守护。若吾成为鸿钧弟子，便要斩断因果，超脱轮回——那龙族又当何去何从？\n\n「道祖，」你躬身行礼，「吾乃龙族之长，族人尚在苦难之中。吾若拜师，便要斩断因果，那龙族……」\n\n鸿钧微微点头，似乎早已预料到你的回答。\n\n「龙族气运不绝，但需谨记：盛极必衰，谦卑自守。龙族若能守住本心，终有复兴之日。」\n\n鸿钧一挥手，一道紫气落入你体内。\n\n「此为吾赐予龙族的天道庇护。龙族虽不能称霸洪荒，但气运不绝，血脉永存。」\n\n你感受到体内涌动的力量，龙族的气运似乎得到了一丝稳固。你叩首谢恩，心中却更加坚定——龙族的未来，将由吾来守护。',
    characterRestrictions: ['zu_long'],
    effects: [
      { type: 'attribute_change', target: 'daohang', value: 15 },
      { type: 'attribute_change', target: 'qiyun', value: 10 },
      { type: 'set_flag', target: 'flag_zulong_blessed', value: true }
    ],
    autoNextId: 'node_phase3_end'
  },
  {
    id: 'node_yuanfeng_refuse_disciple',
    chapter: '第三章·紫霄宫讲道',
    phase: 'hongjun_lecture',
    type: 'story',
    title: '元凤婉拒拜师',
    content: '鸿钧道祖的目光落在你身上。\n\n「元凤，你凤族涅槃重生，可愿成为吾之弟子？」\n\n你心中一震。成为鸿钧弟子，意味着圣位有望，凤族将有大能庇护。\n\n但你很快冷静下来。吾乃凤族之长，涅槃之火虽强，但凤族的未来仍需吾来守护。若吾成为鸿钧弟子，便要斩断因果，超脱轮回——那凤族又当何去何从？\n\n「道祖，」你躬身行礼，「吾乃凤族之长，族人尚在涅槃之中。吾若拜师，便要斩断因果，那凤族……」\n\n鸿钧微微点头，似乎早已预料到你的回答。\n\n「凤族涅槃之火，乃天地奇珍。凤族若能守住涅槃之道，终有重生之日。但需谨记：涅槃非终点，而是起点。」\n\n鸿钧一挥手，一道紫气落入你体内。\n\n「此为吾赐予凤族的天道庇护。凤族虽不能称霸洪荒，但涅槃之火永存，血脉不绝。」\n\n你感受到体内涌动的力量，凤族的气运似乎得到了一丝稳固。你叩首谢恩，心中却更加坚定——凤族的未来，将由吾来守护。',
    characterRestrictions: ['yuan_feng'],
    effects: [
      { type: 'attribute_change', target: 'daohang', value: 15 },
      { type: 'attribute_change', target: 'qiyun', value: 10 },
      { type: 'set_flag', target: 'flag_yuanfeng_blessed', value: true }
    ],
    autoNextId: 'node_phase3_end'
  },
  {
    id: 'node_qilin_refuse_disciple',
    chapter: '第三章·紫霄宫讲道',
    phase: 'hongjun_lecture',
    type: 'story',
    title: '始麒麟婉拒拜师',
    content: '鸿钧道祖的目光落在你身上。\n\n「始麒麟，你麒麟族仁德之名传遍洪荒，可愿成为吾之弟子？」\n\n你心中一震。成为鸿钧弟子，意味着圣位有望，麒麟族将有大能庇护。\n\n但你很快冷静下来。吾乃麒麟之长，麒麟仁德，却敌不过杀劫。若吾成为鸿钧弟子，便要斩断因果，超脱轮回——那麒麟族又当何去何从？\n\n「道祖，」你躬身行礼，「吾乃麒麟之长，族人虽已退隐，但因果未断。吾若拜师，便要斩断因果，那麒麟族……」\n\n鸿钧微微点头，似乎早已预料到你的回答。\n\n「麒麟仁德，乃天地祥瑞。麒麟族若能守住仁德之心，终有安宁之日。但需谨记：仁德非软弱，而是力量。」\n\n鸿钧一挥手，一道紫气落入你体内。\n\n「此为吾赐予麒麟族的天道庇护。麒麟族虽不能称霸洪荒，但祥瑞之名永存，血脉不绝。」\n\n你感受到体内涌动的力量，麒麟族的气运似乎得到了一丝稳固。你叩首谢恩，心中却更加坚定——麒麟族的未来，将由吾来守护。',
    characterRestrictions: ['shi_qi_lin'],
    effects: [
      { type: 'attribute_change', target: 'daohang', value: 15 },
      { type: 'attribute_change', target: 'qiyun', value: 10 },
      { type: 'set_flag', target: 'flag_qilin_blessed', value: true }
    ],
    autoNextId: 'node_phase3_end'
  }
];

// 添加新节点
for (const node of newNodes) {
  const existing = data.storyNodes.find(n => n.id === node.id);
  if (!existing) {
    data.storyNodes.push(node);
    console.log('  ✅ 已添加节点: ' + node.id);
  } else {
    console.log('  ⚠️ 节点已存在: ' + node.id);
  }
}

// ==================== 3. 修改 node_phase3_third_lecture_content ====================
console.log('\n【步骤3】修改第三次讲道节点');

const thirdLecture = data.storyNodes.find(n => n.id === 'node_phase3_third_lecture_content');
if (thirdLecture) {
  // 将 autoNextId 改为 choices，添加三族族长专属选项
  thirdLecture.autoNextId = undefined;
  thirdLecture.choices = [
    {
      text: '（三族族长）为族人请求天道庇护',
      description: '【命运分歧】吾乃族长，岂能弃族人于不顾？',
      conditions: [
        { type: 'role_tag', target: '龙族始祖', operator: 'has_tag' }
      ],
      effects: [],
      nextNodeId: 'node_zulong_refuse_disciple'
    },
    {
      text: '（三族族长）为族人请求天道庇护',
      description: '【命运分歧】吾乃族长，岂能弃族人于不顾？',
      conditions: [
        { type: 'role_tag', target: '凤凰始祖', operator: 'has_tag' }
      ],
      effects: [],
      nextNodeId: 'node_yuanfeng_refuse_disciple'
    },
    {
      text: '（三族族长）为族人请求天道庇护',
      description: '【命运分歧】吾乃族长，岂能弃族人于不顾？',
      conditions: [
        { type: 'role_tag', target: '麒麟始祖', operator: 'has_tag' }
      ],
      effects: [],
      nextNodeId: 'node_qilin_refuse_disciple'
    },
    {
      text: '上前拜师，成为鸿钧弟子',
      conditions: [
        { type: 'role_tag', target: '龙族始祖', operator: 'has_not_tag' },
        { type: 'role_tag', target: '凤凰始祖', operator: 'has_not_tag' },
        { type: 'role_tag', target: '麒麟始祖', operator: 'has_not_tag' }
      ],
      effects: [
        { type: 'set_flag', target: 'flag_hongjun_disciple', value: true }
      ],
      nextNodeId: 'node_phase3_hong_meng_zi_qi'
    },
    {
      text: '静静聆听，不参与拜师',
      conditions: [],
      effects: [],
      nextNodeId: 'node_phase3_hong_meng_zi_qi'
    }
  ];
  console.log('  ✅ 已修改 node_phase3_third_lecture_content');
}

// ==================== 4. 更新版本号 ====================
data.meta.version = '4.11.0';
data.meta.lastUpdated = new Date().toISOString();

// ==================== 5. 保存 ====================
const outputPath = path.join(__dirname, 'game_data_full_v4.11.0.json');
fs.writeFileSync(outputPath, JSON.stringify(data, null, 2), 'utf8');
console.log('\n[系统] 保存完成: ' + outputPath);

// ==================== 6. 验证 ====================
console.log('\n【步骤4】验证三族族长路径');

const chars = ['zu_long', 'yuan_feng', 'shi_qi_lin'];
chars.forEach(id => {
  const char = data.characters.find(c => c.id === id);
  if (char) {
    console.log('\n角色: ' + char.name);
    console.log('  role_tags: ' + (char.role_tags || []).join(', '));

    // 检查专属节点
    const node = data.storyNodes.find(n => n.id === 'node_' + id.replace('shi_qi_lin', 'qilin').replace('yuan_feng', 'yuanfeng').replace('zu_long', 'zulong') + '_refuse_disciple');
    if (node) {
      console.log('  ✅ 专属节点存在: ' + node.id);
      console.log('  标题: ' + node.title);
    } else {
      console.log('  ❌ 专属节点不存在');
    }
  }
});

console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           三族族长紫霄宫身份定位修复完成！             ║');
console.log('╚════════════════════════════════════════════════════════╝');