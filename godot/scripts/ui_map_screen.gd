# ui_map_screen.gd — 基础地图界面
# 2D 俯视地图。显示已解锁地点，点击可触发对应节点或旅行。
extends Control

@onready var map_container: Control = $MapContainer
@onready var location_info: Panel = $LocationInfoPanel

var locations: Array[Dictionary] = []
var location_buttons: Dictionary = {}
var unlocked_locations: Array[String] = []

func _ready() -> void:
	_load_map_data()
	_render_map()

func _load_map_data() -> void:
	var dl = get_node_or_null("/root/DataLoader")
	if not dl: return
	# 加载世界地图数据
	var path = "res://../data/maps/world_map.json"
	var data = dl._read_json(path)
	if data.is_empty():
		# 使用默认地图数据
		locations = _default_locations()
	else:
		locations = data.get("locations", [])
	unlocked_locations = _get_unlocked()

func _default_locations() -> Array[Dictionary]:
	return [
		{"id": "loc_sun_star", "name": "太阳星", "type": "divine_realm", "position_2d": [600, 100], "icon": "icon_sun"},
		{"id": "loc_east_sea", "name": "东海龙宫", "type": "faction_base", "position_2d": [900, 400], "icon": "icon_dragon"},
		{"id": "loc_buzhou", "name": "不周山", "type": "wilderness", "position_2d": [500, 500], "icon": "icon_mountain"},
		{"id": "loc_phoenix", "name": "不死火山", "type": "faction_base", "position_2d": [200, 250], "icon": "icon_fire"},
		{"id": "loc_blood_sea", "name": "血海", "type": "wilderness", "position_2d": [200, 700], "icon": "icon_blood"},
		{"id": "loc_zixiao", "name": "紫霄宫", "type": "divine_realm", "position_2d": [600, -100], "icon": "icon_zixiao"}
	]

func _get_unlocked() -> Array[String]:
	var gm = get_node_or_null("/root/GameManager")
	if not gm: return ["loc_buzhou"]
	var unlocked: Array[String] = ["loc_buzhou"]
	match gm._get_current_phase():
		"dragon_phoenix_war":
			unlocked.append_array(["loc_sun_star", "loc_east_sea", "loc_phoenix"])
		"dao_mo_war":
			unlocked.append_array(["loc_sun_star", "loc_east_sea", "loc_phoenix", "loc_blood_sea"])
		"zixiao_palace":
			unlocked.append("loc_zixiao")
		_:
			unlocked.append_array(["loc_sun_star", "loc_east_sea", "loc_phoenix", "loc_blood_sea"])
	return unlocked

func _render_map() -> void:
	for loc in locations:
		var pos = loc.get("position_2d", [0, 0])
		var unlocked = loc.id in unlocked_locations
		var btn = Button.new()
		btn.position = Vector2(pos[0], pos[1]) - Vector2(20, 20)
		btn.size = Vector2(40, 40)
		btn.text = loc.name.substr(0, 1) if unlocked else "?"
		btn.tooltip_text = loc.name if unlocked else "未探索"
		btn.disabled = not unlocked
		btn.pressed.connect(func(): _on_location_clicked(loc))
		# 样式
		var style = StyleBoxFlat.new()
		style.bg_color = Color(0.086, 0.125, 0.243, 0.8) if unlocked else Color(0.05, 0.05, 0.1, 0.8)
		style.border_width_left = 2; style.border_width_top = 2
		style.border_width_right = 2; style.border_width_bottom = 2
		match loc.type:
			"divine_realm": style.border_color = Color(0.831, 0.686, 0.216)
			"faction_base": style.border_color = Color(0.290, 0.565, 0.851)
			"wilderness": style.border_color = Color(0.353, 0.604, 0.353)
			_: style.border_color = Color(0.545, 0.451, 0.333)
		style.corner_radius_top_left = 20; style.corner_radius_top_right = 20
		style.corner_radius_bottom_left = 20; style.corner_radius_bottom_right = 20
		btn.add_theme_stylebox_override("normal", style)
		btn.add_theme_color_override("font_color", Color(0.960, 0.902, 0.784) if unlocked else Color(0.3, 0.3, 0.3))
		map_container.add_child(btn)
		location_buttons[loc.id] = btn

func _on_location_clicked(loc: Dictionary) -> void:
	location_info.visible = true
	var info_text = "【" + loc.name + "】\n" + loc.get("type", "")
	location_info.get_node("InfoLabel").text = info_text
	# 如果有连接节点，可以触发
	var nodes = loc.get("connectedNodeIds", [])
	if not nodes.is_empty():
		var gm = get_node_or_null("/root/GameManager")
		if gm: gm.current_node_id = nodes[0]
		get_tree().change_scene_to_file("res://scenes/ui_story_screen.tscn")
