# 任务数据目录

存放所有任务定义。

## 文件格式

- main_quests.json (主线任务)
- side_quests.json (支线任务)
- hidden_quests.json (隐藏任务)
- character_quests.json (角色专属任务)

## 任务数据结构

```json
{
  "id": "quest_main_01",
  "category": "main",
  "chapter": 1,
  "title": "任务标题",
  "description": "洪荒史诗风格的描述",
  "prerequisites": {},
  "stages": [],
  "rewards": {}
}
```

完整规范参考 `docs/EVENT_TREE.md`。
