import { test } from 'node:test';
import assert from 'node:assert/strict';
import { watchGraphics } from '../src/graphics-recovery.js';

function session() {
  const target = new EventTarget();
  const actions = [];
  watchGraphics(target, {
    pause: () => actions.push('pause'),
    restore: () => actions.push('resume 3D'),
    fallback: () => actions.push('resume 2D'),
  }, 0);
  return {
    actions,
    lose() {
      const event = new Event('webglcontextlost', { cancelable: true });
      target.dispatchEvent(event);
      return event.defaultPrevented;
    },
    restore() { target.dispatchEvent(new Event('webglcontextrestored')); },
  };
}

const tick = () => new Promise(resolve => setTimeout(resolve, 0));

test('a single WebGL outage pauses once and recovery cancels the fallback', async () => {
  const display = session();
  display.restore();
  assert.ok(display.lose());
  assert.ok(display.lose());
  assert.deepEqual(display.actions, ['pause']);
  display.restore();
  display.restore();
  await tick();
  assert.deepEqual(display.actions, ['pause', 'resume 3D']);
});

test('a second outage switches the existing session to 2D without waiting', () => {
  const display = session();
  display.lose();
  display.restore();
  display.lose();
  display.restore();
  assert.deepEqual(display.actions, ['pause', 'resume 3D', 'pause', 'resume 2D']);
});

test('a delayed WebGL restore cannot restart 3D after the timeout', async () => {
  const display = session();
  display.lose();
  await tick();
  display.restore();
  display.lose();
  await tick();
  assert.deepEqual(display.actions, ['pause', 'resume 2D']);
});
