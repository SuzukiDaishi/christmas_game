import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceHunt, createBears, pawPosition, STRIKE_TIME } from '../src/hunt.js';
import { advancePlayer, makePlayer, FALL, waterLevel } from '../src/route.js';
import { advanceRace, createRace, positionInRace } from '../src/race.js';

const dt = 1 / 120;
const sprint = { forward: 1, boost: true, sideways: 0 };

function impact(offset = 0, height = 0, bear = createBears()[0]) {
  Object.assign(bear, {
    phase: 'swipe',
    age: STRIKE_TIME - 0.003,
    startX: bear.x,
    startS: bear.s,
    dx: 0,
    ds: 0,
  });
  const point = pawPosition(bear);
  const swimmer = { ...makePlayer(), x: point.x + offset, s: point.s, y: waterLevel(point.s) + height };
  advanceHunt([bear], [swimmer], dt);
  assert.equal(bear.phase, 'recover');
  return swimmer;
}

test('bears chase the nearest living swimmer and do not lock onto the player', () => {
  const bear = createBears()[0];
  const fish = (gap) => ({ ...makePlayer(), s: bear.s - gap, x: bear.x });
  const far = fish(8),
    near = fish(5),
    dead = fish(1),
    high = fish(2);
  dead.dead = true;
  high.y = 1;
  const s = bear.s;
  advanceHunt([bear], [far, dead, high, near], dt);
  assert.equal(bear.target, near);
  assert.ok(bear.s < s);
  near.s -= 5;
  advanceHunt([bear], [near, far], dt);
  assert.equal(bear.target, far);
});

test('a direct strike eliminates, a high jump and a sidestep miss', () => {
  assert.ok(impact().dead);
  for (const fish of [impact(0, 1.4), impact(1.6)]) {
    assert.ok(!fish.dead && !fish.thrown);
  }
});

test('a glancing blow sends a swimmer several metres, with recovery on splashdown', () => {
  const fish = impact(0.64);
  const { x, s } = fish;
  assert.ok(fish.thrown && !fish.dead);
  let landed = false,
    peak = 0;
  for (let i = 0; i < 120 && !landed; i++) {
    landed = advancePlayer(fish, sprint, dt).splashed;
    peak = Math.max(peak, fish.y);
  }
  assert.ok(landed && !fish.thrown && !fish.airborne && peak > 1 && fish.grace > 0);
  const travel = Math.hypot(x - fish.x, s - fish.s);
  assert.ok(travel > 3 && travel < 6);
  advancePlayer(fish, sprint, 0.12);
  assert.ok(fish.speed > 0);
});

test('an eliminated CPU leaves the standings, and player death stops the race until restart', () => {
  const r = createRace();
  assert.equal(r.bears.length, 8);
  advanceRace(r, sprint, 3);
  for (let i = 0; i < 120 * 5; i++) advanceRace(r, sprint, dt);
  const victim = r.opponents.find((f) => f.dead);
  assert.ok(victim && !r.player.dead);
  const rank = positionInRace(r);
  victim.s += 6;
  assert.equal(positionInRace(r), rank);
  const { s } = victim;
  for (let i = 0; i < 120 * 15 && !r.player.dead; i++) advanceRace(r, { ...sprint, forward: 0 }, dt);
  assert.equal(victim.s, s);
  assert.equal(r.phase, 'dead');
  const time = r.time;
  advanceRace(r, sprint, 1);
  assert.equal(r.time, time);
  const fresh = createRace();
  assert.ok(fresh.racers.every((f) => !f.dead && !f.thrown));
  assert.ok(fresh.bears.every((b) => b.phase === 'idle' && !b.target));
});
test('the rural bear strikes at the raised water level and can be jumped', () => {
  const ruralBear = () => createBears().find((b) => b.s > FALL);
  assert.ok(impact(0, 0, ruralBear()).dead);
  assert.ok(impact(0.63, 0, ruralBear()).thrown);
  assert.ok(!impact(0, 1.22, ruralBear()).dead);
});
