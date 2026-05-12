# ui_world_hud.gd — 世界状态显示面板
# 显示实时世界状态变量，可按 Tab 切换显隐
extends Panel

@onready var grid: GridContainer = $GridContainer

var state_labels: Dictionary = {}
var state_names: Dictionary = {
	"spiritual_density": "灵气浓度",
	"tiandao_stability": "天道稳定",
	"wu_clan_power": "巫族势力",
	"yao_clan_power": "妖族势力",
	"demon_influence": "魔道扩散",
	"human_development": "人族发展",
	"hongjun_state": "鸿钧状态",
	"luohuo_state": "罗睺状态"
}

func _ready() -> void:
	var gm = get_node_or_null("/root/GameManager")
	if gm:
		gm.world_ticked.connect(_on_world_ticked)
		gm.state_changed.connect(_on_state_changed)
	_refresh_all()

func _refresh_all() -> void:
	var gm = get_node_or_null("/root/GameManager")
	if not gm: return
	var ws = gm.world_state
	# 获取当前值。如果是 WORLD_STATE.json 结构，取 _current_values
	var values = ws.get("_current_values", ws)
	for child in grid.get_children():
		child.queue_free()
	state_labels.clear()

	for state_id in state_names:
		var hbox = HBoxContainer.new()
		var name_label = Label.new()
		name_label.text = state_names[state_id]
		name_label.add_theme_color_override("font_color", Color(0.545, 0.545, 0.545))
		name_label.custom_minimum_size = Vector2(80, 20)
		hbox.add_child(name_label)

		var bar = ProgressBar.new()
		bar.custom_minimum_size = Vector2(120, 16)
		var val = values.get(state_id, 0)
		if state_id.ends_with("_state"):
			bar.visible = false
			var val_label = Label.new()
			val_label.text = str(val)
			hbox.add_child(val_label)
			state_labels[state_id] = val_label
		else:
			bar.max_value = 100
			bar.value = float(val) if val is float else float(val)
			# 颜色根据状态类型
			match state_id:
				"demon_influence": bar.add_theme_color_override("font_color", Color(0.769, 0.118, 0.227))
				"tiandao_stability": bar.add_theme_color_override("font_color", Color(0.831, 0.686, 0.216))
				_: bar.add_theme_color_override("font_color", Color(0.290, 0.565, 0.851))
			hbox.add_child(bar)
			state_labels[state_id] = bar
		grid.add_child(hbox)

func _on_world_ticked(_delta: Dictionary) -> void:
	_refresh_all()

func _on_state_changed(key: String, _old, _new) -> void:
	if key.begins_with("world_"):
		var state_id = key.replace("world_", "")
		if state_labels.has(state_id):
			var widget = state_labels[state_id]
			if widget is ProgressBar:
				widget.value = float(_new)
			elif widget is Label:
				widget.text = str(_new)
