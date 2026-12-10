
import { snap } from './math/coordinates.js';

import {
  overlaps,
  serialize,
  deserialize,
  rotateRectangle
} from './math/layout.js';

export class Editor {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');

    this.shapes = [];
    this.selectedShape = null;
    this.mode = 'select';

    this.gridSize = 20;
    this.snapToGrid = false;

    this.undoStack = [];
    this.redoStack = [];
  }

  init() {
    this.canvas.width = 900;
    this.canvas.height = 600;

    this.bindToolbar();
    this.render();
  }

  snapshot() {
    return serialize(this.shapes);
  }

  commit(before) {
    if (before === this.snapshot()) return;

    this.undoStack.push(before);

    if (this.undoStack.length > 100) {
      this.undoStack.shift();
    }

    this.redoStack = [];
    this.render();
  }

  restore(text) {
    this.shapes = deserialize(text);
    this.selectedShape = null;
    this.render();
  }

  undo() {
    if (!this.undoStack.length) return;

    this.redoStack.push(this.snapshot());
    this.restore(this.undoStack.pop());
  }

  redo() {
    if (!this.redoStack.length) return;

    this.undoStack.push(this.snapshot());
    this.restore(this.redoStack.pop());
  }

  change(fn) {
    const before = this.snapshot();

    fn();

    this.commit(before);
    this.render();
  }

  bindToolbar() {
    const $ = id => document.getElementById(id);

    const modes = ['rectangle', 'circle', 'select'];

    for (const mode of modes) {
      $('btn-' + mode).addEventListener('click', () => {
        this.mode = mode;

        for (const m of modes) {
          $('btn-' + m).classList.toggle(
            'active',
            m === mode
          );

          $('btn-' + m).setAttribute(
            'aria-pressed',
            String(m === mode)
          );
        }
      });
    }

    $('btn-clear').onclick = () => {
      this.change(() => {
        this.shapes = [];
        this.selectedShape = null;
      });
    };

    $('btn-delete').onclick = () => {
      this.change(() => {
        this.removeShape(this.selectedShape);
      });
    };

    $('btn-rotate').onclick = () => {
      this.change(() => {
        if (this.selectedShape?.type === 'rectangle') {
          rotateRectangle(this.selectedShape);
        }
      });
    };

    $('btn-undo').onclick = () => this.undo();
    $('btn-redo').onclick = () => this.redo();

    $('grid').onchange = event => {
      this.snapToGrid = event.target.checked;
      this.render();
    };

    $('btn-save').onclick = () => {
      try {
        localStorage.setItem(
          'drawing-v1',
          this.snapshot()
        );

        $('status').textContent = 'Drawing saved locally';
      } catch (error) {
        $('status').textContent = error.message;
      }
    };

    $('btn-load').onclick = () => {
      try {
        const text = localStorage.getItem('drawing-v1');

        if (!text) {
          throw new Error('No saved drawing');
        }

        this.change(() => this.restore(text));

      } catch (error) {
        $('status').textContent = error.message;
      }
    };

    $('btn-export').onclick = () => {
      const blob = new Blob(
        [this.snapshot()],
        { type: 'application/json' }
      );

      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');

      link.href = url;
      link.download = 'drawing.json';
      link.click();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    $('import').onchange = async event => {
      try {
        const file = event.target.files[0];

        if (!file) return;

        if (file.size > 2000000) {
          throw new Error('File too large');
        }

        const text = await file.text();

        this.change(() => this.restore(text));

      } catch (error) {
        $('status').textContent = error.message;
      } finally {
        event.target.value = '';
      }
    };

    $('btn-resize').onclick = () => {
      const shape = this.selectedShape;

      if (!shape) return;

      const width = Number($('width').value);
      const height = Number($('height').value);

      if (
        !Number.isFinite(width) ||
        width <= 0 ||
        (
          shape.type === 'rectangle' &&
          (!Number.isFinite(height) || height <= 0)
        )
      ) {
        $('status').textContent =
          'Enter positive dimensions';

        return;
      }

      this.change(() => {
        if (shape.type === 'circle') {
          shape.radius = width / 2;
        } else {
          shape.width = width;
          shape.height = height;
        }
      });
    };
  }

  addShape(shape) {
    this.shapes.push(shape);
    this.render();
  }

  removeShape(shape) {
    this.shapes = this.shapes.filter(
      item => item !== shape
    );

    if (this.selectedShape === shape) {
      this.selectedShape = null;
    }

    this.render();
  }

  selectShape(shape) {
    this.selectedShape = shape;
    this.render();
  }

  snapPoint(x, y) {
    return this.snapToGrid
      ? snap(x, y, this.gridSize)
      : { x, y };
  }

  render() {
    const ctx = this.ctx;

    ctx.clearRect(
      0,
      0,
      this.canvas.width,
      this.canvas.height
    );

    if (this.snapToGrid) {
      this.drawGrid();
    }

    const collisions = new Set();

    for (let i = 0; i < this.shapes.length; i++) {
      for (let j = i + 1; j < this.shapes.length; j++) {
        if (overlaps(this.shapes[i], this.shapes[j])) {
          collisions.add(this.shapes[i]);
          collisions.add(this.shapes[j]);
        }
      }
    }

    for (const shape of this.shapes) {
      shape.draw(
        ctx,
        shape === this.selectedShape
      );

      if (collisions.has(shape)) {
        const bounds = shape.getBounds();

        ctx.save();
        ctx.strokeStyle = '#d97706';
        ctx.setLineDash([5, 4]);

        ctx.strokeRect(
          bounds.x - 3,
          bounds.y - 3,
          bounds.width + 6,
          bounds.height + 6
        );

        ctx.restore();
      }
    }

    if (typeof document !== 'undefined') {
      const $ = id => document.getElementById(id);
      const shape = this.selectedShape;

      $('status').textContent =
        `${this.shapes.length} shapes · ` +
        `${collisions.size} overlapping`;

      $('btn-undo').disabled = !this.undoStack.length;
      $('btn-redo').disabled = !this.redoStack.length;

      for (const id of [
        'btn-delete',
        'btn-resize',
        'width',
        'height'
      ]) {
        $(id).disabled = !shape;
      }

      $('btn-rotate').disabled =
        shape?.type !== 'rectangle';

      if (shape) {
        $('width').value =
          shape.type === 'circle'
            ? shape.radius * 2
            : shape.width;

        $('height').value =
          shape.type === 'circle'
            ? shape.radius * 2
            : shape.height;

        $('height').disabled =
          shape.type === 'circle';
      }
    }
  }

  drawGrid() {
    const ctx = this.ctx;

    ctx.save();

    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 0.5;

    for (
      let x = 0;
      x <= this.canvas.width;
      x += this.gridSize
    ) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.canvas.height);
      ctx.stroke();
    }

    for (
      let y = 0;
      y <= this.canvas.height;
      y += this.gridSize
    ) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.canvas.width, y);
      ctx.stroke();
    }

    ctx.restore();
  }
}
