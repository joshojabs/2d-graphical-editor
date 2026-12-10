
/**
 * Coordinate utilities
 * Pure mathematical functions with no DOM dependencies.
 */

export function clientToCanvas(
  clientX,
  clientY,
  canvasBoundingRect,
  width = canvasBoundingRect.width,
  height = canvasBoundingRect.height
) {
  return {
    x: (clientX - canvasBoundingRect.left) *
      width / canvasBoundingRect.width,

    y: (clientY - canvasBoundingRect.top) *
      height / canvasBoundingRect.height
  };
}

export function snap(x, y, gridSize) {
  return {
    x: Math.round(x / gridSize) * gridSize,
    y: Math.round(y / gridSize) * gridSize
  };
}

export function pointInRect(px, py, rx, ry, rw, rh) {
  return (
    px >= rx &&
    px <= rx + rw &&
    py >= ry &&
    py <= ry + rh
  );
}

export function pointInCircle(px, py, cx, cy, r) {
  const dx = px - cx;
  const dy = py - cy;

  return dx * dx + dy * dy <= r * r;
}

export function distance(x1, y1, x2, y2) {
  return Math.sqrt(
    (x2 - x1) ** 2 +
    (y2 - y1) ** 2
  );
}
