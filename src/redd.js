import * as THREE from 'three';
import { batch, irregularGeometry, seeded } from './geometry.js';
import { lightBelowSurface } from './optics.js';
import { FIRST_ROE, LAST_ROE, SPAWN_DURATION } from './race.js';
import { FINISH, riverCenter, waterLevel, REDD_DEPTH, REDD_SPACING } from './route.js';

const { lerp, smoothstep } = THREE.MathUtils;
const x = riverCenter(FINISH);
const y = waterLevel(FINISH) - REDD_DEPTH;
const z = -FINISH - 0.36;

// Frame the fish from the side, then lower the lens to the lee of the gravel lip.
export function reddCamera({ age, submerged }, portrait, eye, aim) {
  const descend = smoothstep(age, 0, 1.65);
  const close = smoothstep(age, 1.72, LAST_ROE);
  const macro = smoothstep(age, LAST_ROE, SPAWN_DURATION);
  const pull = portrait ? 1.38 : 1;
  eye.set(
    x + (0.92 + 0.34 * descend - 0.73 * close - 0.29 * macro) * pull,
    y + lerp(submerged ? 0.31 : 1.38, 0.39, descend) - 0.15 * close - 0.088 * macro,
    z + (2.36 - 2.01 * descend - 0.2 * close - 0.08 * macro) * pull,
  );
  aim.set(x, y + lerp(submerged ? 0.3 : 0.72, 0.23, descend) - 0.14 * close - (portrait ? 0.145 : 0.074) * macro,
    z - 0.19 + 0.19 * close + (portrait ? 0 : 0.065) * macro);
  return (portrait ? 68 : 52) - 9 * close - 6 * macro;
}

export function fanTail(t) {
  return smoothstep(t, 1.02, 1.38) * (1 - smoothstep(t, 2.15, FIRST_ROE));
}

function eggMaterial(clock) {
  const material = new THREE.MeshStandardMaterial({ roughness: 0.21 });
  material.onBeforeCompile = (shader) => {
    lightBelowSurface(shader, clock);
    // A translucent amber rim, dense inner yolk and two reflected sky highlights.
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
      vec3 V = normalize(vViewPosition);
      vec3 R = reflect(-V,normal);
      float edge = 1.-max(0.,dot(normal,V));
      float sheen = pow(max(0.,dot(R,normalize(vec3(.15,.92,.4)))),38.);
      float glint = pow(max(0.,dot(R,normalize(vec3(-.62,.6,.5)))),145.);
      vec2 radial = (normal - V).xy;
      float core = 1.-smoothstep(.21,.55,length(radial-vec2(.07,.12)));
      float lens = 1.-smoothstep(.025,.13,length(radial-vec2(-.06,-.21)));
      float cover = .42+.58*smoothstep(.006,.03,riverPoint.y-${y.toFixed(3)});
      vec3 amber = diffuseColor.rgb*vec3(1.,.64,.18);
      outgoingLight = (outgoingLight*vec3(.22,.048,.014) + amber*(.24 + .75*edge + .64*max(-normal.y,0.)))
        * (1.-.52*core) * cover;
      outgoingLight += vec3(1.,.32,.018)*lens*.7 + vec3(.65,.81,1.)*(.24*sheen+1.25*glint+.21*edge*edge);
      #include <opaque_fragment>
    `);
  };
  return material;
}

function gravel(root, stone, clock, low) {
  const random = seeded(1036);
  const pebbles = [[], [], []];
  const hollow = [];
  const tones = [0x645343, 0x685b4c, 0x434441, 0x918270, 0xa4997c, 0x504941, 0x38404a, 0xb5a991];
  for (let lane = -2; lane <= 2; lane++) {
    const count = !stone ? (lane ? 45 : 260) : lane === 0 ? (low ? 1200 : 2150) : 300;
    for (let i = 0; i < count; i++) {
      const a = random() * 6.28;
      const d = 0.70 * random() ** (lane === 0 ? 1.22 : 0.67);
      const rim = smoothstep(d, 0.069, 0.24);
      const r = (0.006 + random() ** 2 * 0.021) * (0.67 + 2.35 * rim + Math.abs(lane) * 0.35);
      const u = d * Math.sin(a), v = d * 1.35 * Math.cos(a);
      const b = rim * 0.016 * (1 - smoothstep(d, 0.4, 0.68));
      const tone = tones[Math.floor(random() * tones.length)];
      const pebble = {
        at: [lane * REDD_SPACING + u, b - r * random() * 0.47, v],
        size: [r * 1.16, r * (0.44 + 0.38 * random()), r],
        rotation: [random() * 0.52, a, random() * 0.38],
        color: new THREE.Color(tone).multiplyScalar(1.45 + random() * 3.2),
      };
      if (!lane && d < 0.14) hollow.push(pebble);
      pebbles[lane ? 0 : d > 0.24 ? 1 : 2].push(pebble);
    }
  }
  if (!stone) {
    batch(root, irregularGeometry(1, 0, 0.09), new THREE.MeshLambertMaterial({ color: 0x998d7d }), pebbles.flat());
    return hollow;
  }
  const material = new THREE.MeshStandardMaterial({ roughness: 0.73, map: stone.map, normalMap: stone.normalMap,
    normalScale: new THREE.Vector2(0.4, 0.4) });
  material.onBeforeCompile = (shader) => {
    lightBelowSurface(shader, clock);
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
      float rise = riverPoint.y-${y.toFixed(3)};
      float up = inverseTransformDirection(normalize(vNormal),viewMatrix).y;
      outgoingLight *= (.16+.96*smoothstep(-.01,.036,rise)) * (.48+.52*max(up,0.));
      #include <opaque_fragment>
    `);
  };
  pebbles.forEach((p, i) => {
    const shape = irregularGeometry(1, (low ? 0 : 1) + i, 0.065 + 0.025 * i);
    const uv = shape.attributes.uv;
    for (let j = 0; j < uv.count; j++) uv.setXY(j, 0.29 * i + uv.getX(j) * 0.26, 0.21 * i + uv.getY(j) * 0.18);
    batch(root, shape, material, p);
  });
  return hollow;
}

// Precompute a stable resting position against the pebbles and earlier
// eggs. Try several nearby gaps so the current can roll each egg downhill.
function clutch(stones, random) {
  const eggs = [];
  function rest(dx, dz, r) {
    let h = r;
    for (const { at, size } of stones) {
      const gap = 1 - ((dx - at[0]) / (r + size[0])) ** 2 - ((dz - at[2]) / (r + size[2])) ** 2;
      if (gap > 0) h = Math.max(h, at[1] + (r + size[1]) * Math.sqrt(gap));
    }
    for (const egg of eggs) {
      const gap = (r + egg.r) ** 2 - (dx - egg.dx) ** 2 - (dz - egg.dz) ** 2;
      if (gap > 0) h = Math.max(h, egg.dy + Math.sqrt(gap));
    }
    return h;
  }
  for (let i = 0; i < 274; i++) {
    const r = 0.0041 + 0.0011 * random();
    const a = random() * Math.PI * 2, d = 0.069 * Math.sqrt(random());
    const u = 0.79 * d * Math.cos(a), v = d * Math.sin(a) + 0.007 * Math.sin(100 * u);
    let best = { dy: Infinity };
    for (let k = 0; k < 7; k++) {
      const dx = u + 0.016 * (random() - 0.5), dz = v + 0.016 * (random() - 0.5);
      const dy = rest(dx, dz, r);
      if (dy < best.dy) best = { dx, dy, dz };
    }
    eggs.push({ ...best, r, start: lerp(FIRST_ROE, LAST_ROE, i / 273),
      color: new THREE.Color().setHSL(0.022 + random() * 0.035, 0.995, 0.43 + random() * 0.07) });
  }
  return eggs;
}

// Settle the eggs in staggered layers, from the centre of the hollow outwards.
// The current carries them slightly downstream as they fall.
export function createRedd(scene, stone, clock, low) {
  const root = new THREE.Group();
  root.position.set(x, y, z);
  scene.add(root);
  const random = seeded(1007);
  const material = stone ? eggMaterial(clock) : new THREE.MeshLambertMaterial({ emissive: 0x4d1503 });
  const ball = stone ? new THREE.SphereGeometry(1, low ? 10 : 18, low ? 7 : 13) : new THREE.IcosahedronGeometry(1, 0);
  const eggs = clutch(gravel(root, stone, clock, low), random);
  const groups = new Map();
  for (let lane = -2; lane <= 2; lane++) {
    const mesh = new THREE.InstancedMesh(ball, material, eggs.length);
    mesh.position.x = lane * REDD_SPACING;
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    eggs.forEach(({ color }, i) => mesh.setColorAt(i, color));
    root.add(mesh);
    groups.set(lane, mesh);
  }
  const grains = Array.from({ length: 170 }, () => ({
    x: (random() - 0.5) * 0.22, z: random() * 0.32, age: 1.2 + random(),
    r: 0.0009 + random() ** 2 * 0.0032, speed: 0.04 + 0.18 * random(),
  }));
  const dust = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0),
    new THREE.MeshLambertMaterial({ color: 0xd6c9a4, transparent: true, opacity: 0.65 }), grains.length);
  dust.frustumCulled = false;
  root.add(dust);
  const matrix = new THREE.Matrix4();
  return ({ player, racers }) => {
    root.visible = player.s > FINISH - 26;
    if (!root.visible) return;
    for (const fish of racers) {
      const mesh = groups.get(fish.plan?.lane ?? 0);
      const t = fish.spawn?.age ?? 0;
      mesh.count = 0;
      for (const egg of eggs) {
        if (egg.start >= t) break;
        const { dx, dy, dz, r } = egg;
        const a = Math.min(1, (t - egg.start) / 0.66);
        const drift = smoothstep(a, 0, 1);
        matrix.makeScale(r, r, r).setPosition(
          dx * drift + 0.016 * Math.sin(egg.start * 26) * (1 - a),
          lerp(0.169, dy, a ** 1.21) + 0.005 * Math.sin(22 * a) * a * (1 - a),
          lerp(-0.04, dz, drift));
        mesh.setMatrixAt(mesh.count++, matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
    dust.count = 0;
    for (const g of grains) {
      const a = (player.spawn?.age ?? 0) - g.age;
      if (a < 0 || a > 1.5) continue;
      const r = g.r * (1 - a / 1.5);
      matrix.makeScale(r, r, r).setPosition(g.x * (1 + a), 0.025 + g.speed * a * (1.5 - a), g.z + a * 0.34);
      dust.setMatrixAt(dust.count++, matrix);
    }
    dust.instanceMatrix.needsUpdate = true;
  };
}
