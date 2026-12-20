import * as THREE from 'three';
import { batch, beam, canvasTexture, seeded } from './geometry.js';
import { BRIDGE, BRIDGE_LENGTH, BRIDGE_SPAN, BRIDGE_WIDTH } from './route.js';

// Paired masonry piers. The mapped courses taper gently towards the bearings.
function masonry() {
  const random = seeded(711);
  return canvasTexture(1024, 1024, (ctx) => {
    ctx.fillStyle = '#403d39';
    ctx.fillRect(0, 0, 1024, 1024);
    for (let row = 0; row < 16; row++) {
      for (let col = -1; col < 8; col++) {
        const x = col * 128 + (row % 2) * 64;
        const y = row * 64;
        const value = 115 + Math.floor(random() * 64);
        ctx.fillStyle = 'rgb(' + [value + 8, value, value - 10] + ')';
        ctx.fillRect(x + 1, y + 2, 125, 60);
        ctx.fillStyle = '#fff5db55';
        ctx.fillRect(x + 2, y + 3, 124, 3);
        ctx.fillStyle = '#1a140c77';
        ctx.fillRect(x + 1, y + 59, 126, 4);
      }
    }
    for (let i = 0; i < 53000; i++) {
      ctx.fillStyle = random() < 0.55 ? '#1f171222' : '#ffffef33';
      ctx.fillRect(random() * 1024, random() * 1024, random() * 10, random() * 7);
    }
    const patina = ctx.createLinearGradient(0, 680, 0, 1000);
    patina.addColorStop(0, '#312c1e00');
    patina.addColorStop(0.6, '#43362688');
    patina.addColorStop(0.67, '#24281ced');
    patina.addColorStop(1, '#222219');
    ctx.fillStyle = patina;
    ctx.fillRect(0, 680, 1024, 344);
  });
}

export function addBridge(scene) {
  const deck = 8.6;
  const half = BRIDGE_SPAN / 2;
  const end = BRIDGE_LENGTH / 2;
  const edge = BRIDGE_WIDTH / 2;
  const group = new THREE.Group();
  group.position.z = -BRIDGE;
  scene.add(group);
  const truss = [],
    trim = [],
    underside = [],
    rail = [],
    plates = [],
    bolts = [],
    lamps = [];
  const supports = [],
    caps = [],
    rivets = [];
  const rng = seeded(642);
  const box = new THREE.BoxGeometry();
  const metal = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.68, metalness: 0.13 });
  const steel = metal(0x809286);
  const rim = metal(0xb5bc9f);
  const dark = metal(0x39473d);
  const fence = metal(0x617263);
  const stone = masonry();
  const granite = new THREE.MeshStandardMaterial({
    map: stone,
    bumpMap: stone,
    bumpScale: 0.32,
    roughness: 0.93,
  });
  const bearing = metal(0x676455);

  // The arch springs below the road and spans the entire low-water channel.
  const chord = (x) => deck + 14.9 - 16.5 * (x / half) ** 2;
  const depth = (x) => 2.25 + 1.35 * (x / half) ** 4;
  underside.push({ at: [0, deck - 0.24, 0], size: [2 * end, 0.48, edge * 2] });
  for (let z = -8; z <= 8; z += 2) {
    underside.push({ at: [0, deck - 0.82, z], size: [end * 2, 0.92, 0.22] });
    truss.push({ at: [0, deck - 1.3, z], size: [end * 2, 0.08, 0.53] });
  }
  for (let i = -29; i <= 29; i++) {
    const x = (i * BRIDGE_SPAN) / 24;
    underside.push({ at: [x, deck - 1.21, 0], size: [0.21, 1.15, 2 * edge] });
    truss.push({ at: [x, deck - 1.78, 0], size: [0.41, 0.075, edge * 2] });
    if (i < 29)
      for (const dir of [-1, 1]) {
        underside.push(beam([x, deck - 1.47, -edge * dir], [x + 3.8, deck - 1.47, 0], 0.14));
        underside.push(beam([x, deck - 1.47, 0], [x + 3.8, deck - 1.47, -edge * dir], 0.14));
      }
  }

  for (const side of [-1, 1]) {
    const z = side * 6.8;
    const face = side * (edge + 0.03);
    truss.push({ at: [0, deck - 0.81, face], size: [2 * end, 1.32, 0.25] });
    for (const h of [-1.46, -0.19, 0.19, 0.87, 1.1]) {
      rail.push({ at: [0, deck + h, face], size: [2 * end, 0.1, 0.32] });
    }
    for (let i = -185; i <= 185; i++) {
      const x = i * 0.603;
      const post = i % 6 === 0;
      rail.push({ at: [x, deck + 0.56, face], size: [post ? 0.18 : 0.064, 1.09, post ? 0.25 : 0.09] });
      if (post) {
        plates.push({ at: [x, deck - 0.62, face + side * 0.15], size: [0.28, 1.34, 0.14] });
        trim.push(beam([x, deck - 1.73, face - side * 1.26], [x, deck - 0.73, face], 0.13));
        for (let j = 0; j < 4; j++)
          bolts.push({ at: [x, deck - 0.31 - 0.27 * j, face + side * 0.24], size: [0.045, 0.045, 0.04] });
      }
    }
    for (let i = 0; i <= 24; i++) {
      const x = -half + (i * BRIDGE_SPAN) / 24;
      const y = chord(x);
      const top = y + depth(x);
      const outside = z + side * 0.394;
      truss.push({ at: [x, (top + y) / 2, z], size: [0.31, top - y, 0.67] });
      if (i > 0 && i < 24) {
        const h = y - deck + 0.75;
        truss.push({ at: [x, deck - 0.75 + h / 2, z], size: [0.37, h, 0.6] });
        for (const sign of [-1, 1])
          trim.push({ at: [x + sign * 0.19, deck - 0.75 + h / 2, z], size: [0.055, h, 0.68] });
      }
      plates.push({ at: [x, y + 0.15, outside], size: [0.83, 1.12, 0.07] });
      plates.push({ at: [x, top - 0.13, outside], size: [0.61, 0.64, 0.07] });
      for (let j = 0; j < 6; j++)
        for (const dx of [-0.32, 0.32]) {
          rivets.push({
            at: [x + dx, y - 0.29 + j * 0.17, outside + side * 0.05],
            size: [0.038, 0.038, 0.024],
          });
        }
      if (i === 24) break;
      const nx = x + BRIDGE_SPAN / 24,
        ny = chord(nx),
        nt = ny + depth(nx);
      for (const [a, b] of [
        [y, ny],
        [top, nt],
      ]) {
        truss.push(beam([x, a, z], [nx, b, z], 0.5, 0.78));
        trim.push(beam([x, a + 0.26, z], [nx, b + 0.26, z], 0.065, 0.91));
        rail.push(beam([x, a - 0.25, z], [nx, b - 0.25, z], 0.079, 0.9));
      }
      const mid = (x + nx) / 2;
      const high = (top + nt) * 0.5;
      truss.push(beam([x, y, z], [mid, high, z], 0.24, 0.43), beam([mid, high, z], [nx, ny, z], 0.24, 0.43));
      if (i >= 4 && i <= 20) {
        if (side === 1) truss.push(beam([x, y + 0.4, -z], [x, y + 0.4, z], 0.43, 0.45));
        if (i < 20) truss.push(beam([x, top - 0.2, z], [nx, nt - 0.2, -z], 0.19));
      }
      if (i % 4 === 2) {
        rail.push(beam([x, deck, z], [x, deck + 3.18, z], 0.12));
        lamps.push({ at: [x, deck + 3.52, z], size: [0.37, 0.7, 0.37] });
        for (const h of [3.17, 3.86]) underside.push({ at: [x, deck + h, z], size: [0.49, 0.12, 0.49] });
      }
    }
    // Side trusses extend past the springing point, towards the abutments.
    for (const dir of [-1, 1]) {
      const sideArch = (t) => deck + 2.42 + 2.07 * Math.exp(-((t - 0.2) ** 2) / 0.022);
      for (let n = 0; n < 16; n++) {
        const x = dir * (half + (n * (end - half)) / 16);
        const nx = x + (dir * (end - half)) / 16;
        const a = sideArch(n / 16),
          b = sideArch((n + 1) / 16);
        truss.push(beam([x, a, z], [nx, b, z], 0.31, 0.51), beam([x, deck, z], [x, a, z], 0.24, 0.42));
        truss.push(beam([x, n % 2 ? a : deck, z], [nx, n % 2 ? deck : b, z], 0.18, 0.29));
      }
    }
    for (const x of [-end + 1, -79, -half, half, 79, end - 1]) {
      const r = Math.abs(x) === half ? 1.74 : 1.36;
      const h = deck - 2.46;
      supports.push({ at: [x, (h - 1.35) * 0.5, z], size: [r, h + 1.35, r] });
      for (const [y, w, d] of [
        [h + 0.02, 1.09, 0.34],
        [h + 0.28, 1.02, 0.16],
        [h + 0.49, 0.75, 0.32],
      ]) {
        caps.push({ at: [x, y, z], size: [r * w, d, r * w] });
      }
      underside.push(beam([x, 1.1, z], [x, 5.65, -z], 0.41));
      if (side === 1) underside.push(beam([x, 5.64, z], [x, 5.64, -z], 0.49));
    }
  }

  for (const part of truss) part.color = new THREE.Color().setScalar(0.84 + rng() * 0.16);
  for (const [pieces, mat, cast] of [
    [truss, steel, true],
    [underside, dark, true],
    [rail, fence, true],
    [trim, rim, false],
    [plates, steel, false],
    [bolts, bearing, false],
    [rivets, dark, false],
    [lamps, new THREE.MeshStandardMaterial({ color: 0xeeddbc, roughness: 0.4 }), false],
  ]) {
    batch(group, box, mat, pieces, { cast, receive: true });
  }
  batch(group, new THREE.CylinderGeometry(0.92, 1, 1, 32), granite, supports, { cast: true, receive: true });
  batch(group, new THREE.CylinderGeometry(1, 1, 1, 24), bearing, caps, { cast: true, receive: true });
}
