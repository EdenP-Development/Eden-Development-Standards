extends SceneTree
## Two independent engine invocations, plus malformed fixture protection.
const Main = preload("res://scenes/main.tscn")
const PATH := "user://restart-test.record"
var failed := false

func _initialize() -> void:
	call_deferred("_run")

func check(condition: bool, label: String) -> void:
	if not condition:
		failed = true
		printerr("FAIL: ", label)

func _run() -> void:
	var args := OS.get_cmdline_user_args()
	if OS.get_environment("EDEN_DISPOSABLE_CI") != "1" or args.size() != 1 or args[0] not in ["write", "read", "invalid"]:
		quit(1)
		return
	var mode: String = args[0]
	if mode in ["write", "invalid"]:
		if FileAccess.file_exists(PATH) or FileAccess.file_exists(PATH + ".pending") or DirAccess.dir_exists_absolute(PATH) or DirAccess.dir_exists_absolute(PATH + ".pending"):
			printerr("Fresh disposable fixture required")
			quit(1)
			return
	if mode == "invalid":
		var file := FileAccess.open(PATH, FileAccess.WRITE)
		if file == null:
			quit(1)
			return
		file.store_string("invalid record")
		file.close()
	var screen := Main.instantiate()
	screen.record_path = PATH
	root.add_child(screen)
	await process_frame
	var label := screen.get_node("Center/Content/Count") as Label
	var button := screen.get_node("Center/Content/Increment") as Button
	var status := screen.get_node("Center/Content/Status") as Label
	if mode == "write":
		check(label.text == "Count: 0" and not button.disabled, "fresh UI")
		button.pressed.emit()
		check(label.text == "Count: 1" and status.text == "Saved locally.", "confirmed save")
		check(FileAccess.file_exists(PATH), "record exists")
	elif mode == "read":
		check(label.text == "Count: 1" and not button.disabled, "restored UI without extra progression")
	else:
		check(label.text == "Count: unavailable" and button.disabled, "malformed data blocked")
		button.pressed.emit()
		check(FileAccess.get_file_as_string(PATH) == "invalid record", "invalid bytes preserved")
	screen.queue_free()
	await process_frame
	if not failed:
		print("EDEN_GODOT_RESTART ", mode, " PASS")
	quit(1 if failed else 0)
