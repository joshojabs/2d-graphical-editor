/**
 * Shape — Base Class
 * All drawable objects extend this
 */
export class Shape {
  constructor(x = 0, y = 0, color = '#2563eb') {
    this.x = x;
    this.y = y;
    this.color = color;
    this.type = 'shape';
  }

  draw(ctx, isSelected = false) {
    throw new Error('draw() must be implemented in subclass');
  }

  containsPoint(px, py) {
    throw new Error('containsPoint() must be implemented in subclass');
  }

  getBounds() {
    throw new Error('getBounds() must be implemented in subclass');
  }

  moveBy(dx, dy) {
    this.x += dx;
    this.y += dy;
  }
}
