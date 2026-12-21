import * as THREE from 'three';
import { batch, beam, ribbon, seeded } from './geometry.js';
import {
  BRIDGE, BRIDGE_LENGTH, BRIDGE_SPAN, BRIDGE_WIDTH, FALL, FALLS, FALL_HEIGHT, FALL_HALF_WIDTH,
  REACHES, SECOND_FALL, THIRD_FALL, bankRise, nearestFall, riverbed, riverCenter, riverHalfWidth, waterLevel,
} from './route.js';
import { createRedd } from './redd.js';
export { addWater } from './mobile-water.js';

export const assets = {
  salmon: new URL('../models/mobile/lite-salmon.glb', import.meta.url).href,
  silver: new URL('../models/mobile/lite-silver.glb', import.meta.url).href,
  fillet: new URL('../models/mobile/lite-fillet.glb', import.meta.url).href,
  bear: new URL('../models/mobile/lite-bear.glb', import.meta.url).href,
  eagle: new URL('../models/mobile/lite-eagle.glb', import.meta.url).href,
  raven: new URL('../models/mobile/lite-raven.glb', import.meta.url).href,
};
export const sunDirection = new THREE.Vector3(0.66, 0.5, -0.69).normalize();
const { smoothstep, lerp } = THREE.MathUtils;

// Keep the arch, hangers and piers of Asahibashi in a single instanced draw.
function bridge(parent, box, material) {
  const parts = [{ at: [0, 7.95, -BRIDGE], size: [BRIDGE_LENGTH, 1.3, BRIDGE_WIDTH], color: new THREE.Color(0x44554e) }];
  const paint = new THREE.Color(0x9ab695);
  const arch = x => 23.5 - 16.5 * (2 * x / BRIDGE_SPAN) ** 2;
  for (const side of [-1, 1]) {
    const z = -BRIDGE + side * BRIDGE_WIDTH / 2;
    for (let i = -10; i < 10; i++) {
      const x = i * BRIDGE_SPAN / 20, next = (i + 1) * BRIDGE_SPAN / 20;
      const top = [x, arch(x), z];
      const end = [next, arch(next), z];
      parts.push({ ...beam(top, end, 0.86), color: paint },
        { ...beam([x, arch(x) - 2, z], [next, arch(next) - 2, z], 0.4), color: paint },
        { ...beam(top, [next, arch(next) - 2, z], 0.25), color: paint });
      if (i > -10) parts.push({ ...beam([x, 8, z], top, 0.27), color: paint });
      if (side > 0 && i % 2 === 0) parts.push({ ...beam(top, [x, arch(x), -BRIDGE * 2 - z], 0.5), color: paint });
    }
    for (const x of [-BRIDGE_SPAN / 2, BRIDGE_SPAN / 2])
      parts.push({ at: [x, 2.8, z], size: [2, 10, 2], color: new THREE.Color(0x8f938b) });
  }
  batch(parent, box, material, parts);
}

// One tiny panorama instead of several photo layers and a full-screen sky shader.
function sky(scene) {
  const width = 512, height = 128;
  const pixels = new Uint8Array(width * height * 4);
  const zenith = new THREE.Color(0x5497ca), horizon = new THREE.Color(0xffefd0);
  const color = new THREE.Color();
  for (let x = 0; x < width; x++) {
    const a = x / width * Math.PI * 2;
    const ridge = 0.069 + 0.029 * Math.cos(a * 7) + 0.013 * Math.sin(a * 25) + 0.005 * Math.sin(a * 93);
    const foothills = 0.034 + 0.016 * Math.cos(a * 11) + 0.006 * Math.sin(a * 82);
    for (let y = 0; y < height; y++) {
      const t = y / height - 0.5;
      color.copy(horizon).lerp(zenith, smoothstep(t, 0, 0.3));
      if (t < ridge) color.setHex(t > 0.092 ? 0xe7f0ee : 0x9fb8c8);
      if (t < foothills) color.setHex(0x769396);
      const i = 4 * (y * width + x);
      color.convertLinearToSRGB();
      pixels[i] = color.r * 255;
      pixels[i + 1] = color.g * 255;
      pixels[i + 2] = color.b * 255;
      pixels[i + 3] = 255;
    }
  }
  const map = new THREE.DataTexture(pixels, width, height);
  map.colorSpace = THREE.SRGBColorSpace;
  map.minFilter = map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(155, 40, 18),
    new THREE.MeshBasicMaterial({ map, side: THREE.BackSide, fog: false, toneMapped: false, depthWrite: false }));
  dome.renderOrder = -10;
  scene.add(dome);
  return dome;
}

const margin = [0, 0.7, 2.5, 6, 15, 35, 70];
function groundHeight(s, side, offset, base) {
  const lip = nearestFall(s);
  const rise = FALL_HEIGHT * (smoothstep(s, lip - 5, lip + 5) - Number(base >= waterLevel(lip)));
  return base + bankRise(offset, s, side) + rise * smoothstep(offset, 0.2, 6);
}

// Bed and banks share the edge vertices. Sample the actual depth at the bear
// fords so the collision shelf and the visible river floor stay aligned.
function terrain(start, end, base) {
  const steps = 24, edge = margin.length - 1;
  return ribbon(Math.ceil((end - start) * 1.25), steps + 1 + 2 * edge, (t, col) => {
    const s = lerp(start, end, t);
    const k = col - edge, width = riverHalfWidth(s);
    const side = k < 0 ? -1 : 1;
    const offset = margin[Math.max(-k, k - steps, 0)];
    const x = riverCenter(s) + (offset ? side * (width + offset) : width * (2 * k / steps - 1));
    const shade = 0.9 + 0.12 * Math.sin(x * 1.7 + s * 0.72) + 0.08 * Math.cos(x - s * 0.54);
    const color = new THREE.Color(0x97b4a3);
    let y;
    if (offset) {
      y = groundHeight(s, side, offset, base);
      const grass = s < FALL ? 0x8caa6b : s < SECOND_FALL ? 0xd8b65d : s < THIRD_FALL ? 0x577851 : 0x9fc169;
      color.setHex(0xdac59f).lerp(new THREE.Color(grass), smoothstep(offset, 0.7, 6));
    } else {
      y = riverbed(x, Math.min(s, end - 0.001));
      if (!k || k === steps) y = base - 0.055;
      color.lerp(new THREE.Color(0x365c57), smoothstep(base - y, 0.1, 1.9));
    }
    return { x, y, z: -s, color: color.multiplyScalar(shade) };
  });
}

function decorate(group, start, end, base, shapes) {
  const rand = seeded(377 + start);
  const rocks = [], crowns = [], boxes = [];
  const woods = start >= SECOND_FALL && start < THIRD_FALL;
  const town = end < 145;
  for (const side of [-1, 1]) {
    function at(s, offset, lift) {
      return [riverCenter(s) + (riverHalfWidth(s) + offset) * side,
        groundHeight(s, side, offset, base) + lift, -s];
    }
    for (let s = start; s < end; s += (woods ? 0.65 : 1.2) + rand() * 1.5) {
      const r = (woods ? 1.65 : 0.8) * (0.12 + rand() ** 2);
      rocks.push({ at: at(s, rand() * 2.4, -0.05 - r * 0.18), size: [r, r * 0.7, r * 1.35],
        rotation: [0, rand() * 3, 0.2], color: new THREE.Color(0x878679).multiplyScalar(0.45 + rand()) });
    }
    for (let s = start; s < end; s += (woods ? 0.9 : 3.6) + rand() * 1.8) {
      const offset = 2 + rand() * (woods ? 16 : 28);
      const h = (woods ? 16 : 9) * (0.48 + rand() * 0.8);
      const tint = new THREE.Color(rand() < 0.12 ? 0xd89037 : woods ? 0x275348 : 0x57804c)
        .multiplyScalar(0.72 + rand() * 0.58);
      boxes.push({ at: at(s, offset, h * 0.22), size: [0.31, h * 0.52, 0.31], color: new THREE.Color(0x6b513b) });
      for (const layer of [0, 1]) {
        const w = h * (0.21 - layer * 0.055);
        crowns.push({ at: at(s, offset, h * (0.46 + layer * 0.25)),
          size: [w, h * 0.57, w], color: tint });
      }
    }
    if (town) {
      for (let s = start; s < end; s += 11) {
        const h = 8 + rand() * 20;
        boxes.push({ at: at(s, 24, h / 2), size: [14, h, 9], color: new THREE.Color(0xc6b9a3) });
      }
    }
  }
  batch(group, shapes.stone, shapes.paint, rocks);
  batch(group, shapes.cone, shapes.paint, crowns);
  batch(group, shapes.box, shapes.paint, boxes);
}

export function addScenery(scene, clock) {
  const dome = sky(scene);
  const shapes = {
    box: new THREE.BoxGeometry(), stone: new THREE.IcosahedronGeometry(1, 0),
    cone: new THREE.ConeGeometry(1, 1, 6), paint: new THREE.MeshLambertMaterial({ flatShading: true }),
  };
  const earth = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const sections = [];
  for (const [a, b] of REACHES) {
    const base = waterLevel(a);
    for (let start = a; start < b; start += 32) {
      const end = Math.min(start + 32, b);
      const group = new THREE.Group();
      group.add(new THREE.Mesh(terrain(start, end, base), earth));
      decorate(group, start, end, base, shapes);
      if (start <= BRIDGE && end > BRIDGE) bridge(group, shapes.box, shapes.paint);
      if (FALLS.includes(end)) {
        // Close the drop below the lip and the short step on either bank.
        group.add(new THREE.Mesh(ribbon(1, 33, (t, i) => {
          const dx = (i / 16 - 1) * (FALL_HALF_WIDTH + 6);
          const offset = Math.max(0, Math.abs(dx) - FALL_HALF_WIDTH);
          const y = offset ? groundHeight(end, Math.sign(dx), offset, base + FALL_HEIGHT * t)
            : lerp(base - 2, base + 0.05, t);
          return { x: riverCenter(end) + dx, y, z: -end, color: new THREE.Color(0x736958) };
        }), earth));
      }
      group.updateMatrixWorld(true);
      group.matrixWorldAutoUpdate = false;
      scene.add(group);
      sections.push({ start, end, group });
    }
  }
  const skySubmerged = { value: 0 };
  return {
    skySubmerged,
    updateRedd: createRedd(scene, null, clock, true),
    updateForest(s, wet, camera, cinematic) {
      dome.position.copy(camera.position);
      dome.visible = wet < 0.65;
      const back = cinematic ? 96 : 32;
      const ahead = wet > 0.95 ? 32 : 96;
      for (const { start, end, group } of sections)
        group.visible = end >= s - back && start <= s + ahead;
    },
  };
}
