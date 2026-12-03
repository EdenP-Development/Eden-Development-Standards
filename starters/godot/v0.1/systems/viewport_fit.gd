extends RefCounted
## Optional fixed-aspect playfield helper for custom canvases, not a mandatory UI layout.
## Coordinates are local to the supplied available rectangle, not OS screen pixels.
static func fit(available: Vector2, design: Vector2) -> Rect2:
	if not available.is_finite() or not design.is_finite() or available.x <= 0 or available.y <= 0 or design.x <= 0 or design.y <= 0:
		return Rect2()
	var scale_factor := minf(available.x / design.x, available.y / design.y)
	var fitted := design * scale_factor
	return Rect2((available - fitted) * 0.5, fitted)

static func to_design(point: Vector2, bounds: Rect2, design: Vector2) -> Variant:
	if not point.is_finite() or not design.is_finite() or not bounds.position.is_finite() or not bounds.size.is_finite() or design.x <= 0 or design.y <= 0 or bounds.size.x <= 0 or bounds.size.y <= 0 or not bounds.has_point(point):
		return null
	return (point - bounds.position) / bounds.size * design
