# 洪荒历史模拟器 — 世界事件系统

**版本**: 1.0.0 | **Schema**: `data/schemas/event_schema.json`

---

## 一、设计理念

### 什么是世界事件？

世界事件是**超出单个角色控制范围**的洪荒大事件。它们独立于任何角色的剧情线，但会影响所有角色。

```
角色A选择 ──→ 可能触发世界事件
角色B选择 ──→ 可能阻止世界事件
世界事件  ──→ 影响所有角色的游戏世界
```

### 为什么需要世界事件系统？

- **一致性**：如果帝俊在天庭称皇，所有角色都应该能感知到
- **因果感**：后土是否化轮回应该影响亡灵是否泛滥
- **重玩价值**：不同周目可以触发不同的世界事件组合

---

## 二、事件分类

| 类别 | 触发方式 | 示例 | 可否阻止 |
|------|----------|------|----------|
| **历史必然** | 到达特定章节自动触发 | 紫霄宫讲道、巫妖大战爆发 | ❌ 不可阻止 |
| **条件触发** | 满足特定条件 | 后土化轮回、女娲造人 | ✅ 可影响 |
| **随机事件** | 概率触发 | 遗迹发现、天材地宝出世 | — 随机 |
| **蝴蝶效应** | 由玩家选择触发 | 提前暴露罗睺阴谋、三族和解 | ✅ 玩家驱动 |

---

## 三、事件数据结构

```json
{
  "id": "global_event_reincarnation",
  "name": "六道轮回建立",
  "chapter": 4,
  "description": "后土感悟亡灵之苦，以身化为六道轮回。从此洪荒亡灵有了归处。",
  "triggers": {
    "requiredFlags": ["flag_houtu_compassion"],
    "requiredAttributes": {},
    "nodeReached": "node_houtu_transformation",
    "autoTrigger": false,
    "cooldownNodes": 0
  },
  "effects": {
    "worldStateChanges": {
      "reincarnation_exists": 1,
      "undead_population": -80
    },
    "factionPowerChanges": {
      "wu": -10,
      "daomen": 5
    },
    "globalBuffAdd": "buff_reincarnation_blessing",
    "unlockNodes": [
      "node_reincarnation_aftermath",
      "node_undead_pacified"
    ],
    "lockNodes": [
      "node_undead_rampant"
    ],
    "narrativeBroadcast": "天地间传来一声悠远的叹息。六道轮回，立！从此洪荒亡灵，皆有归处。"
  },
  "propagation": {
    "method": "instant",
    "affectedFactions": ["all"],
    "affectedCharacters": ["all"]
  },
  "preventConditions": [
    {
      "type": "compound",
      "operator": "and",
      "conditions": [
        {"type": "flag", "target": "flag_houtu_dead", "operator": "==", "value": true}
      ]
    }
  ]
}
```

---

## 四、事件传播模型

### instant（立即生效）

事件触发后，立即更新所有世界状态。适用于"公开"的大事件。

```
[事件触发] → [世界状态更新] → [所有角色立即可感知]
```

### gradual（渐进扩散）

事件按节点数逐步传播。适用于"消息传播"型事件。

```
[事件触发]
  → 3节点后: 受影响势力内部知道
  → 6节点后: 邻近势力知道
  → 10节点后: 全洪荒知道
```

### conditional（条件触发）

事件仅在满足额外条件时才传播给特定角色。

```json
{
  "propagation": {
    "method": "conditional",
    "spreadRate": 0.3,
    "affectedFactions": ["yao"],
    "conditionPerCharacter": {
      "type": "attribute",
      "target": "shengwang",
      "operator": ">=",
      "value": 50
    }
  }
}
```

---

## 五、大事件时间线

### 第一章：龙汉初劫

| 事件 ID | 名称 | 类型 | 触发点 |
|---------|------|------|--------|
| `global_event_tribe_war_start` | 三族大战爆发 | 历史必然 | node_phase1_war_erupts |
| `global_event_luohuo_revealed` | 罗睺阴谋暴露 | 条件触发 | flag_sensed_demon |
| `global_event_tribe_reconciliation` | 三族和解 | 蝴蝶效应 | flag_tribes_peace (极为罕见) |

### 第二章：道魔之战

| 事件 ID | 名称 | 类型 | 触发点 |
|---------|------|------|--------|
| `global_event_dao_mo_war` | 道魔决战 | 历史必然 | node_phase2_start |
| `global_event_hongjun_saint` | 鸿钧成圣 | 历史必然 | node_phase2_hongjun_victory |
| `global_event_luohuo_falls` | 罗睺陨落 | 历史必然 | node_phase2_luohuo_defeated |

### 第三章：紫霄宫讲道

| 事件 ID | 名称 | 类型 | 触发点 |
|---------|------|------|--------|
| `global_event_zixiao_opens` | 紫霄宫开启 | 历史必然 | node_phase3_start |
| `global_event_three_pure_ones` | 三清得道 | 历史必然 | node_zixiao_lecture_03 |

### 第四章：巫妖崛起

| 事件 ID | 名称 | 类型 | 触发点 |
|---------|------|------|--------|
| `global_event_reincarnation` | 后土化轮回 | 条件触发 | flag_houtu_compassion |
| `global_event_nuwa_creates_human` | 女娲造人 | 历史必然 | node_phase4_nuwa_creation |
| `global_event_yao_heaven_court` | 妖族立天庭 | 历史必然 | node_phase4_yao_rise |

### 第五章：巫妖大战

| 事件 ID | 名称 | 类型 | 触发点 |
|---------|------|------|--------|
| `global_event_wu_yao_war` | 巫妖决战爆发 | 历史必然 | node_phase5_start |
| `global_event_gonggong_broken_pillar` | 共工怒触不周山 | 条件触发 | 巫族劣势 |
| `global_event_nuwa_patch_sky` | 女娲补天 | 连锁触发 | 不周山断裂后 |
| `global_event_human_era` | 人族时代开启 | 历史必然 | 巫妖两败俱伤后 |

---

## 六、世界状态变量

全局变量追踪洪荒世界的状态，影响所有角色的游戏体验。

```json
{
  "worldState": {
    "reincarnation_exists": false,
    "humans_exist": false,
    "sky_is_broken": false,
    "heaven_court_established": false,
    "zulong_sealed": false,
    "yuanfeng_retired": false,
    "shiqilin_retired": false,
    "undead_population": 0,
    "tiandao_stability": 100,
    "demon_influence": 30
  }
}
```

### 世界状态如何影响游戏

| 状态变量 | 影响 |
|----------|------|
| `reincarnation_exists` | 如果 false，亡灵泛滥，所有角色每5节点心性-2 |
| `sky_is_broken` | 如果 true，天道磨损翻倍（天柱折，天地不稳） |
| `heaven_court_established` | 如果 true，妖族角色声望+15 |
| `undead_population` | 越高，野外战斗遭遇亡灵概率越高 |
| `demon_influence` | 越高，心魔触发概率越高 |

---

## 七、Godot 实现要点

```gdscript
# world_event_manager.gd (Autoload)
extends Node

var world_state: Dictionary = {}
var active_events: Array[String] = []
var event_history: Array[Dictionary] = []

func trigger_event(event_id: String, source_node: String = "") -> void:
    var event_data = DataLoader.get_event(event_id)
    if not event_data: return
    
    # 检查阻止条件
    if _check_prevent_conditions(event_data): return
    
    # 执行效果
    for state_key in event_data.effects.worldStateChanges:
        world_state[state_key] = world_state.get(state_key, 0) + event_data.effects.worldStateChanges[state_key]
    
    # 记录历史
    event_history.append({
        "event_id": event_id,
        "triggered_at": Time.get_ticks_msec(),
        "source_node": source_node
    })
    
    # 广播叙事
    if event_data.effects.has("narrativeBroadcast"):
        EventBus.emit_signal("narrative_broadcast", event_data.effects.narrativeBroadcast)
    
    # 传播
    _propagate_event(event_data)

func get_world_state(key: String):
    return world_state.get(key, 0)
```

---

## 八、设计原则

1. **历史必然事件不可阻止** — 它们是洪荒的"锚点"
2. **条件事件有替代路径** — 阻止了一个事件，必须有另一个事件填补
3. **广播叙事要有史诗感** — 世界事件的文字要让玩家感受到"历史的重量"
4. **世界状态可逆** — 没有永久不可逆的状态（除了结局）
