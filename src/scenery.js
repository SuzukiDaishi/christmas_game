import * as THREE from 'three';
import landmark from '../refs/town/03-asahibashi-daisetsuzan.jpg?url';
import woodlandPhoto from '../refs/falls/13-brooks-falls-stage.jpg?url';
import { lightBelowSurface } from './optics.js';
import gravelColor from '../refs/water/river_small_rocks_diff_1k.jpg?url';
import gravelNormal from '../refs/water/river_small_rocks_nor_gl_1k.jpg?url';
import gravelOcclusion from '../refs/water/river_small_rocks_ao_1k.jpg?url';
import { createForest } from './forest.js';
import { createRedd } from './redd.js';
import { addFarmland } from './rural.js';
import rangesPhoto from '../refs/forest/10-daisetsu-lake.jpg?url';
import ishikariPhoto from '../refs/spring/12-mount-ishikari.jpg?url';
import ricePhoto from '../refs/rural/03-ishikari-rice-fields-horizon.jpg?url';
import harvestPhoto from '../refs/rural/04-ishikari-rice-harvest.jpg?url';
import { addBridge } from './bridge.js';
import grassPhoto from '../refs/town/05-chikabumi-bridge.jpg?url';
import skyPhoto from '../refs/rural/06-ishikari-river-summer.jpg?url';
import rockPhoto from '../refs/water/06-kamuikotan-wet-rock.jpg?url';
import { batch, beam, canvasTexture, drawRiverRows, freezeScenery, indexRiverRows, irregularGeometry, ribbon, riverBatches, seeded } from './geometry.js';
import {
  bankRise,
  barWidth,
  ruralBlend,
  nearestFall,
  FALLS,
  SECOND_FALL,
  THIRD_FALL,
  BRIDGE,
  REACHES,
  FALL,
  FALL_HALF_WIDTH,
  FALL_HEIGHT,
  riverbed,
  riverCenter,
  riverHalfWidth,
  waterLevel,
} from './route.js';

export const sunDirection = new THREE.Vector3(0.66, 0.5, -0.69).normalize();

// Preserve the seeded placement of the existing town and fields.
const LOWLAND_EXTENT = SECOND_FALL + 88;
const rgba = (r, g, b, a = 1) => 'rgba(' + [r, g, b, a].join(',') + ')';
const makeColor = (value) => new THREE.Color(value);

function photoTile(image, rect, colorFilter = 'none') {
  const tile = document.createElement('canvas');
  tile.width = tile.height = 256;
  const ctx = tile.getContext('2d');
  const [x, y, w, h] = rect;
  ctx.filter = colorFilter;
  ctx.drawImage(image, x * image.width, y * image.height, w * image.width, h * image.height, 0, 0, 256, 256);
  return canvasTexture(512, 512, (output) => {
    for (let yTile = 0; yTile < 2; yTile += 1) {
      for (let xTile = 0; xTile < 2; xTile += 1) {
        output.save();
        output.translate(xTile ? 512 : 0, yTile ? 512 : 0);
        output.scale(xTile ? -1 : 1, yTile ? -1 : 1);
        output.drawImage(tile, 0, 0);
        output.restore();
      }
    }
  });
}

async function loadPhotos() {
  const loader = new THREE.ImageLoader();
  const [grass, rock, clouds, skyline, woodland, ranges, rice, harvest] = await Promise.all([
    loader.loadAsync(grassPhoto),
    loader.loadAsync(rockPhoto),
    loader.loadAsync(skyPhoto),
    loader.loadAsync(landmark),
    loader.loadAsync(woodlandPhoto),
    loader.loadAsync(rangesPhoto),
    loader.loadAsync(ricePhoto),
    loader.loadAsync(harvestPhoto),
  ]);
  const sky = canvasTexture(768, 336, (ctx) => {
    const { width, height } = clouds;
    ctx.drawImage(clouds, width * 0.59, height * 0.055, width * 0.405, height * 0.415, 0, 0, 768, 336);
  });
  sky.wrapS = sky.wrapT = THREE.ClampToEdgeWrapping;
  return {
    grass: photoTile(grass, [0.48, 0.67, 0.34, 0.29], 'saturate(.72)'),
    rock: photoTile(rock, [0.37, 0.5, 0.49, 0.43], 'saturate(.42) contrast(.92)'),
    woodland,
    harvest,
    rice: photoTile(rice, [0.01, 0.61, 0.16, 0.18], 'saturate(.68) brightness(.97)'),
    ranges: canvasTexture(960, 318, (ctx) => ctx.drawImage(ranges, 0, 65, 960, 318, 0, 0, 960, 318)),
    sky,
    skyline,
    ridge: canvasTexture(640, 125, (ctx) => ctx.drawImage(skyline, 850, 419, 640, 125, 0, 0, 640, 125)),
  };
}

function makeGravel() {
  const random = seeded(330);
  return canvasTexture(512, 512, (ctx) => {
    ctx.fillStyle = '#58554c';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 8200; i += 1) {
      const x = random() * 512;
      const y = random() * 512;
      const size = 0.6 + random() ** 2.1 * 7.2;
      const tone = 57 + Math.floor(random() * 92);
      ctx.fillStyle = rgba(tone + 8, tone + 4, tone - 4, 0.87);
      ctx.beginPath();
      ctx.ellipse(x, y, size, size * (0.54 + random() * 0.41), random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
      if (size < 2.2) continue;
      ctx.strokeStyle = 'rgba(232,223,196,.25)';
      ctx.beginPath();
      ctx.arc(x - 0.3, y - 0.6, size * 0.66, 3.6, 5.1);
      ctx.stroke();
    }
  });
}

function surfaceMaterial({ map, roughness = 0.91, color = 0xffffff, vertices = false, bumpScale = 0.19 }) {
  return new THREE.MeshStandardMaterial({
    color,
    map,
    roughness,
    vertexColors: vertices,
    bumpMap: map,
    bumpScale,
  });
}

// Keep the distant ridge and clouds fixed on the horizon as the camera moves.
function addSky(scene, photo, ridge, ranges, summit) {
  summit.colorSpace = THREE.SRGBColorSpace;
  ranges.wrapS = ranges.wrapT = THREE.ClampToEdgeWrapping;
  const material = new THREE.ShaderMaterial({
    uniforms: {
      photograph: { value: photo },
      mountains: { value: ridge },
      ranges: { value: ranges },
      summit: { value: summit },
      submerged: { value: 0 },
      sun: { value: sunDirection },
    },
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec3 vSky;
      void main() {
        vSky = position;
        vec4 projected = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        gl_Position = projected.xyww;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vSky;
      uniform sampler2D photograph, mountains, ranges, summit;
      uniform float submerged;
      uniform vec3 sun;
      void main() {
        vec3 ray = normalize(vSky);
        float h = max(0.,ray.y);
        float az = atan(ray.x,-ray.z);
        float mu = max(dot(ray,sun),0.);
        vec3 horizon = mix(vec3(.54,.72,.89),vec3(1.18,.91,.64),pow(mu,8.));
        vec3 sky = mix(horizon,vec3(.031,.217,.62),1.-exp(-h*5.9));
        vec2 uv = vec2(.5+.49*sin(az*2.+.44),clamp(h*1.75+.10,0.,1.));
        vec3 clouds = texture2D(photograph,uv).rgb;
        float mask = smoothstep(.36,.75,clouds.r-.31*(clouds.b-clouds.r));
        sky = mix(sky,vec3(.98,1.,1.06),mask*.69*smoothstep(.01,.12,h)*(1.-smoothstep(.36,.54,h)));
        sky += vec3(1.,.82,.51)*(.33*pow(mu,14.) + .88*pow(mu,230.) + 14.*pow(mu,4800.));
        // A strip of the actual Daisetsuzan skyline behind Asahibashi.
        vec2 st = vec2(.5+.49*sin(az*3.1-.85),clamp(h*6.6,0.,1.));
        vec3 m = texture2D(mountains,st).rgb;
        float haze = smoothstep(.036,.071,h+.026*(m.b-m.r));
        sky = mix(mix(m*vec3(.69,.78,.85),horizon,.19), sky,haze);
        // Layer the forested hills along the upper Ishikari behind the fields.
        float basin = smoothstep(${FALL - 15}.0,${FALL + 27}.0,-cameraPosition.z);
        float foothills = h*4.55 + .062 + .025*sin(az*7.5) + .014*sin(az*15.+.27);
        vec2 hillsUV = vec2(.50+.497*sin(az*2.09+.26), clamp(foothills,.01,.99));
        vec3 hills = texture2D(ranges,hillsUV).rgb;
        float ridgeLine = 1.-smoothstep(.52,.65,hills.b);
        vec3 forest = mix(hills*vec3(.73,.91,.88),horizon,.18+.15*pow(mu,5.));
        sky = mix(sky,forest,basin*ridgeLine*(1.-smoothstep(.19,.228,h)));
        // Distant Ishikari-dake stays fixed in world space, including in
        // the planar reflection. Blend the edges into the existing sky.
        float alpine = smoothstep(${THIRD_FALL - 4}.0,${THIRD_FALL + 24}.0,-cameraPosition.z);
        if(alpine > 0.){
          vec2 peakUV = vec2(.545 + az*.62,.495 + asin(h)*.95);
          vec3 slopes = texture2D(summit, peakUV).rgb;
          float side = 1.-smoothstep(.36,.5,abs(peakUV.x-.5));
          float veil = .07+.24*(1.-smoothstep(.0,.3,h))+.16*pow(mu,6.);
          vec3 peak = mix(slopes*vec3(1.19,1.17,.98),horizon,veil);
          sky = mix(sky,peak,alpine*side*(1.-smoothstep(.735,.94,peakUV.y)));
        }
        gl_FragColor=vec4(mix(sky,vec3(.035,.103,.089),submerged),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), material);
  dome.frustumCulled = false;
  dome.renderOrder = -10;
  scene.add(dome);
  return material.uniforms.submerged;
}

// Ushubetsu enters on the right, behind a gravel bar. Keep this side channel
// outside the playable main stream.
function branch(s, x) {
  const center = 88 + (x - 42) * 0.45;
  return (
    (1 - THREE.MathUtils.smoothstep(Math.abs(s - center), 6, 13)) * THREE.MathUtils.smoothstep(x, 36, 44)
  );
}

async function loadRiverbed(clock) {
  const loader = new THREE.TextureLoader();
  const [map, normalMap, aoMap] = await Promise.all(
    [gravelColor, gravelNormal, gravelOcclusion].map((path) => loader.loadAsync(path)),
  );
  for (const texture of [map, normalMap, aoMap]) {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(0.36, 0.36);
    texture.anisotropy = 6;
  }
  map.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshStandardMaterial({
    map,
    normalMap,
    aoMap,
    roughness: 0.86,
    vertexColors: true,
    aoMapIntensity: 0.88,
    normalScale: new THREE.Vector2(0.9, 0.9),
  });
  material.onBeforeCompile = (shader) => lightBelowSurface(shader, clock);
  return material;
}

function addBanks(scene, grass, gravel, bedMaterial, forestFloor) {
  const edges = [
    0, 0.5, 1, 1.6, 2.4, 3.7, 5, 7, 9, 12, 15, 18, 22, 26, 31, 35, 38, 42, 46, 50, 54, 58, 62, 66, 72, 78, 84,
    90, 99, 110, 128, 155, 185,
  ];
  const left = makeColor(0xbfb99c);
  const lush = makeColor(0x98aa78);
  const dark = makeColor(0x788b66);
  const ground = grass.clone();
  ground.repeat.set(0.24, 0.24);
  const bankMaterial = surfaceMaterial({ map: ground, vertices: true, bumpScale: 0.15 });
  // Let the banks ramp up beside each cascade. A vertical step is visible
  // only within the low boulders at the edge of the water.
  const riseAtLip = (offset) => FALL_HEIGHT * THREE.MathUtils.smoothstep(offset, 0.7, 6.2);
  for (const [start, end] of REACHES) {
    const base = waterLevel(start);
    const bed = new THREE.Mesh(
      ribbon(Math.ceil((end - start) * 1.4), 104, (t, col) => {
        const s = THREE.MathUtils.lerp(start, end, t);
        const across = (col / 103) * 2 - 1;
        const x = riverCenter(s) + across * (riverHalfWidth(s) + 0.22);
        const sample = Math.min(s, end - 0.01);
        const z = -s;
        // Turn up the last strip into the bank to close the underwater
        // seam on the steep outside edges of the forest bends.
        const outerEdge = start >= SECOND_FALL && (col === 0 || col === 103);
        const y = outerEdge ? base + 0.042 : riverbed(x, sample);
        const tone = 0.64 + 0.15 * Math.sin(s * 0.3 + x * 0.69) + 0.18 * Math.abs(across)
          + 0.54 * THREE.MathUtils.smoothstep(s, THIRD_FALL + 6, THIRD_FALL + 50);
        return { x, y, z, color: new THREE.Color(tone * 0.84, tone * 0.96, tone * 0.89) };
      }),
      bedMaterial,
    );
    bed.receiveShadow = true;
    indexRiverRows(bed.geometry, 104, 42);
    bed.onBeforeRender = drawRiverRows;
    scene.add(bed);

    for (const side of [-1, 1]) {
      const bank = new THREE.Mesh(
        ribbon(
          Math.ceil((end - start) * 1.45),
          edges.length,
          (t, col) => {
            const s = THREE.MathUtils.lerp(start, end, t);
            const offset = edges[col];
            const x = riverCenter(s) + side * (riverHalfWidth(s) - 0.14 + offset);
            let y = base - 0.035 + bankRise(offset, s, side);
            const lip = nearestFall(s);
            y +=
              riseAtLip(offset) * (THREE.MathUtils.smoothstep(s, lip - 7, lip + 7) - Number(start === lip));
            if (side > 0) y -= branch(s, x) * Math.min(8.4, Math.max(1.3, y + 1));
            if (s > SECOND_FALL && offset > 26)
              y +=
                Math.sin(s * 0.1 + offset * 0.057) *
                3 *
                THREE.MathUtils.smoothstep(s, SECOND_FALL, SECOND_FALL + 40);
            const color = left
              .clone()
              .lerp(lush, THREE.MathUtils.smoothstep(offset, 0, 2.15))
              .lerp(dark, 0.2 + 0.19 * Math.sin(s * 0.36 + offset * 0.63));
            return { x, y, z: -s, color };
          },
          side < 0,
        ),
        start >= SECOND_FALL ? forestFloor : bankMaterial,
      );
      bank.receiveShadow = true;
      scene.add(bank);
    }
  }

  // Close the exposed bank where the upstream and downstream levels meet.
  for (const lip of FALLS) {
    for (const side of [-1, 1]) {
      const wall = new THREE.Mesh(
        ribbon(1, edges.length, (t, i) => {
          const x = riverCenter(lip) + side * (riverHalfWidth(lip) - 0.14 + edges[i]);
          const lift = riseAtLip(edges[i]);
          const y =
            waterLevel(lip - 1) +
            bankRise(edges[i], lip) +
            0.5 * lift -
            0.11 +
            t * (FALL_HEIGHT - lift + 0.11);
          return { x, y, z: -lip, u: x * 0.36, v: y * 0.36 };
        }),
        new THREE.MeshStandardMaterial({ map: grass, color: 0x655e46, side: THREE.DoubleSide }),
      );
      scene.add(wall);
    }
  }
  const path = new THREE.MeshStandardMaterial({ map: gravel, color: 0xaaa69c, roughness: 0.96 });
  for (const side of [-1, 1]) {
    const walkway = new THREE.Mesh(
      ribbon(
        130,
        3,
        (t, col) => {
          const s = -21 + t * (side > 0 ? 95 : 150);
          const offset = 24 + (col - 1) * 1.36;
          const x = riverCenter(s) + side * (riverHalfWidth(s) + offset - 0.14);
          return { x, y: bankRise(offset, s) + 0.025, z: -s, u: x * 0.42, v: s * 0.42 };
        },
        side < 0,
      ),
      path,
    );
    walkway.receiveShadow = true;
    scene.add(walkway);
  }
}

function addRocks(scene, stone, clock) {
  const rng = seeded(1337);
  const stoneMaterial = surfaceMaterial({ map: stone, bumpScale: 0.21, roughness: 0.82 });
  stoneMaterial.onBeforeCompile = (shader) => lightBelowSurface(shader, clock);
  const stones = [[], [], []];
  const pick = (spec) => stones[Math.floor(rng() * stones.length)].push(spec);
  const tone = (brightness) => new THREE.Color(brightness * 0.89, brightness, brightness * 0.97);

  for (let index = 0; index < 1730; index += 1) {
    const s = -14 + rng() * (LOWLAND_EXTENT + 10);
    const side = rng() > 0.5 ? 1 : -1;
    const q = rng();
    const x = riverCenter(s) + side * (riverHalfWidth(s) + (q < 0.75 ? rng() * 3.75 - 3.9 : -rng() * 7.4));
    const across = Math.abs(x - riverCenter(s)) - riverHalfWidth(s);
    const nearFall = Math.abs(s - nearestFall(s)) < 13;
    const size = 0.1 + rng() ** 2.5 * (nearFall ? 0.81 : 0.47);
    const y = across > 0 ? waterLevel(s) + bankRise(across, s, side) - 0.075 : riverbed(x, s) + size * 0.12;
    pick({
      at: [x, y, -s],
      size: [size * (1 + rng() * 0.7), size * (0.42 + rng() * 0.55), size * (1 + rng() * 0.65)],
      rotation: [rng() * 0.7, rng() * 6.28, rng() * 0.4],
      color: tone(0.44 + rng() * 0.47),
    });
  }

  for (const lip of FALLS) {
    for (const side of [-1, 1]) {
      for (let i = 0; i < 16; i++) {
        const off = 0.28 + rng() * 4.7;
        const s = lip - 1.86 + rng() * 3.3;
        const size = 0.64 + rng() * 0.96;
        pick({
          at: [
            riverCenter(lip) + side * (FALL_HALF_WIDTH + off),
            waterLevel(lip - 1) + bankRise(off, s) + rng() * 1.05,
            -s,
          ],
          size: [size * 1.16, size * 0.94, size * 1.14],
          rotation: [rng(), rng() * 6.28, rng() * 0.41],
          color: tone(0.55 + rng() * 0.28),
        });
      }
      for (let index = 0; index < 63; index += 1) {
        const s = lip - 28 + rng() * (lip === FALL ? 48 : 69);
        const spread = rng() * 5.7 + 0.06;
        const x = riverCenter(s) + side * (riverHalfWidth(s) + spread);
        const size = 0.49 + rng() ** 1.65 * 1.9;
        pick({
          at: [x, waterLevel(s) + bankRise(spread, s, side) - size * 0.43, -s],
          size: [size * (1 + rng() * 0.9), size * (0.56 + rng() * 0.67), size * (1 + rng() * 0.65)],
          rotation: [rng() * 0.9, rng() * 6.28, rng() * 0.5],
          color: tone(0.37 + rng() * 0.3),
        });
      }
    }
  }
  for (let index = 0; index < 1920; index += 1) {
    const s = -15 + rng() * LOWLAND_EXTENT;
    const x = riverCenter(s) + (rng() * 2 - 1) * riverHalfWidth(s) * 0.72;
    const size = 0.04 + rng() ** 2.3 * 0.3;
    pick({
      at: [x, riverbed(x, s) - size * 0.07, -s],
      size: [size * (1.1 + rng() * 0.6), size * (0.48 + rng() * 0.4), size],
      rotation: [rng() * 0.6, rng() * 6.28, rng() * 0.3],
      color: tone(0.41 + rng() * 0.36),
    });
  }
  for (const lip of FALLS) {
    const middle = riverCenter(lip);
    const base = waterLevel(lip - 1);
    const rockRandom = seeded(lip);
    for (let index = 0; index < 58; index++) {
      const x = middle + (rockRandom() * 2 - 1) * (FALL_HALF_WIDTH + 1);
      const size = 0.27 + 0.56 * rockRandom();
      pick({
        at: [x, base - 0.65 - rockRandom() * 1.21, -lip - 0.04 + rockRandom() * 0.39],
        size: [size * 1.36, size * 0.85, size * 0.97],
        rotation: [rockRandom() * 0.63, rockRandom() * 6.28, rockRandom() * 0.67],
        color: tone(0.49 + rockRandom() * 0.43),
      });
    }
    for (let index = 0; index < 46; index += 1) {
      const x = middle + (rng() * 2 - 1) * (FALL_HALF_WIDTH + 0.9);
      const size = 0.46 + rng() * 0.81;
      pick({
        at: [x, base - 0.61 + rng() * 0.68, -lip - 1.69 - rng() * 1.02],
        size: [size * 1.85, size * 0.78, size * 0.91],
        rotation: [rng() * 0.45, rng() * 6.28, rng() * 0.46],
        color: tone(0.31 + rng() * 0.25),
      });
    }
    const ledgeMaterial = surfaceMaterial({ map: stone, color: 0x747b73, bumpScale: 0.27, roughness: 0.82 });
    ledgeMaterial.onBeforeCompile = (shader) => lightBelowSurface(shader, clock);
    const ledge = new THREE.Mesh(
      ribbon(15, 64, (t, col) => {
        const u = (col / 63) * 2 - 1;
        const x = middle + u * (FALL_HALF_WIDTH + 1.05);
        const jitter = Math.sin(5.2 * x) * 0.065 + Math.sin(1.7 * x) * 0.11;
        return {
          x,
          y: base - 2.27 + t * 3.39 + jitter,
          z: -lip + 0.09 - 1.26 * t * t + jitter * 1.5,
          u: x * 0.61,
          v: t * 2.35,
        };
      }),
      ledgeMaterial,
    );
    ledge.material.side = THREE.DoubleSide;
    ledge.receiveShadow = true;
    scene.add(ledge);
  }
  for (const [form, specs] of stones.entries()) {
    riverBatches(scene, irregularGeometry(1, form === 0 ? 1 : 2, 0.105 + 0.031 * form), stoneMaterial, specs, {
      receive: true,
    });
  }
}

function facadeMap(seed, color) {
  const rng = seeded(seed);
  return canvasTexture(192, 192, (ctx) => {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 192, 192);
    for (let i = 0; i < 1600; i += 1) {
      ctx.fillStyle = rng() > 0.5 ? 'rgba(36,45,38,.085)' : 'rgba(255,253,224,.11)';
      ctx.fillRect(rng() * 192, rng() * 192, 1 + rng() * 5, 1 + rng() * 3);
    }
    for (let row = 0; row < 4; row += 1) {
      const y = 12 + row * 48;
      ctx.fillStyle = 'rgba(40,52,46,.24)';
      ctx.fillRect(0, y + 29, 192, 1);
      for (let column = 0; column < 5; column += 1) {
        const x = 9 + column * 38;
        const brightness = 58 + Math.floor(rng() * 32);
        ctx.fillStyle = rgba(brightness - 11, brightness + 3, brightness + 11);
        ctx.fillRect(x, y, 22, 21);
        ctx.fillStyle = 'rgba(222,234,227,.48)';
        ctx.fillRect(x + 10, y, 2, 21);
        ctx.fillRect(x - 1, y + 20, 24, 2);
        ctx.fillStyle = 'rgba(17,27,30,.16)';
        ctx.fillRect(x, y + 4, 22, 3);
      }
    }
  });
}

function addTown(scene) {
  const box = new THREE.BoxGeometry();
  const rng = seeded(277);
  const roofs = [],
    equipment = [],
    poles = [],
    wires = [],
    balconies = [];
  const bases = ['#ece8da', '#d6d3c3', '#b6b5aa', '#af9c84', '#ebe6db', '#d4cdc1'];
  const blocks = bases.map(() => []);
  function building(x, s, floors, w, d, base, style) {
    const h = floors * 2.91;
    const color = makeColor(0xffffff).multiplyScalar(0.81 + rng() * 0.19);
    blocks[style].push({ at: [x, base + h / 2, -s], size: [w, h, d], color });
    roofs.push({ at: [x, base + h + 0.12, -s], size: [w + 0.52, 0.32, d + 0.52] });
    const top = base + h + 0.25;
    equipment.push({ at: [x + w * 0.17, top + 0.87, -s + 1.4], size: [w * 0.29, 1.76, d * 0.45] });
    if (floors > 4) {
      for (let i = 1; i < floors; i++) {
        balconies.push({ at: [x, base + i * 2.91, -s + d * 0.5 + 0.45], size: [w * 0.84, 0.73, 1.2] });
        roofs.push({ at: [x, base + i * 2.91 - 0.38, -s + d * 0.5 + 0.4], size: [w * 0.85, 0.17, 1.34] });
      }
      const mast = [x + w * 0.19, top + 1.7, -s + 1.5];
      poles.push(beam(mast, [mast[0], top + 6.8, mast[2]], 0.095));
      wires.push(beam([mast[0] - 1, top + 6, mast[2]], [mast[0] + 1, top + 6, mast[2]], 0.053));
    }
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 32; i++) {
      const s = -34 + (i % 16) * 14.1 + rng() * 2.6;
      if (Math.abs(s - BRIDGE) < 14 || (side > 0 && Math.abs(s - 132) < 23)) continue;
      const x = side * (123 + rng() * 4 + Math.floor(i / 16) * 21);
      building(
        x,
        s,
        2 + Math.floor(rng() ** 3 * (side > 0 ? 9 : 4)),
        10 + rng() * 9,
        8 + rng() * 4,
        5,
        i % 6,
      );
    }
    let last;
    for (let s = -23; s < 163; s += 17) {
      const x = side * 113;
      const point = [x, 14.7, -s];
      poles.push(beam([x, 3, -s], point, 0.19), beam([x - 1, 14, -s], [x + 1, 14, -s], 0.13));
      if (last)
        for (const dx of [-0.74, 0.74]) {
          const mid = [x + dx, 13.2, -s + 8.5];
          wires.push(beam([x + dx, 14, last[2]], mid, 0.032), beam(mid, [x + dx, 14, -s], 0.032));
        }
      last = point;
    }
  }
  // The higher blocks sit on the city side. Keep the horizon beyond the
  // confluence low and discontinuous, with a few taller landmarks.
  building(109, 174, 10, 16, 15, 2, 3);
  building(87, 182, 7, 20, 15, 2, 0);

  building(-104, 146, 6, 23, 14, 4, 1);
  for (let j = 0; j < 19; j++) {
    const x = -128 + 15 * j;
    if (x < 36 && x > -86) continue;
    building(x, 196 + rng() * 12, 2 + Math.floor(rng() * 3), 13, 11, 2, j % 6);
  }
  for (let i = 0; i < bases.length; i++) {
    const map = facadeMap(110 + i, bases[i]);
    map.repeat.set(1, i === 3 || i === 0 ? 2 : 1);
    batch(scene, box, new THREE.MeshStandardMaterial({ map, roughness: 0.87 }), blocks[i], { receive: true });
  }
  for (const [list, color] of [
    [roofs, 0x666c67],
    [equipment, 0xa7a49a],
    [poles, 0x706f65],
    [wires, 0x393a35],
    [balconies, 0xbdb6a4],
  ])
    batch(scene, box, new THREE.MeshStandardMaterial({ color }), list);
}

// Use small, overlapping sprays of real leaves. The masks are irregular on
// all sides so neither a camera turn nor a sloping bank exposes a card edge.
function foliage(woodland, seed) {
  const rng = seeded(seed);
  return canvasTexture(256, 256, (ctx) => {
    for (let i = 0; i < 22; i++) {
      const a = rng() * Math.PI * 2;
      const radius = 24 + rng() * 57;
      const cx = 128 + radius * Math.cos(a),
        cy = 128 + radius * Math.sin(a);
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(cx, cy, 22 + rng() * 11, 0, Math.PI * 2);
      ctx.fill();
      for (let j = 0; j < 90; j++) {
        const t = rng() * Math.PI * 2,
          d = 24 + rng() * 17;
        ctx.beginPath();
        ctx.ellipse(
          cx + Math.cos(t) * d,
          cy + Math.sin(t) * d,
          1 + rng() * 4,
          1 + rng() * 2,
          t,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    }
    ctx.globalCompositeOperation = 'source-in';
    ctx.filter = 'saturate(.8) brightness(1.22)';
    ctx.drawImage(woodland, seed % 2 ? 675 : 260, 149, 181, 166, 0, 0, 256, 256);
  });
}

function addVegetation(scene, woodland) {
  const rng = seeded(2092);
  const trunks = [],
    cards = [[], []],
    reeds = [];
  const leafColors = [0x9aad73, 0xb7cb85, 0xbacf9a, 0xa2b26b, 0xb7c087].map(makeColor);
  function plant(x, y, s, height, bush = false) {
    const lean = (rng() - 0.5) * height * 0.19;
    if (!bush) trunks.push(beam([x, y - 0.35, -s], [x + lean, y + height * 0.71, -s], 0.027 * height));
    for (let b = 0; b < (bush ? 4 : 7); b++) {
      const spin = b * 2.4;
      const spread = height * (bush ? 0.48 : 0.28) * rng();
      const up = y + height * (bush ? 0.18 + rng() * 0.37 : 0.4 + rng() * 0.4);
      const bx = x + lean + Math.cos(spin) * spread;
      const bz = -s + Math.sin(spin) * spread;
      if (!bush) trunks.push(beam([x, y + height * 0.27, -s], [bx, up, bz], height * 0.014));
      const size = height * (bush ? 0.77 + rng() * 0.62 : 0.38 + rng() * 0.28);
      const color = makeColor(0xb8d9ac).multiplyScalar(0.52 + (0.92 * (up - y)) / height + rng() * 0.36);
      for (let layer = 0; layer < 3; layer++) {
        const twist = spin + layer * 1.047;
        cards[(b + layer) % 2].push({
          at: [bx + Math.sin(twist) * size * 0.1, up, bz + Math.cos(twist) * size * 0.1],
          size: [size * (1 + rng() * 0.37), size * (0.91 + rng() * 0.28), 1],
          rotation: [rng() * 0.96 - 0.48, twist, rng() * 1.1 - 0.55],
          color,
        });
      }
    }
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 407; i++) {
      const s = -12 + rng() * (LOWLAND_EXTENT + 10);
      const town = s < 125;
      if (town && (Math.abs(s - BRIDGE) < 12 || (side < 0 && rng() < 0.74))) continue;
      // Leave room around the lip for the side camera and low bushes.
      const setback = 5.2 * (1 - THREE.MathUtils.smoothstep(Math.abs(s - nearestFall(s)), 7, 20));
      const open = ruralBlend(s);
      if (open > 0 && rng() < open * (0.83 + 0.16 * Math.cos(s * 0.092 + side * 1.8))) continue;
      const off = 1.6 + setback + open * barWidth(s, side) + rng() * (town ? 32 : 23 - 20 * open);
      const x = riverCenter(s) + side * (riverHalfWidth(s) + off);
      if (side > 0 && branch(s, x) > 0.02) continue;
      const h = town ? 1.9 + rng() ** 1.75 * 6.6 : 2.2 + rng() ** 1.65 * 10.4;
      plant(x, waterLevel(s) + bankRise(off, s, side) - 0.24, s, h);
    }
    for (let i = 0; i < 620; i++) {
      const s = -17 + rng() * (LOWLAND_EXTENT + 4);
      if (s < 124 && side < 0 && rng() < 0.7) continue;
      const open = ruralBlend(s);
      if (open > 0 && rng() < open * (0.58 + 0.37 * Math.sin(s * 0.13 + side))) continue;
      const off = 0.9 + open * barWidth(s, side) + rng() ** 1.3 * (s < 125 ? 16 : 8 - 5 * open);
      const x = riverCenter(s) + side * (riverHalfWidth(s) + off);
      if (side > 0 && branch(s, x) > 0.02) continue;
      const h = 0.5 + rng() ** 1.65 * (s < 123 ? 2.1 : 3.6 - open * 2.25);
      plant(x, waterLevel(s) + bankRise(off, s, side) - 0.075, s, h, true);
    }
    for (let index = 0; index < 8700; index++) {
      const s = -22 + rng() * LOWLAND_EXTENT;
      if (side > 0 && s > 70 && s < 109) continue;
      const off = 0.3 + ruralBlend(s) * barWidth(s, side) + rng() ** 1.3 * 6.8;
      const x = riverCenter(s) + side * (riverHalfWidth(s) + off - 0.13);
      const y = waterLevel(s) + bankRise(off, s, side) - 0.08;
      const size = 0.19 + rng() * 0.68;
      reeds.push({
        at: [x, y, -s],
        size: [size, size * (0.65 + rng() * 0.62), size],
        rotation: [0, rng() * 6.28, 0],
        color: leafColors[Math.floor(rng() * leafColors.length)],
      });
    }
  }
  const grassMaterial = new THREE.MeshStandardMaterial({
    color: 0xa8b281,
    side: THREE.DoubleSide,
    roughness: 1,
  });
  const branchMaterial = new THREE.MeshStandardMaterial({ color: 0x55493a, roughness: 1 });
  for (let index = 0; index < 2; index++) {
    const map = foliage(woodland, 227 + index);
    const mat = new THREE.MeshLambertMaterial({
      map,
      alphaTest: 0.47,
      side: THREE.DoubleSide,
      emissive: 0x101508,
      emissiveMap: map,
    });
    riverBatches(
      scene,
      new THREE.PlaneGeometry(),
      mat,
      cards[index].filter((c) => -c.at[2] < SECOND_FALL + 2),
      { cast: true, receive: true },
    );
  }
  const blades = [];
  for (let col = 0; col < 7; col += 1) {
    const theta = rng() * 6.28;
    const x = (rng() - 0.5) * 0.47;
    const z = (rng() - 0.5) * 0.47;
    const length = 0.36 + rng() * 0.52;
    const w = 0.029 + rng() * 0.018;
    const dx = Math.cos(theta) * w;
    const dz = Math.sin(theta) * w;
    const tx = x + Math.sin(theta) * length * 0.33;
    const tz = z - Math.cos(theta) * length * 0.33;
    blades.push(x - dx, 0, z - dz, x + dx, 0, z + dz, tx, length, tz);
  }
  const bladeGeometry = new THREE.BufferGeometry();
  bladeGeometry.setAttribute('position', new THREE.Float32BufferAttribute(blades, 3));
  bladeGeometry.computeVertexNormals();
  riverBatches(scene, bladeGeometry, grassMaterial, reeds);
  riverBatches(
    scene,
    new THREE.BoxGeometry(1, 1, 1),
    branchMaterial,
    trunks.filter((t) => -t.at[2] < SECOND_FALL + 2),
  );
}

// Distant facade, cut to the outlines of the riverside blocks in the CC0
// reference. The nearby apartment buildings are modeled separately.
function addSkyline(scene, skyline) {
  const map = canvasTexture(384, 256, (ctx) => {
    ctx.beginPath();
    const contour = [
      [1485, 644],
      [1485, 593],
      [1499, 593],
      [1499, 480],
      [1512, 480],
      [1512, 448],
      [1548, 448],
      [1548, 469],
      [1617, 471],
      [1617, 577],
      [1654, 577],
      [1654, 514],
      [1675, 514],
      [1675, 482],
      [1717, 482],
      [1717, 514],
      [1769, 514],
      [1769, 647],
    ];
    for (const [x, y] of contour) ctx.lineTo(x - 1440, y - 420);
    ctx.clip();
    ctx.drawImage(skyline, -1440, -420);
  });
  const facade = new THREE.Mesh(
    new THREE.PlaneGeometry(51, 34),
    new THREE.MeshBasicMaterial({ map, alphaTest: 0.6, color: 0xe8e5de }),
  );
  facade.position.set(56, 19, -187);
  scene.add(facade);
}

export async function addScenery(scene, clock, lowQuality) {
  const first = scene.children.length;
  const [{ grass, rock, sky, ridge, woodland, skyline, ranges, rice, harvest }, bed, forest, summit] =
    await Promise.all([
      loadPhotos(),
      loadRiverbed(clock),
      createForest(scene, clock, lowQuality, sunDirection),
      new THREE.TextureLoader().loadAsync(ishikariPhoto),
    ]);
  const skySubmerged = addSky(scene, sky, ridge, ranges, summit);
  const gravel = makeGravel();
  addSkyline(scene, skyline);
  addBanks(scene, grass, gravel, bed, forest.floor);
  addRocks(scene, rock, clock);
  addFarmland(scene, rice, harvest, gravel, rock);
  addBridge(scene);
  addTown(scene);
  addVegetation(scene, woodland);
  for (const object of scene.children.slice(first)) freezeScenery(object);
  return { skySubmerged, updateForest: forest.update, updateRedd: createRedd(scene, forest.stone, clock, lowQuality) };
}
