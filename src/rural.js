import * as THREE from 'three';
import { bankRise, barWidth, FALL, SECOND_FALL, riverCenter, riverHalfWidth, waterLevel } from './route.js';
import { batch, beam, canvasTexture, irregularGeometry, ribbon, seeded } from './geometry.js';

const { lerp, smoothstep } = THREE.MathUtils;
const level = waterLevel(FALL);
const bankX = (s, side, offset) => riverCenter(s) + side * (riverHalfWidth(s) + offset - 0.14);

function gravelBars(scene, gravel, rock) {
  const random = seeded(821);
  const shingle = new THREE.MeshStandardMaterial({
    map: gravel,
    bumpMap: gravel,
    bumpScale: 0.1,
    vertexColors: true,
  });
  const pebbles = [];
  for (const side of [-1, 1]) {
    const start = FALL + 29,
      end = SECOND_FALL - 35;
    const bar = new THREE.Mesh(
      ribbon(
        Math.ceil((end - start) * 1.8),
        21,
        (t, col) => {
          const s = lerp(start, end, t);
          const width = barWidth(s, side) + 0.4 * Math.sin(s * 0.92) + 0.31 * Math.cos(s * 1.77);
          const off = (width * col) / 20;
          const x = bankX(s, side, off);
          const y =
            level +
            bankRise(off, s, side) +
            0.045 -
            0.2 * (1 - smoothstep(t, 0, 0.08) * smoothstep(1 - t, 0, 0.08));
          const k = 0.53 + 0.76 * smoothstep(off, 0.1, 1.6) + 0.13 * Math.sin(0.51 * s + off);
          return { x, y, z: -s, u: 0.38 * x, v: 0.38 * s, color: new THREE.Color(1.06 * k, k, k * 0.87) };
        },
        side < 0,
      ),
      shingle,
    );
    bar.receiveShadow = true;
    scene.add(bar);
    for (let i = 0; i < (end - start) * 8; i++) {
      const s = lerp(start + 8, end - 8, random());
      const off = random() ** 1.7 * barWidth(s, side);
      const size = 0.042 + 0.27 * random() ** 4;
      const tint = (0.38 + random() * 0.65) * (0.74 + 0.26 * smoothstep(off, 0, 1.1));
      pebbles.push({
        at: [bankX(s, side, off), level + bankRise(off, s, side) + 0.026, -s],
        size: [size, size * (0.31 + random() * 0.32), size * (0.86 + 0.6 * random())],
        rotation: [0.25 * random(), random() * Math.PI, 0],
        color: new THREE.Color(tint * 1.04, tint, tint * 0.95),
      });
    }
  }
  batch(
    scene,
    irregularGeometry(1, 0, 0.14),
    new THREE.MeshStandardMaterial({ map: rock, roughness: 0.85 }),
    pebbles,
    { receive: true },
  );
}

// The low chase camera sees the heads of the rice edge-on. Model both
// the crown and the straw along each edge, leaving paths between plots.
function riceFields(scene, rice, harvest) {
  const straw = canvasTexture(768, 80, (ctx) => {
    const random = seeded(944);
    ctx.drawImage(harvest, 523, 438, 750, 57, 0, 0, 768, 80);
    ctx.globalCompositeOperation = 'destination-out';
    for (let x = 0; x < 768; x++) ctx.fillRect(x, 0, 1, 4 + random() * 9 + Math.sin(0.08 * x) * 3);
  });
  const tops = new THREE.MeshLambertMaterial({ map: rice, vertexColors: true, side: THREE.DoubleSide });
  const edges = new THREE.MeshBasicMaterial({
    map: straw,
    alphaTest: 0.44,
    vertexColors: true,
    side: THREE.DoubleSide,
  });
  const tones = [0xf8edbe, 0xe5e7aa, 0xffe2a5, 0xfdf1c8, 0xd4dd9b];
  for (const side of [-1, 1]) {
    for (let plot = 0; plot < Math.round((SECOND_FALL - FALL - 110) / 29.5); plot++) {
      const start = FALL + 49 + plot * 29.5 + (side === 1 ? 2 : 0);
      const end = start + 27.8;
      const tint = new THREE.Color(tones[(plot + (side > 0 ? 2 : 0)) % 5]);
      function point(s, t) {
        const off = barWidth(s, side) + 4.6 + t * 31;
        const x = bankX(s, side, off);
        const y =
          level + 2.26 + 0.36 * t + 0.038 * Math.sin(2.4 * s + 0.47 * x) + 0.019 * Math.cos(0.61 * s + x);
        return { x, y, z: -s, u: x * 0.095, v: s * 0.12, color: tint };
      }
      const crop = new THREE.Mesh(
        ribbon(65, 18, (t, c) => point(lerp(start, end, t), c / 17), side < 0),
        tops,
      );
      crop.receiveShadow = true;
      scene.add(crop);
      const border = new THREE.Mesh(
        ribbon(180, 2, (t, c) => {
          const leg = t * 3;
          const s = lerp(start, end, THREE.MathUtils.clamp(leg - 1, 0, 1));
          const p = point(s, Math.max(0, 1 - leg, leg - 2));
          return {
            ...p,
            y: p.y - (c === 0 ? 1.17 : -0.16),
            u: t * 10,
            v: c,
            color: tint.clone().multiplyScalar(c ? 1.45 : 0.53),
          };
        }),
        edges,
      );
      scene.add(border);
    }
  }
}

// Mask the sky between branches of the photographed shelterbelt. Vary
// height, depth and orientation so gaps reveal a separate row behind it.
function shelterbelts(scene, harvest) {
  const map = canvasTexture(1120, 410, (ctx, w, h) => {
    ctx.drawImage(harvest, 142, 0, w, h, 0, 0, w, h);
    const rng = seeded(243);
    const pixels = ctx.getImageData(0, 0, w, h);
    const p = pixels.data;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const sky = smoothstep(p[i + 2], 125, 187) * smoothstep(p[i + 2] - p[i], -8, 28);
        const edge = Math.min(x, w - 1 - x);
        const branch =
          48 + 98 * (1 - smoothstep(y, 55, 298)) + 10 * Math.sin(y * 0.077) + 8 * Math.sin(y * 0.26);
        const coverage = smoothstep(edge + 26 * rng(), branch - 13, branch + 22) * smoothstep(y, 0, 9);
        // Omit the harvester on the lower edge.
        p[i + 3] = y > 363 && x < 355 ? 0 : 255 * (1 - sky) * coverage;
      }
    ctx.putImageData(pixels, 0, 0);
  });
  map.wrapS = map.wrapT = THREE.ClampToEdgeWrapping;
  const rows = [
    [85, 278, 40, 14, -1.35],
    [93, 313, 51, 17, -1.55],
    [71, 367, 62, 16, -0.64],
    [42, 400, 46, 12, -1.17],
    [29, 424, 47, 13, -0.42],
    [-47, 306, 62, 14, 1.44],
    [-73, 342, 57, 18, 1.05],
    [-95, 386, 68, 16, 1.46],
    [-84, 421, 53, 15, 0.52],
    [-70, 437, 50, 13, 0.34],
    [75, 454, 51, 14, -1.26],
    [91, 503, 68, 16, -1.58],
    [49, 548, 53, 12, -0.84],
    [29, 570, 36, 11, -0.44],
    [-56, 469, 49, 13, 1.21],
    [-79, 510, 51, 16, 1.01],
    [-97, 548, 63, 17, 1.53],
    [-64, 578, 43, 11, 0.58],
  ];
  const material = new THREE.MeshBasicMaterial({ map, alphaTest: 0.51, side: THREE.DoubleSide });
  batch(
    scene,
    new THREE.PlaneGeometry(),
    material,
    rows.map(([x, s, width, h, angle], i) => ({
      at: [x, level + 0.44 + h / 2, -s],
      size: [width, h, 1],
      rotation: [0, angle, 0],
      color: new THREE.Color(0xdadebe).multiplyScalar(0.93 + 0.18 * Math.sin(i * 2.1)),
    })),
  );
}

// Corrugated gables, sliding doors, eaves, narrow windows and utility lines
// sit behind the paddies at the outside of the bends.
function farmsteads(scene) {
  const parts = [],
    gables = [];
  const base = level + 1.22;
  function block(x, y, s, w, h, d, color, angle = 0) {
    parts.push({
      at: [x, base + y, -s],
      size: [w, h, d],
      color: new THREE.Color(color),
      rotation: [0, 0, angle],
    });
  }
  function shed(x, s, w, d, h, roof, wall) {
    block(x, h * 0.5 - 0.2, s, w, h + 0.4, d, wall);
    block(x, 0.18, s, w + 0.12, 0.8, d + 0.12, 0x726f68);
    const slope = 0.5;
    const rise = 0.5 * w * Math.tan(slope);
    gables.push({ at: [x, base + h, -s], size: [w, rise, d], color: new THREE.Color(wall) });
    for (const sign of [-1, 1]) {
      const span = w / 2 + 0.53;
      const roofX = x + (sign * span) / 2;
      const roofY = h + rise - span * 0.5 * Math.tan(slope);
      block(roofX, roofY, s, span / Math.cos(slope), 0.21, d + 1.17, roof, -sign * slope);
      for (let i = 0; i < d; i++)
        block(
          roofX,
          roofY + 0.115,
          s - d * 0.5 + i,
          span / Math.cos(slope),
          0.07,
          0.064,
          0x6b6459,
          -sign * slope,
        );
      block(x + sign * (w / 2 + 0.05), h - 0.18, s, 0.13, 0.34, d, 0x594c40);
      block(x + sign * (w / 2 - 0.14), h * 0.5, s - d * 0.5 - 0.1, 0.18, h, 0.2, 0xb1aaa0);
      for (let i = -1; i <= 1; i++) {
        block(x + sign * (w / 2 + 0.05), h * 0.56, s + i * d * 0.27, 0.12, 1.37, 1.95, 0x344451);
        block(x + sign * (w / 2 + 0.13), h * 0.56 - 0.68, s + i * d * 0.27, 0.18, 0.12, 2.1, 0x898778);
        block(x + sign * (w / 2 + 0.13), h * 0.56, s + i * d * 0.27, 0.08, 1.39, 0.09, 0xc6c4ae);
      }
    }
    block(x, h * 0.39, s - d / 2 - 0.05, w * 0.63, h * 0.78, 0.17, 0x626765);
    for (let i = 1; i < 10; i++) block(x, h * 0.078 * i, s - d / 2 - 0.14, w * 0.63, 0.045, 0.06, 0x494e4d);
    block(x, h * 0.78 + 0.06, s - d / 2 - 0.33, w * 0.69, 0.17, 0.79, 0x4e5c61);
    block(x, h * 0.39, s - d / 2 - 0.16, 0.09, h * 0.78, 0.08, 0xacada2);
    block(x, h + rise * 0.39, s - d / 2 - 0.06, w * 0.16, 0.6, 0.15, 0x3f4849);
    block(x, h + rise, s, 0.32, 0.28, d + 1.23, roof);
  }
  shed(74, 331, 10, 13, 4.7, 0x993e2e, 0xe2dfca);
  shed(61, 351, 8, 16, 3.6, 0x5a737e, 0xc1b59b);
  shed(-81, 403, 11, 15, 5.2, 0xa24132, 0xede4d4);
  shed(-89, 381, 9, 12, 3.8, 0x5d7278, 0xcacabc);
  shed(27, 412, 9, 15, 4.1, 0x667784, 0xe0dfca);
  shed(-51, 453, 9, 13, 4.3, 0x81413a, 0xe5e4d3);
  shed(64, 485, 10, 17, 5.1, 0x446471, 0xe4d8c4);
  shed(52, 502, 8, 11, 3.9, 0x8f3e31, 0xebe6ce);
  shed(-84, 531, 11, 13, 4.8, 0x903e33, 0xd1d3d6);
  for (const [x, start, count] of [
    [64, 264, 4],
    [-71, 324, 4],
    [70, 426, 5],
  ]) {
    for (let i = 0; i < count; i++) {
      const s = start + i * 31;
      block(x, 5, s, 0.21, 10.6, 0.21, 0x685f54);
      block(x, 9.7, s, 2.16, 0.13, 0.14, 0x504d47);
      for (const dx of [-0.84, 0.84]) {
        block(x + dx, 9.89, s, 0.12, 0.25, 0.12, 0xd2ccb6);
        if (!i) continue;
        const point = (t) => [x + dx, base + 10 - 3.7 * t * (1 - t), -s + 31 * t];
        for (let j = 0; j < 8; j++)
          parts.push({ ...beam(point(j / 8), point((j + 1) / 8), 0.041), color: new THREE.Color(0x413e39) });
      }
    }
  }
  const triangle = new THREE.Shape();
  triangle.moveTo(-0.5, 0);
  triangle.lineTo(0.5, 0);
  triangle.lineTo(0, 1);
  const roofEnds = new THREE.ExtrudeGeometry(triangle, { depth: 1, bevelEnabled: false }).translate(
    0,
    0,
    -0.5,
  );
  const siding = canvasTexture(128, 128, (ctx) => {
    const rng = seeded(108);
    ctx.fillStyle = '#ecece9';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 128; i += 4) {
      ctx.fillStyle = 'rgba(70,68,57,' + (0.07 + 0.22 * rng()) + ')';
      ctx.fillRect(i, 0, 1, 128);
    }
    const dirt = ctx.createLinearGradient(0, 0, 0, 128);
    dirt.addColorStop(0, 'rgba(39,32,19,.39)');
    dirt.addColorStop(0.18, 'rgba(39,32,19,0)');
    dirt.addColorStop(0.71, 'rgba(39,32,19,0)');
    dirt.addColorStop(1, 'rgba(39,32,19,.32)');
    ctx.fillStyle = dirt;
    ctx.fillRect(0, 0, 128, 128);
  });
  const mat = new THREE.MeshStandardMaterial({ map: siding, roughness: 0.85 });
  batch(scene, new THREE.BoxGeometry(), mat, parts, { cast: true, receive: true });
  batch(scene, roofEnds, new THREE.MeshStandardMaterial({ color: 0xdbdbd8, roughness: 0.85 }), gables, {
    cast: true,
    receive: true,
  });
}

export function addFarmland(scene, rice, harvest, gravel, rock) {
  gravelBars(scene, gravel, rock);
  riceFields(scene, rice, harvest);
  shelterbelts(scene, harvest);
  farmsteads(scene);
}
