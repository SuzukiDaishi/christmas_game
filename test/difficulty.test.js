import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceRace, createRace, createRuralRace, createForestRace, createSourceRace, positionInRace,
} from '../src/race.js';
import {
  FALL, FALLS, SECOND_FALL, THIRD_FALL, FINISH, RUN_UP, riverCenter, waterLevel, safeWater, nextFall,
} from '../src/route.js';
import { createEagle, ruralFlights, forestFlights, threatenedByBird, DIVE } from '../src/eagle.js';
import { createBears } from '../src/hunt.js';

const sprint = { forward: 1, sideways: 0, boost: true };
const targetPlayer = () => 0.1;

test('forest practice retains the shorter, denser waves of birds and faster bears', () => {
  const rural = ruralFlights();
  const forest = forestFlights();
  assert.equal(forest.length, 6);
  assert.ok(forest.length / (THIRD_FALL - SECOND_FALL) > rural.length / (SECOND_FALL - FALL));
  for (const kind of ['crow', 'hawk']) assert.equal(forest.filter(b => b.kind === kind).length, 3);
  const triggers = birds => birds.map(b => b.trigger);
  assert.deepEqual(triggers(createForestRace().flights), triggers(forest));
  assert.deepEqual(triggers(createRuralRace().flights), triggers([...rural, ...forest]));
  assert.deepEqual(createSourceRace().flights, []);
  for (const bird of forest) {
    assert.ok(bird.lock > rural[0].lock && DIVE - bird.lock >= 0.5);
    assert.ok(bird.trigger + DIVE * 8.4 < THIRD_FALL - RUN_UP);
  }
  const bears = createBears();
  const townBear = bears[0], ruralBear = bears.find(b => b.s > FALL), forestBear = bears.find(b => b.s > SECOND_FALL);
  assert.ok(townBear.chaseSpeed < ruralBear.chaseSpeed && ruralBear.chaseSpeed < forestBear.chaseSpeed);
  assert.ok(townBear.recovery > ruralBear.recovery && ruralBear.recovery > forestBear.recovery);
});

test('all three run-ups and the spawning pool are protected, including from a late flock', () => {
  for (const lip of FALLS) {
    assert.ok(!safeWater(lip - 15.1));
    assert.ok(safeWater(lip - 15) && safeWater(lip - 0.1));
  }
  assert.ok(safeWater(THIRD_FALL + 12) && safeWater(FINISH));
  const race = createForestRace();
  const p = race.player;
  const s = THIRD_FALL - 12;
  Object.assign(p, { s, y: waterLevel(s) - 0.05, x: riverCenter(s), slowed: 1 });
  race.phase = 'racing';
  race.flights = [];
  race.eagle = { ...forestFlights()[0], phase: 'locked', age: DIVE - 0.005, target: p,
    fromX: p.x, fromS: s + 9, hitX: p.x, hitS: s, base: waterLevel(s) };
  assert.equal(threatenedByBird(p, race.eagle), false);
  advanceRace(race, sprint, 0.02);
  assert.equal(p.slowed, 0);
  assert.equal(race.eagle.phase, 'leave');
});

for (const fps of [15, 60, 120]) {
  test('timed dives and leaps can win the full course with every wave at ' + fps + ' fps', () => {
    const race = createRace(undefined, createEagle(targetPlayer), [
      ...ruralFlights(targetPlayer), ...forestFlights(targetPlayer),
    ], () => .99);
    const p = race.player;
    const seen = new Set();
    for (let i = 0; i < fps * 150 && race.phase !== 'finished' && !p.dead; i++) {
      const bird = race.eagle;
      const cue = threatenedByBird(p, bird);
      if (cue) seen.add(bird);
      const bear = race.bears.find(b => b.phase === 'swipe' && b.target === p);
      assert.ok(!(cue && bear));
      const dive = cue && bird.age >= bird.lock + 0.25;
      if (!p.airborne && (bear?.age >= 0.25 || nextFall(p.s) - p.s <= 5)) p.jumpBuffer = 0.12;
      advanceRace(race, { ...sprint, dive }, 1 / fps);
    }
    assert.equal(seen.size, 15);
    assert.equal(race.phase, 'finished');
    assert.equal(positionInRace(race), 1);
  });
}

test('a clean sprint can win the safe source, but coasting gives the lead away', () => {
  for (const boost of [true, false]) {
    const race = createSourceRace();
    advanceRace(race, sprint, 3);
    while (race.time < 30 && race.phase !== 'finished') {
      advanceRace(race, { ...sprint, boost: race.player.s < FINISH - 27 || boost }, 0.1);
    }
    assert.equal(race.phase, 'finished');
    assert.equal(positionInRace(race) === 1, boost);
    assert.ok(race.racers.every(f => !f.dead));
  }
});
