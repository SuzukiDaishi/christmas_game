import test from 'node:test';
import assert from 'node:assert/strict';
import { BoxGeometry, Group, Mesh } from 'three';
import { createSpine, neutralizeStroke } from '../src/body-motion.js';
import { animateSwimmer } from '../src/swim.js';
import { makePlayer } from '../src/route.js';

function model(fillet = false) {
  const fish = new Group();
  fish.userData.fillet = fillet;
  fish.rotation.order = 'YXZ';
  fish.add(new Mesh(new BoxGeometry(0.2, 0.3, 1)));
  const spine = createSpine(fish);
  const shader = { uniforms: {}, vertexShader: '' };
  spine.bind(shader);
  return { fish, spine, uniforms: shader.uniforms };
}

test('a strong kick or a twisting fillet retains its length and section area', () => {
  for (const fillet of [false, true]) {
    const { spine, uniforms } = model(fillet);
    const path = uniforms.spineCenter.value;
    for (let frame = 0; frame < 50; frame++) {
      const t = frame / 50;
      spine.bend(t * 24, fillet ? 0.02 : 0.19, t, true,
        { turn: -0.91, arch: -0.7, roll: 0.31, load: 1, recoil: 0.37 });
      for (let i = 1; i < path.length; ++i) {
        assert.ok(Math.abs(path[i].distanceTo(path[i - 1]) - 1 / (path.length - 1)) < 1e-8);
        const a = uniforms.spineAcross.value[i], b = uniforms.spineUp.value[i];
        assert.ok(Math.abs(a.dot(b)) < 1e-8);
        assert.ok(Math.abs(a.length() * b.length() - 1) < 1e-8);
      }
    }
  }
});

test('straightening the scanned stroke centres the flanks and preserves their width', () => {
  const geometry = new BoxGeometry(0.12, 0.18, 1, 2, 6, 24);
  const { position } = geometry.attributes;
  const flat = position.clone();
  for (let i = 0; i < position.count; i++) {
    position.setX(i, position.getX(i) - 0.1 * (position.getZ(i) + 0.5) ** 2);
  }
  neutralizeStroke(geometry);
  for (let i = 0; i < position.count; i++)
    assert.ok(Math.abs(position.getX(i) - flat.getX(i)) < 0.007);
});

test('turning banks into the turn and the nose leads depth changes without influencing the race', () => {
  for (const fillet of [false, true]) {
    const { fish, spine } = model(fillet);
    const p = makePlayer();
    p.speed = 6;
    const tick = () => animateSwimmer(fish, spine, p, 1 / 60, 8, 0.2);
    tick();
    assert.equal(p.tail.velocity.length(), 0);
    assert.ok(p.tail.a.distanceTo(p.tail.b) > 0.15);
    p.vx = 3.8;
    for (let i = 1; i <= 13; i++) { p.dive = i / 13; tick(); }
    assert.ok(fish.rotation.x < -0.17);
    assert.ok(fish.rotation.z < -0.1);
    for (let i = 12; i >= 0; i--) { p.dive = i / 13; tick(); }
    assert.ok(fish.rotation.x > 0.1);
    assert.equal(p.speed, 6);
    assert.equal(p.vx, 3.8);
    assert.equal(p.s, makePlayer().s);
  }
});

test('the clock can pause mid-jump without changing the pose or the spray origin', () => {
  const { fish, spine } = model();
  const p = Object.assign(makePlayer(), { speed: 7, vy: 4, airborne: true, jumpAge: 0.28 });
  animateSwimmer(fish, spine, p, 0.05, 4, 1);
  const tip = p.tail.tip.clone();
  const rotation = fish.quaternion.clone();
  animateSwimmer(fish, spine, p, 0, 4, 1);
  assert.ok(rotation.equals(fish.quaternion));
  assert.ok(tip.equals(p.tail.tip));
});
