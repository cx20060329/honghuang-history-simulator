# SaveSystem.gd — 存档管理 (Autoload)
# 支持 9 个存档槽。JSON 格式存储，跨平台兼容。
extends Node

const SAVE_DIR: String = "user://saves/"
const MAX_SLOTS: int = 9
const SAVE_EXT: String = ".honghuang"

func _ready() -> void:
	_ensure_save_dir()

func _ensure_save_dir() -> void:
	if not DirAccess.dir_exists_absolute(SAVE_DIR):
		DirAccess.make_dir_absolute(SAVE_DIR)

# 存档
func save_game(slot: int) -> bool:
	if slot < 1 or slot > MAX_SLOTS: return false

	var gm = get_node_or_null("/root/GameManager")
	if not gm: return false

	var save_data: Dictionary = {
		"meta": {
			"version": "1.0.0",
			"slot": slot,
			"saved_at": Time.get_datetime_string_from_system(),
			"play_time": Time.get_ticks_msec() / 1000,
			"character_name": gm.character_data.get("name", ""),
			"current_node": gm.current_node_id,
			"node_count": gm.node_counter
		},
		"player_state": gm.get_save_data(),
		"world_state": gm.world_state.duplicate()
	}

	var path = _slot_path(slot)
	var json_text = JSON.stringify(save_data, "\t")
	var file = FileAccess.open(path, FileAccess.WRITE)
	if not file: return false
	file.store_string(json_text)
	file.close()

	gm.game_saved.emit(slot)
	print("SaveSystem: Game saved to slot ", slot)
	return true

# 读档
func load_game(slot: int) -> Dictionary:
	if slot < 1 or slot > MAX_SLOTS: return _error("Invalid slot")

	var path = _slot_path(slot)
	if not FileAccess.file_exists(path): return _error("No save in slot " + str(slot))

	var file = FileAccess.open(path, FileAccess.READ)
	if not file: return _error("Cannot read slot " + str(slot))

	var text = file.get_as_text()
	file.close()

	var json = JSON.new()
	var err = json.parse(text)
	if err != OK: return _error("Save corrupted: " + json.get_error_message())

	var data = json.data
	var gm = get_node_or_null("/root/GameManager")
	if gm: gm.load_save_data(data.player_state)

	print("SaveSystem: Game loaded from slot ", slot)
	return {"success": true, "meta": data.meta, "slot": slot}

# 获取存档信息 (不加载)
func get_save_info(slot: int) -> Dictionary:
	if slot < 1 or slot > MAX_SLOTS: return {}
	var path = _slot_path(slot)
	if not FileAccess.file_exists(path): return {}
	var file = FileAccess.open(path, FileAccess.READ)
	if not file: return {}
	var text = file.get_as_text()
	file.close()
	var json = JSON.new()
	if json.parse(text) != OK: return {}
	var meta = json.data.get("meta", {})
	return meta

# 获取所有存档槽信息
func get_all_save_slots() -> Array[Dictionary]:
	var slots: Array[Dictionary] = []
	for i in range(1, MAX_SLOTS + 1):
		var info = get_save_info(i)
		if info.is_empty():
			slots.append({"slot": i, "empty": true})
		else:
			slots.append({"slot": i, "empty": false, "info": info})
	return slots

# 删除存档
func delete_save(slot: int) -> bool:
	var path = _slot_path(slot)
	if FileAccess.file_exists(path):
		DirAccess.remove_absolute(path)
		print("SaveSystem: Deleted save slot ", slot)
		return true
	return false

# 自动存档
func auto_save() -> int:
	for i in range(MAX_SLOTS, 0, -1):
		if _slot_empty(i):
			save_game(i)
			return i
	save_game(MAX_SLOTS)
	return MAX_SLOTS

func _slot_empty(slot: int) -> bool:
	return not FileAccess.file_exists(_slot_path(slot))

func _slot_path(slot: int) -> String:
	return SAVE_DIR + "save_" + str(slot) + SAVE_EXT

func _error(msg: String) -> Dictionary:
	push_warning("SaveSystem: " + msg)
	return {"success": false, "error": msg}
