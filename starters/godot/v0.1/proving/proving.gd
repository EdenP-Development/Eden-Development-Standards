extends Control
## Hub-only integration laboratory. No shared creative assets.
const Store = preload("res://systems/local_store.gd")
const Preferences = preload("res://systems/preferences.gd")
const Gate = preload("res://systems/foreground_gate.gd")
const Fit = preload("res://systems/viewport_fit.gd")
const Edges = preload("res://systems/action_edges.gd")
const Audio = preload("res://systems/local_audio.gd")
const DESIGN := Vector2(640, 360)
const ACTION := &"eden_demo_increment"
var progress_path := "user://proving-progress.record"
var prefs_path := "user://proving-preferences.record"
var store: RefCounted
var prefs: RefCounted
var gate := Gate.new()
var edges := Edges.new()
var audio := Audio.new()
var effect := AudioStreamWAV.new()
var player := Vector2(80, 180)
var target := Vector2(560, 180)
var score: int = 0
var writable := false
var known := false
var focused := true
var resumed := true
var feedback: float = 0.0
@onready var board: Control = $Layout/Board
@onready var score_label: Label = $Layout/Score
@onready var motion: CheckButton = $Layout/Controls/Motion

func validate(value: Variant) -> bool:
	if not value is String or not value.is_valid_int():
		return false
	var n: int = int(value)
	return n >= 0 and n <= 2147483647 and str(n) == value

func _ready() -> void:
	store = Store.new(progress_path, 1, validate)
	prefs = Preferences.new(prefs_path)
	var result: Dictionary = store.read()
	known = result.status in [Store.Status.EMPTY, Store.Status.OK]
	writable = known and not FileAccess.file_exists(progress_path + ".pending") and not DirAccess.dir_exists_absolute(progress_path + ".pending")
	if known:
		score = int(result.get("value", "0"))
	add_child(audio)
	audio.set_levels(0.0, 0.3, false)
	effect.format = AudioStreamWAV.FORMAT_16_BITS
	effect.mix_rate = 16000
	var samples := PackedByteArray()
	samples.resize(3200)
	for i in range(1600):
		var sample := int(sin(TAU * 440.0 * i / 16000.0) * 800.0 * minf(1.0, minf(i / 80.0, (1599 - i) / 80.0)))
		samples.encode_s16(i * 2, sample)
	effect.data = samples
	board.draw.connect(_draw_board)
	board.resized.connect(board.queue_redraw)
	board.gui_input.connect(_board_input)
	$Layout/Controls/Left.pressed.connect(func(): move_to(player - Vector2(80, 0)))
	$Layout/Controls/Right.pressed.connect(func(): move_to(player + Vector2(80, 0)))
	motion.toggled.connect(_motion_changed)
	_sync_active()

func _sync_active() -> void:
	gate.set_active(focused and resumed)
	var active := gate.current() >= 0
	edges.set_active(active)
	audio.set_active(active)
	if not active:
		feedback = 0.0
	_refresh()

func _refresh() -> void:
	score_label.text = "Collected: %d" % score if known else "Progress unavailable"
	motion.set_pressed_no_signal(prefs.reduce_motion)
	motion.disabled = not prefs.writable or gate.current() < 0
	$Layout/Controls/Left.disabled = not writable or gate.current() < 0
	$Layout/Controls/Right.disabled = not writable or gate.current() < 0
	board.queue_redraw()

func _motion_changed(value: bool) -> void:
	if gate.current() >= 0 and prefs.writable:
		prefs.set_reduce_motion(value)
	if not prefs.motion_allowed(true):
		feedback = 0.0
	_refresh()

func move_to(point: Vector2) -> bool:
	if gate.current() < 0 or not writable or not point.is_finite():
		return false
	var next := point.clamp(Vector2(20, 20), DESIGN - Vector2(20, 20))
	if next.is_equal_approx(player):
		return false
	player = next
	if player.distance_to(target) <= 24.0:
		var before: Dictionary = store.read()
		if before.status not in [Store.Status.OK, Store.Status.EMPTY]:
			known = false
			writable = false
		else:
			var candidate: int = mini(int(before.get("value", "0")) + 1, 2147483647)
			var result: int = store.write(str(candidate))
			var after: Dictionary = store.read()
			known = after.status in [Store.Status.OK, Store.Status.EMPTY]
			if known:
				score = int(after.get("value", "0"))
			writable = result == Store.Status.OK and after.status == Store.Status.OK and score == candidate
			if writable:
				target = Vector2(80 if target.x > 320 else 560, 180)
				feedback = 0.3 if prefs.motion_allowed(true) else 0.0
				audio.play_effect(effect)
	_refresh()
	return true

func _board_input(event: InputEvent) -> void:
	var point: Vector2
	if event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT and event.pressed:
		point = event.position
	elif event is InputEventScreenTouch and event.pressed:
		point = event.position
	else:
		return
	var mapped: Variant = Fit.to_design(point, Fit.fit(board.size, DESIGN), DESIGN)
	if mapped is Vector2:
		move_to(mapped)
		board.accept_event()

func _input(event: InputEvent) -> void:
	if event is InputEventKey and event.physical_keycode == KEY_I:
		edges.feed(event, ACTION, "keyboard:i")
		if edges.consume(ACTION) and is_node_ready():
			move_to(player + Vector2(80 if target.x > player.x else -80, 0))
			get_viewport().set_input_as_handled()

func _draw_board() -> void:
	var bounds := Fit.fit(board.size, DESIGN)
	if bounds.size.x <= 0:
		return
	var factor := bounds.size.x / DESIGN.x
	board.draw_rect(bounds, Color("#284c41"))
	board.draw_circle(bounds.position + target * factor, (16.0 + feedback * 20.0) * factor, Color("#e6bd76"))
	board.draw_circle(bounds.position + player * factor, 15.0 * factor, Color("#dce9ef"))

func _process(delta: float) -> void:
	if feedback > 0.0:
		feedback = maxf(0.0, feedback - delta)
		board.queue_redraw()

func _notification(what: int) -> void:
	match what:
		NOTIFICATION_APPLICATION_FOCUS_OUT:
			focused = false
		NOTIFICATION_APPLICATION_FOCUS_IN:
			focused = true
		NOTIFICATION_APPLICATION_PAUSED:
			resumed = false
		NOTIFICATION_APPLICATION_RESUMED:
			resumed = true
		_:
			return
	if is_node_ready():
		_sync_active()

func _exit_tree() -> void:
	edges.set_active(false)
	gate.close()
	# Child audio owner is freed by the engine.
