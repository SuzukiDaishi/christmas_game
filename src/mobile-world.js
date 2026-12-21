import * as THREE from 'three';
import { batch, beam, irregularGeometry, ribbon, seeded } from './geometry.js';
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

// Use the same mountain photograph as the desktop course, also sampled by
// the water shader. Mirror the ends to wrap the valley around the camera.
function sky(scene) {
  const geometry = new THREE.SphereGeometry(155, 52, 28);
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, uv.getX(i) * 4 + .46, .473 + (uv.getY(i) - .5) * 3.5);
  const material = new THREE.MeshBasicMaterial({
    side: THREE.BackSide, fog: false, toneMapped: false, depthWrite: false, color: 0x92bed4,
  });
  const dome = new THREE.Mesh(geometry, material);
  dome.renderOrder = -10;
  scene.add(dome);
  return dome;
}

async function loadPanorama(dome) {
  if (typeof document === 'undefined') return;
  try {
    const map = await new THREE.TextureLoader().loadAsync(
      new URL('../refs/forest/10-daisetsu-lake.jpg', import.meta.url).href);
    map.wrapS = THREE.MirroredRepeatWrapping;
    map.colorSpace = THREE.SRGBColorSpace;
    dome.material.map = map;
    dome.material.color.setHex(0xffffff);
    return map;
  } catch {
    // Missing landscape art should never stop a race.
    return null;
  }
}

// Bake small clusters of needles and branching silhouettes into one shared
// cutout. Two crossing planes per tree keep the woods full from side views.
function foliage() {
  const width = 128, height = 192, data = new Uint8Array(width * height * 4);
  const rand = seeded(312);
  function stamp(x, y, radius, light) {
    for (let j = -radius; j <= radius; j++) for (let i = -radius; i <= radius; i++) {
      if (i*i + j*j > radius*radius || rand() < .09) continue;
      const a = Math.round(x + i), b = Math.round(y + j);
      if (a < 0 || a >= width || b < 0 || b >= height) continue;
      const k = 4 * (a + b * width);
      const value = Math.min(255, light * (.8 + rand() * .38));
      data[k] = data[k+1] = data[k+2] = value;
      data[k+3] = 255;
    }
  }
  for (let y = 1; y < height - 4; y++) stamp(64, y, 2, 86);
  for (let i = 0; i < 84; i++) {
    const side = i % 2 ? -1 : 1;
    const y = 34 + i * 1.82;
    const spread = (height - y) ** .76 * (rand() * 1.06 + .36);
    const angle = rand() * .64 - .58;
    const light = 90 + rand() * 80 + side * 16 + y * .17;
    for (let j = 0; j < spread; j++) {
      const h = y + j * angle + Math.max(0, j - spread * .75) * .75;
      stamp(64 + side * j, h + rand() * 5, 2, light);
      if (rand() < .47) stamp(64 + side * j, h + 4 + rand() * 7, 1, light + 31);
    }
  }
  const map = new THREE.DataTexture(data, width, height);
  map.colorSpace = THREE.SRGBColorSpace;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return new THREE.MeshBasicMaterial({ map, alphaTest: .45, side: THREE.DoubleSide, toneMapped: false });
}

function gravel() {
  const rand = seeded(791);
  const data = new Uint8Array(128 * 128 * 4);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) {
    const i = (128 * y + x) * 4;
    const u = Math.PI * x / 64, v = Math.PI * y / 64;
    const lichen = Math.cos(5 * u + Math.sin(8 * v)) + Math.sin(v * 3 + u * 4);
    const grain = 85 + 118 * rand() + lichen * 21;
    data[i] = grain;
    data[i+1] = grain + Math.max(0, 1 - lichen) * 11;
    data[i+2] = grain * .93;
    data[i+3] = 255;
  }
  const map = new THREE.DataTexture(data, 128, 128);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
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
      const grass = s < FALL ? 0x789355 : s < SECOND_FALL ? 0xc9a349 : s < THIRD_FALL ? 0x405535 : 0x587642;
      color.setHex(0xb29c79).lerp(new THREE.Color(grass), smoothstep(offset, .4, 4));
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
  const woods = start >= SECOND_FALL;
  const town = end < 145;
  for (const side of [-1, 1]) {
    function at(s, offset, lift) {
      return [riverCenter(s) + (riverHalfWidth(s) + offset) * side,
        groundHeight(s, side, offset, base) + lift, -s];
    }
    for (let s = start; s < end; s += (woods ? 0.65 : 1.2) + rand() * 1.5) {
      const r = (woods ? 2.25 : 1.02) * (0.12 + rand() ** 2);
      rocks.push({ at: at(s, rand() * 2.4, -0.05 - r * 0.18), size: [r, r * 0.7, r * 1.35],
        rotation: [0, rand() * 3, 0.2], color: new THREE.Color(woods ? 0x606248 : 0x878679).multiplyScalar(0.45 + rand()) });
    }
    for (let s = start; s < end; s += (woods ? 0.78 : 1.34) + rand() * 1.5) {
      const offset = 1.3 + rand() * (woods ? 9 : 15);
      const h = (woods ? 16 : 9) * (0.31 + rand() * 1.03);
      const tint = new THREE.Color(rand() < .08 ? 0xdc9638 : woods ? 0x49743f : 0x749c43)
        .multiplyScalar(.6 + rand() * .82);
      const angle = rand() * Math.PI;
      const width = h * (.54 + .45 * rand());
      for (const turn of [0, Math.PI / 2])
        crowns.push({ at: at(s, offset, h * .46), size: [width, h, 1], rotation: [0, angle + turn, 0], color: tint });
    }
    if (town) {
      for (let s = start; s < end; s += 11) {
        const h = 8 + rand() * 20;
        boxes.push({ at: at(s, 24, h / 2), size: [14, h, 9], color: new THREE.Color(0xc6b9a3) });
      }
    }
  }
  batch(group, shapes.stone, shapes.rock, rocks);
  batch(group, shapes.tree, shapes.leaves, crowns);
  if (boxes.length) batch(group, shapes.box, shapes.paint, boxes);
}

export function addScenery(scene, clock) {
  const dome = sky(scene);
  const map = gravel();
  const shapes = {
    box: new THREE.BoxGeometry(), stone: irregularGeometry(1, 1, .19),
    rock: new THREE.MeshLambertMaterial({ map }),
    tree: new THREE.PlaneGeometry(), leaves: foliage(), paint: new THREE.MeshLambertMaterial(),
  };
  const earth = new THREE.MeshLambertMaterial({ map, vertexColors: true, side: THREE.DoubleSide });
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
    panorama: loadPanorama(dome),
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
