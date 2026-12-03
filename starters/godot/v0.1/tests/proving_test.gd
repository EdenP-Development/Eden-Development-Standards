extends SceneTree
const Proving = preload("res://proving/proving.tscn")
const Fit = preload("res://systems/viewport_fit.gd")
const PROGRESS := "user://port39-progress.record"
const PREFS := "user://port39-prefs.record"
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

func instance() -> Control:
	var screen := Proving.instantiate()
	screen.progress_path = PROGRESS
	screen.prefs_path = PREFS
	root.add_child(screen)
	screen.notification(Node.NOTIFICATION_APPLICATION_RESUMED)
	screen.notification(Node.NOTIFICATION_APPLICATION_FOCUS_IN)
	return screen

func _run() -> void:
	if OS.get_environment("EDEN_DISPOSABLE_CI") != "1":
		quit(1)
		return
	for path in [PROGRESS, PREFS, PROGRESS + ".pending", PREFS + ".pending"]:
		if FileAccess.file_exists(path) or DirAccess.dir_exists_absolute(path):
			quit(1)
			return
	var screen := instance()
	await process_frame
	check(screen.score == 0 and screen.writable, "fresh playable state")
	check(not screen.move_to(screen.player) and screen.score == 0, "stationary action no progress")
	var event := InputEventKey.new()
	event.physical_keycode = KEY_I
	event.pressed = true
	root.push_input(event)
	await process_frame
	check(screen.player == Vector2(160, 180), "native viewport keyboard dispatch")
	event.pressed = false
	root.push_input(event)
	await process_frame
	var board := screen.get_node("Layout/Board") as Control
	var bounds := Fit.fit(board.size, screen.DESIGN)
	var click := InputEventMouseButton.new()
	click.button_index = MOUSE_BUTTON_LEFT
	click.pressed = true
	click.position = bounds.position + screen.target / screen.DESIGN * bounds.size
	board.gui_input.emit(click)
	check(screen.score == 1 and screen.audio.effect_count() == 1, "mapped pointer collects and plays effect")
	check(screen.feedback > 0.0, "optional feedback active")
	var before := FileAccess.get_file_as_bytes(PROGRESS)
	screen.motion.toggled.emit(true)
	check(screen.prefs.reduce_motion and screen.feedback == 0.0 and FileAccess.get_file_as_bytes(PROGRESS) == before, "independent motion preference")
	screen.notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
	check(screen.audio.effect_count() == 0 and not screen.move_to(screen.target) and screen.score == 1, "interruption releases audio and blocks movement")
	screen.notification(Node.NOTIFICATION_APPLICATION_FOCUS_IN)
	check(screen.audio.effect_count() == 0, "no automatic audio restart")
	screen.queue_free()
	await process_frame
	var next := instance()
	await process_frame
	check(next.score == 1 and next.prefs.reduce_motion and FileAccess.get_file_as_bytes(PROGRESS) == before, "reload restores progress without awarding collection")
	next.move_to(next.target)
	check(next.score == 2 and next.feedback == 0.0, "reduced-motion collection still works")
	next.queue_free()
	await process_frame
	print("EDEN_GODOT_PROVING passed=%d failed=%d" % [passed, failed])
	quit(0 if passed == 10 and failed == 0 else 1)
