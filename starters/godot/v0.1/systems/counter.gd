extends RefCounted
## Engine-independent rules within GDScript; presentation and storage stay separate.
const MAX_COUNT: int = 2147483647
var _count: int = 0

func value() -> int:
	return _count

func increment() -> int:
	if _count < MAX_COUNT:
		_count += 1
	return _count

func restore(candidate: int) -> bool:
	if candidate < 0 or candidate > MAX_COUNT:
		return false
	_count = candidate
	return true
