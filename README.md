
# 2D Graphical Editor

An interactive 2D graphical editor built using vanilla JavaScript and the native HTML5 Canvas API, featuring geometric calculations, shape manipulation, drawing persistence and automated testing.


## Application Preview

![2D Graphical Editor demonstrating geometric overlap detection](docs/screenshots/editor-demo.png)

The editor highlights overlapping shapes using dashed orange bounding boxes, demonstrating real-time geometric intersection detection and interactive canvas rendering.


## Project Background

This is an older personal project that I recently recovered from my hard drive after thinking I had lost it.

The original project was unfinished. Rather than rebuilding everything from scratch, I decided to revisit the existing codebase, assess its limitations and apply the knowledge I have gained since working on it.

My objective was to transform an unfinished prototype into a more functional, reliable and maintainable application while improving my understanding of graphical programming and computational geometry.

The repository preserves the recovered implementation through its initial commit, with subsequent development documenting improvements to the original codebase.

## Features

- Interactive rectangle and circle drawing
- Shape selection and movement
- Shape resizing through dimension controls
- 90-degree rectangle rotation
- Geometric overlap detection
- Visual collision highlighting
- Grid snapping
- Responsive canvas coordinate conversion
- Undo and redo functionality
- Shape deletion
- Local drawing storage
- JSON import and export
- Drawing data validation

## Computational Geometry

The editor implements mathematical functions for:

- Euclidean distance calculations
- Point-in-rectangle detection
- Point-in-circle detection
- Coordinate transformations
- Bounding-box calculations
- Rectangle-to-rectangle intersection
- Circle-to-circle intersection
- Circle-to-rectangle intersection
- Centre-preserving rectangle rotation
- Grid alignment

These calculations are separated into reusable mathematical modules, allowing them to be tested independently of the user interface.

## Technology Stack

- Vanilla JavaScript
- HTML5 Canvas API
- HTML
- CSS
- Node.js
- Node.js native test runner

No external graphical rendering framework is required.

## Software Architecture

The application uses a modular, object-oriented architecture that separates:

- Canvas rendering and editor state
- Pointer and user input handling
- Shape classes
- Mathematical utilities
- Geometry and intersection logic
- Drawing serialisation and validation
- Automated tests

This separation supports maintainability, extensibility and independent testing.

## Improvements to the Recovered Codebase

- Corrected the automated test configuration.
- Improved pointer event handling.
- Refined coordinate conversion.
- Extended the geometry utilities.
- Implemented overlap detection.
- Added resizing and rotation.
- Introduced undo and redo using state snapshots.
- Added local persistence and JSON import/export.
- Improved validation of imported drawings.
- Expanded automated test coverage.
- Improved interface responsiveness.

## Getting Started

Install dependencies:

    npm install

Start the development server:

    npm run dev

Open:

    http://localhost:3000

Run automated tests:

    npm test

## Current Limitations

- Rotation is restricted to 90-degree increments.
- Resizing uses numeric dimension controls.
- Overlapping shapes are highlighted rather than prevented.
- Drawings are stored locally rather than in a remote database.

## Development Philosophy

This project reflects my interest in understanding and improving existing software rather than replacing it unnecessarily.

Revisiting the code allowed me to identify architectural weaknesses, improve mathematical functionality, introduce additional testing and develop a more useful application.

I believe software development is not only about creating new applications, but also about understanding existing systems and continuously improving their reliability, functionality and maintainability.

## Project Status

Functional MVP. Further improvements may be introduced as the project evolves.


## Automated Testing

The application uses the native Node.js test runner to verify mathematical calculations, geometric operations, state management and editor interactions.

The automated tests cover:

- Coordinate calculations and grid snapping
- Rectangle intersection and edge contact
- Circle intersection and tangency
- Circle-to-rectangle intersection
- Centre-preserving rotation
- Shape serialisation and deserialisation
- Invalid JSON import rejection
- Scaled canvas coordinate conversion
- Undo and redo functionality
- Drawing and dragging interactions
- Prevention of zero-sized shapes

### Latest Test Results

- Tests passed: 11/11
- Failed: 0
- Skipped: 0
- Execution time: approximately 301 ms

All configured automated tests passed successfully.

To run the tests:

    npm test


## Author

Joshua Ojabo
