import test from 'node:test';
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { reddCamera } from '../src/redd.js';
import {
  advanceRace,
  chooseOpponentModels,
  createRace,
  createForestRace,
  createSourceRace,
  FIRST_ROE,
  LAST_ROE,
  SOURCE_START,
  SPAWN_DURATION,
  FOREST_START,
  positionInRace,
  formatTime,
} from '../src/race.js';
import { createEagle, ruralFlights } from '../src/eagle.js';
import { START, FALL, FALLS, SECOND_FALL, THIRD_FALL, FINISH, RUN_UP, nextFall, waterLevel, riverCenter, riverbed } from '../src/route.js';

const idle = { forward: 0, sideways: 0, boost: false };
const sprint = { ...idle, forward: 1, boost: true };

const models = { autumn: '秋サケ', silver: '銀毛のサケ', fillet: '切り身' };

test('forest practice starts above the second lip and does not change the full race grid', () => {
  const race = createForestRace();
  assert.equal(race.phase, 'grid');
  assert.equal(race.time, 0);
  assert.equal(new Set(race.racers.map((f) => f.x)).size, 5);
  assert.ok(
    race.racers.every(
      (f) => f.s === FOREST_START && nextFall(f.s) === THIRD_FALL && Math.abs(waterLevel(f.s) - f.y) < 0.12,
    ),
  );
  assert.equal(createRace().player.s, START);
  advanceRace(race, sprint, 3.2);
  assert.ok(race.racers.every((f) => f.s > FOREST_START));
});

test('ordinary races mix autumn and silver salmon on both sides of the player', () => {
  for (const selected of Object.values(models)) {
    const rolls = [0.1, 0.9, 0.25];
    const opponents = chooseOpponentModels(models, selected, () => rolls.shift());
    assert.deepEqual(opponents, [models.autumn, models.silver, models.silver, models.autumn]);
  }
});

test('one fillet appears in 25% of CPU fields and can occupy any lane', () => {
  for (const selected of [models.autumn, models.silver]) {
    let appearances = 0;
    for (let i = 0; i < 100; i++) {
      const lane = i % 4;
      const rolls = [0.9, 0.1, i / 100, (lane + 0.5) / 4];
      const opponents = chooseOpponentModels(models, selected, () => rolls.shift());
      const fillets = opponents.filter((model) => model === models.fillet);
      if (i < 25) assert.equal(opponents[lane], models.fillet);
      assert.ok(fillets.length <= 1);
      assert.ok(opponents.includes(models.autumn) && opponents.includes(models.silver));
      appearances += fillets.length;
    }
    assert.equal(appearances, 25);
  }
});

test('a player-selected fillet is the only fillet, even with the lowest random roll', () => {
  const opponents = chooseOpponentModels(models, models.fillet, () => 0);
  assert.equal(opponents.includes(models.fillet), false);
});

test('five swimmers line up with the player in the middle until the countdown ends', () => {
  const race = createRace();
  assert.equal(race.opponents.length, 4);
  assert.equal(new Set(race.racers.map((f) => f.x)).size, 5);
  assert.equal(race.opponents.filter((f) => f.x < race.player.x).length, 2);
  advanceRace(race, idle, 5);
  assert.equal(race.phase, 'grid');
  race.player.jumpBuffer = 0.12;
  advanceRace(race, sprint, 2.94);
  assert.equal(race.phase, 'countdown');
  assert.equal(race.time, 0);
  assert.ok(race.racers.every((f) => f.s === START && !f.airborne && !f.jumpBuffer));
  advanceRace(race, sprint, 0.1);
  assert.equal(race.phase, 'racing');
  assert.ok(Math.abs(race.time - 0.04) < 1e-8);
  assert.ok(race.racers.every((f) => f.s > START));
});

test('on a clean run all four CPUs jump once per fall and finish without waiting for the player', () => {
  const race = createRace([], null, [], () => .99);
  advanceRace(race, sprint, 3);
  const splashes = [];
  for (let i = 0; i < 1700; i++) advanceRace(race, idle, 0.1, (...args) => splashes.push(args));
  assert.equal(splashes.length, race.opponents.length * FALLS.length * 2);
  assert.ok(race.opponents.every((f) => f.s > FINISH && f.finishTime > 0));
  assert.equal(new Set(race.opponents.map((f) => f.finishTime)).size, 4);
  assert.equal(positionInRace(race), 5);
  assert.equal(race.phase, 'racing');
});

test('rivals differ in jump timing and make at most one early jump in a race', () => {
  const race = createRace([], null, [], () => .25);
  advanceRace(race, sprint, 3);
  const jumps = race.opponents.map(() => 0);
  for (let i = 0; i < 1500; i++) {
    const airborne = race.opponents.map(cpu => cpu.airborne);
    advanceRace(race, idle, .1);
    for (const cpu of race.opponents) {
      if (cpu.airborne && !airborne[cpu.index]) jumps[cpu.index]++;
    }
  }
  assert.deepEqual(jumps, [3, 4, 3, 4]);
  assert.ok(race.opponents.every(cpu => cpu.finishTime > 0));
});

for (const lip of FALLS) {
  test('a mistimed jump at ' + lip + ' m leads to a fresh run-up and a successful retry', () => {
    const race = createRace([], null, [], () => 0);
    advanceRace(race, sprint, 3);
    const s = lip - 13;
    const cpu = race.opponents[0];
    Object.assign(cpu, { s, speed: 7, x: riverCenter(s), y: waterLevel(s) - .1 });
    const attempts = [];
    let retreat = 0;
    for (let i = 0; i < 15 * 10; i++) {
      const airborne = cpu.airborne;
      advanceRace(race, idle, 1 / 15);
      if (!airborne && cpu.airborne) attempts.push(cpu.jumpingAtLip);
      if (cpu.speed < 0) retreat = Math.max(retreat, lip - cpu.s);
    }
    assert.deepEqual(attempts, [false, true]);
    assert.ok(retreat >= 10 && retreat < RUN_UP);
    assert.ok(cpu.s > lip && !cpu.airborne);
  });
}

test('slow motion follows only the player, slowing the race clock and all opponents equally', () => {
  const race = createRace();
  advanceRace(race, sprint, 3);
  const cpu = race.opponents[0];
  cpu.s = FALL - 4;
  cpu.speed = 7;
  advanceRace(race, sprint, 0.1);
  assert.ok(cpu.attemptingFall);
  assert.ok(Math.abs(race.time - 0.1) < 1e-6);
  race.player.s = FALL - 4;
  race.player.jumpBuffer = 0.12;
  race.player.speed = 7;
  advanceRace(race, sprint, 0.05);
  const before = race.time;
  const prev = cpu.s;
  advanceRace(race, sprint, 0.1);
  assert.ok(Math.abs(race.time - before - 0.034) < 1e-6);
  assert.ok(cpu.s - prev < 0.3 && cpu.s - prev > 0.18);
});

test('close finishes are ordered by crossing time and locked on the result screen', () => {
  const race = createRace();
  advanceRace(race, sprint, 3);
  race.racers.forEach((f, i) =>
    Object.assign(f, { s: FINISH - [0.008, 0.032, 0.041, 0.048, 0.026][i], speed: 7 }),
  );
  advanceRace(race, sprint, 1 / 120);
  assert.equal(race.phase, 'spawning');
  assert.equal(positionInRace(race), 2);
  assert.equal(race.player.finishTime, undefined);
  assert.equal(advanceRace(race, idle, SPAWN_DURATION).complete, true);
  assert.equal(race.phase, 'finished');
  assert.equal(positionInRace(race), 2);
  const time = race.time;
  advanceRace(race, idle, 1);
  assert.equal(race.time, time);
  assert.equal(positionInRace(race), 2);
  assert.equal(formatTime(63.456), '01:03.45');
});

test('the third landing continues upstream in the same race until the gravel bed', () => {
  const race = createRace([], null);
  advanceRace(race, sprint, 3);
  const p = race.player;
  const field = race.racers;
  Object.assign(p, { s: THIRD_FALL - 5, x: riverCenter(THIRD_FALL - 5),
    y: waterLevel(THIRD_FALL - 5) - 0.1, speed: 7, jumpBuffer: 0.12 });
  let landed = false;
  for (let i = 0; i < 63; i++) {
    const event = advanceRace(race, sprint, 0.1);
    if (event.landed) landed = true;
    assert.equal(event.complete, false);
  }
  assert.ok(landed && p.s > THIRD_FALL + 10 && p.s < FINISH);
  assert.equal(race.phase, 'racing');
  assert.equal(race.racers, field);
  assert.equal(nextFall(p.s), Infinity);
  assert.ok(race.time > 3);
  assert.equal(p.spawn, undefined);
});

test('the safe source guides a submerged racer into a separate hollow and waits for the eggs', () => {
  const race = createSourceRace();
  assert.equal(race.flights.length, 0);
  assert.ok(race.racers.every(f => f.s === SOURCE_START));
  const p = race.player;
  for (let i = 0; i < 250 && !p.spawn; i++) {
    advanceRace(race, { ...sprint, sideways: 1, dive: true }, 0.1);
    assert.ok(p.y >= riverbed(p.x, p.s) + 0.18);
  }
  assert.equal(race.phase, 'spawning');
  const arrival = p.spawn.arrival;
  assert.ok(p.spawn.submerged);
  const eye = new Vector3(), aim = new Vector3();
  for (let age = 0; age <= SPAWN_DURATION; age += 0.1) {
    reddCamera({ ...p.spawn, age }, false, eye, aim);
    assert.ok(eye.y < waterLevel(FINISH) && eye.y > riverbed(eye.x, -eye.z));
  }
  assert.equal(advanceRace(race, idle, FIRST_ROE).complete, false);
  assert.ok(p.y < waterLevel(FINISH) - 0.3);
  assert.ok(Math.abs(p.x - riverCenter(FINISH)) < 1e-6);
  assert.equal(advanceRace(race, sprint, LAST_ROE - FIRST_ROE).complete, false);
  assert.equal(p.finishTime, undefined);
  assert.equal(advanceRace(race, sprint, SPAWN_DURATION - LAST_ROE).complete, true);
  assert.equal(race.time, arrival + SPAWN_DURATION);
  assert.equal(new Set(race.racers.map(f => f.x)).size, 5);
  assert.ok(createSourceRace().racers.every(f => !f.spawn && !f.finishTime));
});

test('a jump over the gravel must touch down before the spawning sequence', () => {
  const race = createSourceRace();
  const p = race.player;
  advanceRace(race, sprint, 3);
  Object.assign(p, { s: FINISH - 1, speed: 7.75, x: riverCenter(FINISH), jumpBuffer: 0.1 });
  advanceRace(race, sprint, 0.3);
  assert.ok(p.airborne && !p.spawn);
  assert.equal(race.phase, 'racing');
  assert.equal(p.s, FINISH);
  advanceRace(race, sprint, 1);
  assert.ok(!p.airborne && p.spawn && !p.finishTime);
  assert.equal(race.phase, 'spawning');
});

for (const fps of [15, 60, 120]) {
  test('a full sprint with timed dodges can win at ' + fps + ' fps', () => {
    const race = createRace(
      undefined,
      createEagle(() => 0.1),
      ruralFlights(() => 0.1),
      () => .99,
    );
    let trailed = false;
    for (let i = 0; i < fps * 150 && race.phase !== 'finished'; i++) {
      const p = race.player;
      const targeted = race.bears.some((bear) => bear.phase === 'swipe' && bear.target === p);
      const dive = race.eagle.phase === 'locked' && race.eagle.target === p;
      if ((targeted || p.s >= nextFall(p.s) - 5) && !p.airborne) p.jumpBuffer = 0.12;
      advanceRace(race, { ...sprint, dive }, 1 / fps);
      if (positionInRace(race) > 1) trailed = true;
    }
    assert.ok(trailed);
    assert.equal(race.phase, 'finished');
    assert.equal(positionInRace(race), 1);
    assert.ok(Math.abs(race.time - 129.48) < 0.04, race.time);
  });
}

test('the first landing keeps the race running, with the same field and clock', () => {
  const race = createRace([], null, [], () => .99);
  const p = race.player;
  const field = race.opponents;
  advanceRace(race, sprint, 3);
  for (let i = 0; i < 360 && p.s < FALL - 5; i++) advanceRace(race, sprint, 0.1);
  const time = race.time;
  p.jumpBuffer = 0.12;
  let split = false;
  for (let i = 0; i < 140 && p.s <= FALL + 10; i++) {
    advanceRace(race, sprint, 0.05);
    if (p.s >= FALL && field.some(f => f.s > FALL) && field.some(f => f.s < FALL)) split = true;
  }
  assert.ok(p.s > FALL + 10 && p.s < SECOND_FALL);
  assert.equal(race.phase, 'racing');
  assert.equal(nextFall(p.s), SECOND_FALL);
  assert.equal(race.opponents, field);
  assert.ok(race.time > time && !race.racers.some((f) => f.finishTime != null));
  assert.ok(split);
  assert.equal(positionInRace(race), 1 + field.filter((f) => f.s > p.s).length);
});

test('the second landing carries the same field past the old finish into the forest', () => {
  const race = createRace([], null);
  const field = race.racers;
  const p = race.player;
  advanceRace(race, sprint, 3);
  for (let i = 0; i < 1000 && p.s < SECOND_FALL + 20; i++) {
    if (!p.airborne && nextFall(p.s) - p.s <= 5) p.jumpBuffer = 0.12;
    advanceRace(race, sprint, 0.1);
  }
  assert.ok(p.s >= SECOND_FALL + 20 && !p.airborne);
  assert.equal(nextFall(p.s), THIRD_FALL);
  assert.equal(race.racers, field);
  assert.equal(race.phase, 'racing');
  assert.ok(race.time > 80 && field.every((f) => f.finishTime == null));
  assert.ok(Math.abs(p.y - waterLevel(SECOND_FALL)) < 0.12);
  assert.equal(positionInRace(race), 1 + race.opponents.filter((f) => f.s > p.s).length);
  for (let i = 0; i < 130; i++) advanceRace(race, { ...idle, forward: -1 }, 0.1);
  assert.equal(p.s, SECOND_FALL);
});
