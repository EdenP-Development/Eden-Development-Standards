extends SceneTree

const Counter = preload("res://systems/counter.gd")
const Main = preload("res://scenes/main.tscn")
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
	var model := Counter.new()
	check(model.value() == 0, "initial value")
	check(model.increment() == 1, "increment")
	check(not model.restore(-1) and model.value() == 1, "invalid restore preserves state")
	check(model.restore(Counter.MAX_COUNT) and model.increment() == Counter.MAX_COUNT, "saturation")
	check(model.restore(7) and model.value() == 7, "restore does not award progression")
	# Use an isolated fixture, never the ordinary progress record.
	var path := "user://foundation-test.record"
	if OS.get_environment("EDEN_DISPOSABLE_CI") != "1" or FileAccess.file_exists(path) or FileAccess.file_exists(path + ".pending") or DirAccess.dir_exists_absolute(path) or DirAccess.dir_exists_absolute(path + ".pending"):
		printerr("Fresh disposable fixture required")
		quit(1)
		return
	var screen := Main.instantiate()
	screen.record_path = path
	root.add_child(screen)
	await process_frame
	var label := screen.get_node("Center/Content/Count") as Label
	var button := screen.get_node("Center/Content/Increment") as Button
	check(label.text == "Count: 0", "scene initial state")
	button.pressed.emit()
	check(label.text == "Count: 1", "scene signal updates presentation")
	screen.queue_free()
	await process_frame
	DirAccess.remove_absolute(path)
	print("EDEN_GODOT_TESTS passed=%d failed=%d" % [passed, failed])
	quit(0 if failed == 0 and passed == 7 else 1)
