# 洪荒历史模拟器 — 数据架构总纲

**版本**: 1.0.0 | **Game Director 审批** | **2026-05-12**

---

## 一、架构哲学

> *数据即游戏。引擎只是解释器。*

1. **Schema 是契约** — 所有数据文件必须通过其 Schema 验证
2. **引擎无关** — JSON 数据不依赖任何特定引擎（Godot/Web/Unity）
3. **3D 预留** — 所有空间数据使用 `[x, y, z]` 三维坐标
4. **模块独立** — 每个 Schema 可独立验证、独立加载
5. **渐进扩展** — 新增字段不影响旧数据加载（向后兼容）

---

## 二、Schema 索引

| # | Schema | 文件 | 职责 |
|---|--------|------|------|
| 1 | **Node** | `node.schema.json` | 剧情节点：story/choice/battle/ending/milestone/hidden |
| 2 | **Character** | `character.schema.json` | 角色：15可玩+NPC，属性/关系/技能/视觉/语音/3D |
| 3 | **WorldState** | `world_state.schema.json` | 世界状态：9个全局变量+flags+timeline+势力状态 |
| 4 | **Faction** | `faction.schema.json` | 势力：阵营/门派，等级/加成/关系矩阵/3D领地 |
| 5 | **Battle** | `battle.schema.json` | 战斗：敌人/技能/阵法/AI/奖励/3D战场 |
| 6 | **Map** | `map.schema.json` | 地图：地点/连接/2D tileset+3D terrain/天气 |
| 7 | **Quest** | `quest.schema.json` | 任务：主线/支线/隐藏/动态/阶段/时限 |
| 8 | **Save** | `save.schema.json` | 存档：玩家状态+世界快照+历史回溯+校验 |
| — | **Common** | `common.schema.json` | 共享：Condition(8种) + Effect(24种) |

---

## 三、数据依赖图

```
WorldState ──────────────────────┐
  │                              │
  ├→ Node (引用 worldVariables)   │
  ├→ Character (属性/关系)        │
  ├→ Faction (势力值)            │
  ├→ Battle (敌人/技能)          │
  ├→ Map (地点/连接)             │
  ├→ Quest (任务链)              │
  │                              │
  └→ Save ← 全量快照 ←──────────┘
```

---

## 四、Godot 兼容映射

| JSON Schema | Godot Resource | Autoload |
|-------------|---------------|----------|
| Node | StoryNodeData | StoryEngine |
| Character | CharacterData | DataLoader |
| WorldState | WorldStateData | WorldEventManager |
| Faction | FactionData | FactionSystem |
| Battle | BattleData | BattleSystem |
| Map | MapData | MapSystem |
| Quest | QuestData | QuestSystem |
| Save | SaveData | SaveSystem |

### 加载示例

```gdscript
# DataLoader.gd
func load_game_data() -> Dictionary:
    return {
        "nodes": JSON.parse_string(FileAccess.get_file_as_string("res://../data/events/chapter_01.json")),
        "characters": JSON.parse_string(FileAccess.get_file_as_string("res://../data/characters/all_characters.json"))
    }
```

---

## 五、3D 升级预留

| 字段 | 所在 Schema | 用途 | 升级时机 |
|------|-----------|------|----------|
| `position_3d: [x,y,z]` | Map, Battle | 3D空间定位 | Phase 3 |
| `model_3d` | Character, Map | 3D模型路径 | Phase 3 |
| `animation_3d` | Character, Battle | 3D动画 | Phase 3 |
| `camera_3d: {fov,near,far}` | Map | 3D相机 | Phase 3 |
| `sceneFile_3d` | Map | 3D场景文件 | Phase 3 |
| `arena_3d` | Battle | 3D战场 | Phase 3 |
| `background_3d` | Battle | 3D战斗背景 | Phase 3 |
| `voice.*` | Character | 语音系统 | Phase 4 |

---

## 六、验证工作流

```
新增/修改数据
    ↓
npm run validate       ← JSON Schema 静态验证
    ↓
npm run simulate       ← 15角色×全路径 Monte Carlo
    ↓
npm run lore-check     ← lore-keeper 世界观审查
    ↓
通过 → 提交
失败 → 修复 → 重新验证
```

---

## 七、示例数据

| 示例 | 路径 |
|------|------|
| 角色 | `examples/characters/dijun.example.json` |
| 节点 | `examples/events/dao_mo_choice.example.json` |
| 战斗 | `examples/battles/luohuo_boss.example.json` |
| 地图 | `examples/maps/honghuang_overworld.example.json` |
| 任务 | `examples/quests/main_quest.example.json` |

---

## 八、版本策略

| 版本 | 变更 | 兼容 |
|------|------|------|
| 1.0.x | Schema Bug修复 | ✅ 完全兼容 |
| 1.x.0 | 新增可选字段 | ✅ 向后兼容 |
| 2.0.0 | 移除/重命名 | ⚠️ 需要迁移脚本 |

---

*此总纲由 Game Director 维护。架构变更必须在此记录。*
