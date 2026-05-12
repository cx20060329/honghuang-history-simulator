# 地图数据目录

存放场景/地图定义数据。

## 文件格式

- world_map.json (世界大地图)
- chapter_01_map.json ~ chapter_05_map.json (各章节地图)

## 地图数据结构

```json
{
  "id": "map_honghuang_overworld",
  "name": "洪荒大地",
  "tileset": "honghuang_tileset",
  "width": 100,
  "height": 80,
  "locations": [
    {
      "id": "loc_sun_star",
      "name": "太阳星",
      "x": 50,
      "y": 10,
      "type": "divine_realm",
      "accessibleBy": ["yao_faction"],
      "connectedNodes": ["node_dijun_sun_star"]
    }
  ]
}
```

## 地点类型

- divine_realm: 神圣领域（紫霄宫、太阳星）
- faction_base: 势力据点（天庭、不周山）
- wilderness: 野外（洪荒大地）
- dungeon: 秘境/遗迹
- city: 城市/聚集地
