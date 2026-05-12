# 事件数据目录

存放所有剧情节点数据。

## 文件格式

按章节拆分:
- chapter_01_dragon_phoenix_war.json
- chapter_02_dao_mo_war.json
- chapter_03_zixiao_palace.json
- chapter_04_wu_yao_rise.json
- chapter_05_wu_yao_war.json

## 节点数据结构

参考 `docs/EVENT_TREE.md` 和 `game_data_full.json` 中的 `storyNodes` 数组。

每个节点包含:
- id: 唯一标识
- chapter: 所属章节
- phase: 阶段标识
- type: story | choice | battle | ending
- title: 节点标题
- content: 剧情文本
- choices: 选项列表（choice类型）
- effects: 效果列表
- conditions: 触发条件
