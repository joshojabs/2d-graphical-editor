
import {
  clientToCanvas,
  distance
} from './math/coordinates.js';

import { Rectangle } from './shapes/Rectangle.js';
import { Circle } from './shapes/Circle.js';

export class InputHandler {
  constructor(editor) {
    this.editor = editor;
    this.canvas = editor.canvas;

    this.isDragging = false;
    this.isDrawing = false;

    this.dragOffset = { x: 0, y: 0 };
    this.dragStartPos = { x: 0, y: 0 };

    this.tempShape = null;

    this.bindEvents();
  }

  bindEvents() {
    this.canvas.addEventListener('pointerdown', event => {
      if (event.button !== 0 || !event.isPrimary) return;

      this.canvas.setPointerCapture(event.pointerId);
      this.handleMouseDown(event);
    });

    this.canvas.addEventListener('pointermove', event => {
      if (event.isPrimary) {
        this.handleMouseMove(event);
      }
    });

    this.canvas.addEventListener('pointerup', event => {
      if (event.isPrimary) {
        this.handleMouseUp(event);
      }
    });

    this.canvas.addEventListener('pointercancel', event => {
      if (event.isPrimary) {
        this.handleMouseUp(event);
      }
    });
  }

  getCanvasCoords(event) {
    const rect = this.canvas.getBoundingClientRect();

    return clientToCanvas(
      event.clientX,
      event.clientY,
      rect,
      this.canvas.width,
      this.canvas.height
    );
  }

  handleMouseDown(event) {
    this.before = this.editor.snapshot();

    const { x, y } = this.getCanvasCoords(event);

    const point = this.editor.snapToGrid
      ? this.editor.snapPoint(x, y)
      : { x, y };

    if (this.editor.mode === 'select') {
      const clicked = this.findShapeAt(x, y);

      if (clicked) {
        this.editor.selectShape(clicked);
        this.isDragging = true;

        this.dragOffset.x = x - clicked.x;
        this.dragOffset.y = y - clicked.y;
      } else {
        this.editor.selectShape(null);
      }

    } else {
      this.isDrawing = true;
      this.dragStartPos = { ...point };

      this.tempShape = this.createShape(
        point.x,
        point.y
      );

      if (this.tempShape) {
        this.editor.addShape(this.tempShape);
        this.editor.selectShape(this.tempShape);
      }
    }
  }

  handleMouseMove(event) {
    const { x, y } = this.getCanvasCoords(event);

    const point = this.editor.snapToGrid
      ? this.editor.snapPoint(x, y)
      : { x, y };

    if (this.isDragging && this.editor.selectedShape) {
      const newPosition = this.editor.snapToGrid
        ? this.editor.snapPoint(
            x - this.dragOffset.x,
            y - this.dragOffset.y
          )
        : {
            x: x - this.dragOffset.x,
            y: y - this.dragOffset.y
          };

      const shape = this.editor.selectedShape;

      if (
        shape.type === 'rectangle' ||
        shape.type === 'circle'
      ) {
        shape.x = newPosition.x;
        shape.y = newPosition.y;

        this.editor.render();
      }

    } else if (this.isDrawing && this.tempShape) {
      this.updateShapeSize(
        this.tempShape,
        this.dragStartPos,
        point
      );

      this.editor.render();
    }
  }

  handleMouseUp(event) {
    if (this.tempShape) {
      const invalid =
        this.tempShape.type === 'rectangle'
          ? this.tempShape.width < 1 ||
            this.tempShape.height < 1
          : this.tempShape.radius < 1;

      if (invalid) {
        this.editor.removeShape(this.tempShape);
      }
    }

    if (this.before !== undefined) {
      this.editor.commit(this.before);
      this.before = undefined;
    }

    this.isDragging = false;
    this.isDrawing = false;
    this.tempShape = null;
  }

  findShapeAt(x, y) {
    // Select the topmost object first.
    for (
      let i = this.editor.shapes.length - 1;
      i >= 0;
      i--
    ) {
      const shape = this.editor.shapes[i];

      if (shape.containsPoint(x, y)) {
        return shape;
      }
    }

    return null;
  }

  createShape(x, y) {
    switch (this.editor.mode) {
      case 'rectangle':
        return new Rectangle(x, y, 0, 0);

      case 'circle':
        return new Circle(x, y, 0);

      default:
        return null;
    }
  }

  updateShapeSize(shape, start, end) {
    if (shape.type === 'rectangle') {
      shape.x = Math.min(start.x, end.x);
      shape.y = Math.min(start.y, end.y);

      shape.width = Math.abs(end.x - start.x);
      shape.height = Math.abs(end.y - start.y);

    } else if (shape.type === 'circle') {
      shape.radius = distance(
        start.x,
        start.y,
        end.x,
        end.y
      );
    }
  }
}
