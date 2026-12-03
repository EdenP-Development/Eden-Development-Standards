extends SceneTree
## Hub-only acceptance probe executed against each independent project.
func _initialize() -> void:
	call_deferred("_run")

func _run() -> void:
	var args := OS.get_cmdline_user_args()
	if args.size() != 2:
		quit(1)
		return
	var expected_dir: String = args[1]
	var actual_dir := OS.get_user_data_dir().replace("\\", "/")
	var packed := load("res://scenes/main.tscn") as PackedScene
	if packed == null:
		quit(1)
		return
	var screen := packed.instantiate()
	root.add_child(screen)
	await process_frame
	var title := screen.get_node("Center/Content/Title") as Label
	var valid: bool = ProjectSettings.get_setting("application/config/name") == args[0] and title.text == args[0] and actual_dir.get_file() == expected_dir
	screen.queue_free()
	await process_frame
	if valid:
		print("GENERATED_ENGINE_IDENTITY PASS: ", expected_dir)
	quit(0 if valid else 1)
