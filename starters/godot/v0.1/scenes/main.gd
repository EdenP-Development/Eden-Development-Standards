extends Control

const Counter = preload("res://systems/counter.gd")
var counter := Counter.new()

@onready var count_label: Label = $Center/Content/Count
@onready var increment_button: Button = $Center/Content/Increment

func _ready() -> void:
	increment_button.pressed.connect(_increment)
	_refresh()

func _increment() -> void:
	counter.increment()
	_refresh()

func _refresh() -> void:
	count_label.text = "Count: %d" % counter.value()
