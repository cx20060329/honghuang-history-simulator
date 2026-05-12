# AudioManager.gd — 音频管理 (Autoload 桩)
extends Node

var bgm_player: AudioStreamPlayer
var sfx_player: AudioStreamPlayer
var current_bgm: String = ""
var bgm_volume: float = 0.8
var sfx_volume: float = 1.0

func _ready() -> void:
	bgm_player = AudioStreamPlayer.new()
	add_child(bgm_player)
	sfx_player = AudioStreamPlayer.new()
	add_child(sfx_player)

func play_bgm(bgm_id: String) -> void:
	if bgm_id == current_bgm: return
	current_bgm = bgm_id
	var path = "res://../assets/audio/" + bgm_id + ".ogg"
	if not FileAccess.file_exists(path):
		return
	var stream = load(path)
	if stream: bgm_player.stream = stream; bgm_player.play()

func stop_bgm() -> void: bgm_player.stop(); current_bgm = ""
func play_sfx(sfx_id: String) -> void: pass
func set_bgm_volume(v: float) -> void: bgm_volume = v; bgm_player.volume_db = linear_to_db(v)
func set_sfx_volume(v: float) -> void: sfx_volume = v
