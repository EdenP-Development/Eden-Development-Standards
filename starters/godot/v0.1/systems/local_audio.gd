extends Node
## Optional main-thread owner of native AudioStreamPlayer nodes.
## Caller supplies approved local streams; no global bus mutation or auto-resume.
enum Result { STARTED, INACTIVE, MUTED, LIMIT, INVALID }
var _active := false
var _closed := false
var _muted := false
var _music_level := 0.7
var _effects_level := 0.8
var _limit := 8
var _music: AudioStreamPlayer
var _effects: Array[AudioStreamPlayer] = []

func configure_limit(value: int) -> bool:
	if _closed or value < 1 or value > 32 or not _effects.is_empty():
		return false
	_limit = value
	return true

func set_levels(music: float, effects: float, muted: bool) -> bool:
	if _closed or not is_finite(music) or not is_finite(effects) or music < 0.0 or music > 1.0 or effects < 0.0 or effects > 1.0:
		return false
	_music_level = music
	_effects_level = effects
	_muted = muted
	if muted:
		stop_all()
	else:
		if is_instance_valid(_music):
			_music.volume_linear = music
		for player in _effects:
			player.volume_linear = effects
	return true

func set_active(value: bool) -> void:
	if _closed:
		return
	_active = value
	if not value:
		stop_all()

func _allowed(stream: AudioStream) -> int:
	if _closed or not _active or not is_inside_tree():
		return Result.INACTIVE
	if _muted:
		return Result.MUTED
	if stream == null:
		return Result.INVALID
	return Result.STARTED

func _player(stream: AudioStream, volume: float) -> AudioStreamPlayer:
	var player := AudioStreamPlayer.new()
	player.stream = stream
	player.volume_linear = volume
	add_child(player)
	player.play()
	return player

func play_music(stream: AudioStream) -> int:
	var result := _allowed(stream)
	if result != Result.STARTED:
		return result
	_release(_music)
	_music = _player(stream, _music_level)
	return Result.STARTED

func play_effect(stream: AudioStream) -> int:
	var result := _allowed(stream)
	if result != Result.STARTED:
		return result
	reap()
	if _effects.size() >= _limit:
		return Result.LIMIT
	_effects.append(_player(stream, _effects_level))
	return Result.STARTED

func _release(player: AudioStreamPlayer) -> void:
	if is_instance_valid(player):
		player.stop()
		player.stream = null
		# Detach immediately; deferred destruction is safe during signal handling.
		remove_child(player)
		player.queue_free()

func reap() -> void:
	if is_instance_valid(_music) and not _music.playing:
		_release(_music)
		_music = null
	for i in range(_effects.size() - 1, -1, -1):
		if not _effects[i].playing:
			_release(_effects[i])
			_effects.remove_at(i)

func stop_all() -> void:
	_release(_music)
	_music = null
	for player in _effects:
		_release(player)
	_effects.clear()

func music_playing() -> bool:
	return is_instance_valid(_music) and _music.playing

func effect_count() -> int:
	return _effects.size()

func _process(_delta: float) -> void:
	reap()

func close() -> void:
	_closed = true
	_active = false
	stop_all()

func _exit_tree() -> void:
	# Children are already leaving the tree; engine owns their destruction.
	_closed = true
	_active = false
