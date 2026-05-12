# 对话数据目录

存放角色对话树数据。

## 文件格式

每个角色一个对话文件: `dialogues_{character_id}.json`

## 对话数据结构

```json
{
  "characterId": "dijun",
  "dialogues": [
    {
      "id": "dialogue_dijun_greeting",
      "trigger": "first_meeting",
      "conditions": [],
      "lines": [
        {
          "speaker": "dijun",
          "text": "朕乃妖皇帝俊。你...是何人？",
          "tone": "威严",
          "subtext": "在试探对方的来意与实力"
        }
      ],
      "playerResponses": [
        {
          "text": "在下散修，慕名而来",
          "effects": {"relationship": {"dijun": 5}},
          "nextLineId": "dialogue_dijun_response_01"
        }
      ]
    }
  ]
}
```

## 语气词典

参考 `docs/STYLE_GUIDE.md` 中的对话风格定义。
