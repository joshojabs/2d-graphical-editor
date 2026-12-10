/**
 * Unit tests for coordinate math utilities
 * Run with: npm test
 */

import { snap, pointInRect, pointInCircle, distance } from '../src/js/math/coordinates.js';
import assert from 'node:assert/strict';

console.log('🧪 Running coordinate tests...\n');

// Test 1: Grid snapping
const snapResult = snap(23, 37, 20);
assert.deepStrictEqual(snapResult, { x: 20, y: 40 }, 'Snap to 20px grid');
console.log('✅ snap() works correctly');

// Test 2: Point inside rectangle
assert.equal(pointInRect(50, 50, 0, 0, 100, 100), true, 'Point inside rect');
assert.equal(pointInRect(150, 50, 0, 0, 100, 100), false, 'Point outside rect');
console.log('✅ pointInRect() works correctly');

// Test 3: Point inside circle
assert.equal(pointInCircle(100, 100, 100, 100, 50), true, 'Centre point in circle');
assert.equal(pointInCircle(130, 100, 100, 100, 50), true, 'Edge point in circle');
assert.equal(pointInCircle(200, 100, 100, 100, 50), false, 'Point outside circle');
console.log('✅ pointInCircle() works correctly');

// Test 4: Distance calculation
assert.equal(distance(0, 0, 3, 4), 5, 'Distance calculation');
console.log('✅ distance() works correctly');

console.log('\n🎉 All coordinate tests passed!');
