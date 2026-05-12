# 洪荒历史模拟器 — 剧情节点规范

**版本**: 1.0.0 | **Schema**: `data/schemas/node_schema.json`

---

## 一、节点模型

### 核心概念

一个剧情节点 = 游戏中的一个"场景"。节点驱动整个游戏流程：

```
节点 → 展示内容 → 玩家选择 → 效果执行 → 跳转下一节点
```

### 节点生命周期

```
onEnter 效果执行
    ↓
渲染 content + title
    ↓
渲染 innerMonologue（如有）
    ↓
[type=story]: autoNextId 自动跳转
[type=choice]: 渲染 choices, 等待玩家选择
[type=battle]: 进入战斗 → 根据结果跳转
[type=ending]: 展示结局 → 游戏结束
    ↓
onExit 效果执行
    ↓
跳转到目标节点
```

---

## 二、节点类型详解

### 1. Story 节点（纯叙事）

无选项，自动推进。用于场景过渡、大事件演出、环境描写。

```json
{
  "id": "node_phase1_start",
  "chapter": "第一章·龙汉初劫",
  "phase": "dragon_phoenix_war",
  "type": "story",
  "title": "天地初开",
  "content": "混沌初分，盘古开天。清气上升为天...",
  "autoNextId": "node_phase1_character_intro",
  "background": "bg_chaos_sky",
  "bgm": "bgm_opening"
}
```

**要点**：
- content 建议 100-300 字
- 必须有 `autoNextId`
- 如展示大事件，考虑添加 `innerMonologue`

### 2. Choice 节点（玩家选择）

核心交互节点。展示选项，玩家做出抉择。

```json
{
  "id": "node_phase1_choice",
  "type": "choice",
  "title": "初入洪荒",
  "content": "你初次行走于洪荒大地...",
  "choices": [
    {
      "id": "choice_p1_explore",
      "text": "独自游历，观察局势",
      "description": "保持中立，积蓄实力",
      "conditions": [],
      "effects": [
        {"type": "attribute_change", "target": "daohang", "value": 5}
      ],
      "nextNodeId": "node_phase1_sense_demon"
    },
    {
      "id": "choice_p1_dragon",
      "text": "前往东海，拜访龙族",
      "description": "与龙族建立联系",
      "conditions": [
        {"type": "attribute", "target": "genjiao", "operator": ">=", "value": 85}
      ],
      "effects": [
        {"type": "relationship_change", "target": "zulong", "value": 10}
      ],
      "nextNodeId": "node_phase1_dragon_palace",
      "lockedHint": "需要根脚≥85才能引起龙族的注意"
    }
  ]
}
```

**条件系统**：每个选项可以附加 `conditions`，不满足条件的选项显示为灰色锁定状态。

**效果系统**：选项被选中后执行 `effects`，支持属性变化、flag设置、关系变化、物品增减、buff添加等。

### 3. Battle 节点（战斗）

进入回合制战斗。战斗结果决定跳转目标。

```json
{
  "id": "node_phase2_battle_luohuo",
  "type": "battle",
  "title": "诛仙剑阵",
  "content": "罗睺祭出诛仙四剑，杀伐之气贯穿天地...",
  "battleConfig": {
    "enemyId": "enemy_luohuo",
    "formationId": "formation_zhuxian_swords",
    "canFlee": true,
    "victoryNodeId": "node_phase2_victory",
    "defeatNodeId": "node_phase2_death",
    "fleeNodeId": "node_phase2_escape",
    "maxTurns": 50,
    "dialoguePreBattle": "罗睺：'你以为凭你就能破我诛仙剑阵？'",
    "dialoguePostVictory": "罗睺：'不可能...！'",
    "dialoguePostDefeat": "你败了..."
  }
}
```

### 4. Ending 节点（结局）

游戏终点。展示结局画面和总结。

```json
{
  "id": "ending_dijun_sacrifice",
  "type": "ending",
  "title": "以身祭阵",
  "content": "帝俊燃烧自身，化为太阳真火，与巫族十二祖巫同归于尽。\n\n天崩地裂，日月无光。\n\n妖皇陨落，洪荒震惊...",
  "endingType": "sacrifice",
  "onEnter": [
    {"type": "flag_set", "target": "flag_game_complete", "value": true},
    {"type": "achievement_unlock", "target": "ach_survivor"}
  ]
}
```

**结局类型**：`transcend`（超脱）、`saint`（成圣）、`ruler`（霸业）、`retire`（隐退）、`fallen`（陨落）、`sacrifice`（舍身）、`neutral`（平淡）

### 5. Milestone 节点（里程碑）

标记重大剧情转折点，强制触发世界事件。

```json
{
  "id": "node_milestone_nuwa_creates_human",
  "type": "milestone",
  "title": "女娲造人",
  "content": "女娲以黄土和水，仿照自己的模样捏出一个个小生灵...",
  "onEnter": [
    {"type": "global_event_trigger", "target": "global_event_human_creation"}
  ],
  "autoNextId": "node_phase4_post_creation"
}
```

---

## 三、条件系统（Condition）

条件用于控制选项的可见性和可达性。

### 条件类型

| 类型 | 说明 | 示例 |
|------|------|------|
| `attribute` | 属性值比较 | `{type: "attribute", target: "genjiao", operator: ">=", value: 85}` |
| `flag` | 全局标记存在/不存在 | `{type: "flag", target: "flag_got_cushion", operator: "==", value: true}` |
| `character` | 当前角色 | `{type: "character", target: "dijun", operator: "==", value: true}` |
| `item` | 拥有物品 | `{type: "item", target: "item_hetuluo", operator: "has", value: true}` |
| `relationship` | 关系值 | `{type: "relationship", target: "zulong", operator: ">=", value: 60}` |
| `faction` | 阵营归属 | `{type: "faction", target: "yao", operator: "==", value: true}` |
| `achievement` | 成就解锁 | `{type: "achievement", target: "ach_cultivation_master", operator: "==", value: true}` |
| `compound` | 复合条件 | `{type: "compound", operator: "and", conditions: [...]}` |

### 复合条件

```json
{
  "type": "compound",
  "operator": "or",
  "conditions": [
    {"type": "attribute", "target": "genjiao", "operator": ">=", "value": 90},
    {"type": "compound", "operator": "and", "conditions": [
      {"type": "attribute", "target": "daohang", "operator": ">=", "value": 80},
      {"type": "flag", "target": "flag_cultivation_reached_90", "operator": "==", "value": true}
    ]}
  ]
}
```

---

## 四、效果系统（Effect）

### 效果类型

| 类型 | 说明 | 参数 |
|------|------|------|
| `attribute_change` | 修改属性值 | `target`(属性名), `value`(变化量) |
| `flag_set` | 设置全局标记 | `target`(标记名), `value`(值) |
| `relationship_change` | 修改关系值 | `target`(角色ID), `value`(变化量) |
| `item_add` / `item_remove` | 添加/移除物品 | `target`(物品ID) |
| `buff_add` / `buff_remove` | 添加/移除Buff | `target`(BuffID), `duration`(持续回合) |
| `achievement_unlock` | 解锁成就 | `target`(成就ID) |
| `faction_power_change` | 势力力量变化 | `target`(势力ID), `value`(变化量) |
| `global_event_trigger` | 触发世界事件 | `target`(事件ID) |
| `goto_node` | 强制跳转 | `target`(节点ID) |
| `battle_start` | 开始战斗 | `target`(战斗配置) |
| `dialogue_trigger` | 触发对话 | `target`(对话ID) |
| `death` | 角色死亡 | `target`(死亡原因文本) |
| `ending` | 进入结局 | `target`(结局类型) |

---

## 五、节点设计原则

### ✅ 应该做的

1. **每个 Choice 节点的选项都有不同的 effects**
2. **conditions 门槛阶梯式** — 简单选项(无条件) + 高级选项(需属性) + 隐藏选项(需特殊flag)
3. **content 中包含环境描写**，不仅是对白
4. **大事件使用 milestone 类型**，自动触发全局效果

### ❌ 不应该做的

1. **假选项** — 两个选项 effects 相同只是文字不同
2. **条件太宽松** — 所有选项都能选 → 失去挑战性
3. **内容太长** — 单节点超过 500 字 → 拆分为多个 story 节点
4. **孤立节点** — 没有入口可达的节点

---

## 六、验证清单

新增节点后，必须通过以下验证：

- [ ] 节点 ID 唯一性
- [ ] 所有 `nextNodeId` / `autoNextId` 指向存在的节点
- [ ] 所有 `conditions` 中的 `target` 是合法属性/flag/角色
- [ ] 所有 `effects` 中的 `target` 是合法目标
- [ ] choice 节点至少有 2 个选项
- [ ] story 节点有 `autoNextId`
- [ ] 无死循环（节点链成环且无退出条件）
- [ ] 从 start 节点可达此节点
- [ ] 从此节点可达至少一个 ending 节点
