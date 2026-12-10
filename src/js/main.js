/**
 * 2D Graphical Editor — Main Entry Point
 * Project started: 2026-12-10
 */

import { Editor } from './Editor.js';
import { InputHandler } from './InputHandler.js';

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('editor-canvas');
  const editor = new Editor(canvas);
  editor.init();

  // Initialise input handling
  const input = new InputHandler(editor);

  window.editor = editor;
  window.input = input;
  console.log('✅ 2D Editor initialised — ready to draw!');
});
