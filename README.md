# 洪荒历史模拟器

<p align="center">
  <strong>AI-Driven · Data-Driven · World Simulation</strong>
</p>

<p align="center">
  <em>天地为棋盘，众生为棋子。但你——或许能成为执棋之人。</em>
</p>

---

## 项目简介

**洪荒历史模拟器**是一款以中国洪荒神话为背景的**数据驱动文字冒险角色扮演游戏**。

扮演 15 位先天神魔之一——帝俊、东皇太一、女娲、三清、后土、鲲鹏——在龙汉初劫、道魔之战、紫霄宫讲道、巫妖大战等大事件中做出数百个抉择。每一个选择不仅改变自己的命运，还改变整个世界的状态。

**核心创新**：全内容 JSON 数据驱动，AI 辅助生成剧情，世界状态实时演化。

---

## 游戏特色

### 史诗叙事
- **15 位可玩角色**——每人独特的属性、关系网、专属剧情、多结局
- **81+ 剧情节点** (目标 300+)——从混沌初开到巫妖大战的完整史诗
- **动态身份叙事**——选帝俊则帝俊不再作为NPC出现，专属对话和视角
- **打字机效果 + 对话系统 + 内心独白**——沉浸式文字体验

### 世界模拟引擎
- **8 大世界状态**：灵气浓度 / 天道稳定 / 巫族势力 / 妖族势力 / 魔道扩散 / 人族发展 / 鸿钧状态 / 罗睺状态
- **自动演化**：每 3 节点世界自动 tick，状态联动变化
- **10 个历史转折点**：复合条件触发（如"后土化轮回"、"巫妖大战爆发"）
- **玩家行为影响世界**：救下帝俊 → 妖族势力 +25，干预因果 → 天道稳定 -5

### 深度 RPG 系统
- **5 大属性**：根脚 / 气运 / 道行 / 声望 / 心性
- **修炼系统**：悟道(高风险高回报) vs 闭关(稳定收益)
- **关系系统**：-100(死敌)～+100(至交)，影响剧情分支
- **Buff/Debuff 系统**：天道眷顾、魔气侵蚀、因果缠身
- **成就系统**：17 个成就等待解锁

---

## 技术栈

| 层 | 技术 | 说明 |
|----|------|------|
| **游戏引擎** | Godot 4.6 (2D) | 主渲染引擎 |
| **Web版** | HTML5 + CSS3 + Vanilla JS | 单文件，零依赖 |
| **数据格式** | JSON Schema (draft 2020-12) | 9 个 Schema，全内容结构化 |
| **世界模拟** | 自定义引擎 | 8 变量联动演化 + 复合触发器 |
| **AI 工作流** | Claude Code + 8 个自定义 Skills | 叙事设计/数值平衡/世界观审查/前端 |
| **存档** | JSON (9 槽位) | 跨平台兼容 |

---

## 项目结构

```
honghuang-history-simulator/
├── docs/                        # 设计文档 (10 份)
│   ├── GAME_VISION.md           # 游戏愿景与设计支柱
│   ├── WORLD_LORE.md            # 世界观：十卷完整洪荒史
│   ├── EVENT_TREE.md            # 事件树：100 个历史事件
│   ├── ARCHITECTURE.md          # 系统架构：三层设计
│   ├── POWER_SYSTEM.md          # 数值系统与公式
│   ├── BATTLE_SYSTEM.md         # 战斗系统设计
│   └── schema/                  # 9 个 JSON Schema
├── data/                        # 数据驱动核心
│   ├── dialogues/               # 剧情节点 (3 章 × 20+ 节点)
│   ├── WORLD_STATE.json         # 世界模拟引擎配置
│   └── schemas/                 # 数据 Schema 定义
├── godot/                       # Godot 2D 原型
│   ├── scripts/                 # 8 个 GDScript (1,184 行)
│   └── scenes/                  # 3 个场景
├── examples/                    # 示例数据
├── game_engine.js               # CLI 引擎 (Node.js)
├── index_final.html             # Web 版 (纯 HTML)
└── game_data_full.json          # 原始数据 (v4.16.2, 119 节点)
```

---

## 运行方式

### Godot (推荐)
```bash
git clone https://github.com/cx20060329/honghuang-history-simulator.git
# 用 Godot 4.3+ 打开 godot/project.godot → 按 F5
```

### Web
双击 `index_final.html` 或部署到任意静态 Web 服务器。

### CLI
```bash
npm install && node game_engine.js
```

---

## AI 工作流

本项目是 **"单人 + AI"开发模式** 的实验项目。

### 8 个 AI 技能

| 技能 | 职责 |
|------|------|
| `game-director` | 游戏总监：愿景/质量/裁决 |
| `narrative-designer` | 叙事设计：节点/角色弧/对话 |
| `world-simulation` | 世界模拟：数值/战斗/平衡 |
| `lore-keeper` | 世界观守护：时间线/矛盾审查 |
| `frontend-design` | UI/UX 设计 |
| `godot-expert` | Godot 引擎实现 |
| `quest-designer` | 任务系统设计 |
| `debugging` | 质量保障 |

### 数据驱动流水线

```
JSON Schema → AI 生成内容 → 自动验证 → 模拟测试 → Godot 渲染
```

---

## 开发进度

### ✅ 已完成
- 10 份完整设计文档 (~50,000 字)
- 9 个 JSON Schema (200+ 字段)
- 61 个数据驱动剧情节点
- 100 个历史事件定义
- 8 大世界状态模拟引擎
- Godot 2D 原型 (主菜单/剧情/地图/存档)
- 玩家身份系统 (15 角色动态叙事)

### 🚧 进行中
- 章节 4-5 剧情节点 (巫妖崛起 + 巫妖大战)
- 战斗系统 Godot 实现
- 角色立绘与美术资源

### 📋 未来计划
- 300+ 剧情节点 / 45 个结局
- Godot 3D 升级 (数据层已预留 `position_3d`/`model_3d`)
- Android 移动端导出
- Mod 支持 (自定义 JSON 数据包)

---

## 哲学

> **数据即游戏。引擎只是解释器。**

- 所有游戏内容以 JSON 存储，引擎无关
- Schema 是契约——AI 和人类都必须遵守
- 世界不是静止的——即使玩家不干预，洪荒也会自行演化
- 单人 + AI = 无限可能

---

## 许可

MIT License

---

*🤖 本项目由 Claude Code 辅助开发。AI 生成剧情内容，人类负责审核与设计方向。*
