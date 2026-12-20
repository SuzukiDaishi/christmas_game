import test from 'node:test';
import assert from 'node:assert/strict';
import { createEagle, SETBACK, flightFocus } from '../src/eagle.js';
import { advanceRace, createRace, positionInRace } from '../src/race.js';
import { advanceHunt, createBears } from '../src/hunt.js';

const sprint = { forward: 1, sideways: 0, boost: true };
const dt = 1 / 120;

function setup({ lethal = false, choice = 0.1, trigger = 46 } = {}) {
  const eagle = { ...createEagle(() => 0.1), choice, lethal, trigger };
  const race = createRace([], eagle);
  advanceRace(race, sprint, 3);
  return race;
}

function until(race, done, input = sprint) {
  for (let i = 0; i < 120 * 28; i++) {
    if (done()) return;
    advanceRace(race, input, dt);
  }
  assert.fail('condition not met, phase: ' + race.phase + ', eagle: ' + race.eagle.phase);
}

test('the eagle can skip a race or enter from three different reaches', () => {
  const birds = [0.1, 0.35, 0.6, 0.85].map((roll) => createEagle(() => roll));
  assert.equal(birds[3].phase, 'away');
  assert.equal(flightFocus(birds[3]), 0);
  assert.equal(new Set(birds.slice(0, 3).map((b) => b.trigger)).size, 3);
});

for (const trigger of [46, 101, 157]) {
  test(
    'the eagle carries a player downstream and releases control after splashdown at ' + trigger + 'm',
    () => {
      const race = setup({ trigger });
      const { player, eagle } = race;
      until(race, () => player.carried);
      assert.ok(player.airborne && eagle.target === player);
      const start = player.s;
      for (let i = 0; i < 80; i++) {
        player.jumpBuffer = 0.12;
        advanceRace(race, { ...sprint, sideways: 1 }, dt);
        assert.equal(player.x, eagle.x);
        assert.equal(player.s, eagle.s);
        assert.ok(Math.abs(eagle.y - player.y - 0.1) < 0.001);
      }
      assert.ok(player.y > 1.5);
      const bear = createBears()[0];
      bear.x = bear.homeX = player.x;
      bear.s = bear.homeS = player.s;
      advanceHunt([bear], race.racers, dt);
      assert.notEqual(bear.target, player);
      until(race, () => player.dropping);
      assert.ok(player.airborne && !player.carried);
      until(race, () => !player.airborne);
      assert.ok(Math.abs(start - player.s - SETBACK) < 0.01);
      assert.ok(!player.dropping && player.grace > 0);
      const landing = player.s;
      advanceRace(race, sprint, 0.1);
      assert.ok(player.s > landing);
      until(race, () => eagle.phase === 'away');
      assert.equal(eagle.target, null);
    },
  );
}

for (const lethal of [true, false]) {
  test('CPU swimmers can also be ' + (lethal ? 'eliminated' : 'carried') + ' without ending the race', () => {
    const race = setup({ choice: 0.95, lethal });
    until(race, () => race.eagle.phase === 'locked');
    const victim = race.eagle.target;
    assert.ok(race.opponents.includes(victim));
    until(race, () => victim.carried || victim.dead);
    assert.equal(victim.dead, lethal);
    assert.equal(victim.carried, !lethal);
    assert.equal(race.phase, 'racing');
    if (lethal) {
      const pos = positionInRace(race);
      victim.s = race.player.s + 9;
      assert.equal(positionInRace(race), pos);
    }
  });
}

test('a direct lethal hit triggers the same death state as a bear strike', () => {
  const race = setup({ lethal: true });
  until(race, () => race.player.dead);
  assert.equal(race.phase, 'dead');
  assert.equal(race.eagle.phase, 'leave');
  assert.ok(Number.isFinite(race.player.deathYaw));
  assert.ok(!race.player.carried);
  const time = race.time;
  advanceRace(race, sprint, 1);
  assert.equal(race.time, time);
});

for (const action of ['jump', 'turn']) {
  test(action + ' after lock-on evades the talons', () => {
    const r = setup({ lethal: true });
    until(r, () => r.eagle.phase === 'locked');
    if (action === 'jump') r.player.jumpBuffer = 0.12;
    const aim = r.eagle.hitX;
    until(r, () => r.eagle.phase === 'leave', { ...sprint, sideways: action === 'turn' ? 1 : 0 });
    assert.equal(r.eagle.hitX, aim);
    assert.ok(!r.player.dead && !r.player.carried);
  });
}
