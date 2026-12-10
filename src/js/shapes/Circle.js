import { pointInCircle } from '../math/coordinates.js';
import { Shape } from './Shape.js';

export class Circle extends Shape {
  constructor(x = 0, y = 0, radius = 50, color = '#16a34a') {
    super(x, y, color);
    this.radius = radius;
    this.type = 'circle';
  }

  draw(ctx, isSelected = false) {
    ctx.fillStyle = this.color + '44';
    ctx.strokeStyle = isSelected ? '#ef4444' : this.color;
    ctx.lineWidth = isSelected ? 2.5 : 1.5;

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (isSelected) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius + 4, 0, Math.PI * 2);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }


  containsPoint(px, py) {
    return pointInCircle(px, py, this.x, this.y, this.radius);
  }

  getBounds() {
    return {
      x: this.x - this.radius,
      y: this.y - this.radius,
      width: this.radius * 2,
      height: this.radius * 2
    };
  }
}
