
import { Rectangle } from '../shapes/Rectangle.js';
import { Circle } from '../shapes/Circle.js';

export function overlaps(a, b) {
  // Circle-to-circle collision
  if (a.type === 'circle' && b.type === 'circle') {
    return Math.hypot(
      a.x - b.x,
      a.y - b.y
    ) < a.radius + b.radius;
  }

  // Circle-to-rectangle collision
  if (a.type === 'circle' || b.type === 'circle') {
    const circle = a.type === 'circle' ? a : b;
    const rect = circle === a ? b : a;

    const closestX = Math.max(
      rect.x,
      Math.min(circle.x, rect.x + rect.width)
    );

    const closestY = Math.max(
      rect.y,
      Math.min(circle.y, rect.y + rect.height)
    );

    return Math.hypot(
      circle.x - closestX,
      circle.y - closestY
    ) < circle.radius;
  }

  // Rectangle-to-rectangle collision
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

export function serialize(shapes) {
  return JSON.stringify({
    version: 1,
    shapes: shapes.map(shape => ({ ...shape }))
  });
}

export function deserialize(text) {
  const data = JSON.parse(text);

  if (
    data?.version !== 1 ||
    !Array.isArray(data.shapes) ||
    data.shapes.length > 2000
  ) {
    throw new Error('Invalid drawing format');
  }

  return data.shapes.map(shape => {
    if (
      !shape ||
      ![shape.x, shape.y].every(Number.isFinite) ||
      !/^#[0-9a-f]{6}$/i.test(shape.color)
    ) {
      throw new Error('Invalid shape');
    }

    if (
      shape.type === 'rectangle' &&
      [shape.width, shape.height].every(
        n => Number.isFinite(n) && n > 0
      )
    ) {
      return new Rectangle(
        shape.x,
        shape.y,
        shape.width,
        shape.height,
        shape.color
      );
    }

    if (
      shape.type === 'circle' &&
      Number.isFinite(shape.radius) &&
      shape.radius > 0
    ) {
      return new Circle(
        shape.x,
        shape.y,
        shape.radius,
        shape.color
      );
    }

    throw new Error('Invalid shape dimensions or type');
  });
}

export function rotateRectangle(shape) {
  const centreX = shape.x + shape.width / 2;
  const centreY = shape.y + shape.height / 2;

  [shape.width, shape.height] = [
    shape.height,
    shape.width
  ];

  shape.x = centreX - shape.width / 2;
  shape.y = centreY - shape.height / 2;
}
