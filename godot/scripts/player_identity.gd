# PlayerIdentity.gd — 玩家身份系统 (Autoload)
# 处理：文本替换 / NPC过滤 / 身份感知渲染
extends Node

# 当前玩家身份
var player_id: String = ""
var player_name: String = ""
var player_data: Dictionary = {}

# 15角色的自我指代表 (第三人称→第一人称/第二人称映射)
var self_ref_map: Dictionary = {
	"dijun":      {"replace": "你",     "alt": "帝俊", "faction": "yao"},
	"taiyi":      {"replace": "你",     "alt": "东皇太一", "faction": "yao"},
	"laozi":      {"replace": "你",     "alt": "老子", "faction": "daomen"},
	"yuanshi":    {"replace": "你",     "alt": "元始天尊", "faction": "daomen"},
	"tongtian":   {"replace": "你",     "alt": "通天教主", "faction": "daomen"},
	"kunpeng":    {"replace": "你",     "alt": "鲲鹏", "faction": "yao"},
	"hongyun":    {"replace": "你",     "alt": "红云老祖", "faction": "neutral"},
	"minghe":     {"replace": "你",     "alt": "冥河老祖", "faction": "neutral"},
	"xiwangmu":   {"replace": "你",     "alt": "西王母", "faction": "neutral"},
	"changxi":    {"replace": "你",     "alt": "常羲", "faction": "yao"},
	"nuwa":       {"replace": "你",     "alt": "女娲", "faction": "yao"},
	"houtu":      {"replace": "你",     "alt": "后土", "faction": "wu"},
	"yuanfeng":   {"replace": "你",     "alt": "元凤", "faction": "neutral"},
	"zulong":     {"replace": "你",     "alt": "祖龙", "faction": "neutral"},
	"shiqilin":   {"replace": "你",     "alt": "始麒麟", "faction": "neutral"},
}

# 每个角色的关联名称（角色名＋称号＋别名）
var char_names: Dictionary = {}

func _ready() -> void:
	_build_char_names()

func _build_char_names() -> void:
	var dl = get_node_or_null("/root/DataLoader")
	if not dl: return
	for char in dl.characters_cache.values():
		var names: Array[String] = [char.name]
		if char.has("title"): names.append(char.title)
		char_names[char.id] = names

# 初始化玩家身份
func set_player(character_id: String) -> void:
	player_id = character_id
	var dl = get_node_or_null("/root/DataLoader")
	if dl: player_data = dl.get_character(character_id)
	player_name = player_data.get("name", "")
	char_names[player_id] = [player_name]

# 玩家是否是某个角色
func is_player(char_id: String) -> bool:
	return player_id == char_id

# 某名字是否是玩家名字
func is_player_name(name_str: String) -> bool:
	if player_name.is_empty(): return false
	return name_str.contains(player_name)

# === 文本替换引擎 ===
# 将叙述中的玩家角色名替换为"你"
func substitute_narration(text: String) -> String:
	if player_name.is_empty(): return text
	var result = text

	# 替换玩家名字 + 相关称谓
	var names = char_names.get(player_id, [player_name])
	for nm in names:
		if nm.is_empty(): continue
		# "帝俊和太一" → "你和太一"
		result = result.replace(nm + "和", "你和")
		result = result.replace(nm + "与", "你与")
		# "帝俊、太一" → "你、太一"
		result = result.replace(nm + "、", "你、")
		# ",帝俊" → ",你"
		result = result.replace("，" + nm, "，你")
		# "帝俊的" → "你的"
		result = result.replace(nm + "的", "你的")
		# "帝俊手中" → "你手中"
		result = result.replace(nm, "你")

	return result

# 替换对话中的speaker
func substitute_speaker(speaker: String) -> String:
	if is_player_name(speaker): return player_name + "（你）"
	return speaker

# 替换对话文本（对话中别人对你说话）
func substitute_dialogue(text: String) -> String:
	if player_name.is_empty(): return text
	# "帝俊道友" → "道友"
	var result = text.replace(player_name + "道友", "道友")
	result = result.replace(player_name, "你")
	return result

# === NPC 过滤 ===
# 从NPC列表中移除玩家自己
func filter_npc_list(npc_ids: Array) -> Array:
	var filtered: Array = []
	for id in npc_ids:
		if id != player_id:
			filtered.append(id)
	return filtered

# 判断一个NPC是否应该显示
func should_show_npc(npc_id: String) -> bool:
	return npc_id != player_id

# === 节点过滤 ===
# 检查一个节点是否应该对当前玩家显示
func filter_node(node_data: Dictionary) -> Dictionary:
	if player_id.is_empty(): return node_data

	# 检查是否有玩家专属变体(merge, 不replace)
	var pv_key = "playerVariant_" + player_id
	if node_data.has(pv_key):
		var merged = node_data.duplicate()
		var variant = node_data[pv_key]
		for k in variant:
			merged[k] = variant[k]
		return merged

	# 过滤NPC列表
	if node_data.has("npcPresence"):
		node_data["npcPresence"] = filter_npc_list(node_data["npcPresence"])

	# 检查是否是其他角色的专属节点(玩家不应看到)
	var exclusive = node_data.get("characterExclusive", "")
	if not exclusive.is_empty() and exclusive != player_id:
		return _make_hidden_node(node_data)

	return node_data

# 将不应显示的节点标记为隐藏
func _make_hidden_node(node_data: Dictionary) -> Dictionary:
	var hidden = node_data.duplicate()
	hidden["_hidden"] = true
	hidden["narration"] = "此路径对你不可见。"
	return hidden

# 判断是否是"其他角色的专属剧情"
func is_other_character_node(node_data: Dictionary) -> bool:
	var exclusive = node_data.get("characterExclusive", "")
	return not exclusive.is_empty() and exclusive != player_id
