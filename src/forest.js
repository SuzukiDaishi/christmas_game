import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { batch, beam, canvasTexture, irregularGeometry, ribbon, seeded } from './geometry.js';
import {
  bankRise,
  CASCADES,
  FINISH,
  HEADWATER,
  SECOND_FALL,
  THIRD_FALL,
  nearestFall,
  riverbed,
  riverCenter,
  riverHalfWidth,
  waterLevel,
} from './route.js';
import { lightBelowSurface } from './optics.js';
import fernSource from '../refs/forest/fern_02_1k.gltf?raw';
import fernBuffer from '../refs/forest/fern_02.bin?url';
import fernColor from '../refs/forest/fern_02_diff_1k.jpg?url';
import fernNormal from '../refs/forest/fern_02_nor_gl_1k.jpg?url';
import fernArm from '../refs/forest/fern_02_arm_1k.jpg?url';
import fernMask from '../refs/forest/fern_02_alpha_1k.jpg?url';
import leaves from '../refs/forest/tree_small_02_leaves_diff_1k.jpg?url';
import leafMask from '../refs/forest/tree_small_02_leaves_alpha_1k.jpg?url';
import bark from '../refs/forest/pine_bark_diff_1k.jpg?url';
import lichen from '../refs/forest/mossy_rock_diff_1k.jpg?url';
import lichenNormal from '../refs/forest/mossy_rock_nor_gl_1k.jpg?url';
import cliff from '../refs/forest/rock_pitted_mossy_diff_1k.jpg?url';
import cliffNormal from '../refs/forest/rock_pitted_mossy_nor_gl_1k.jpg?url';
import duff from '../refs/forest/forrest_ground_01_diff_1k.jpg?url';
import { addCreeks, addShafts } from './forest-light.js';
import { addMeadow } from './meadow.js';

const { smoothstep, lerp } = THREE.MathUtils;
const tau = Math.PI * 2;
const alpine = (s) => smoothstep(s, THIRD_FALL + 13, THIRD_FALL + 50);
const point = (s, side, d) => [
  riverCenter(s) + side * (riverHalfWidth(s) + d),
  waterLevel(s) + bankRise(d, s, side),
  -s,
];

// The glTF uses relative paths. Give the loader Vite's final asset URLs so
// the fern also works in a production build with hashed file names.
async function fernMeshes(loader) {
  const model = JSON.parse(fernSource);
  model.buffers[0].uri = fernBuffer;
  const images = {
    fern_02_nor_gl: fernNormal,
    'fern_02_diff-fern_02_alpha': fernColor,
    fern_02_rough: fernArm,
  };
  for (const image of model.images) image.uri = images[image.name];
  const [gltf, mask] = await Promise.all([
    new GLTFLoader().parseAsync(JSON.stringify(model), ''),
    loader.loadAsync(fernMask),
  ]);
  mask.flipY = false;
  mask.anisotropy = 4;
  for (const { material } of gltf.scene.children) {
    material.alphaMap = mask;
    material.alphaTest = 0.36;
    material.emissiveMap = material.map;
    material.emissive.setHex(0x242d13);
  }
  return gltf.scene.children;
}

// One branched spray of needles. Each tree has many tilted, curved sprays
// radiating from a tapered trunk. The tips curl up into the light.
function needleMap() {
  const rng = seeded(18843);
  const map = canvasTexture(512, 768, (ctx) => {
    function line(x, y, dx, dy, w, c) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + dx, y + dy);
      ctx.strokeStyle = c;
      ctx.lineWidth = w;
      ctx.stroke();
    }
    function sprig(x, y, angle, len, tone) {
      const dx = Math.sin(angle) * len,
        dy = -Math.cos(angle) * len;
      line(x, y, dx, dy, 2.4, '#423e26');
      for (let j = 0; j < len * 1.3; j++) {
        const k = rng();
        const a = angle + (rng() < 0.5 ? 1 : -1) * (0.46 + rng() * 0.93) * (1 - 0.5 * k);
        const l = (5 + rng() * 14) * (1 - 0.6 * k * k);
        const b = tone * (0.63 + 0.68 * rng() + 0.42 * k);
        line(
          x + dx * k,
          y + dy * k,
          Math.sin(a) * l,
          -Math.cos(a) * l,
          1.2 + rng() * 1.9,
          'rgb(' + Math.floor(52 * b) + ',' + Math.floor(87 * b) + ',' + Math.floor(43 * b) + ')',
        );
      }
    }
    for (let i = 0; i < 50; i++) {
      const p = i / 50;
      line(256, 768 - p * 737, 0, -16, 10 - 9 * p, '#544435');
      const dir = i % 2 ? 1 : -1;
      const angle = dir * (0.89 + 0.48 * rng() - 0.64 * p);
      const len = (0.56 + 0.44 * rng()) * (210 - 141 * p);
      const sx = Math.sin(angle) * len,
        sy = -Math.cos(angle) * len;
      const y = 742 - p * 651;
      line(256, y, sx, sy, 3, '#493b2c');
      for (let j = 0; j < 16; j++) {
        const t = j / 16;
        sprig(
          256 + t * sx,
          y + t * sy,
          angle + (j % 2 ? 1 : -1) * (0.36 + 0.65 * rng()),
          (1 - t * 0.53) * (31 + rng() * 61),
          0.71 + rng() * 0.38 + 0.23 * p,
        );
      }
    }
    sprig(256, 101, 0, 88, 1.32);
  });
  map.wrapS = map.wrapT = THREE.ClampToEdgeWrapping;
  return map;
}

function branchGeometry(fir) {
  return ribbon(fir ? 5 : 3, 3, (t, c) => {
    const k = c - 1;
    return fir
      ? {
          x: k * 0.5,
          y: 0.19 * t * t - 0.12 * Math.sin(t * Math.PI) - 0.08 * k * k * t,
          z: t,
          u: c * 0.5,
          v: t,
        }
      : { x: k * 0.21, y: t, z: 0.24 * t * t - 0.06 * k * k, u: 0.54 + 0.157 * c, v: 0.344 + 0.656 * t };
  });
}

async function resources(clock) {
  const loader = new THREE.TextureLoader();
  async function texture(url, scale = 1, color = true) {
    const map = await loader.loadAsync(url);
    if (color) map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.anisotropy = 4;
    map.repeat.setScalar(scale);
    return map;
  }
  const [ferns, wood, leaf, mask, rock, normal, stone, rifts, soil] = await Promise.all([
    fernMeshes(loader),
    texture(bark),
    texture(leaves),
    texture(leafMask, 1, false),
    texture(lichen),
    texture(lichenNormal, 1, false),
    texture(cliff),
    texture(cliffNormal, 1, false),
    texture(duff, 0.32),
  ]);
  const foliage = (map, alphaMap, cutoff) =>
    new THREE.MeshLambertMaterial({
      map,
      alphaMap,
      side: THREE.DoubleSide,
      alphaTest: cutoff,
      emissiveMap: map,
      emissive: 0x263623,
    });
  const trunk = new THREE.CylinderGeometry(0.13, 0.56, 1, 8, 4);
  const coords = trunk.attributes.uv;
  for (let i = 0; i < coords.count; i++) coords.setY(i, coords.getY(i) * 6.5);
  const moss = new THREE.MeshStandardMaterial({ map: rock, normalMap: normal, roughness: 0.74 });
  moss.onBeforeCompile = (shader) => {
    lightBelowSurface(shader, clock);
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `
      #include <color_fragment>
      float rise=riverPoint.y-riverLevel(-riverPoint.z);
      float wet=1.-smoothstep(.02,.37,rise);
      float carpet=smoothstep(.18,.76,inverseTransformDirection(normalize(vNormal),viewMatrix).y+(.45-diffuseColor.r)*.46)*smoothstep(.07,.44,rise);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.47,.91,.3),carpet)*mix(vec3(1.),vec3(.28,.35,.34),wet);
    `,
    );
  };
  return {
    ferns,
    rockShapes: [0, 1, 2].map((i) => irregularGeometry(1, 2 + i, 0.134 + 0.021 * i)),
    moss,
    cliffs: new THREE.MeshStandardMaterial({
      map: stone,
      normalMap: rifts,
      vertexColors: true,
      roughness: 0.91,
      side: THREE.DoubleSide,
    }),
    trunk,
    bark: new THREE.MeshStandardMaterial({ map: wood, bumpMap: wood, bumpScale: 0.11, color: 0x978c81 }),
    twigs: new THREE.CylinderGeometry(0.22, 0.51, 1, 6),
    fir: branchGeometry(true),
    needles: foliage(needleMap(), null, 0.33),
    stem: branchGeometry(false),
    leaves: foliage(leaf, mask, 0.4),
    floor: new THREE.MeshStandardMaterial({
      map: soil,
      vertexColors: true,
      roughness: 1,
      bumpMap: soil,
      bumpScale: 0.22,
      color: 0x889e69,
    }),
  };
}

// The welded tuff at Obako weathers along vertical joints. Model the folds,
// buttresses and dark recessed seams as a single continuous ribbon per bank.
function wallHeight(s, side) {
  const d = s - SECOND_FALL;
  const gorge = smoothstep(d, 3, 16) * (1 - smoothstep(d, 81, 117));
  const outcrop = smoothstep(d, 132, 145) * (1 - smoothstep(d, 156, 174));
  const pass = smoothstep(d, 191, 216) * (1 - smoothstep(d, 235, 256));
  return (
    gorge * (13.7 + side * 4.5 * Math.sin(d * 0.12) + 2.7 * Math.cos(0.27 * d + side)) +
    outcrop * (side < 0 ? 7.8 : 2.3) +
    pass * (7.4 + side * 3.6)
  );
}

function addWalls(parent, side, mat, rng) {
  const rows = [];
  for (let s = SECOND_FALL + 5; s < THIRD_FALL + 30; ) {
    const span = 0.56 + rng() * 1.54;
    const depth = rng() * 0.73;
    const lean = rng() - 0.5;
    const tint = new THREE.Color().setRGB(0.32 + rng() * 0.16, 0.52 + rng() * 0.13, 0.66 + rng() * 0.24);
    const gap = 0.31 + rng() * 0.33;
    const outward = 0.44 + rng() * 0.42;
    for (const [k, offset, light] of [
      [0, 0.6, gap],
      [0.07, 0.22, 0.64],
      [0.26, -0.12, 0.88],
      [0.76, -outward, 1],
      [0.97, 0.15, 0.7],
    ]) {
      const z = s + span * k;
      rows.push({
        s: z,
        off: offset + depth,
        lean,
        color: tint.clone().multiplyScalar(light),
        h: wallHeight(z, side) * (1 + 0.09 * lean),
      });
    }
    s += span;
  }
  const shape = ribbon(rows.length - 1, 18, (r, col) => {
    const { s, off, lean, color, h } = rows[Math.round(r * (rows.length - 1))];
    const t = col / 17;
    const y = t * (h + 1.4) - 1.2;
    const fracture = 0.094 * Math.cos(s * 4 + y * 2.2) + 0.063 * Math.sin(s * 5.3 - y * 3.2);
    const d = 0.63 + off + (0.57 + 0.62 * Math.sin(s * 0.51)) + t * (1.26 + lean * 1.5) + fracture;
    const x = riverCenter(s) + side * (riverHalfWidth(s) + d);
    const shade = 0.34 + 0.56 * smoothstep(y, 0.06, 2) + 0.18 * Math.sin(1.67 * s + 0.13 * y);
    return {
      x,
      y: waterLevel(s) + y,
      z: -s + t * lean * 0.84,
      u: s * 0.241 + fracture * 0.09,
      v: y * 0.154,
      color: color.clone().multiplyScalar(shade),
    };
  });
  const wall = new THREE.Mesh(shape, mat);
  wall.castShadow = true;
  wall.receiveShadow = true;
  parent.add(wall);
}

// Each section is a set of shared geometries, culled together beyond the haze.
function populate(parent, start, end, res, rng, low) {
  const needles = [],
    stems = [],
    trunks = [],
    twigs = [];
  const rocks = res.rockShapes.map(() => []),
    ferns = res.ferns.map(() => []);
  const pick = (items) => items[Math.floor(rng() * items.length)];
  const tint = (color, min = 0.68, range = 0.68) =>
    new THREE.Color(color).multiplyScalar(min + range * rng());
  function fir([x, y, z], h, young = false) {
    const high = alpine(-z);
    h *= 1 - high * (young ? 0.65 : 0.79);
    if (high > 0.65) young = true;
    const radius = h * (0.017 + rng() * 0.019);
    const dx = (rng() - 0.5) * 0.14 * h;
    const dz = (rng() - 0.5) * 0.12 * h;
    const root = [x, y - 0.35, z];
    trunks.push({ ...beam(root, [x + dx, y + h, z + dz], radius), color: tint(0xa89c86) });
    const bare = young ? 0.04 : 0.21 + 0.31 * rng();
    const n = Math.ceil((low ? 0.7 : 1) * (young ? 24 : 51 + 16 * rng()));
    const angle = rng() * tau;
    const tone = pick([0xb4bdc2, 0xc0c297, 0xc8c695, 0xa4adab, 0xb5b98a]);
    for (let i = 0; i < n; i++) {
      const u = i / n,
        t = bare + u * (0.99 - bare);
      const yaw = i * 2.39996 + angle + rng() * 0.34;
      const limb = (0.6 + 0.52 * rng()) * Math.min(4.95, h * (young ? 0.36 : 0.244)) * (1 - 0.89 * u ** 1.6)
        * (1 + high * 0.75);
      const at = [x + dx * t, y - 0.35 + (h + 0.35) * t, z + dz * t];
      const col = tint(tone, 0.85 + t * 0.93, 0.73);
      needles.push({
        at,
        size: [limb * (0.84 + rng() * 0.58), limb, limb],
        rotation: [0.45 - u * 0.71 + rng() * 0.44, yaw, (rng() - 0.5) * 1.7, 'YXZ'],
        color: col,
      });
    }
    if (!young)
      for (let i = 0; i < 8; i++) {
        const a = rng() * tau;
        const t = 0.07 + bare * rng();
        const base = [x + dx * t, y - 0.35 + (h + 0.35) * t, z + dz * t];
        const l = h * (0.017 + 0.07 * rng());
        twigs.push(
          beam(
            base,
            [base[0] + l * Math.cos(a), base[1] + l * (rng() - 0.72), base[2] + l * Math.sin(a)],
            radius * 0.18,
          ),
        );
      }
  }
  function shrub([x, y, z], height, side) {
    const high = alpine(-z);
    height *= 1 - 0.55 * high;
    const autumn = high > 0.6 && Math.sin(z * 0.64 + side) + rng() > 1.1;
    const theta = rng() * tau;
    for (let j = 0; j < (low ? 4 : 7); j++) {
      const a = theta + j * 2.4;
      const length = (0.42 + 0.59 * rng()) * height;
      const tip = [
        x + (0.54 * Math.sin(a) - 0.28 * side) * length,
        y + length * (0.55 + 0.45 * rng()),
        z + 0.64 * length * Math.cos(a),
      ];
      const foot = [x, y - 0.09, z];
      twigs.push(beam(foot, tip, 0.024 * height));
      for (let i = 0; i < 8; i++) {
        const k = 0.24 + i * 0.1;
        const at = foot.map((v, index) => lerp(v, tip[index], k));
        const l = height * (0.24 + rng() * 0.275);
        stems.push({
          at,
          size: [l * 1.2, l, l],
          rotation: [0.45 + rng() * 1.06, a + i * 2.4, rng() - 0.5, 'YXZ'],
          color: tint(pick(autumn ? [0xff8c34, 0xff541b, 0xffb037] : [0xc4e195, 0xbcd592, 0x9acc76, 0xf4d27b]),
            autumn ? 3.8 : 1.2, 1.45),
        });
      }
    }
  }
  function nurseLog(s, side) {
    const from = point(s, side, 0.45 + rng() * 0.65);
    const to = point(s + 3.8 + rng() * 3.1, side, 2 + rng() * 1.7);
    from[1] += 0.18;
    to[1] += 0.08;
    const thick = 0.38 + 0.31 * rng();
    twigs.push(beam(from, to, thick));
    for (let i = 0; i < 9; i++) {
      const k = rng();
      const at = from.map((v, j) => lerp(v, to[j], k));
      if (i < 2) fir(at, 0.95 + rng() * 1.8, true);
      else twigs.push(beam(at, [at[0] + rng() - 0.48, at[1] + rng() * 0.82, at[2] + 0.33], 0.08));
    }
  }
  for (const side of [-1, 1]) {
    for (let s = start; s < end; s += 0.59 + rng() * 0.6) {
      const wall = wallHeight(s, side);
      const d = (wall > 3 ? 4.8 + rng() * 16 : 1.08 + rng() ** 1.32 * 19) + alpine(s) * 2.6;
      const base = point(s, side, d);
      if (wall > 3 && d < 7) base[1] = waterLevel(s) + wall - 1.86;
      fir(base, 9 + 15 * rng());
      if (wall < 4 && rng() < 0.47) fir(point(s, side, 1.32 + rng() * 4), 1.6 + rng() * 5.7, true);
    }
    for (let s = start; s < end; s += 1.02 + rng() * 1.84) {
      const inset = Math.abs(s - nearestFall(s)) < 5 ? 3 : 0.16;
      if (!CASCADES.some((c) => c.side === side && Math.abs(c.s - s) < 2))
        shrub(point(s, side, inset + 1.36 * rng()), 0.63 + 2.34 * rng(), side);
    }
    for (let s = start; s < end && s < THIRD_FALL + 32; s += 8 + rng() * 14) if (wallHeight(s, side) < 4) nurseLog(s, side);
    for (let s = start; s < end; s += low ? 0.88 : 0.52) {
      const at = point(s, side, 0.04 + 2.3 * rng() ** 2.6);
      const size = (1.08 + 2.04 * rng()) * (1 - 0.48 * alpine(s));
      pick(ferns).push({
        at,
        size: [size, size, size],
        rotation: [rng() * 0.32, rng() * tau, side * 0.18],
        color: tint(0xb7db83, 1.1, 1.3),
      });
    }
    for (let s = start; s < end; s += 0.24 + rng() * 0.36) {
      const d = rng() * 4.7 - 0.65;
      const size = (0.18 + rng() ** 1.62 * 1.69) * (0.86 + 0.33 * Math.cos(0.35 * s + side))
        * (1 - 0.36 * alpine(s));
      const at = point(s, side, d);
      at[1] -= 0.15 * size + 0.15;
      // Keep the faces of the boulders outside the steering corridor.
      const across = Math.min(size * (0.89 + rng() * 0.46), d + 1.06);
      pick(rocks).push({
        at,
        size: [across, size * (0.58 + rng() * 0.61), size * (0.69 + rng() * 0.49)],
        rotation: [rng() * 0.46, rng() * 0.69, rng() * 0.46],
        color: tint(0xb9c5a8, 0.45, 0.79),
      });
    }
    for (let i = 0; i < 165; i++) {
      const s = start + (end - start) * rng();
      if (Math.abs(s - FINISH) < 2.4) continue;
      const x = riverCenter(s) + side * riverHalfWidth(s) * rng();
      const r = 0.039 + 0.263 * rng() ** 2.6;
      rocks[0].push({
        at: [x, riverbed(x, s) - 0.041, -s],
        size: [r * 1.3, 0.72 * r, r],
        rotation: [rng() * 0.4, rng() * tau, 0.2],
        color: tint(0xa09280),
      });
    }
  }
  // Let each bough fork along its parent instead of having every branch
  // come out of the same joint. Leaves grow on the thinner outer wood.
  function bough(a, b, diameter, depth, side, color) {
    const bend = a.map((v, i) => lerp(v, b[i], 0.47) + (rng() - 0.5) * 0.51);
    const collar = bend.map((v, i) => lerp(v, a[i], 0.035));
    twigs.push({ ...beam(a, bend, diameter), color }, { ...beam(collar, b, diameter * 0.58), color });
    if (!depth) {
      shrub(b, 0.76 + rng() * 1.27, side);
      if (!low) shrub(bend, 0.72 + rng(), -side);
      return;
    }
    for (let i = 0; i < 3; i++) {
      const along = i === 2 ? 1 : rng() * 0.25 + i * 0.42;
      const base = bend.map((v, k) => lerp(v, b[k], along));
      const tip = [
        base[0] - side * (rng() * 2.07 - 0.21),
        base[1] + rng() * 1.71 + 0.13,
        base[2] + (i - 1) * 1.31 + rng() - 0.52,
      ];
      bough(base, tip, diameter * (0.33 + 0.25 * rng()), depth - 1, side, color);
    }
  }
  // Uneven thickets on the forest floor, with an occasional bank tree
  // cantilevered out over the light, as on an undercut outside bend.
  for (const side of [-1, 1]) {
    for (let s = start; s < end; s += 1.8 + rng() * 2.7) {
      if (wallHeight(s, side) < 4) {
        const base = point(s, side, 4 + rng() * 9);
        fir(base, 1.7 + rng() ** 1.2 * 6.4, true);
        if (!low) shrub(base, 2 + rng() * 2.65, side);
      }
    }
    // Low stands of mountain pine break up the skyline above the open banks.
    for (let s = Math.max(start, THIRD_FALL + 39); s < end; s += 0.74 + rng()) {
      const d = 14 + rng() * 17;
      const at = point(s, side, d);
      if (d > 26) at[1] += 3 * Math.sin(s * 0.1 + d * 0.057);
      fir(at, 8 + rng() * 10, true);
    }
    for (let s = start + rng() * 18; s < end && s < THIRD_FALL + 37; s += 12 + rng() * 19) {
      if (Math.abs(s - nearestFall(s)) < 11 || CASCADES.some((c) => c.side === side && Math.abs(c.s - s) < 4))
        continue;
      const root = point(s, side, 0.42);
      const fork = [
        root[0] - side * (0.71 + rng() * 0.61),
        root[1] + 1.86 + rng() * 2.13,
        root[2] + rng() - 1,
      ];
      const color = tint(0xe4e1ba, 2.1, 0.92);
      bough(root, fork, 0.32 + rng() * 0.16, 2, side, color);
    }
  }
  const both = { cast: true, receive: true };
  batch(parent, res.trunk, res.bark, trunks, both);
  batch(parent, res.twigs, res.bark, twigs, { receive: true });
  batch(parent, res.fir, res.needles, needles, both);
  batch(parent, res.stem, res.leaves, stems, both);
  rocks.forEach((list, i) => batch(parent, res.rockShapes[i], res.moss, list, both));
  ferns.forEach((list, i) =>
    batch(parent, res.ferns[i].geometry, res.ferns[i].material, list, { receive: true }),
  );
}

export async function createForest(scene, clock, low, sun) {
  const root = new THREE.Group();
  root.visible = false;
  scene.add(root);
  const res = await resources(clock);
  const sections = [];
  for (const side of [-1, 1]) addWalls(root, side, res.cliffs, seeded(734 + side));
  for (let start = SECOND_FALL + 2; start < HEADWATER - 5; start += 42) {
    const section = new THREE.Group();
    root.add(section);
    const end = Math.min(start + 42, HEADWATER - 3);
    populate(section, start, end, res, seeded(559 + start), low);
    sections.push({ start, end, section });
  }
  addCreeks(root, clock);
  const meadow = addMeadow(root, res, clock, low);
  const beams = addShafts(root, clock, sun, low);
  return {
    floor: res.floor,
    stone: res.cliffs,
    update(s, wet) {
      root.visible = s > SECOND_FALL - 100;
      if (!root.visible) return;
      for (const { start, end, section } of sections)
        section.visible = s <= end + 32 && start < s + (low ? 89 : 122);
      beams.visible = wet < 0.3;
      meadow.visible = s > THIRD_FALL - 35;
    },
  };
}
