import { test } from 'node:test';
import assert from 'node:assert/strict';
import { watchGraphics } from '../src/graphics-recovery.js';

function session() {
  const target = new EventTarget();
  const actions = [];
  watchGraphics(target, {
    pause: () => actions.push('pause'),
    restore: () => actions.push('resume 3D'),
    offerReload: () => actions.push('offer reload'),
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

test('a single WebGL outage pauses once and recovery cancels the reload prompt', async () => {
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

test('repeated outages resume the same 3D session', () => {
  const display = session();
  display.lose();
  display.restore();
  display.lose();
  display.restore();
  assert.deepEqual(display.actions, ['pause', 'resume 3D', 'pause', 'resume 3D']);
});

test('late WebGL recovery still resumes play after the reload prompt appears', async () => {
  const display = session();
  display.lose();
  await tick();
  assert.deepEqual(display.actions, ['pause', 'offer reload']);
  display.restore();
  await tick();
  assert.deepEqual(display.actions, ['pause', 'offer reload', 'resume 3D']);
});
