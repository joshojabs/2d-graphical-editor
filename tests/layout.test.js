
import test from 'node:test';
import assert from 'node:assert/strict';

import { Rectangle } from '../src/js/shapes/Rectangle.js';
import { Circle } from '../src/js/shapes/Circle.js';

import {
  overlaps,
  serialize,
  deserialize,
  rotateRectangle
} from '../src/js/math/layout.js';

import {
  clientToCanvas
} from '../src/js/math/coordinates.js';

import { Editor } from '../src/js/Editor.js';
import { InputHandler } from '../src/js/InputHandler.js';

test('rectangle intersection and touching', () => {
  const a = new Rectangle(0, 0, 10, 10);

  assert.equal(
    overlaps(a, new Rectangle(9, 9, 5, 5)),
    true
  );

  assert.equal(
    overlaps(a, new Rectangle(10, 0, 5, 5)),
    false
  );
});

test('circle intersection and tangency', () => {
  const a = new Circle(0, 0, 10);

  assert.equal(
    overlaps(a, new Circle(19, 0, 10)),
    true
  );

  assert.equal(
    overlaps(a, new Circle(20, 0, 10)),
    false
  );
});

test('mixed shapes including corner false positive', () => {
  const rectangle = new Rectangle(0, 0, 10, 10);

  assert.equal(
    overlaps(rectangle, new Circle(12, 12, 2)),
    false
  );

  assert.equal(
    overlaps(rectangle, new Circle(11, 11, 2)),
    true
  );
});

test('rotation preserves centre', () => {
  const rectangle = new Rectangle(0, 0, 20, 10);

  rotateRectangle(rectangle);

  assert.deepEqual(
    rectangle.getBounds(),
    {
      x: 5,
      y: -5,
      width: 10,
      height: 20
    }
  );
});

test('serialization restores shape methods', () => {
  const shapes = [
    new Rectangle(0, 0, 20, 10),
    new Circle(30, 30, 4)
  ];

  const restored = deserialize(serialize(shapes));

  assert.deepEqual(restored, shapes);

  assert.equal(
    restored[1].containsPoint(30, 30),
    true
  );
});

test('invalid imports rejected', () => {
  const invalid = [
    'null',
    '{}',
    '{"version":1,"shapes":[{"type":"circle","x":0,"y":0,"radius":-1,"color":"#ffffff"}]}'
  ];

  for (const value of invalid) {
    assert.throws(() => deserialize(value));
  }
});

test('scaled canvas coordinates', () => {
  assert.deepEqual(
    clientToCanvas(
      110,
      70,
      {
        left: 10,
        top: 20,
        width: 450,
        height: 300
      },
      900,
      600
    ),
    {
      x: 200,
      y: 100
    }
  );
});

const mock = () => {
  const ctx = new Proxy(
    {},
    {
      get: () => () => true,
      set: () => true
    }
  );

  return {
    width: 900,
    height: 600,

    getContext: () => ctx,

    addEventListener() {},

    getBoundingClientRect: () => ({
      left: 0,
      top: 0,
      width: 900,
      height: 600
    })
  };
};

test('undo and redo restore shapes', () => {
  const editor = new Editor(mock());

  editor.change(() => {
    editor.addShape(new Rectangle());
  });

  editor.undo();

  assert.equal(editor.shapes.length, 0);

  editor.redo();

  assert.equal(editor.shapes.length, 1);
});

test('drawing and dragging with undo', () => {
  const editor = new Editor(mock());
  const input = new InputHandler(editor);

  editor.mode = 'rectangle';

  input.handleMouseDown({
    clientX: 50,
    clientY: 50
  });

  input.handleMouseMove({
    clientX: 20,
    clientY: 30
  });

  input.handleMouseUp({});

  assert.deepEqual(
    editor.shapes[0].getBounds(),
    {
      x: 20,
      y: 30,
      width: 30,
      height: 20
    }
  );

  editor.mode = 'select';

  input.handleMouseDown({
    clientX: 25,
    clientY: 35
  });

  input.handleMouseMove({
    clientX: 45,
    clientY: 55
  });

  input.handleMouseUp({});

  assert.equal(editor.shapes[0].x, 40);

  editor.undo();

  assert.equal(editor.shapes[0].x, 20);
});

test('click without drag creates no shape', () => {
  const editor = new Editor(mock());
  const input = new InputHandler(editor);

  editor.mode = 'circle';

  input.handleMouseDown({
    clientX: 50,
    clientY: 50
  });

  input.handleMouseUp({});

  assert.equal(editor.shapes.length, 0);
  assert.equal(editor.undoStack.length, 0);
});
