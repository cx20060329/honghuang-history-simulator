# GameManager.gd — 游戏全局状态管理 (Autoload)
# 洪荒历史模拟器 — 数据驱动架构核心
extends Node

# 信号
signal game_loaded()
signal node_changed(node_id: String)
signal world_ticked(delta: Dictionary)
signal state_changed(key: String, old_val, new_val)
signal choice_made(node_id: String, choice_id: String)
signal game_saved(slot: int)
signal game_ended(ending_type: String)

# 核心状态
var current_node_id: String = ""
var character_data: Dictionary = {}
var attributes: Dictionary = {}
var flags: Dictionary = {}
var relationships: Dictionary = {}
var items: Array = []
var buffs: Array = []
var history: Array = []
var achievements: Array = []
var cultivation_cooldown: int = 0
var is_dead: bool = false
var game_complete: bool = false

# 世界状态
var world_state: Dictionary = {}
var node_counter: int = 0
var tick_interval: int = 3

# 游戏数据缓存
var all_nodes: Dictionary = {}
var all_characters: Dictionary = {}
var all_items: Dictionary = {}
var all_skills: Dictionary = {}

func _ready() -> void:
	_load_base_data()

func _load_base_data() -> void:
	var loader = get_node_or_null("/root/DataLoader")
	if not loader:
		push_error("DataLoader not found!")
		return
	all_nodes = loader.load_nodes()
	all_characters = loader.load_characters()
	world_state = loader.load_world_state()
	all_items = loader.load_items()
	all_skills = loader.load_skills()

# 开始新游戏
func new_game(character_id: String) -> void:
	var char_data = all_characters.get(character_id, {})
	if char_data.is_empty():
		push_error("Character not found: " + character_id)
		return

	character_data = char_data
	_initialize_attributes(char_data)
	_initialize_relationships(char_data)
	_initialize_items(char_data)
	flags.clear()
	buffs.clear()
	history.clear()
	achievements.clear()
	is_dead = false
	game_complete = false
	node_counter = 0

	current_node_id = "node_c1_chaos_birth"
	var pi = get_node_or_null("/root/PlayerIdentity")
	if pi: pi.set_player(character_id)
	game_loaded.emit()

func _initialize_attributes(char_data: Dictionary) -> void:
	var attrs = char_data.get("attributes", {})
	for attr_name in ["genjiao", "qiyun", "daohang", "shengwang", "xinxing"]:
		var cfg = attrs.get(attr_name, {})
		attributes[attr_name] = cfg.get("default", 50)

func _initialize_relationships(char_data: Dictionary) -> void:
	var rels = char_data.get("startingRelationships", [])
	for rel in rels:
		relationships[rel.characterId] = rel.value

func _initialize_items(char_data: Dictionary) -> void:
	items = char_data.get("startingItems", []).duplicate()

# 获取当前节点
func get_current_node() -> Dictionary:
	return all_nodes.get(current_node_id, {})

# 执行选择
func make_choice(choice: Dictionary) -> void:
	if is_dead or game_complete:
		return
	_apply_effects(choice.get("effects", []))
	choice_made.emit(current_node_id, choice.id)
	current_node_id = choice.nextNodeId
	history.append(current_node_id)
	node_counter += 1
	_check_death()
	_check_achievements()
	_tick_world_if_needed()
	node_changed.emit(current_node_id)

# 自动跳转 (story 节点)
func auto_advance() -> void:
	var node = get_current_node()
	if node.is_empty(): return
	var next_nodes = node.get("nextNodes", {})
	var next_id = next_nodes.get("auto", "") if next_nodes is Dictionary else node.get("autoNextId", "")
	if next_id.is_empty(): return
	current_node_id = next_id
	history.append(current_node_id)
	node_counter += 1
	_check_death()
	_tick_world_if_needed()
	node_changed.emit(current_node_id)

# 修炼
func cultivate(mode: String) -> Dictionary:
	if cultivation_cooldown > 0:
		return {"success": false, "reason": "冷却中", "cooldown": cultivation_cooldown}

	var genjiao = get_attr("genjiao")
	var xinxing = get_attr("xinxing")
	var daohang = get_attr("daohang")

	if mode == "wudao":
		var success_rate = genjiao * 0.7 + xinxing * 0.3
		if randf() * 100 < success_rate:
			var gain = int(genjiao * 0.3 + randi_range(0, int(xinxing * 0.2)))
			modify_attr("daohang", gain)
			cultivation_cooldown = 3
			return {"success": true, "mode": "wudao", "gain": gain}
		else:
			var loss = int(daohang * 0.1 + randi_range(5, 15))
			modify_attr("daohang", -loss)
			cultivation_cooldown = 3
			return {"success": false, "mode": "wudao", "loss": loss, "reason": "悟道失败"}

	elif mode == "biguan":
		var gain = int(genjiao * 0.15 + randi_range(3, 8))
		modify_attr("daohang", gain)
		cultivation_cooldown = 3
		return {"success": true, "mode": "biguan", "gain": gain}

	return {"success": false, "reason": "未知修炼模式"}

# 属性操作
func get_attr(name: String) -> int:
	return clampi(attributes.get(name, 50), 0, 100)

func modify_attr(name: String, delta: int) -> void:
	var old = get_attr(name)
	attributes[name] = clampi(old + delta, 0, 100)
	state_changed.emit("attr_" + name, old, attributes[name])
	if (name == "qiyun" or name == "daohang") and attributes[name] <= 0:
		_check_death()

func set_flag(name: String, value = true) -> void:
	flags[name] = value

func has_flag(name: String) -> bool:
	return flags.get(name, false) != false

# 效果执行
func _apply_effects(effects: Array) -> void:
	for eff in effects:
		match eff.type:
			"attribute_change":
				modify_attr(eff.target, eff.value)
			"flag_set":
				set_flag(eff.target, eff.value)
			"flag_clear":
				flags.erase(eff.target)
			"relationship_change":
				var cur = relationships.get(eff.target, 0)
				relationships[eff.target] = clampi(cur + eff.value, -100, 100)
			"item_add":
				if not items.has(eff.target):
					items.append(eff.target)
			"item_remove":
				items.erase(eff.target)
			"buff_add":
				_add_buff(eff.target, eff.get("duration", 5))
			"buff_remove":
				_remove_buff(eff.target)
			"achievement_unlock":
				if not achievements.has(eff.target):
					achievements.append(eff.target)
			"world_state_change":
				_modify_world_state(eff.target, eff.value)
			"death":
				is_dead = true
				game_ended.emit("death")
			"ending":
				game_complete = true
				game_ended.emit(eff.target)

func _add_buff(buff_id: String, duration: int) -> void:
	var existing = _find_buff(buff_id)
	if existing >= 0:
		buffs[existing].duration = max(buffs[existing].duration, duration)
		return
	var data_loader = get_node_or_null("/root/DataLoader")
	var buff_data = data_loader.get_buff_data(buff_id) if data_loader else {}
	buffs.append({
		"id": buff_id,
		"duration": duration,
		"name": buff_data.get("name", buff_id),
		"attribute": buff_data.get("attribute", ""),
		"value": buff_data.get("value", 0),
		"isDebuff": buff_data.get("isDebuff", false)
	})

func _remove_buff(buff_id: String) -> void:
	var idx = _find_buff(buff_id)
	if idx >= 0: buffs.remove_at(idx)

func _find_buff(buff_id: String) -> int:
	for i in range(buffs.size()):
		if buffs[i].id == buff_id: return i
	return -1

func _tick_buffs() -> void:
	var expired: Array[String] = []
	for i in range(buffs.size() - 1, -1, -1):
		buffs[i].duration -= 1
		if buffs[i].duration <= 0:
			expired.append(buffs[i].id)
			buffs.remove_at(i)

func get_attr_with_buffs(name: String) -> int:
	var val = get_attr(name)
	for buff in buffs:
		if buff.attribute == name or buff.attribute == "all":
			val += buff.value
	return clampi(val, 0, 100)

# 世界演化
func _tick_world_if_needed() -> void:
	if node_counter % tick_interval == 0 and node_counter > 0:
		_tick_buffs()
		var delta = _calculate_world_tick()
		world_ticked.emit(delta)

func _calculate_world_tick() -> Dictionary:
	var delta: Dictionary = {}
	var rules = world_state.get("evolutionRules", {}).get("rules", {})
	var phase = _get_current_phase()

	for state_id in rules:
		var rule = rules[state_id]
		var change: float = rule.get("perTick", 0)
		for mod in rule.get("modifiers", []):
			if _evaluate_condition(mod.get("condition", "")):
				change += mod.delta
		for pm in rule.get("phaseModifiers", []):
			if pm.phase == phase:
				change += pm.delta
		if change != 0:
			_modify_world_state(state_id, change)
			delta[state_id] = change

	return delta

func _modify_world_state(key: String, delta: float) -> void:
	var state = world_state.get("initialState", {}).get(key, {})
	if state.is_empty(): return
	var cur = world_state.get(key, state.get("initial", 50))
	var new_val = clampf(cur + delta, state.get("min", 0), state.get("max", 100))
	world_state[key] = new_val
	state_changed.emit("world_" + key, cur, new_val)

func _get_current_phase() -> String:
	var node = get_current_node()
	if node.is_empty(): return "dragon_phoenix_war"
	return node.get("phase", "dragon_phoenix_war")

func _evaluate_condition(cond_str: String) -> bool:
	if cond_str.is_empty(): return false
	var parts = cond_str.split(" ")
	if parts.size() < 3: return false
	var target = parts[0]
	var op = parts[1]
	var threshold = parts[2].to_float()
	var val = world_state.get(target, 0)
	match op:
		">": return val > threshold
		"<": return val < threshold
		">=": return val >= threshold
		"<=": return val <= threshold
		"==": return val == threshold
	return false

func _check_death() -> void:
	if get_attr("qiyun") <= 0:
		is_dead = true
		game_ended.emit("qiyun_depleted")
	elif get_attr("daohang") <= 0:
		is_dead = true
		game_ended.emit("daohang_depleted")

func _check_achievements() -> void:
	pass

# 存档
func get_save_data() -> Dictionary:
	return {
		"character_id": character_data.get("id", ""),
		"attributes": attributes.duplicate(),
		"flags": flags.duplicate(),
		"relationships": relationships.duplicate(),
		"items": items.duplicate(),
		"buffs": buffs.duplicate(),
		"achievements": achievements.duplicate(),
		"current_node_id": current_node_id,
		"history": history.duplicate(),
		"node_counter": node_counter,
		"world_state": world_state.duplicate(),
		"is_dead": is_dead,
		"game_complete": game_complete
	}

func load_save_data(data: Dictionary) -> void:
	character_data = all_characters.get(data.get("character_id", ""), {})
	attributes = data.get("attributes", {})
	flags = data.get("flags", {})
	relationships = data.get("relationships", {})
	items = data.get("items", [])
	buffs = data.get("buffs", [])
	achievements = data.get("achievements", [])
	current_node_id = data.get("current_node_id", "")
	history = data.get("history", [])
	node_counter = data.get("node_counter", 0)
	world_state = data.get("world_state", {})
	is_dead = data.get("is_dead", false)
	game_complete = data.get("game_complete", false)
	var pi = get_node_or_null("/root/PlayerIdentity")
	if pi: pi.set_player(data.get("character_id", ""))
	game_loaded.emit()
