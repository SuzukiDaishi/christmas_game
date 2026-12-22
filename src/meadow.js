import * as THREE from 'three';
import { bankRise, CASCADES, FINISH, riverCenter, riverHalfWidth, THIRD_FALL, waterLevel } from './route.js';
import { riverBatches, seeded } from './geometry.js';

// One tuft, curved away from its crown. Vertex colour shades the enclosed roots.
function tussock(random, count) {
  const points = [], tones = [], indices = [];
  for (let i = 0; i < count; i++) {
    const a = 2.4 * i;
    const dx = Math.cos(a), dz = Math.sin(a);
    const h = 0.37 + random() * 0.68;
    const spread = 0.12 + random() * 0.34;
    const base = points.length / 3;
    for (let k = 0; k <= 3; k++) {
      const t = k / 3;
      const w = 0.022 * (1.01 - t * t);
      const d = 0.065 + spread * (0.5 * t + t * t);
      const light = 0.2 + t * 1.3;
      for (const side of [-1, 1]) {
        points.push(d * dx + side * w * dz, h * t - spread * t ** 3 * 0.58, d * dz - side * w * dx);
        tones.push(light, light, light * 0.86);
      }
      if (k === 3) continue;
      const n = base + k * 2;
      indices.push(n, n + 1, n + 2, n + 2, n + 1, n + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(tones, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

export function addMeadow(parent, res, clock, low) {
  const meadow = new THREE.Group();
  parent.add(meadow);
  const random = seeded(9101);
  const tufts = [], blooms = [], stems = [], cobbles = [];
  const green = new THREE.Color(0x779240), gold = new THREE.Color(0xb99f4e);
  for (const side of [-1, 1]) {
    for (let i = 0; i < (low ? 1250 : 2850); i++) {
      const s = THIRD_FALL + 26 + random() * 106;
      const d = 0.12 + random() ** 1.75 * 6;
      const x = riverCenter(s) + side * (riverHalfWidth(s) + d);
      const y = waterLevel(s) + bankRise(d, s, side) - 0.087;
      const h = (0.24 + 0.71 * random()) * (0.85 + 0.26 * Math.cos(0.87 * s - side));
      const cluster = Math.sin(s * 1.45 + d + side) + Math.cos(s * 0.46 - d);
      const color = green.clone().lerp(gold, 0.39 + cluster * 0.24).multiplyScalar(0.65 + random());
      tufts.push({ at: [x, y, -s], size: [h, h, h], rotation: [0, random() * 6.28, 0], color });
      if (cluster < 0.59 || d > 2.8) continue;
      const white = cluster > 1.25;
      for (let j = 0; j < 3; j++) {
        const height = h * (0.64 + random() * 0.49);
        const angle = (random() - 0.5) * 0.81;
        const dx = Math.sin(angle) * height, dy = Math.cos(angle) * height;
        const z = -s + random() * 0.15;
        stems.push({ at: [x - dx / 2, y + dy / 2, z], size: [0.004, height, 0.004], rotation: [0, 0, angle] });
        blooms.push({
          at: [x - dx, y + dy, z],
          size: white ? [0.035, 0.023, 0.035] : [0.011, 0.072, 0.011],
          rotation: [0, 0, angle],
          color: new THREE.Color(white ? 0xfffbdc : 0xffdc88).multiplyScalar(1 + random()),
        });
      }
    }
    // Low stones across the narrowing upstream channel beyond the redd.
    for (let i = 0; i < 145; i++) {
      const s = FINISH + 8 + random() * 20;
      const x = riverCenter(s) + side * riverHalfWidth(s) * (0.16 + 0.9 * random());
      const r = 0.14 + random() ** 2 * 0.83;
      cobbles.push({ at: [x, waterLevel(s) - 0.2, -s], size: [r, r * 0.72, r], rotation: [random(), i, 0] });
    }
  }
  for (const c of CASCADES.filter(c => c.s > THIRD_FALL)) {
    for (let i = 0; i < 28; i++) {
      const r = 0.46 + random() * 1.32;
      const d = 1.44 + random() * 3.2;
      const y = waterLevel(c.s) + c.height * Math.min(0.77, 0.28 * d) - r;
      cobbles.push({ at: [c.x + c.side * d, y, -c.s + (random() - 0.5) * 3.6],
        size: [r, 1.3 * r, r * 1.34], rotation: [0.28, i, 0.23] });
    }
  }
  const grass = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  grass.onBeforeCompile = (shader) => {
    shader.uniforms.time = clock;
    shader.vertexShader = 'uniform float time;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vec3 root = instanceMatrix[3].xyz;
      transformed.x += .067 * position.y * position.y * sin(2.1*time + root.x*.83 + root.z*.55);
    `);
  };
  riverBatches(meadow, tussock(random, low ? 8 : 14), grass, tufts, { receive: true });
  riverBatches(meadow, new THREE.CylinderGeometry(0.6, 1, 1, 3), new THREE.MeshLambertMaterial({ color: 0x99a558 }), stems);
  riverBatches(meadow, new THREE.IcosahedronGeometry(1, 0), new THREE.MeshLambertMaterial({ emissive: 0x514426 }), blooms);
  riverBatches(meadow, res.rockShapes[1], res.moss, cobbles, { cast: true, receive: true });
  return meadow;
}
