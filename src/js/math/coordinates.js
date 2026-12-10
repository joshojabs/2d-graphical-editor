/**
 * Coordinate Utilities
 * Pure functions — no DOM dependencies, fully testable
 */

/**
 * Convert client/mouse position to canvas-relative coordinates
 * @param {number} clientX - from MouseEvent.clientX
 * @param {number} clientY - from MouseEvent.clientY
 * @param {DOMRect} canvasBoundingRect - from canvas.getBoundingClientRect()
 * @returns {{ x: number, y: number }}
 */
export function clientToCanvas(clientX, clientY, canvasBoundingRect) {
  return {
    x: clientX - canvasBoundingRect.left,
    y: clientY - canvasBoundingRect.top
  };
}

/**
 * Snap coordinates to nearest grid step
 * @param {number} x
 * @param {number} y
 * @param {number} gridSize
 * @returns {{ x: number, y: number }}
 */
export function snap(x, y, gridSize) {
  return {
    x: Math.round(x / gridSize) * gridSize,
    y: Math.round(y / gridSize) * gridSize
  };
}

/**
 * Check if point is within a rectangular bounds
 * @param {number} px - point x
 * @param {number} py - point y
 * @param {number} rx - rect x
 * @param {number} ry - rect y
 * @param {number} rw - rect width
 * @param {number} rh - rect height
 * @returns {boolean}
 */
export function pointInRect(px, py, rx, ry, rw, rh) {
  return px >= rx && px <= rx + rw &&
         py >= ry && py <= ry + rh;
}

/**
 * Check if point is within a circle
 * @param {number} px - point x
 * @param {number} py - point y
 * @param {number} cx - circle centre x
 * @param {number} cy - circle centre y
 * @param {number} r  - circle radius
 * @returns {boolean}
 */
export function pointInCircle(px, py, cx, cy, r) {
  const dx = px - cx;
  const dy = py - cy;
  return dx * dx + dy * dy <= r * r;
}

/**
 * Get distance between two points
 * @returns {number}
 */
export function distance(x1, y1, x2, y2) {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}
