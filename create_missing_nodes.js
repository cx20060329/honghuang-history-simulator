#!/usr/bin/env node
const fs = require('fs');
const data = JSON.parse(fs.readFileSync('./game_data_full_v4.8.json', 'utf8'));

const missingNodes = [
  // Phase1 分支节点
  { id: 'node_phase1_visit_dragon', phase: 1, type: 'story', title: '拜访龙族', content: '你来到东海，龙族领地。四海波涛汹涌，龙族威压弥漫。祖龙亲自接见你，龙族上下对你颇为好奇。你与龙族建立了初步的联系。', autoNextId: 'node_phase1_sense_demon' },
  { id: 'node_phase1_visit_phoenix', phase: 1, type: 'story', title: '拜访凤族', content: '你来到不死火山，凤凰一族的领地。火焰冲天，凤鸣九霄。元凤亲自接见你，凤族对你表示欢迎。你与凤族建立了初步的联系。', autoNextId: 'node_phase1_sense_demon' },
  { id: 'node_phase1_wander', phase: 1, type: 'story', title: '独自游历', content: '你选择独自游历洪荒，见识天地造化。你走过山川河流，看过无数奇景。在游历中，你的道行稳步提升，心境也更加坚定。', effects: [{ type: 'attribute_change', target: 'daohang', value: 5 }], autoNextId: 'node_phase1_sense_demon' },
  { id: 'node_phase1_tell_hongjun', phase: 1, type: 'story', title: '告知鸿钧', content: '你将魔气之事告知鸿钧道人。鸿钧微微点头：「吾已知之。此乃罗睺魔祖所为，吾自会处理。」你感到鸿钧的深不可测，心中更加敬畏。', effects: [{ type: 'relationship_change', target: 'hongjun', value: 10 }], autoNextId: 'node_phase1_war_begins' },
  { id: 'node_phase1_investigate_demon', phase: 1, type: 'story', title: '深入调查', content: '你独自深入魔气区域，试图找到魔气的源头。在黑暗中，你感受到一双眼睛在注视着你。那是罗睺魔祖的目光，他在观察你，评估你是否值得拉拢。', effects: [{ type: 'set_flag', target: 'flag_found_luohuo', value: true }], autoNextId: 'node_phase1_war_begins' },
  { id: 'node_phase1_ignore_demon', phase: 1, type: 'story', title: '暂不理会', content: '你选择暂不理会魔气，继续修炼。魔气在洪荒蔓延，但你专注于提升自己的实力。你知道，真正的挑战还在后面。', autoNextId: 'node_phase1_war_begins' },
  // Phase1 战斗节点
  { id: 'node_phase1_dragon_battle', phase: 1, type: 'battle', title: '龙族迎战', content: '你率领龙族大军，与凤族、麒麟族展开激战。龙族水军纵横四海，凤族火焰焚烧天空，麒麟族走兽踏遍大地。三族混战，洪荒震动。', effects: [{ type: 'attribute_change', target: 'shengwang', value: 10 }, { type: 'attribute_change', target: 'qiyun', value: -5 }], autoNextId: 'node_phase1_end' },
  { id: 'node_phase1_phoenix_battle', phase: 1, type: 'battle', title: '凤族反击', content: '你统帅凤族大军，与龙族、麒麟族展开激战。凤凰火焰焚烧一切，龙族水军难以抵挡。三族混战，生灵涂炭。', effects: [{ type: 'attribute_change', target: 'shengwang', value: 10 }, { type: 'attribute_change', target: 'qiyun', value: -5 }], autoNextId: 'node_phase1_end' },
  { id: 'node_phase1_qilin_battle', phase: 1, type: 'battle', title: '麒麟出战', content: '你调集走兽大军，与龙族、凤族展开激战。麒麟踏地，大地崩裂。三族混战，洪荒哀鸣。', effects: [{ type: 'attribute_change', target: 'shengwang', value: 10 }, { type: 'attribute_change', target: 'qiyun', value: -5 }], autoNextId: 'node_phase1_end' },
  { id: 'node_phase1_join_war', phase: 1, type: 'battle', title: '加入战场', content: '你选择加入三族之战，选择一方助战。战火纷飞，你展现出自己的实力，但也因此卷入了因果漩涡。', effects: [{ type: 'attribute_change', target: 'shengwang', value: 5 }, { type: 'attribute_change', target: 'qiyun', value: -10 }], autoNextId: 'node_phase1_end' },
  { id: 'node_phase1_avoid_war', phase: 1, type: 'story', title: '远离战场', content: '你选择远离三族之战，明哲保身。战火虽然惨烈，但你置身事外，保全了自己的实力。这或许是明智的选择。', effects: [{ type: 'attribute_change', target: 'qiyun', value: 5 }], autoNextId: 'node_phase1_end' },
  // Phase2 分支节点
  { id: 'node_phase2_sage_meditation', phase: 2, type: 'story', title: '圣人观战', content: '你静观道魔之争，参悟大道。鸿钧与罗睺的战斗，让你对天道有了更深的理解。你感受到自己的道行在飞速提升。', effects: [{ type: 'attribute_change', target: 'daohang', value: 20 }], autoNextId: 'node_phase2_end' },
  { id: 'node_phase2_protect_innocent', phase: 2, type: 'story', title: '庇护生灵', content: '你在道魔之战中庇护无辜生灵，积累了无量功德。虽然你没有直接参战，但你的善举被天地所铭记。', effects: [{ type: 'attribute_change', target: 'gongde', value: 20 }, { type: 'set_flag', target: 'flag_protected_innocent', value: true }], autoNextId: 'node_phase2_end' },
  // Phase4 分支节点
  { id: 'node_phase4_join_tianting', phase: 4, type: 'story', title: '加入天庭', content: '你选择加入天庭，辅佐妖族。帝俊对你表示欢迎，你成为天庭的一员。天庭的势力如日中天，你感到前途光明。', effects: [{ type: 'set_flag', target: 'flag_joined_tianting', value: true }, { type: 'relationship_change', target: 'dijun', value: 20 }], autoNextId: 'node_phase4_battle_start' },
  { id: 'node_phase4_join_wu', phase: 4, type: 'story', title: '加入巫族', content: '你选择加入巫族，与祖巫并肩作战。后土对你表示欢迎，你成为巫族的一员。巫族虽然粗犷，但他们的力量令人敬畏。', effects: [{ type: 'set_flag', target: 'flag_joined_wu', value: true }, { type: 'relationship_change', target: 'hou_tu', value: 20 }], autoNextId: 'node_phase4_battle_start' },
  { id: 'node_phase4_command_yao', phase: 4, type: 'story', title: '统帅妖族', content: '作为天庭创立者，你亲自统帅妖族大军。妖族上下对你忠心耿耿，你带领他们准备迎接巫族的挑战。', effects: [{ type: 'attribute_change', target: 'shengwang', value: 15 }], autoNextId: 'node_phase4_battle_start' },
  { id: 'node_phase4_wu_council', phase: 4, type: 'story', title: '祖巫会议', content: '你召集十二祖巫，商议应对天庭的策略。祖巫们各抒己见，最终决定以力破敌。巫族的战意高昂。', effects: [{ type: 'attribute_change', target: 'shengwang', value: 15 }], autoNextId: 'node_phase4_battle_start' },
  { id: 'node_phase4_neutral', phase: 4, type: 'story', title: '保持中立', content: '你选择在巫妖之战中保持中立，不偏不倚。这场大战与你无关，你专注于修炼，等待时机的到来。', effects: [{ type: 'attribute_change', target: 'daohang', value: 10 }], autoNextId: 'node_phase4_battle_start' }
];

missingNodes.forEach(node => {
  if (!data.storyNodes.find(n => n.id === node.id)) {
    data.storyNodes.push(node);
  }
});

data.meta.totalNodes = data.storyNodes.length;

fs.writeFileSync('./game_data_full_v4.8.json', JSON.stringify(data, null, 2));
console.log('✅ 已添加', missingNodes.length, '个缺失节点');
console.log('总节点数:', data.storyNodes.length);
