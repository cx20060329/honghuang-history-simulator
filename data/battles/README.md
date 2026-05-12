# 战斗数据目录

存放战斗相关数据。

## 文件格式

- enemies.json (敌人数据)
- skills.json (技能数据)
- formations.json (阵法数据)
- boss_encounters.json (Boss 战数据)

## 敌人数据结构

```json
{
  "id": "enemy_luohuo_demon_general",
  "name": "罗睺麾下魔将",
  "attributes": {
    "hp": 300,
    "attack": 90,
    "defense": 60,
    "speed": 45,
    "critRate": 15
  },
  "skills": ["skill_demon_strike", "skill_corruption_aura"],
  "loot": [
    {"item": "item_demon_core", "dropRate": 0.3}
  ]
}
```

## 技能数据结构

```json
{
  "id": "skill_sun_true_fire",
  "name": "太阳真火",
  "type": "active",
  "multiplier": 1.5,
  "cooldown": 2,
  "cost": {"daohang": 5},
  "effects": [
    {"type": "burn", "duration": 3, "damagePerTurn": 10}
  ]
}
```
