import { pointInRect } from '../math/coordinates.js';
import { Shape } from './Shape.js';

export class Rectangle extends Shape {
  constructor(x = 0, y = 0, width = 100, height = 60, color = '#2563eb') {
    super(x, y, color);
    this.width = width;
    this.height = height;
    this.type = 'rectangle';
  }

  draw(ctx, isSelected = false) {
    ctx.fillStyle = this.color + '66'; // semi-transparent
    ctx.strokeStyle = isSelected ? '#ef4444' : this.color;
    ctx.lineWidth = isSelected ? 2.5 : 1.5;

    ctx.beginPath();
    ctx.rect(this.x, this.y, this.width, this.height);
    ctx.fill();
    ctx.stroke();

    // Selection handles
    if (isSelected) {
      this.drawHandles(ctx);
    }
  }

  drawHandles(ctx) {
    const h = 5;
    const corners = [
      [this.x, this.y],
      [this.x + this.width, this.y],
      [this.x, this.y + this.height],
      [this.x + this.width, this.y + this.height]
    ];
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 1.5;
    corners.forEach(([cx, cy]) => {
      ctx.fillRect(cx - h/2, cy - h/2, h, h);
      ctx.strokeRect(cx - h/2, cy - h/2, h, h);
    });
  }

  containsPoint(px, py) {
    return pointInRect(px, py, this.x, this.y, this.width, this.height);
  }

  
  getBounds() {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height
    };
  }
}
