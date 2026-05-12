# DataLoader.gd — JSON 数据加载器 (Autoload)
# 从 data/ 和上级目录加载所有游戏数据，缓存为字典
extends Node

var data_root: String = ""
var nodes_cache: Dictionary = {}
var characters_cache: Dictionary = {}
var items_cache: Dictionary = {}
var skills_cache: Dictionary = {}
var world_state_cache: Dictionary = {}
var buffs_cache: Dictionary = {}

func _ready() -> void:
	_init_paths()
	_load_all()

func _init_paths() -> void:
	var proj = ProjectSettings.globalize_path("res://")
	data_root = proj.trim_suffix("/").trim_suffix("\\") + "/../data/"

func _load_all() -> void:
	_load_nodes_from_dialogues()
	_load_characters_from_game_data()
	_load_world_state()
	_load_items_from_game_data()
	_load_skills_from_game_data()
	print("DataLoader: Ready. Nodes=", nodes_cache.size(), " Chars=", characters_cache.size())

# === 节点加载 ===
func _load_nodes_from_dialogues() -> void:
	var dlg = data_root + "dialogues/"
	var files = _scan_dir(dlg, ".json")
	if files.is_empty():
		push_warning("DataLoader: No dialogue files found at " + dlg)
		return
	var all: Array[Dictionary] = []
	for f in files:
		var d = _read_json(dlg + f)
		if d.is_empty(): continue
		for node in d.get("nodes", []):
			all.append(node)
	for node in all:
		nodes_cache[node.id] = node
	print("DataLoader: Loaded ", nodes_cache.size(), " story nodes from ", files.size(), " files")

# === 角色加载 ===
func _load_characters_from_game_data() -> void:
	var d = _read_json(_game_data_path())
	for char in d.get("characters", []):
		characters_cache[char.id] = char
	if characters_cache.is_empty():
		_load_default_characters()
	print("DataLoader: Loaded ", characters_cache.size(), " characters")

# === 世界状态加载 ===
func _load_world_state() -> Dictionary:
	var d = _read_json(data_root + "WORLD_STATE.json")
	if not d.is_empty():
		world_state_cache = d
	return world_state_cache

# === 物品加载 ===
func _load_items_from_game_data() -> void:
	var d = _read_json(_game_data_path())
	var items_dict = d.get("items", {})
	if items_dict is Dictionary:
		for item_id in items_dict:
			items_cache[item_id] = items_dict[item_id]

# === 技能加载 ===
func _load_skills_from_game_data() -> void:
	var d = _read_json(_game_data_path())
	var skills_dict = d.get("skills", {})
	if skills_dict is Dictionary:
		for sid in skills_dict:
			skills_cache[sid] = skills_dict[sid]

# === 公共接口 ===
func load_nodes() -> Dictionary: return nodes_cache
func load_characters() -> Dictionary: return characters_cache
func load_world_state() -> Dictionary: return world_state_cache
func load_items() -> Dictionary: return items_cache
func load_skills() -> Dictionary: return skills_cache

func get_node_data(node_id: String) -> Dictionary:
	return nodes_cache.get(node_id, {})

func get_character(char_id: String) -> Dictionary:
	return characters_cache.get(char_id, {})

func get_buff_data(buff_id: String) -> Dictionary:
	if buffs_cache.has(buff_id): return buffs_cache[buff_id]
	var d = _read_json(_game_data_path())
	var buffs = d.get("buffs", {})
	if buffs is Dictionary: buffs_cache = buffs
	return buffs.get(buff_id, {})

func get_item(item_id: String) -> Dictionary:
	return items_cache.get(item_id, {})

func get_character_list() -> Array[Dictionary]:
	var list: Array[Dictionary] = []
	for char in characters_cache.values():
		list.append({
			"id": char.id, "name": char.name,
			"title": char.get("title", ""),
			"faction": char.get("faction", "")
		})
	return list

# === 工具方法 ===
func _game_data_path() -> String:
	return data_root.trim_suffix("/").trim_suffix("\\") + "/../game_data_full.json"

func _read_json(path: String) -> Dictionary:
	if not FileAccess.file_exists(path):
		push_warning("DataLoader: File not found: " + path)
		return {}
	var f = FileAccess.open(path, FileAccess.READ)
	if not f: return {}
	var text = f.get_as_text()
	f.close()
	var j = JSON.new()
	if j.parse(text) != OK:
		push_warning("DataLoader: JSON err in " + path.get_file() + ": " + j.get_error_message())
		return {}
	return j.data

func _scan_dir(dir_path: String, ext: String) -> PackedStringArray:
	var files: PackedStringArray = []
	if not DirAccess.dir_exists_absolute(dir_path): return files
	var dir = DirAccess.open(dir_path)
	if not dir: return files
	dir.list_dir_begin()
	var fn = dir.get_next()
	while not fn.is_empty():
		if not dir.current_is_dir() and fn.ends_with(ext):
			files.append(fn)
		fn = dir.get_next()
	dir.list_dir_end()
	return files

func _load_default_characters() -> void:
	characters_cache = {
		"dijun": {"id":"dijun","name":"帝俊","title":"妖皇","faction":"yao",
			"attributes":{"genjiao":{"min":80,"max":100,"default":95},"qiyun":{"min":60,"max":90,"default":75},"daohang":{"min":70,"max":95,"default":85},"shengwang":{"min":50,"max":100,"default":70},"xinxing":{"min":30,"max":80,"default":50}},"background":"先天三足金乌化形。"},
		"taiyi": {"id":"taiyi","name":"东皇太一","title":"东皇","faction":"yao",
			"attributes":{"genjiao":{"min":80,"max":100,"default":93},"qiyun":{"min":55,"max":85,"default":70},"daohang":{"min":70,"max":95,"default":88},"shengwang":{"min":50,"max":100,"default":75},"xinxing":{"min":35,"max":85,"default":55}},"background":"与帝俊并为妖族双皇。"},
		"nuwa": {"id":"nuwa","name":"女娲","title":"大地之母","faction":"yao",
			"attributes":{"genjiao":{"min":80,"max":100,"default":90},"qiyun":{"min":70,"max":95,"default":85},"daohang":{"min":65,"max":90,"default":80},"shengwang":{"min":70,"max":100,"default":85},"xinxing":{"min":60,"max":95,"default":80}},"background":"造化之道的化身。"}
	}
