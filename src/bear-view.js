import * as THREE from 'three';
import { riverbed, waterLevel } from './route.js';
import { STRIKE_TIME } from './hunt.js';

// The GLB is a single static surface, facing +Z. Blend each limb into
// the trunk at its shoulder/hip so that the original coat stays continuous.
function skinGeometry(source) {
  const geometry = source.clone();
  const positions = geometry.getAttribute('position');
  const bones = [],
    weights = [];
  const { smoothstep } = THREE.MathUtils;
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i),
      y = positions.getY(i),
      z = positions.getZ(i);
    const head = smoothstep(z, 0.155, 0.32) * smoothstep(y, 0.32, 0.52);
    const fore = smoothstep(z, -0.176, -0.052);
    const limb = (1 - smoothstep(y, 0.21, 0.49)) * smoothstep(Math.abs(x), 0.008, 0.09) * (1 - head);
    const side = x > 0 ? 1 : 0;
    // Head and wrist weights have disjoint support, so they can share a slot.
    const wrist = fore * limb * (1 - smoothstep(y, 0.049, 0.132));
    bones.push(0, wrist > 0 ? 6 + side : 1, 2 + side, 4 + side);
    weights.push(1 - head - limb, head + wrist, fore * limb - wrist, (1 - fore) * limb);
  }
  geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(bones, 4));
  geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(weights, 4));
  return geometry;
}

function rig(geometry, material) {
  const body = new THREE.SkinnedMesh(geometry, material);
  const trunk = new THREE.Bone();
  const joint = (x, y, z) => {
    const bone = new THREE.Bone();
    bone.position.set(x, y, z);
    trunk.add(bone);
    return bone;
  };
  const head = joint(0, 0.55, 0.19);
  const arms = [-1, 1].map((side) => joint(side * 0.136, 0.385, 0.044));
  const legs = [-1, 1].map((side) => joint(side * 0.137, 0.38, -0.345));
  const wrists = arms.map((arm) => {
    const wrist = new THREE.Bone();
    wrist.position.set(0, -0.29, 0);
    arm.add(wrist);
    return wrist;
  });
  body.add(trunk);
  body.bind(new THREE.Skeleton([trunk, head, ...arms, ...legs, ...wrists]));
  body.scale.setScalar(2.65);
  body.receiveShadow = true;
  return { body, head, arms, legs, wrists };
}

export function createBearView(scene, model, count) {
  let source;
  model.traverse((mesh) => {
    if (mesh.isMesh) source = mesh;
  });
  const geometry = skinGeometry(source.geometry);
  const fur = source.material;
  fur.roughness = 0.93;
  const rigs = Array.from({ length: count }, () => {
    const actor = rig(geometry, fur);
    scene.add(actor.body);
    return actor;
  });

  return function update(bears, time, dt, splash, focus) {
    bears.forEach((bear, i) => {
      const { body, head, arms, legs, wrists } = rigs[i];
      // Distant animation is visual only. The hunt still advances for every racer.
      body.visible = focus == null || Math.abs(bear.s - focus) <= 80;
      if (!body.visible) return;
      const wind = bear.phase === 'swipe';
      const recovery = bear.phase === 'recover';
      const t = bear.age;
      const { smoothstep } = THREE.MathUtils;
      const raise = wind ? smoothstep(t, 0, 0.31) * (1 - smoothstep(t, 0.33, STRIKE_TIME)) : 0;
      const slam = wind ? smoothstep(t, 0.32, STRIKE_TIME) : recovery ? 1 - smoothstep(t, 0.02, 0.65) : 0;
      const follow = recovery ? Math.sin(Math.PI * Math.min(t / 0.46, 1)) : 0;
      const pace = Math.min(1, bear.speed / 2.1);
      const walk = Math.sin(bear.stride) * pace;
      const breath = Math.sin(time * 2.2 + i * 0.62);
      body.position.set(
        bear.x,
        riverbed(bear.x, bear.s) - 0.035 + 0.012 * breath + Math.abs(walk) * 0.024 - slam * 0.072,
        -bear.s,
      );
      body.rotation.set(0.115 * slam - 0.12 * raise, bear.yaw, 0.046 * walk - bear.paw * 0.05 * raise, 'YXZ');
      head.rotation.set(
        0.4 + 0.29 * slam - 0.18 * raise + breath * 0.046,
        0.065 * Math.sin(time * 1.55 + i),
        -0.05 * walk,
      );
      for (let j = 0; j < 2; j++) {
        const sign = j === 0 ? -1 : 1;
        const active = sign === bear.paw;
        const swing = active ? -1.52 * raise - 1.04 * slam : -0.12 * raise;
        arms[j].rotation.set(
          sign * walk * 0.47 + swing,
          0,
          active ? sign * (0.74 * raise - 0.56 * follow) : 0,
        );
        wrists[j].rotation.x = active ? 1.69 * raise + 0.9 * slam + 0.54 * follow : 0;
        legs[j].rotation.x = -0.38 * sign * walk + 0.09 * slam;
      }
      if (
        pace &&
        dt > 0 &&
        Math.floor(bear.stride / Math.PI) !== Math.floor((bear.stride - dt * bear.speed * 3.6) / Math.PI)
      ) {
        splash(bear.x, waterLevel(bear.s), bear.s, 0.43, 18);
      }
    });
  };
}
