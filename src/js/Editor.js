/**
 * Editor — Main Controller
 * Coordinates rendering, input, shapes and state
 */
export class Editor {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.shapes = [];
    this.selectedShape = null;
    this.mode = 'select'; // 'select' | 'rectangle' | 'circle'
    this.gridSize = 20;
    this.snapToGrid = false;
  }

  init() {
    this.resizeCanvas(900, 600);
    this.bindToolbar();
    this.render();
  }

  resizeCanvas(width, height) {
    this.canvas.width = width;
    this.canvas.height = height;
  }

  bindToolbar() {
    const buttons = {
      rectangle: document.getElementById('btn-rectangle'),
      circle: document.getElementById('btn-circle'),
      select: document.getElementById('btn-select'),
      clear: document.getElementById('btn-clear')
    };

    const setMode = (newMode) => {
      this.mode = newMode;
      Object.values(buttons).forEach(btn => btn.classList.remove('active'));
      event?.target?.classList.add('active');
    };

    buttons.rectangle.addEventListener('click', () => setMode('rectangle'));
    buttons.circle.addEventListener('click', () => setMode('circle'));
    buttons.select.addEventListener('click', () => setMode('select'));
    buttons.clear.addEventListener('click', () => {
      this.shapes = [];
      this.selectedShape = null;
      this.render();
    });
  }

  addShape(shape) {
    this.shapes.push(shape);
    this.render();
  }

  removeShape(shape) {
    const idx = this.shapes.indexOf(shape);
    if (idx !== -1) this.shapes.splice(idx, 1);
    if (this.selectedShape === shape) this.selectedShape = null;
    this.render();
  }

  selectShape(shape) {
    this.selectedShape = shape;
    this.render();
  }

  snapPoint(x, y) {
    if (!this.snapToGrid) return { x, y };
    return {
      x: Math.round(x / this.gridSize) * this.gridSize,
      y: Math.round(y / this.gridSize) * this.gridSize
    };
  }

  render() {
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Optional grid
    if (this.snapToGrid) {
      this.drawGrid();
    }

    // Draw all shapes
    for (const shape of this.shapes) {
      shape.draw(this.ctx, shape === this.selectedShape);
    }
  }

  drawGrid() {
    const { width, height } = this.canvas;
    this.ctx.strokeStyle = '#e0e0e0';
    this.ctx.lineWidth = 0.5;

    for (let x = 0; x <= width; x += this.gridSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, height);
      this.ctx.stroke();
    }
    for (let y = 0; y <= height; y += this.gridSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(width, y);
      this.ctx.stroke();
    }
  }
}
