import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  BoxGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial,
  OrthographicCamera, PlaneGeometry, Scene, Vector4,
} from 'three';
import { drawRiverRows, freezeScenery, indexRiverRows, riverBatches } from '../src/geometry.js';
import { createImpacts } from '../src/impact.js';
import { frameEvent } from '../src/frame-stats.js';
import { warmCourse } from '../src/warmup.js';

test('river sections share buffers and keep independent main, reflection and shadow ranges', () => {
  const root = new Group();
  const shape = new BoxGeometry();
  const material = new MeshStandardMaterial();
  const specs = Array.from({ length: 8 }, (_, i) => ({ at: [0, 0, -64 * i - 5], size: [1, 1, 1] }));
  riverBatches(root, shape, material, specs, { cast: true });
  freezeScenery(root);
  assert.equal(root.children.length, 2);
  const depths = [];
  const m = new Matrix4();
  for (const object of root.children) {
    assert.equal(object.geometry, shape);
    assert.equal(object.material, material);
    assert.equal(object.matrixAutoUpdate, false);
    assert.ok(object.castShadow && object.boundingSphere);
    for (let i = 0; i < object.count; i++) {
      object.getMatrixAt(i, m);
      depths.push(m.elements[14]);
    }
  }
  assert.deepEqual(depths.reverse(), specs.map(s => s.at[2]));
  const mesh = root.children[1];
  const camera = new OrthographicCamera(-5, 5, 5, -5, .1, 500);
  camera.position.z = -128;
  camera.updateMatrixWorld();
  mesh.onBeforeRender(null, root, camera);
  assert.equal(mesh.count, 2);
  mesh.onAfterRender();
  assert.equal(mesh.count, 4);
  const shadow = camera.clone();
  shadow.position.z = -190;
  shadow.updateMatrixWorld();
  mesh.onBeforeShadow(null, mesh, camera, shadow);
  assert.equal(mesh.count, 1);
  mesh.onAfterShadow();
  assert.equal(mesh.count, 4);
});

test('each camera selects complete water rows from the current reach, including boundary vertices', () => {
  const g = indexRiverRows(new PlaneGeometry(10, 100, 2, 10), 3, 2);
  const mesh = new Mesh(g);
  const camera = new OrthographicCamera(-4, 4, 4, -4, .1, 10);
  function range(y) {
    camera.position.set(0, y, 2);
    camera.updateMatrixWorld();
    drawRiverRows.call(mesh, null, null, camera, g);
    return { ...g.drawRange };
  }
  assert.deepEqual(range(40), { start: 0, count: 24 });
  assert.deepEqual(range(30), { start: 0, count: 48 });
  assert.deepEqual(range(-40), { start: 96, count: 24 });
  assert.equal(range(-60).count, 0);
  assert.deepEqual(range(40), { start: 0, count: 24 });
});

test('all five impacts can overlap and reuse their meshes across retries and skin changes', () => {
  const scene = new Scene();
  const models = ['autumn', 'silver', 'fillet'].map(name => {
    const fish = new Group().add(new Mesh(new BoxGeometry(), new MeshStandardMaterial()));
    fish.name = name;
    return fish;
  });
  const impacts = createImpacts(scene, models, 5);
  const slots = [...scene.children];
  const sprays = slots.map(root => root.children.find(o => o.isInstancedMesh));
  assert.equal(sprays.length, 5);
  for (let lap = 0; lap < 10; lap++) {
    for (let i = 0; i < 5; i++) {
      const fish = models[(i + lap) % 3].clone();
      const swimmer = { s: 55, x: i, dead: true, deathYaw: .4 };
      impacts.prepare(fish, i);
      impacts.update(swimmer, fish, .1, i);
      assert.ok(slots[i].visible && !fish.visible);
      assert.equal(sprays[i].count, 96);
      assert.equal(sprays[i].parent, slots[i]);
      for (const pivot of slots[i].children.filter(o => o.isGroup))
        assert.deepEqual(pivot.children.filter(o => o.visible).map(o => o.name), [fish.name]);
    }
    impacts.reset();
    assert.ok(slots.every((slot, i) => slot === scene.children[i] && !slot.visible));
  }
});

test('warming a hidden reach restores all borrowed state even if reflection fails', async t => {
  const raf = globalThis.requestAnimationFrame;
  globalThis.requestAnimationFrame = cb => queueMicrotask(cb);
  t.after(() => { if (raf) globalThis.requestAnimationFrame = raf; else delete globalThis.requestAnimationFrame; });
  const scene = new Scene();
  const cliff = new InstancedMesh(new BoxGeometry(), new MeshStandardMaterial(), 14);
  const originalHook = cliff.onBeforeRender;
  cliff.visible = false;
  cliff.geometry.setDrawRange(12, 6);
  scene.add(new Group().add(cliff));
  const viewport = new Vector4(0, 0, 1024, 512);
  const scissor = viewport.clone();
  let target = null, test = false;
  const renderer = {
    getContext: () => ({ isContextLost: () => false }),
    getViewport: v => v.copy(viewport), getScissor: v => v.copy(scissor),
    setViewport: (x, ...args) => x.isVector4 ? viewport.copy(x) : viewport.set(x, ...args),
    setScissor: (x, ...args) => x.isVector4 ? scissor.copy(x) : scissor.set(x, ...args),
    getScissorTest: () => test, setScissorTest: value => { test = value; },
    getRenderTarget: () => target, setRenderTarget: value => { target = value; },
    shadowMap: { enabled: false },
    render(stage) {
      assert.ok(stage.children.includes(cliff) && cliff.visible && !cliff.frustumCulled);
      assert.equal(cliff.count, 1);
      assert.equal(cliff.geometry.drawRange.count, 3);
      if (target) throw new Error('lost');
    },
  };
  await assert.rejects(warmCourse(renderer, scene, { water: { reflectsScene: true }, models: [] }, () => {}), /lost/);
  assert.equal(target, null);
  assert.equal(test, false);
  assert.deepEqual(viewport.toArray(), [0, 0, 1024, 512]);
  assert.deepEqual(scissor, viewport);
  assert.ok(!cliff.visible && cliff.frustumCulled && cliff.parent === scene.children[0]);
  assert.equal(cliff.onBeforeRender, originalHook);
  assert.equal(cliff.count, 14);
  assert.deepEqual(cliff.geometry.drawRange, { start: 12, count: 6 });
});

test('frame statistics distinguish dodges, jump cuts, landings and normal swimming', () => {
  const player = { s: 600 };
  const race = { player, opponents: [], eagle: { phase: 'away' } };
  assert.equal(frameEvent(race), 'rural swim');
  race.eagle = { phase: 'locked', kind: 'hawk' };
  assert.equal(frameEvent(race, 0, true), 'rural hawk/dive');
  player.attemptingFall = true;
  assert.equal(frameEvent(race), 'rural jump');
  player.s = 616;
  player.attemptingFall = false;
  assert.equal(frameEvent(race, .1), 'forest landing');
});
