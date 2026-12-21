import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawingRatio } from '../src/quality.js';
import { holdDeathActions, swimDirection } from '../src/controls.js';
import { advanceFrame, FALL, makePlayer, nextFall, riverCenter } from '../src/route.js';

test('YOU DIED holds retry, selection and home for one second on every death', t => {
  t.mock.timers.enable({apis:['setTimeout']});
  const buttons = [{}, {}, {}];
  for (let i = 0; i < 2; i++) {
    let present;
    holdDeathActions(buttons, callback => { present = callback; });
    assert.ok(buttons.every(b => b.disabled));
    t.mock.timers.tick(120);
    present();
    t.mock.timers.tick(999);
    assert.ok(buttons.every(b => b.disabled));
    t.mock.timers.tick(1);
    assert.ok(buttons.every(b => !b.disabled));
  }
});

function size(w, h, dpr, limit = 1.35) {
  const ratio = drawingRatio(w, h, dpr, limit);
  return [Math.floor(w * ratio), Math.floor(h * ratio)];
}

test('4K monitors use the same drawing buffer across OS scaling settings', () => {
  for (const dpr of [1, 1.25, 1.5, 2]) {
    assert.deepEqual(size(3840 / dpr, 2160 / dpr, dpr), [1920, 1080]);
  }
  assert.deepEqual(size(2560, 1440, 1), [1920, 1080]);
  assert.deepEqual(size(2160, 3840, 1), [1080, 1920]);
  assert.deepEqual(size(1366, 768, 1), [1366, 768]);
  assert.deepEqual(size(1366, 768, 1.25), [1707, 960]);
});

test('wide windows and mobile quality changes share the pixel budget without stretching', () => {
  for (const [w,h] of [[5120,1440],[3440,1440],[3840,2160],[1500,1500],[430,932]]) {
    for (const limit of [1, 1.25, 1.35]) {
      const [x,y] = size(w, h, 3, limit);
      assert.ok(x * y <= 1920 * 1080);
      assert.ok(Math.abs(x / w - y / h) < 1 / Math.min(w,h));
    }
  }
  assert.deepEqual(size(390, 844, 3, 1), [390,844]);
  assert.deepEqual(size(390, 844, 3, 1.25), [487,1055]);
});

test('S or down overrides held keys, touch advance and the gamepad trigger until released', () => {
  const player = makePlayer();
  for (const key of ['KeyS', 'ArrowDown']) {
    for (const [chord, touch, pad] of [
      [['KeyW','ShiftLeft','KeyA'], false, {}],
      [['ArrowUp'], false, {}],
      [[], true, {}],
      [[], false, { connected:true, forward:true }],
    ]) {
      const keys = new Set(chord);
      const read = () => swimDirection(keys, touch, pad, player, 50, false).forward;
      assert.equal(read(), 1);
      keys.add(key);
      assert.equal(read(), -1);
      keys.delete(key);
      assert.equal(read(), 1);
    }
  }
});

test('reversing at the waterfall makes room for a new run-up even while W is down', () => {
  const p = Object.assign(makePlayer(), {s:FALL - .39, x:riverCenter(FALL), speed:0});
  const keys = new Set(['KeyW','KeyS']);
  function swim(seconds) {
    const input = swimDirection(keys, false, {}, p, nextFall(p.s)-p.s, false);
    advanceFrame(p, {...input, sideways:0, boost:input.forward>0}, seconds);
  }
  swim(3);
  assert.ok(FALL - p.s > 8);
  keys.delete('KeyS');
  swim(.75);
  assert.ok(p.speed > 5);
});

test('braking interrupts a pickup or dive boost without undoing a cleared waterfall', () => {
  for (const boost of [{foodBoost:.5}, {burst:.5}]) {
    const p = Object.assign(makePlayer(), {s:FALL+12, x:riverCenter(FALL+12), speed:7.6}, boost);
    advanceFrame(p, {forward:-1, sideways:0}, 2);
    assert.equal(p.burst,0);
    assert.equal(p.foodBoost,0);
    assert.ok(p.s < FALL+10);
    advanceFrame(p, {forward:-1, sideways:0}, 6);
    assert.equal(p.s,FALL);
  }
});

test('automatic retreat remains available for touch or pad after a missed leap', () => {
  const player = {...makePlayer(), notice:2};
  for (const [touch, pad] of [[true,{}], [false,{connected:true,forward:true}]]) {
    const read = (distance, retreat) => swimDirection(new Set(),touch,pad,player,distance,retreat);
    assert.deepEqual(read(1,false),{forward:-1,backingUp:true});
    assert.deepEqual(read(6,true),{forward:-1,backingUp:true});
    assert.deepEqual(read(11,true),{forward:1,backingUp:false});
  }
});
