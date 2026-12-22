import test from 'node:test';
import assert from 'node:assert/strict';
import { BoxGeometry, Group, Mesh, Scene, Texture } from 'three';
import { createSpine } from '../src/body-motion.js';
import { makePlayer, FALL, FALLS, waterLevel, riverCenter, riverbed, CHASE_RADIUS } from '../src/route.js';
import { createBears } from '../src/hunt.js';
import { createSheets, IMPACT_COUNT } from '../src/splash.js';
import { makeSpray } from '../src/spray.js';

function active(points) {
  const { position, opacity, radius } = points.geometry.attributes;
  const particles = [];
  for (let i = 0; i < position.count; i++) {
    if (opacity.getX(i) <= 0) continue;
    assert.ok(radius.getX(i) > 0 && Number.isFinite(position.getX(i)));
    particles.push({ y: position.getY(i), s: -position.getZ(i) });
  }
  return particles;
}

function makePool(lowQuality) {
  const scene = new Scene();
  const spray = makeSpray(scene, lowQuality);
  const particles = scene.children.filter((p) => !p.material.defines.MIST);
  return {
    spray,
    bubbles: particles.find((p) => p.material.defines.AIR),
    drops: particles.find((p) => !p.material.defines.AIR),
  };
}

test('dry reaches upload only the live particle prefix and omit waterfall mist', () => {
  const scene = new Scene();
  const spray = makeSpray(scene, false);
  const p = { ...makePlayer(), speed: 6, s: FALL - 3 };
  spray.update(1, .016, 720, p, [], false);
  const mist = scene.children.filter(o => o.material.defines.MIST);
  assert.ok(mist.length && mist.every(o => o.visible));
  p.s = FALL + 70;
  spray.update(2, .016, 720, p, [], false);
  assert.ok(mist.every(o => !o.visible));
  for (const o of scene.children.filter(o => !o.material.defines.MIST)) {
    const { attributes, drawRange } = o.geometry;
    assert.ok(drawRange.count > 0 && drawRange.count < attributes.position.count / 2);
    assert.deepEqual(attributes.position.updateRanges, [{ start: 0, count: drawRange.count * 3 }]);
  }
  p.s = FALL;
  spray.update(3, .016, 720, p, [], true);
  assert.ok(mist.every(o => o.visible));
});

test('splash crowns and expanding ripples share a bounded clock and clear on a new race', () => {
  const sheets = createSheets(new Scene(), { value: 0 }, new Texture());
  const player = makePlayer();
  sheets.update([player], player, 0);
  for (let i = 0; i < IMPACT_COUNT + 1; i++) sheets.splash(i, waterLevel(FALL), FALL + 3, 1.18);
  assert.equal(sheets.impacts.length, IMPACT_COUNT);
  const latest = sheets.impacts.find((v) => v.x === IMPACT_COUNT);
  assert.deepEqual(latest.toArray(), [IMPACT_COUNT, -FALL - 3, 0, 1.18]);
  sheets.update([player], player, 0.1);
  sheets.update([player], player, 0);
  assert.equal(latest.z, 0.1);
  const next = makePlayer();
  sheets.update([next], next, 0);
  assert.ok(sheets.impacts.every((v) => v.z < 0));
});

for (const low of [false, true]) {
  test(
    'swimming throws drops above the reach and entrains bubbles below it in ' +
      (low ? 'low' : 'high') +
      ' quality',
    () => {
      const { spray, bubbles, drops } = makePool(low);
      const s = FALL + 64;
      const player = { ...makePlayer(), s, x: riverCenter(s), speed: 7.6, y: waterLevel(s) - 0.1 };
      for (let i = 0; i < 9; i++) spray.update((i + 1) / 30, 1 / 30, 720, player, [], true);
      const air = active(bubbles);
      const water = active(drops);
      assert.ok(air.length && water.length);
      assert.ok(air.every((p) => p.y < waterLevel(p.s)));
      assert.ok(water.every((p) => p.y >= waterLevel(p.s) - 0.015));
      assert.ok(bubbles.renderOrder > drops.renderOrder);
      spray.update(0.3, 0, 720, player, [], false);
      assert.deepEqual(active(bubbles), air);
      assert.deepEqual(active(drops), water);
      assert.ok(bubbles.renderOrder < drops.renderOrder);
      spray.update(0.31, 0.01, 720, makePlayer(), [], false);
      assert.equal(active(bubbles).length + active(drops).length, 0);
    },
  );
}

test('all three waterfalls inject air into their own lower pool even with no swimmers moving', () => {
  const { spray, bubbles } = makePool(true);
  for (const lip of FALLS) {
    const player = { ...makePlayer(), s: lip - 3, x: riverCenter(lip) };
    spray.update(4, 0.02, 720, player, [], true);
    const sprayCloud = active(bubbles);
    assert.ok(sprayCloud.length > 0);
    assert.ok(sprayCloud.every((p) => p.s < lip && p.s > lip - 6 && p.y < waterLevel(lip - 1)));
  }
});

test('a jump sheds droplets into the air and landing creates a submerged bubble cloud', () => {
  const { spray, bubbles, drops } = makePool(true);
  const player = { ...makePlayer(), airborne: true, speed: 7, vy: 1.6, y: 0.8 };
  spray.update(0.1, 0.1, 720, player, [], false);
  assert.ok(active(drops).length);
  assert.equal(active(bubbles).length, 0);
  spray.splash(player.x, 0, player.s, 1.1);
  Object.assign(player, { airborne: false, speed: 0, y: -0.1 });
  spray.update(0.2, 0.1, 720, player, [], true);
  assert.ok(active(bubbles).length > 0);
  for (let i = 0; i < 26; i++) spray.update(0.3 + i * 0.1, 0.1, 720, player, [], true);
  assert.equal(active(bubbles).length + active(drops).length, 0);
});

test('gravel supports the bears at rest and at the limit of their chase', () => {
  for (const bear of createBears()) {
    for (const shift of [0, CHASE_RADIUS + 1.7, -CHASE_RADIUS - 1.7]) {
      const s = bear.s + shift;
      const depth = waterLevel(s) - riverbed(bear.x, s);
      assert.ok(depth > 0.3 && depth < 0.5);
    }
  }
});

test('a submerged tail leaves rising bubbles rather than a surface plume', () => {
  const { spray, bubbles, drops } = makePool(false);
  const p = { ...makePlayer(), speed: 5.77, dive: 1, y: -0.86 };
  spray.update(1, 0.08, 720, p, [], true);
  assert.equal(active(drops).length, 0);
  const air = active(bubbles);
  assert.ok(air.length > 0 && air.every(b => b.y < -0.6));
  p.dead = true;
  spray.update(2.6, 1.6, 720, p, [], true);
  const rising = active(bubbles);
  assert.ok(rising.some((b, i) => b.y > air[i].y));
  spray.update(3.6, 1, 720, p, [], true);
  assert.equal(active(bubbles).length, 0);
});

test('the fin sweeps sideways and the fillet quivers vertically with diminishing amplitude', () => {
  for (const fillet of [false, true]) {
    const fish = new Group();
    fish.userData.fillet = fillet;
    fish.add(new Mesh(new BoxGeometry(0.2, 0.3, 1)));
    const spine = createSpine(fish);
    const p = makePlayer();
    const motion = [];
    for (let i = 0; i < 120; i++) {
      const age = i / 120;
      spine.bend(age * 20, fillet ? 0.012 : 0.17, age, true);
      spine.sample(p, 1 / 120);
      motion.push(p.tail.tip.clone());
      assert.ok(Number.isFinite(p.tail.velocity.length()));
    }
    const range = (points, axis) => {
      const values = points.map(p => p[axis]);
      return Math.max(...values) - Math.min(...values);
    };
    if (fillet) {
      assert.ok(range(motion.slice(0, 30), 'y') > 2 * range(motion.slice(-30), 'y'));
      assert.ok(range(motion, 'x') < 0.03);
    } else assert.ok(range(motion, 'x') > 0.3);
  }
});
