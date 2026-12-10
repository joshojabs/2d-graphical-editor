import { Rectangle } from './shapes/Rectangle.js';
import { Circle } from './shapes/Circle.js';

export class InputHandler {
  constructor(editor) {
    this.editor = editor;
    this.canvas = editor.canvas;

    // Drag state
    this.isDragging = false;
    this.isDrawing = false;
    this.dragOffset = { x: 0, y: 0 };
    this.dragStartPos = { x: 0, y: 0 };
    this.tempShape = null;

    this.bindEvents();
  }

  bindEvents() {
    this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
    this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    this.canvas.addEventListener('mouseup', (e) => this.handleMouseUp(e));
    this.canvas.addEventListener('mouseleave', (e) => this.handleMouseUp(e));
  }

  getCanvasCoords(event) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }

  handleMouseDown(e) {
    const { x, y } = this.getCanvasCoords(e);
    const point = this.editor.snapToGrid
      ? this.editor.snapPoint(x, y)
      : { x, y };

    if (this.editor.mode === 'select') {
      // Check if clicking on an existing shape
      const clicked = this.findShapeAt(point.x, point.y);
      if (clicked) {
        this.editor.selectShape(clicked);
        this.isDragging = true;
        this.dragOffset.x = x - clicked.x;
        this.dragOffset.y = y - clicked.y;
      } else {
        // Clicked empty space — deselect
        this.editor.selectShape(null);
      }
    } else {
      // Drawing mode — start new shape
      this.isDrawing = true;
      this.dragStartPos = { ...point };
      this.tempShape = this.createShape(point.x, point.y);
      if (this.tempShape) {
        this.editor.addShape(this.tempShape);
        this.editor.selectShape(this.tempShape);
      }
    }
  }

  handleMouseMove(e) {
    const { x, y } = this.getCanvasCoords(e);
    const point = this.editor.snapToGrid
      ? this.editor.snapPoint(x, y)
      : { x, y };

    if (this.isDragging && this.editor.selectedShape) {
      // Move selected shape
      const newPos = this.editor.snapToGrid
        ? this.editor.snapPoint(x - this.dragOffset.x, y - this.dragOffset.y)
        : { x: x - this.dragOffset.x, y: y - this.dragOffset.y };

      const shape = this.editor.selectedShape;
      if (shape.type === 'rectangle' || shape.type === 'circle') {
        shape.x = newPos.x;
        shape.y = newPos.y;
        this.editor.render();
      }
    } else if (this.isDrawing && this.tempShape) {
      // Resize shape being drawn
      this.updateShapeSize(this.tempShape, this.dragStartPos, point);
      this.editor.render();
    }
  }

  handleMouseUp(e) {
    this.isDragging = false;
    this.isDrawing = false;
    this.tempShape = null;
  }

  findShapeAt(x, y) {
    // Search backwards so top-most shapes get selected first
    for (let i = this.editor.shapes.length - 1; i >= 0; i--) {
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
      // Allow dragging in any direction
      const x = Math.min(start.x, end.x);
      const y = Math.min(start.y, end.y);
      const width = Math.abs(end.x - start.x);
      const height = Math.abs(end.y - start.y);
      shape.x = x;
      shape.y = y;
      shape.width = width;
      shape.height = height;
    } else if (shape.type === 'circle') {
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      shape.radius = Math.sqrt(dx * dx + dy * dy);
    }
  }
}
