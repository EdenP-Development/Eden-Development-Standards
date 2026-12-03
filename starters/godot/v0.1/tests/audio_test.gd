extends SceneTree
const Audio = preload("res://systems/local_audio.gd")
var passed := 0
var failed := 0

func _initialize() -> void:
	call_deferred("_run")

func check(condition: bool, label: String) -> void:
	if condition:
		passed += 1
		print("PASS: ", label)
	else:
		failed += 1
		printerr("FAIL: ", label)

func tone(looped: bool) -> AudioStreamWAV:
	# Original test-only silent PCM, no imported creative assets.
	var stream := AudioStreamWAV.new()
	stream.format = AudioStreamWAV.FORMAT_16_BITS
	stream.mix_rate = 16000
	var samples := PackedByteArray()
	samples.resize(32000)
	stream.data = samples
	if looped:
		stream.loop_mode = AudioStreamWAV.LOOP_FORWARD
		stream.loop_begin = 0
		stream.loop_end = 16000
	return stream

func _run() -> void:
	var owner := Audio.new()
	root.add_child(owner)
	var looped := tone(true)
	var effect := tone(false)
	check(owner.play_music(looped) == Audio.Result.INACTIVE, "inactive audio rejected")
	owner.set_active(true)
	check(owner.configure_limit(2) and not owner.configure_limit(0), "bounded capacity configuration")
	check(owner.play_music(null) == Audio.Result.INVALID, "invalid stream rejected")
	check(owner.play_music(looped) == Audio.Result.STARTED and owner.music_playing(), "native music starts")
	var original := owner.get_child(0) as AudioStreamPlayer
	check(owner.play_music(looped) == Audio.Result.STARTED and owner.get_child_count() == 1 and original.stream == null, "music replacement releases old stream")
	check(owner.play_effect(effect) == Audio.Result.STARTED and owner.play_effect(effect) == Audio.Result.STARTED and owner.play_effect(effect) == Audio.Result.LIMIT, "effect cap")
	check(owner.set_levels(0.3, 0.6, false), "independent levels accepted")
	var music := owner.get_child(0) as AudioStreamPlayer
	var fx := owner.get_child(1) as AudioStreamPlayer
	check(is_equal_approx(music.volume_linear, 0.3) and is_equal_approx(fx.volume_linear, 0.6) and not owner.set_levels(-1.0, 1.0, false), "native levels and invalid update")
	await create_timer(1.6).timeout
	check(owner.music_playing(), "native looping survives duration")
	check(owner.effect_count() == 0 and owner.play_effect(effect) == Audio.Result.STARTED, "finished effect releases capacity")
	owner.set_active(false)
	check(owner.get_child_count() == 0 and owner.play_effect(effect) == Audio.Result.INACTIVE, "interruption stops and detaches voices")
	owner.set_active(true)
	check(not owner.music_playing() and owner.effect_count() == 0, "no implicit resume")
	owner.play_music(looped)
	check(owner.set_levels(0.3, 0.6, true) and owner.get_child_count() == 0 and owner.play_music(looped) == Audio.Result.MUTED, "mute releases voices")
	owner.set_levels(0.3, 0.6, false)
	owner.play_music(looped)
	owner.close()
	owner.set_active(true)
	check(owner.get_child_count() == 0 and owner.play_music(looped) == Audio.Result.INACTIVE, "terminal close")
	owner.queue_free()
	await process_frame
	print("EDEN_GODOT_AUDIO passed=%d failed=%d" % [passed, failed])
	quit(0 if passed == 14 and failed == 0 else 1)
