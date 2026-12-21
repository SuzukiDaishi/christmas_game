import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PerspectiveCamera } from 'three';
import { createRaceCamera } from '../src/race-camera.js';
import { createRace } from '../src/race.js';
import { FALL, PICKUP_BOOST, riverCenter } from '../src/route.js';

function setup(aspect = 16 / 9) {
  const camera = new PerspectiveCamera(56, aspect);
  const view = createRaceCamera(camera);
  const race = createRace();
  return { camera, view, race, player: race.player };
}

test('a restart cuts straight back to the full starting grid in either orientation', () => {
  for (const aspect of [16 / 9, 9 / 16]) {
    const { camera, view, race, player } = setup(aspect);
    view.update(race, 0, {});
    const start = camera.position.clone();
    const orientation = camera.quaternion.clone();
    assert.equal(camera.fov, aspect < 1 ? 67 : 54);

    race.time = 12;
    player.s += 80;
    player.speed = 7;
    view.update(race, 0.1, { underwater: true });
    assert.ok(camera.position.distanceTo(start) > 70);
    view.reset();
    view.update(createRace(), 0, {});
    assert.ok(camera.position.distanceTo(start) < 1e-10);
    assert.ok(camera.quaternion.angleTo(orientation) < 1e-7);
    assert.equal(camera.fov, aspect < 1 ? 67 : 54);
  }
});

test('a waterfall cut films from open water and holds that side until the next cut', () => {
  const { camera, view, race, player } = setup();
  view.update(race, 0, {});
  player.s = FALL;
  player.x = riverCenter(FALL) - 1;
  view.update(race, 0, { cinematic: true, cutChanged: true });
  assert.ok(camera.position.x > player.x);
  assert.equal(camera.fov, 47);

  player.x += 2;
  view.update(race, 0.1, { cinematic: true });
  assert.ok(camera.position.x > player.x);
  view.update(race, 0, { cutChanged: true });
  view.update(race, 0, { cinematic: true, cutChanged: true });
  assert.ok(camera.position.x < player.x);
});

test('pickup hit stop freezes the zoom and reduced motion suppresses the pickup kick', () => {
  const { camera, view, race, player } = setup();
  view.update(race, 0, {});
  const initial = camera.fov;
  player.foodBoost = PICKUP_BOOST;
  view.update(race, 0, {});
  assert.equal(camera.fov, initial);
  view.update(race, 0.1, { reducedMotion: true });
  assert.equal(camera.fov, initial);
  view.update(race, 0.1, {});
  assert.ok(camera.fov > initial);
});

test('the death shot retreats over time unless reduced motion is requested', () => {
  const { camera, view, race, player } = setup();
  Object.assign(player, { dead: true, deathYaw: 0.5, deathAge: 0 });
  view.update(race, 0, {});
  const impact = camera.position.clone();
  player.deathAge = 5;
  view.update(race, 0.1, { reducedMotion: true });
  assert.ok(camera.position.distanceTo(impact) < 1e-10);
  view.update(race, 0.1, {});
  assert.ok(camera.position.y > impact.y);
});
