import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceEagle, DIVE, LOCK, ruralFlights, SETBACK } from '../src/eagle.js';
import { advanceHunt, createBears, pawPosition, STRIKE_TIME } from '../src/hunt.js';
import { advanceRace, createRuralRace } from '../src/race.js';
import {
  advanceFrame, FALL, FALLS, FORDS, makePlayer, riverbed, riverCenter,
  SAFE_START, SECOND_FALL, SUBMERGED, waterLevel,
} from '../src/route.js';

const step = 1 / 120;
const sprint = { forward: 1, sideways: 0, boost: true };
const submerged = { ...sprint, dive: true };
function swimmer(s) {
  return { ...makePlayer(), s, x: riverCenter(s), y: waterLevel(s) - 0.1 };
}

test('the 400 m reach has two shallow fords, separated flights and a 15 m run-up', () => {
  assert.equal(SECOND_FALL - FALL, 400);
  assert.equal(SECOND_FALL - SAFE_START, 15);
  const fords = FORDS.filter(f => f.s > FALL && f.s < SECOND_FALL);
  assert.equal(fords.length, 2);
  const flights = ruralFlights();
  assert.equal(flights.length, 8);
  for (const bird of flights) {
    const strike = bird.trigger + DIVE * 7.69;
    assert.ok(strike < SAFE_START);
    assert.ok(fords.every(f => Math.abs(f.s - strike) > 30));
  }
});

test('indefinite dive reduces speed by 25%, clears the bed and releases back to the surface', () => {
  const wet = swimmer(FALL + 19);
  const dry = swimmer(wet.s);
  advanceFrame(wet, submerged, 26);
  advanceFrame(dry, sprint, 26);
  assert.ok(Math.abs(wet.speed / dry.speed - 0.75) < 0.001);
  assert.equal(wet.dive, 1);
  assert.ok(wet.y < waterLevel(wet.s) - 0.8);
  advanceFrame(wet, sprint, 2);
  assert.equal(wet.dive, 0);
  assert.ok(Math.abs(wet.speed - dry.speed) < 0.01);
  const ford = FORDS.find(f => f.s > FALL);
  Object.assign(wet, { s: ford.s, x: ford.x, speed: 0 });
  advanceFrame(wet, { ...submerged, forward: 0 }, 0.5);
  assert.ok(wet.y >= riverbed(wet.x, wet.s) + 0.189);
  wet.jumpBuffer = 0.1;
  advanceFrame(wet, submerged, 0.24);
  assert.ok(wet.airborne && wet.y > waterLevel(wet.s) + 0.65 && !wet.attemptingFall);
});

function launch(lip, controls, gap) {
  const p = swimmer(lip - 19);
  while (lip - p.s > gap) advanceFrame(p, controls, step);
  p.jumpBuffer = 0.1;
  const splashes = [];
  let peak = 0;
  for (let i = 0; i < 600; i++) {
    advanceFrame(p, controls, step, (x, y, s) => splashes.push({ y, s }));
    peak = Math.max(peak, p.y);
    if (!p.airborne) break;
  }
  assert.equal(p.airborne, false);
  assert.equal(splashes.length, 2);
  assert.equal(splashes[0].y, waterLevel(lip - 1));
  return { p, peak };
}
test('a diving launch is higher at all three lips, but height alone cannot bypass the run-up', () => {
  for (const lip of FALLS) {
    const dive = launch(lip, submerged, 4);
    const ordinary = launch(lip, sprint, 4);
    assert.ok(dive.peak > ordinary.peak + 0.45 && dive.p.s >= lip);
    const missed = launch(lip, { ...submerged, boost: false }, 1.9);
    assert.ok(missed.peak > waterLevel(lip) && missed.p.s < lip && missed.p.notice > 0);
  }
});

function encounter(kind, choice = 0, roll = 0) {
  const race = createRuralRace();
  const bird = ruralFlights(() => roll).find(b => b.kind === kind);
  Object.assign(bird, { choice, trigger: race.player.s });
  race.flights = [bird];
  race.phase = 'racing';
  race.time = 10;
  for (const f of race.racers) f.speed = 7.69;
  return { race, bird, p: race.player };
}

for (const kind of ['crow', 'hawk']) {
  test('diving on the warning avoids a ' + kind + ' attack at the raised surface', () => {
    const { race, bird, p } = encounter(kind);
    advanceRace(race, sprint, LOCK + 0.02);
    assert.equal(bird.phase, 'locked');
    assert.equal(bird.target, p);
    assert.ok(bird.y > waterLevel(p.s));
    assert.equal(bird.wingmen.length, kind === 'crow' ? 3 : 0);
    advanceRace(race, submerged, 0.73);
    assert.equal(bird.phase, 'leave');
    assert.ok(!p.slowed && !p.dead && !p.carried);
  });
}

test('a flock slows once and releases. A hawk can kill or carry five metres downstream', () => {
  const flock = encounter('crow');
  advanceRace(flock.race, sprint, DIVE + 0.05);
  assert.ok(flock.p.slowed > 1.4 && !flock.p.dead && !flock.p.carried);
  advanceRace(flock.race, sprint, 1);
  assert.ok(flock.p.speed < 5);
  advanceRace(flock.race, sprint, 2);
  assert.ok(!flock.p.slowed && flock.p.speed > 7);
  const lethal = encounter('hawk');
  advanceRace(lethal.race, sprint, DIVE + 0.1);
  assert.equal(lethal.race.phase, 'dead');
  const { race, bird, p } = encounter('hawk', 0, 0.7);
  advanceRace(race, sprint, DIVE + 0.6);
  assert.ok(p.carried && p.y > waterLevel(p.s) + 1);
  for (let i = 0; i < 300 && p.airborne; i++) advanceRace(race, sprint, step);
  assert.ok(!p.airborne && Math.abs(p.s - (bird.grabS - SETBACK)) < 0.001);
});

test('CPU reaction times can save one racer and leave another exposed', () => {
  for (const [choice, success] of [[0.56, true], [0.81, false]]) {
    const { race, bird } = encounter('hawk', choice, 0.9);
    advanceRace(race, sprint, DIVE - 0.02);
    const cpu = bird.target;
    assert.ok(race.opponents.includes(cpu));
    assert.equal(cpu.dive >= SUBMERGED, success);
    advanceRace(race, sprint, 0.05);
    assert.equal(cpu.carried, !success);
  }
});

test('the last 15 m reject attacks already in motion', () => {
  for (const kind of ['crow', 'hawk']) {
    const { race, bird, p } = encounter(kind);
    advanceRace(race, sprint, DIVE - 0.01);
    Object.assign(p, swimmer(SAFE_START));
    bird.hitS = p.s;
    bird.hitX = p.x;
    advanceEagle(bird, race, 0.02);
    assert.ok(!p.carried && !p.dead && !p.slowed);
  }
  const bear = createBears()[0];
  Object.assign(bear, { phase: 'swipe', startX: 0, startS: SAFE_START + 2, dx: 0, ds: 0 });
  const paw = pawPosition({ ...bear, x: bear.startX, s: bear.startS });
  const p = { ...swimmer(paw.s), x: paw.x };
  advanceHunt([bear], [p], STRIKE_TIME);
  assert.ok(!p.thrown && !p.dead);
});
