extends SceneTree
const Edges = preload("res://systems/action_edges.gd")
const Fit = preload("res://systems/viewport_fit.gd")
const ACTION := &"eden_demo_increment"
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

func key(down: bool, repeat: bool = false) -> InputEventKey:
	var e := InputEventKey.new()
	e.physical_keycode = KEY_I
	e.pressed = down
	e.echo = repeat
	return e

func _run() -> void:
	check(InputMap.has_action(ACTION) and InputMap.event_is_action(key(true), ACTION), "native InputMap binding")
	var edges := Edges.new()
	edges.set_active(true)
	check(edges.feed(key(true), ACTION, "keyboard:i") and edges.consume(ACTION) and not edges.consume(ACTION), "one-shot edge")
	check(not edges.feed(key(true, true), ACTION, "keyboard:i") and not edges.feed(key(true), ACTION, "keyboard:i"), "echo and duplicate blocked")
	edges.feed(key(false), ACTION, "keyboard:i")
	check(edges.feed(key(true), ACTION, "keyboard:i"), "release rearms source")
	edges.set_active(false)
	check(not edges.consume(ACTION), "interruption clears pending edge")
	edges.set_active(true)
	check(not edges.feed(key(true), ACTION, "keyboard:i"), "held source does not retrigger on resume")
	edges.feed(key(false), ACTION, "keyboard:i")
	check(edges.feed(key(true), ACTION, "keyboard:i") and edges.consume(ACTION), "fresh press after resume")
	var e := InputEventAction.new()
	e.action = ACTION
	e.pressed = true
	check(edges.feed(e, ACTION, "touch:1") and edges.consume(ACTION), "independent native action source")
	edges.reset()
	check(edges.feed(key(true), ACTION, "keyboard:i"), "explicit reset")
	var design := Vector2(960, 540)
	var wide := Fit.fit(Vector2(1920, 1080), design)
	check(wide == Rect2(0, 0, 1920, 1080), "matching aspect")
	var portrait := Fit.fit(Vector2(540, 960), design)
	check(is_equal_approx(portrait.size.x, 540) and is_equal_approx(portrait.size.y, 303.75) and is_equal_approx(portrait.position.y, 328.125), "portrait letterbox")
	check(Fit.to_design(portrait.get_center(), portrait, design).is_equal_approx(design * 0.5), "center coordinate mapping")
	check(Fit.to_design(Vector2.ZERO, portrait, design) == null, "outside letterbox rejected")
	check(Fit.fit(Vector2.ZERO, design) == Rect2() and Fit.to_design(Vector2.ZERO, Rect2(), design) == null, "invalid geometry rejected")
	print("EDEN_GODOT_INPUT passed=%d failed=%d" % [passed, failed])
	quit(0 if passed == 14 and failed == 0 else 1)
