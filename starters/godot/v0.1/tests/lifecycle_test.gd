extends SceneTree

const Main = preload("res://scenes/main.tscn")
const Preferences = preload("res://systems/preferences.gd")
const Gate = preload("res://systems/foreground_gate.gd")
const PROGRESS := "user://port36-progress.record"
const PREFS := "user://port36-prefs.record"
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

func _run() -> void:
	if OS.get_environment("EDEN_DISPOSABLE_CI") != "1":
		quit(1)
		return
	for path in [PROGRESS, PREFS, PROGRESS + ".pending", PREFS + ".pending"]:
		if FileAccess.file_exists(path) or DirAccess.dir_exists_absolute(path):
			quit(1)
			return
	var g := Gate.new()
	check(g.current() == -1 and not g.accepts(-1), "inactive lease rejected")
	g.set_active(true)
	var first := g.current()
	g.set_active(true)
	check(g.accepts(first), "duplicate activation preserves lease")
	g.set_active(false)
	check(not g.accepts(first), "interruption invalidates lease")
	g.set_active(true)
	check(g.current() != first and not g.accepts(first), "resume issues new lease")
	g.close()
	g.set_active(true)
	check(g.current() == -1, "close terminal")
	var p := Preferences.new(PREFS)
	check(p.writable and p.motion_allowed(true) and not p.motion_allowed(false), "default and system motion policy")
	check(p.set_reduce_motion(true) and not p.motion_allowed(true), "preference saved")
	var reopened := Preferences.new(PREFS)
	check(reopened.reduce_motion, "preference reload")
	var screen := Main.instantiate()
	screen.record_path = PROGRESS
	screen.preferences_path = PREFS
	root.add_child(screen)
	await process_frame
	var button := screen.get_node("Center/Content/Increment") as Button
	var toggle := screen.get_node("Center/Content/ReduceMotion") as CheckButton
	var label := screen.get_node("Center/Content/Count") as Label
	screen.notification(Node.NOTIFICATION_APPLICATION_RESUMED)
	screen.notification(Node.NOTIFICATION_APPLICATION_FOCUS_IN)
	check(toggle.button_pressed and not button.disabled, "scene loads independent preference")
	var lease: int = screen.gate.current()
	screen.notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
	button.pressed.emit()
	check(button.disabled and toggle.disabled and label.text == "Count: 0" and not screen.gate.accepts(lease), "focus loss blocks mutation")
	screen.notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	screen.notification(Node.NOTIFICATION_APPLICATION_FOCUS_IN)
	check(button.disabled, "focus gain alone cannot resume paused app")
	screen.notification(Node.NOTIFICATION_APPLICATION_RESUMED)
	check(not button.disabled and not screen.gate.accepts(lease), "resume restores controls with new lease")
	button.pressed.emit()
	var before := FileAccess.get_file_as_bytes(PROGRESS)
	toggle.toggled.emit(false)
	check(label.text == "Count: 1" and FileAccess.get_file_as_bytes(PROGRESS) == before and not toggle.button_pressed, "settings do not rewrite progress")
	screen.queue_free()
	await process_frame
	var file := FileAccess.open(PREFS, FileAccess.WRITE)
	if file == null:
		quit(1)
		return
	file.store_string("invalid preferences")
	file.close()
	var next := Main.instantiate()
	next.record_path = PROGRESS
	next.preferences_path = PREFS
	root.add_child(next)
	await process_frame
	next.notification(Node.NOTIFICATION_APPLICATION_RESUMED)
	next.notification(Node.NOTIFICATION_APPLICATION_FOCUS_IN)
	var next_button := next.get_node("Center/Content/Increment") as Button
	var next_toggle := next.get_node("Center/Content/ReduceMotion") as CheckButton
	check(next_toggle.disabled and not next_button.disabled and not next.preferences.motion_allowed(true), "invalid preferences do not block valid progress")
	next_toggle.toggled.emit(true)
	check(FileAccess.get_file_as_string(PREFS) == "invalid preferences", "invalid preference bytes preserved")
	next.queue_free()
	await process_frame
	print("EDEN_GODOT_LIFECYCLE passed=%d failed=%d" % [passed, failed])
	quit(0 if passed == 15 and failed == 0 else 1)
