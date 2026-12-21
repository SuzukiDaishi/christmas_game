import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PerspectiveCamera, Scene } from 'three';
import { assets, addScenery, addWater } from '../src/mobile-world.js';
import { mobileResolution, resolveQuality } from '../src/quality.js';
import { advanceRace, createRace } from '../src/race.js';
import { FALLS, FINISH, START, nextFall, riverCenter, waterLevel } from '../src/route.js';

test('touch defaults to mobile and explicit quality overrides do not depend on input device', () => {
  for (const coarse of [false, true]) {
    for (const value of [null, 'auto', 'invalid'])
      assert.equal(resolveQuality(value, coarse), coarse ? 'mobile' : 'high');
    for (const value of ['low', 'high', 'mobile'])
      assert.equal(resolveQuality(value, coarse), value);
  }
});

test('only sustained headroom raises resolution and a slowdown locks it back at 1x', () => {
  const sample = mobileResolution();
  const run = (n, ms) => Array.from({ length: n }, () => sample(ms)).at(-1);
  assert.equal(run(125, 40), 1);
  assert.equal(run(240, 20), 1);
  sample(0);
  assert.equal(run(249, 20), 1);
  assert.equal(sample(20), 1.25);
  assert.equal(run(100, 20), 1.25);
  assert.equal(run(40, 50), 1);
  assert.equal(run(1000, 16), 1);
  const uneven = mobileResolution();
  for (let i = 0; i < 500; i++) assert.equal(uneven(i % 10 ? 16 : 45), 1);
});

function glb(path) {
  const buffer = readFileSync(path);
  assert.equal(buffer.readUInt32LE(8), buffer.length);
  const end = 20 + buffer.readUInt32LE(12);
  const json = JSON.parse(buffer.subarray(20, end));
  assert.equal(json.buffers[0].byteLength, buffer.length - end - 8);
  const view = i => {
    const { byteOffset = 0, byteLength } = json.bufferViews[i];
    assert.equal(byteOffset % 4, 0);
    assert.ok(byteOffset + byteLength <= json.buffers[0].byteLength);
    return buffer.subarray(end + 8 + byteOffset, end + 8 + byteOffset + byteLength);
  };
  return { json, view, size: buffer.length };
}

test('mobile GLBs preserve geometry and UVs, stay within 8 MB and use small JPEG skins', () => {
  const originals = {
    salmon: 'salmon fish 3d model', silver: 'salmon fish 3d model (1)', fillet: 'salmon fillet 3d model',
    bear: '実写のヒグマ3dモデル', eagle: 'bald eagle 3d model', raven: 'black raven 3d model',
  };
  let bytes = 0;
  for (const [key, name] of Object.entries(originals)) {
    const source = glb(new URL('../models/' + name + '.glb', import.meta.url));
    const small = glb(new URL(assets[key]));
    bytes += small.size;
    assert.deepEqual(small.json.accessors, source.json.accessors);
    assert.deepEqual(small.json.meshes, source.json.meshes);
    for (const {bufferView} of source.json.accessors)
      assert.ok(source.view(bufferView).equals(small.view(bufferView)));
    const image = small.json.images[0];
    assert.equal(image.mimeType, 'image/jpeg');
    const data = small.view(image.bufferView);
    assert.equal(data.readUInt16BE(0), 0xffd8);
    const frame = data.indexOf(Buffer.from([0xff, 0xc0]));
    assert.ok(frame > 0);
    const size = ['salmon', 'silver', 'fillet'].includes(key) ? 1024 : 512;
    assert.equal(data.readUInt16BE(frame + 5), size);
    assert.equal(data.readUInt16BE(frame + 7), size);
  }
  assert.ok(bytes < 8_000_000);
});

test('water stays under 100k triangles, covers every reach and limits spray to 128 points', () => {
  const scene = new Scene();
  const water = addWater(scene, { value: 0 });
  const meshes = scene.children.filter(m => m.isMesh);
  assert.ok(meshes.reduce((n, m) => n + m.geometry.index.count / 3, 0) < 100000);
  assert.ok(meshes.every(m => !m.isWater && !m.material.uniforms?.through));
  const strips = meshes.filter(m => m.material.transparent);
  const range = mesh => {
    const p = mesh.geometry.attributes.position;
    return [-p.getZ(0), -p.getZ(p.count - 1)];
  };
  const race = createRace();
  for (const s of [START, ...FALLS.flatMap(f => [f - 0.01, f, f + 0.01]), FINISH]) {
    race.player.s = s;
    water.update(0, 1 / 60, race, null, null, 0, false);
    const active = strips.filter(m => m.visible);
    assert.ok(active.some(m => {
      const [a, b] = range(m);
      return a <= s && b > s && Math.abs(m.geometry.attributes.position.getY(0) - waterLevel(s)) < 0.001;
    }));
    assert.ok(active.every(m => range(m)[1] >= s - 32 && range(m)[0] <= s + 96));
  }
  const points = scene.children.find(m => m.isPoints);
  for (let i = 0; i < 30; i++) water.splash(0, 0, FINISH);
  water.update(1, 0.01, race, null, null, 0);
  assert.equal(points.geometry.drawRange.count, 128);
  water.update(0, 0.01, createRace(), null, null, 0);
  assert.equal(points.geometry.drawRange.count, 0);
});

test('six race simulations reuse the same scenery, water and particle pools through spawning', () => {
  const scene = new Scene(), clock = { value: 0 }, camera = new PerspectiveCamera();
  const world = addScenery(scene, clock), water = addWater(scene, clock);
  const objects = scene.children.length;
  for (let run = 0; run < 6; run++) {
    // Suppress predators so this exercises every reach on every iteration.
    const race = createRace([], null), p = race.player;
    for (let i = 0; i < 30 * 180 && race.phase !== 'finished'; i++) {
      if (nextFall(p.s) - p.s < 4.5 && !p.airborne) p.jumpBuffer = 0.12;
      const dive = p.s > 105 && p.s < 126;
      const controls = { forward: 1, boost: true, sideways: 0, dive };
      const { elapsed } = advanceRace(race, controls, 1 / 30, water.splash);
      clock.value += elapsed;
      camera.position.set(p.x, p.y + 0.5, 2 - p.s);
      const cut = p.airborne || !!p.spawn;
      world.updateForest(p.s, Number(dive), camera, cut);
      world.updateRedd(race);
      water.update(clock.value, elapsed, race, null, camera, Number(dive), cut);
      scene.updateMatrixWorld();
      assert.equal(scene.children.length, objects);
    }
    assert.equal(race.phase, 'finished');
  }
});

test('normal, dive, cinematic and retry cameras keep the local river and spawning area', () => {
  const scene = new Scene(), camera = new PerspectiveCamera(), race = createRace();
  const world = addScenery(scene, { value: 0 });
  const sections = scene.children.filter(o => o.isGroup && o.children[0]?.geometry?.attributes.color);
  assert.ok(sections.length >= 32);
  for (const s of [START, ...FALLS, FINISH, START]) {
    race.player.s = s;
    camera.position.set(riverCenter(s), waterLevel(s) + 1, 2 - s);
    for (const wet of [0, 1]) {
      for (const cut of [false, true]) {
        world.updateForest(s, wet, camera, cut);
        world.updateRedd(race);
        const visible = sections.filter(g => g.visible);
        assert.ok(visible.length && visible.length <= 9);
        let covered = false;
        for (const g of visible) {
          const p = g.children[0].geometry.attributes.position;
          const a = -p.getZ(0), b = -p.getZ(p.count - 1);
          if (s >= a && s < b) covered = true;
          assert.ok(b - a <= 32 && b >= s - (cut ? 96 : 32) && a <= s + (wet ? 32 : 96));
        }
        assert.ok(covered);
      }
    }
  }
});
