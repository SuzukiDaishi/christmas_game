import * as THREE from 'three';
import { CROW_COUNT, DIVE, wingPhase } from './eagle.js';

// Both GLBs have an outstretched pose, with the raven's shoulders higher.
// Reuse the feather texture and rig, but keep the eagle material untouched.
export function createBirdViews(scene, eagle, raven) {
  const raptor = createEagleView(scene, eagle);
  const flock = Array.from({ length: CROW_COUNT }, (_, i) => createEagleView(scene, raven, true, i));
  function showBirds(flight, time) {
    const crows = flight.kind === 'crow';
    raptor.show(crows ? null : flight, time);
    for (const crow of flock) crow.show(crows ? flight : null, time);
  }
  return { showBirds, eagle: raptor.bird, eagleMaterial: raptor.bird.material, hawkMaterial: raptor.plumage };
}

function prepareFeathers(geometry, raven) {
  const vertices = geometry.getAttribute('position');
  const { smoothstep } = THREE.MathUtils;
  const colors = [];
  const indices = [],
    weights = [];
  for (let i = 0; i < vertices.count; i++) {
    const vx = vertices.getX(i),
      x = Math.abs(vx),
      y = vertices.getY(i),
      z = vertices.getZ(i);
    const wing = smoothstep(x, 0.052, 0.12) * smoothstep(y, 0.118, 0.188) * smoothstep(z, -0.155, -0.11);
    const tip = wing * smoothstep(x, 0.224, 0.35);
    const foot = (1 - wing) * (1 - smoothstep(y, 0.078, 0.155)) * smoothstep(z, -0.11, -0.063);
    const tail = (1 - wing) * (1 - smoothstep(z, -0.166, -0.11));
    if (!raven) {
      const head = smoothstep(z, 0.053, 0.105) * (1 - smoothstep(z, 0.176, 0.201)) *
        (1 - smoothstep(x, 0.055, 0.092)) * smoothstep(y, 0.16, 0.23);
      const brown = Math.max(head, tail);
      colors.push(1 - 0.78 * brown, 1 - 0.87 * brown, 1 - 0.93 * brown);
    }
    const offset = vx > 0 ? 2 : 0;
    indices.push(0, 1 + offset, 2 + offset, foot > 0 ? 5 : 6);
    weights.push(1 - wing - foot - tail, wing - tip, tip, foot + tail);
  }
  if (!raven) geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(indices, 4));
  geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(weights, 4));
}

// Model space: +Z points to the beak and Y=0 is the underside of the talons.
// Keep the body rigid while each outer wing lags its shoulder on the upstroke.
function createEagleView(scene, model, raven = false, index = 0) {
  const source = model.getObjectByProperty('isMesh', true);
  const { geometry } = source;
  const { smoothstep } = THREE.MathUtils;
  if (!geometry.hasAttribute('skinWeight')) prepareFeathers(geometry, raven);
  const bird = new THREE.SkinnedMesh(geometry, source.material);
  bird.material.roughness = 0.77;
  bird.material.side = THREE.DoubleSide;
  const plumage = raven ? null : source.material.clone();
  if (plumage) plumage.vertexColors = true;
  const root = new THREE.Bone();
  const joint = (parent, x, y, z) => {
    const bone = new THREE.Bone();
    bone.position.set(x, y, z);
    parent.add(bone);
    return bone;
  };
  const wings = [-1, 1].map((sign) => {
    const arm = joint(root, 0.069 * sign, raven ? 0.27 : 0.222, 0.014);
    const tip = joint(arm, 0.194 * sign, 0.055, -0.016);
    return { arm, tip, sign };
  });
  const feet = joint(root, 0, 0.132, -0.03);
  const tail = joint(root, 0, 0.184, -0.092);
  bird.add(root);
  bird.bind(new THREE.Skeleton([root, ...wings.flatMap(({ arm, tip }) => [arm, tip]), feet, tail]));
  bird.scale.setScalar(2.55);
  bird.frustumCulled = false;
  bird.visible = false;
  scene.add(bird);
  function show(flight, time) {
    bird.visible = !!flight && !['waiting', 'away'].includes(flight.phase);
    if (!bird.visible) return;
    const { phase, age, side } = flight;
    const { x, y, s, yaw } = index ? flight.wingmen[index - 1] : flight;
    const hawk = flight.kind === 'hawk';
    bird.material = hawk ? plumage : source.material;
    bird.scale.setScalar(raven ? 1.08 - index * 0.035 : hawk ? 1.86 : 2.55);
    const swoop = phase === 'dive' || phase === 'locked';
    const leaving = phase === 'leave';
    const extend = swoop
      ? smoothstep(age, DIVE - 0.77, DIVE - 0.24)
      : leaving
        ? 1 - smoothstep(age, 0, 0.48)
        : 1;
    const power = swoop ? (raven ? 0.46 : 0.09) + 0.28 * extend : 0.72;
    const beat = wingPhase(flight.kind, index, time);
    const lift = smoothstep(y - flight.base, 0.12, 1.1);
    const peck = raven ? 1.14 * (1 - smoothstep(y - flight.base, 0, 0.52)) : 0;
    const pitch = swoop ? 0.35 * (1 - extend) + peck : -0.115 * lift + peck;
    const bank = side * (swoop ? 0.19 * (1 - extend) : leaving ? 0.31 * lift : 0.1 * lift);
    bird.position.set(x, y + peck * 0.05, -s);
    bird.rotation.set(pitch, yaw, bank, 'YXZ');
    for (const { sign, arm, tip } of wings) {
      const flap = power * Math.sin(beat);
      arm.rotation.z = sign * (0.04 + flap * (flap < 0 ? lift : 1));
      arm.rotation.y = sign * (0.12 + 0.27 * (1 - extend));
      tip.rotation.z = sign * (-0.13 + power * 0.56 * Math.sin(beat - 1.03) * lift);
      tip.rotation.y = sign * (0.17 + 0.19 * Math.cos(beat));
    }
    feet.rotation.x = 0.94 * (1 - extend);
    tail.rotation.x = 0.12 + extend * 0.34;
    tail.rotation.y = -bank;
  }
  return { show, bird, plumage };
}
