import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceFrame,
  BRIDGE,
  BRIDGE_WIDTH,
  BRIDGE_SPAN,
  FALL,
  FALLS,
  SECOND_FALL,
  THIRD_FALL,
  nearestFall,
  takeoffZone,
  canClearFall,
  FALL_HEIGHT,
  nextFall,
  FINISH,
  makePlayer,
  riverCenter,
  riverHalfWidth,
  waterLevel,
} from '../src/route.js';

const upstream = { forward: 1, boost: true, sideways: 0 };
const coast = { forward: 0, boost: false, sideways: 0 };

test('a short jump in the forest must be retried before the third lip can be passed', () => {
  const p = makePlayer();
  Object.assign(p, { s: THIRD_FALL - 3, x: riverCenter(THIRD_FALL - 3), y: waterLevel(SECOND_FALL) - 0.1 });
  assert.equal(nearestFall(p.s), THIRD_FALL);
  assert.equal(nextFall(p.s), THIRD_FALL);
  const miss = leap(p, 60, coast);
  assert.ok(miss.cut && miss.restored && p.notice > 0 && p.s < THIRD_FALL);
  for (let i = 0; i < 195; i++) advanceFrame(p, { ...coast, forward: -1 }, 1 / 60);
  swimTo(p, THIRD_FALL - 5);
  leap(p, 60);
  assert.equal(nextFall(p.s), Infinity);
  assert.equal(waterLevel(p.s), 3 * FALL_HEIGHT);
  for (let i = 0; i < 300; i++) advanceFrame(p, { ...coast, forward: -1 }, 1 / 60);
  assert.equal(p.s, THIRD_FALL);
});

function swimTo(player, target, input = upstream) {
  for (let i = 0; i < 60 * 65 && player.s < target; i++) {
    advanceFrame(player, input, 1 / 60);
  }
  assert.ok(player.s >= target);
}

function leap(player, fps, input = upstream) {
  player.jumpBuffer = 0.12;
  const splashes = [];
  let cut = false,
    restored = false,
    elapsed = 0,
    frames = 0;
  do {
    const event = advanceFrame(player, input, 1 / fps, (...args) => splashes.push(args));
    cut ||= player.attemptingFall;
    restored ||= event.landed;
    elapsed += event.elapsed;
    frames++;
    assert.ok(frames < 6 * fps, 'jump did not land');
  } while (player.airborne);
  assert.equal(player.attemptingFall, false);
  assert.equal(splashes.length, 2);
  assert.equal(splashes[1][1], waterLevel(player.s));
  return { cut, restored, elapsed, duration: frames / fps };
}

test('stays between piers at the bridge and can follow the bend at either bank', () => {
  assert.ok(Math.abs(riverHalfWidth(BRIDGE) * 2 - 90) < 3);
  for (const sideways of [-1, 1]) {
    const p = makePlayer();
    for (let i = 0; i < 1900; i++) {
      advanceFrame(p, { ...upstream, sideways }, 1 / 60);
      assert.ok(Math.abs(p.x - riverCenter(p.s)) < riverHalfWidth(p.s));
      if (Math.abs(p.s - BRIDGE) <= BRIDGE_WIDTH / 2) assert.ok(Math.abs(p.x) < BRIDGE_SPAN / 2 - 2);
    }
    assert.ok(p.s > FALL - 1 && p.s < FALL);
  }
});

test('an ordinary leap keeps the original speed and view', () => {
  const p = makePlayer();
  swimTo(p, BRIDGE);
  const event = leap(p, 60);
  assert.ok(!event.cut && !event.restored);
  assert.ok(Math.abs(event.duration - event.elapsed) < 0.0001);
});

test('a slow missed leap uses the side view and permits a second attempt', () => {
  const p = makePlayer();
  p.s = FALL - 4;
  p.x = riverCenter(p.s);
  const miss = leap(p, 60, coast);
  assert.ok(miss.cut && miss.restored && p.s < FALL && p.notice > 0);
  assert.ok(miss.duration > miss.elapsed * 2.7);
  for (let i = 0; i < 105; i++) advanceFrame(p, { ...coast, forward: -1 }, 1 / 60);
  swimTo(p, FALL - 4);
  const retry = leap(p, 60);
  assert.ok(retry.cut && retry.restored && p.s >= FALL);
});

for (const fps of [15, 30, 60, 120]) {
  test('boost from the start through touchdown and finish at ' + fps + ' fps', () => {
    for (const distance of [2, 4, 6.4]) {
      const p = makePlayer();
      for (const lip of FALLS) {
        swimTo(p, lip - Math.min(distance, takeoffZone(lip).far));
        const event = leap(p, fps);
        assert.ok(event.cut && event.restored);
        assert.ok(event.duration > 2.65 * event.elapsed);
        assert.ok(p.s >= lip && p.s < lip + 10);
        assert.ok(Math.abs(p.y - waterLevel(lip)) < 0.13);
      }
      swimTo(p, FINISH);
      assert.ok(advanceFrame(p, upstream, 1 / fps).complete);
    }
  });
}

test('the launch narrows and demands more momentum at each successive lip', () => {
  const zones = FALLS.map(takeoffZone);
  for (let i = 1; i < zones.length; i++) {
    assert.ok(zones[i].near > zones[i - 1].near && zones[i].far < zones[i - 1].far);
    assert.ok(zones[i].speed > zones[i - 1].speed);
    const lip = FALLS[i];
    for (const [gap, speed] of [[zones[i].far + 0.3, 7], [zones[i].near - 0.2, 7], [4, zones[i].speed - 0.3]]) {
      const p = makePlayer();
      Object.assign(p, { s: lip - gap, x: riverCenter(lip - gap), y: waterLevel(lip - gap) - 0.1, speed });
      assert.equal(canClearFall(lip, p.s, speed), false);
      const miss = leap(p, 60);
      assert.ok(miss.restored && p.s < lip && p.notice > 0);
    }
  }
});

test('the first lip holds on retreat and the second requires its own running jump', () => {
  const p = makePlayer();
  swimTo(p, FALL - 4);
  leap(p, 60);
  for (let i = 0; i < 360; i++) advanceFrame(p, { ...coast, forward: -1 }, 1 / 60);
  assert.equal(p.s, FALL);
  assert.equal(nextFall(p.s), SECOND_FALL);
  assert.ok(Math.abs(p.y - FALL_HEIGHT) < 0.13);
  swimTo(p, SECOND_FALL - 1);
  for (let i = 0; i < 100; i++) advanceFrame(p, upstream, 1 / 60);
  assert.ok(p.s < SECOND_FALL && p.notice > 0);
  const miss = leap(p, 60, coast);
  assert.ok(miss.cut && miss.restored && p.s < SECOND_FALL);
  for (let i = 0; i < 180; i++) advanceFrame(p, { ...coast, forward: -1 }, 1 / 60);
  swimTo(p, SECOND_FALL - 4);
  leap(p, 60);
  assert.ok(p.s >= SECOND_FALL);
  assert.equal(waterLevel(p.s), 2 * FALL_HEIGHT);
});
