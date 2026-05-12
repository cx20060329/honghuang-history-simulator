# ui_main_menu.gd — 主界面
# 类太吾绘卷风格：竖排标题 → 角色选择 → 开始/读档
extends Control

@onready var title_label: Label = $VBoxContainer/TitleLabel
@onready var subtitle_label: Label = $VBoxContainer/SubtitleLabel
@onready var character_grid: GridContainer = $VBoxContainer/CharScroll/CharacterGrid
@onready var new_game_btn: Button = $VBoxContainer/BtnContainer/NewGameBtn
@onready var load_game_btn: Button = $VBoxContainer/BtnContainer/LoadGameBtn
@onready var char_detail_panel: Panel = $CharDetailPanel
@onready var save_slots_panel: Panel = $SaveSlotsPanel

var selected_character_id: String = ""
var character_cards: Array[Button] = []

func _ready() -> void:
	_setup_ui_style()
	_load_characters()
	_connect_signals()
	# 播放菜单BGM
	var am = get_node_or_null("/root/AudioManager")
	if am: am.play_bgm("bgm_main_menu")

func _setup_ui_style() -> void:
	title_label.text = "洪 荒 历 史 模 拟 器"
	title_label.add_theme_font_size_override("font_size", 48)
	title_label.add_theme_color_override("font_color", Color(0.831, 0.686, 0.216))
	subtitle_label.text = "天 地 为 棋 盘  ·  众 生 为 棋 子"
	subtitle_label.add_theme_color_override("font_color", Color(0.545, 0.545, 0.545))

func _load_characters() -> void:
	var dl = get_node_or_null("/root/DataLoader")
	if not dl: return
	var chars = dl.get_character_list()
	for child in character_grid.get_children():
		child.queue_free()
	character_cards.clear()
	for c in chars:
		var card = _create_character_card(c)
		character_grid.add_child(card)
		character_cards.append(card)

func _create_character_card(char_info: Dictionary) -> Button:
	var btn = Button.new()
	btn.text = char_info.name + "\n" + char_info.title
	btn.alignment = HORIZONTAL_ALIGNMENT_CENTER
	btn.custom_minimum_size = Vector2(120, 80)
	btn.pressed.connect(func(): _on_character_selected(char_info.id))
	# 古风样式
	var style = StyleBoxFlat.new()
	style.bg_color = Color(0.086, 0.125, 0.243, 1.0)
	style.border_width_left = 1
	style.border_color = Color(0.545, 0.451, 0.333)
	style.corner_radius_top_left = 4
	style.corner_radius_top_right = 4
	style.corner_radius_bottom_left = 4
	style.corner_radius_bottom_right = 4
	btn.add_theme_stylebox_override("normal", style)

	var hover_style = style.duplicate()
	hover_style.border_color = Color(0.831, 0.686, 0.216)
	hover_style.bg_color = Color(0.12, 0.16, 0.3, 1.0)
	btn.add_theme_stylebox_override("hover", hover_style)

	btn.add_theme_color_override("font_color", Color(0.960, 0.902, 0.784))
	return btn

func _on_character_selected(char_id: String) -> void:
	selected_character_id = char_id
	var dl = get_node_or_null("/root/DataLoader")
	var char_data = dl.get_character(char_id)
	_show_char_detail(char_data)
	# 高亮选中
	for card in character_cards:
		var style = card.get_theme_stylebox("normal")
		if card.text.begins_with(char_data.name):
			var sel = style.duplicate()
			sel.border_color = Color(0.831, 0.686, 0.216)
			sel.border_width_left = 2
			card.add_theme_stylebox_override("normal", sel)

func _show_char_detail(char_data: Dictionary) -> void:
	char_detail_panel.visible = true
	var detail_text = "【" + char_data.get("name", "") + "】" + char_data.get("title", "") + "\n\n"
	detail_text += "势力: " + char_data.get("faction", "") + "\n"
	detail_text += "背景: " + char_data.get("background", "") + "\n\n"
	var attrs = char_data.get("attributes", {})
	for attr in ["genjiao", "qiyun", "daohang", "shengwang", "xinxing"]:
		var name_map = {"genjiao":"根脚","qiyun":"气运","daohang":"道行","shengwang":"声望","xinxing":"心性"}
		detail_text += name_map[attr] + ": " + str(attrs[attr].default) + " "
	char_detail_panel.get_node("DetailLabel").text = detail_text

func _connect_signals() -> void:
	new_game_btn.pressed.connect(_on_new_game)
	load_game_btn.pressed.connect(_on_show_load)

func _on_new_game() -> void:
	if selected_character_id.is_empty(): return
	var gm = get_node_or_null("/root/GameManager")
	if gm: gm.new_game(selected_character_id)
	get_tree().change_scene_to_file("res://scenes/ui_story_screen.tscn")

func _on_show_load() -> void:
	save_slots_panel.visible = true
	var ss = get_node_or_null("/root/SaveSystem")
	if not ss: return
	var slots = ss.get_all_save_slots()
	var grid = save_slots_panel.get_node("SlotsGrid")
	for child in grid.get_children(): child.queue_free()
	for s in slots:
		var btn = Button.new()
		if s.empty:
			btn.text = "槽位 " + str(s.slot) + "\n[空]"
			btn.disabled = true
		else:
			var info = s.info
			btn.text = info.get("character_name", "???") + "\n" + info.get("saved_at", "")
			btn.pressed.connect(func(): _on_load_slot(s.slot))
		btn.custom_minimum_size = Vector2(200, 60)
		grid.add_child(btn)

func _on_load_slot(slot: int) -> void:
	var ss = get_node_or_null("/root/SaveSystem")
	if ss and ss.load_game(slot).success:
		get_tree().change_scene_to_file("res://scenes/ui_story_screen.tscn")
