# ui_story_screen.gd — 剧情界面
# 核心游戏界面：叙事文本 + 选项 + HUD
extends Control

@onready var story_title: Label = $MainLayout/StoryPanel/TitleLabel
@onready var story_content: RichTextLabel = $MainLayout/StoryPanel/ContentLabel
@onready var inner_monologue: Label = $MainLayout/StoryPanel/InnerMonologue
@onready var dialogue_box: Panel = $MainLayout/StoryPanel/DialogueBox
@onready var speaker_label: Label = $MainLayout/StoryPanel/DialogueBox/SpeakerLabel
@onready var dialogue_text: Label = $MainLayout/StoryPanel/DialogueBox/DialogueText
@onready var choices_container: VBoxContainer = $MainLayout/ChoicesContainer
@onready var hud: Control = $HUD
@onready var action_panel: Panel = $ActionPanel

var typewriter_tween: Tween
var current_choices: Array = []
var is_typing: bool = false
var full_text: String = ""
var char_index: int = 0
const TYPE_SPEED: float = 0.025

func _ready() -> void:
	var gm = get_node_or_null("/root/GameManager")
	if gm:
		gm.node_changed.connect(_on_node_changed)
		gm.state_changed.connect(_on_state_changed)
		gm.game_ended.connect(_on_game_ended)
		_on_node_changed(gm.current_node_id)
	_refresh_hud()

func _on_node_changed(_node_id: String) -> void:
	var gm = get_node_or_null("/root/GameManager")
	if not gm: return
	var node = gm.get_current_node()
	if node.is_empty(): return
	_render_node(node)

func _render_node(raw_node: Dictionary) -> void:
	var pi = get_node_or_null("/root/PlayerIdentity")
	# 应用玩家身份过滤
	var node = pi.filter_node(raw_node) if pi else raw_node

	story_title.text = node.get("title", "")
	# 打字机效果 - 应用文本替换
	var raw_text = node.get("narration", "")
	full_text = pi.substitute_narration(raw_text) if pi else raw_text
	char_index = 0
	story_content.text = ""
	if typewriter_tween and typewriter_tween.is_valid():
		typewriter_tween.kill()
	typewriter_tween = create_tween()
	typewriter_tween.tween_method(_typewrite_char, 0, full_text.length(), full_text.length() * TYPE_SPEED)
	# 内心独白 - 应用替换
	var mono = node.get("innerMonologue", "")
	mono = pi.substitute_narration(mono) if pi else mono
	inner_monologue.visible = not mono.is_empty()
	inner_monologue.text = "「" + mono + "」"
	# 对话 - 过滤speaker是玩家的情况
	var dialogue = node.get("dialogue")
	if dialogue is Dictionary and not dialogue.is_empty():
		var raw_speaker = dialogue.get("speaker", "")
		var raw_dialogue = dialogue.get("text", "")
		if pi and pi.is_player_name(raw_speaker):
			# 玩家自己的对话→隐藏(内心已经体现了)
			dialogue_box.visible = false
		else:
			dialogue_box.visible = true
			speaker_label.text = pi.substitute_speaker(raw_speaker) if pi else raw_speaker
			dialogue_text.text = pi.substitute_dialogue(raw_dialogue) if pi else raw_dialogue
	else:
		dialogue_box.visible = false
	# 选项
	if node.type == "choice":
		_populate_choices(node.get("choices", []))
	else:
		_clear_choices()
	# 自动推进 story 节点
	if node.type == "story":
		_clear_choices()
		_show_continue_button()

func _typewrite_char(idx: int) -> void:
	story_content.text = full_text.substr(0, idx)

func _populate_choices(choices: Array) -> void:
	_clear_choices()
	current_choices = choices
	var gm = get_node_or_null("/root/GameManager")
	for choice in choices:
		var btn = Button.new()
		var conds = choice.get("conditions", [])
		var available = _check_conditions(conds, gm)
		btn.text = choice.get("text", "")
		if not choice.get("description", "").is_empty():
			btn.text += "\n  " + choice.description
		btn.disabled = not available
		if not available and choice.has("lockedHint"):
			btn.text += "\n  [锁] " + choice.lockedHint
		btn.alignment = HORIZONTAL_ALIGNMENT_LEFT
		btn.custom_minimum_size = Vector2(600, 50)
		_style_choice_button(btn, available)
		btn.pressed.connect(func(): _on_choice_selected(choice))
		choices_container.add_child(btn)

func _check_conditions(conditions: Array, gm) -> bool:
	if conditions.is_empty(): return true
	for cond in conditions:
		match cond.type:
			"attribute":
				if gm.get_attr(cond.target) < cond.value if cond.operator == ">=" else false:
					return false
			"flag":
				if not gm.has_flag(cond.target): return false
			"character":
				if gm.character_data.id != cond.target: return false
	return true

func _style_choice_button(btn: Button, available: bool) -> void:
	var style = StyleBoxFlat.new()
	style.bg_color = Color(0.086, 0.125, 0.243, 0.9)
	style.border_width_left = 2
	style.border_color = Color(0.545, 0.451, 0.333) if available else Color(0.3, 0.3, 0.3)
	style.corner_radius_top_right = 4
	style.corner_radius_bottom_right = 4
	btn.add_theme_stylebox_override("normal", style)

	var hover_style = style.duplicate()
	hover_style.border_color = Color(0.831, 0.686, 0.216) if available else Color(0.3, 0.3, 0.3)
	hover_style.bg_color = Color(0.12, 0.16, 0.3, 0.9) if available else Color(0.086, 0.125, 0.243, 0.9)
	btn.add_theme_stylebox_override("hover", hover_style)

	btn.add_theme_color_override("font_color", Color(0.960, 0.902, 0.784) if available else Color(0.4, 0.4, 0.4))

func _on_choice_selected(choice: Dictionary) -> void:
	var gm = get_node_or_null("/root/GameManager")
	if gm: gm.make_choice(choice)

func _clear_choices() -> void:
	for child in choices_container.get_children():
		child.queue_free()

func _show_continue_button() -> void:
	var btn = Button.new()
	btn.text = "—— 继 续 ——"
	btn.alignment = HORIZONTAL_ALIGNMENT_CENTER
	btn.custom_minimum_size = Vector2(200, 40)
	btn.pressed.connect(func():
		var gm = get_node_or_null("/root/GameManager")
		if gm: gm.auto_advance()
	)
	_style_continue_button(btn)
	choices_container.add_child(btn)

func _style_continue_button(btn: Button) -> void:
	var style = StyleBoxFlat.new()
	style.bg_color = Color(0, 0, 0, 0)
	style.border_width_top = 1
	style.border_color = Color(0.545, 0.451, 0.333)
	btn.add_theme_stylebox_override("normal", style)
	btn.add_theme_color_override("font_color", Color(0.831, 0.686, 0.216))
	btn.add_theme_font_size_override("font_size", 16)

func _on_state_changed(key: String, _old, _new) -> void:
	if key.begins_with("attr_"):
		_refresh_hud()

func _refresh_hud() -> void:
	var gm = get_node_or_null("/root/GameManager")
	if not gm: return
	var hud = $HUD
	var attr_names = {"genjiao": "根脚", "qiyun": "气运", "daohang": "道行", "shengwang": "声望", "xinxing": "心性"}
	var text = ""
	for attr in ["genjiao", "qiyun", "daohang", "shengwang", "xinxing"]:
		var val = gm.get_attr_with_buffs(attr)
		var color = "green" if val > 70 else ("gold" if val > 40 else "red")
		text += attr_names[attr] + ": " + str(val) + "  "
	hud.get_node("AttrLabel").text = text

func _on_game_ended(_ending_type: String) -> void:
	var gm = get_node_or_null("/root/GameManager")
	var reason = ""
	if gm.is_dead:
		reason = "气运耗尽，天命已绝。" if gm.get_attr("qiyun") <= 0 else "道行尽毁，元神消散。"
	var label = Label.new()
	label.text = "终 章\n\n" + reason + "\n\n你的洪荒之旅，至此终结。"
	label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	label.add_theme_font_size_override("font_size", 32)
	label.add_theme_color_override("font_color", Color(0.831, 0.686, 0.216))
	add_child(label)

func _input(event: InputEvent) -> void:
	if event.is_action_pressed("ui_cancel"):
		$ActionPanel.visible = not $ActionPanel.visible
