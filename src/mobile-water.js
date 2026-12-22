import * as THREE from 'three';
import { freezeScenery, ribbon, seeded } from './geometry.js';
import { FALLS, FALL_HALF_WIDTH, FALL_HEIGHT, REACHES, riverCenter, riverHalfWidth, waterLevel } from './route.js';

const LIMIT = 128;

// Bake periodic wave slopes and foam breakup once. The shader scrolls two
// copies in different directions instead of evaluating noise for every pixel.
function ripples() {
  const size = 128, rand = seeded(39);
  const data = new Uint8Array(size * size * 4);
  const grid = Float32Array.from({ length: size * size }, () => rand());
  function value(x, y) {
    return grid[(x & 127) + (y & 127) * size];
  }
  function noise(x, y, step) {
    const u = x % step, v = y % step;
    x -= u;
    y -= v;
    const a = THREE.MathUtils.lerp(value(x,y), value(x+step,y), u / step);
    const b = THREE.MathUtils.lerp(value(x,y+step), value(x+step,y+step), u / step);
    return THREE.MathUtils.lerp(a, b, v / step);
  }
  function height(x, y) {
    return .52 * noise(x,y,8) + .29 * noise(x,y,4) + .15 * noise(x,y,2) + .04 * value(x,y);
  }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = 4 * (x + y * size);
    const h = height(x,y);
    data[i] = THREE.MathUtils.clamp(128 + 685 * (h - height(x+1,y)), 0, 255);
    data[i+1] = THREE.MathUtils.clamp(128 + 685 * (h - height(x,y+1)), 0, 255);
    data[i+2] = h * 255;
    data[i+3] = 255;
  }
  const tex = new THREE.DataTexture(data, size, size);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

// A single transparent pass. The bank, depth cues and wave highlights all use
// world coordinates, so the 32 m strips have no moving seams or render targets.
function waterMaterial(clock, panorama) {
  return new THREE.ShaderMaterial({
    uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), clock, swimmer: { value: new THREE.Vector3() },
      waves: { value: ripples() }, mountains: { value: panorama ?? null } },
    defines: panorama ? { MOUNTAINS: 1 } : {},
    transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, fog: true,
    vertexShader: `
      uniform float clock;
      varying vec3 p;
      varying float wave, shore;
      #include <fog_pars_vertex>
      void main() {
        p = position;
        shore = abs(uv.x * 2. - 1.);
        wave = sin(p.z * 3.2 + p.x * 1.5 - clock * 4.) + .45 * sin(p.z * 2. - p.x * 2.7 - clock * 2.3);
        p.y += .013 * wave;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `
      uniform vec3 swimmer;
      uniform float clock;
      uniform sampler2D waves, mountains;
      varying vec3 p;
      varying float wave, shore;
      #include <fog_pars_fragment>
      void main() {
        vec3 eye = normalize(cameraPosition - p);
        vec3 a = texture2D(waves, p.xz * vec2(.16,.25) + clock * vec2(.017,-.093)).rgb;
        vec3 b = texture2D(waves, p.zx * vec2(.64,.38) - clock * vec2(.17,.021)).rgb;
        vec2 slope = a.xy + .65 * b.yx - .825;
        float edge = smoothstep(.87, 1., shore);
        float grazing = 1. - abs(eye.y);
        float sky = clamp(grazing * grazing + .08 * wave + slope.y * .85, 0., 1.);
        vec3 reflection = vec3(.23,.46,.64);
        #ifdef MOUNTAINS
          vec2 horizon = vec2(.52 + eye.x * .68, .58 + abs(eye.y) * .67);
          reflection = mix(reflection, texture2D(mountains, horizon + slope * vec2(.26,.47)).rgb, .82);
        #endif
        float light = .44 + .57 * a.b + .55 * b.b;
        vec3 color = mix(vec3(.008,.122,.096) * light, reflection, sky * .78);
        float glint = smoothstep(.23,.53, dot(slope,vec2(.55,.84)) + .065 * wave);
        float foam = smoothstep(.42,.74,.52 * a.b + .48 * b.b + .38 * slope.y);
        vec2 d = p.xz - swimmer.xz;
        float width = .13 + .29 * max(0.,d.y);
        float trail = abs(d.x + slope.x * .21) / width;
        float wake = (1. - smoothstep(.78,1.62,trail)) * smoothstep(.05,.48,d.y)
          * (1.-smoothstep(.68,3.85,d.y)) * swimmer.y;
        float froth = foam * (edge * .44 + wake * (.48 + .85 * smoothstep(.22,.79,trail)));
        color += vec3(.94,1.,1.) * (glint * 1.8 + froth * 1.35);
        float alpha = .52 + .34 * sky + .35 * glint + froth;
        // Thin the film just above the salmon, including in the low chase view.
        alpha *= mix(.28, 1., smoothstep(.06, .72, dot(d, d)));
        gl_FragColor = vec4(color, min(alpha, .91));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  });
}

function fallingWater() {
  const rand = seeded(64);
  const pixels = new Uint8Array(128 * 64 * 4);
  for (let x = 0; x < 128; x++) {
    const stripe = rand() * 0.35;
    for (let y = 0; y < 64; y++) {
      const t = stripe + rand() * 0.15 + 0.25 * (1 + Math.sin(y * Math.PI / 32 + x));
      const i = (x + 128 * y) * 4;
      pixels[i] = 82 + 170 * t;
      pixels[i + 1] = 155 + 99 * t;
      pixels[i + 2] = 165 + 90 * t;
      pixels[i + 3] = 255;
    }
  }
  const map = new THREE.DataTexture(pixels, 128, 64);
  map.colorSpace = THREE.SRGBColorSpace;
  map.minFilter = map.magFilter = THREE.LinearFilter;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.needsUpdate = true;
  return new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide, vertexColors: true });
}

function spray(scene) {
  const positions = new THREE.BufferAttribute(new Float32Array(LIMIT * 3), 3);
  positions.setUsage(THREE.DynamicDrawUsage);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', positions);
  const points = new THREE.Points(geometry, new THREE.PointsMaterial({
    color: 0xe5ffff, size: 0.041, transparent: true, opacity: 0.83, depthWrite: false,
  }));
  points.material.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
      vec2 drop = (gl_PointCoord - .5) * vec2(2.25, 1.9);
      diffuseColor.a *= 1. - smoothstep(.25, 1., dot(drop, drop));
      #include <opaque_fragment>
    `);
  };
  points.frustumCulled = false;
  points.renderOrder = 4;
  scene.add(points);
  const pool = Array.from({ length: LIMIT }, () => ({ age: 1, life: 0 }));
  const rand = seeded(184);
  let cursor = 0, previous, carry = 0;
  function splash(x, y, s, scale = 1, count = 95) {
    for (let i = 0; i < Math.min(32, Math.ceil(count / 4)); i++) {
      const p = pool[cursor++ % LIMIT];
      p.x = x;
      p.y = y;
      p.z = -s;
      p.age = 0;
      p.life = 0.18 + rand() * 0.28;
      p.vx = (rand() - 0.5) * scale * 3;
      p.vy = (1.4 + rand() * 2.8) * scale;
      p.vz = (rand() - 0.25) * scale * 3;
    }
  }
  function update(dt, player) {
    if (previous !== player) {
      for (const p of pool) p.life = 0;
      previous = player;
      carry = 0;
    }
    if (!player.airborne && !player.dead && !player.carried && player.dive < 0.35) {
      carry += Math.max(0, player.speed) * dt * 3;
      if (carry >= 1) {
        splash(player.x, waterLevel(player.s), player.s - 0.52, 0.48, Math.floor(carry) * 4);
        carry %= 1;
      }
    }
    let count = 0;
    for (const p of pool) {
      if (p.age >= p.life) continue;
      const t = p.age += dt;
      positions.setXYZ(count++, p.x + p.vx * t, p.y + p.vy * t - 4.9 * t * t, p.z + p.vz * t);
    }
    geometry.setDrawRange(0, count);
    points.visible = count > 0;
    if (count) {
      positions.clearUpdateRanges();
      positions.addUpdateRange(0, count * 3);
      positions.needsUpdate = true;
    }
  }
  return { splash, update, points };
}

export function addWater(scene, clock, lowQuality, panorama) {
  const surface = waterMaterial(clock, panorama);
  const whitewater = fallingWater();
  const strips = [];
  for (const [a, b] of REACHES) {
    const y = waterLevel(a);
    for (let start = a; start < b; start += 32) {
      const end = Math.min(start + 32, b);
      const geometry = ribbon(Math.ceil((end - start) * 1.25), 33, (t, col) => {
        const s = THREE.MathUtils.lerp(start, end, t);
        const x = riverCenter(s) + (col / 16 - 1) * (riverHalfWidth(s) + 0.18);
        return { x, y, z: -s, u: col / 32, v: s };
      });
      const mesh = new THREE.Mesh(geometry, surface);
      mesh.renderOrder = 1;
      scene.add(mesh);
      strips.push({ mesh, start, end });
    }
  }
  for (const lip of FALLS) {
    const base = waterLevel(lip - 1);
    const geometry = ribbon(6, 25, (t, col) => ({
      x: riverCenter(lip) + (col / 12 - 1) * (FALL_HALF_WIDTH + 0.25),
      y: base + FALL_HEIGHT + 0.025 - (FALL_HEIGHT + 0.13) * t,
      z: -lip + t * t * 0.66,
      u: col / 6, v: -t * 1.5,
      color: new THREE.Color().setScalar(0.8 + 1.2 * t ** 3),
    }));
    const mesh = new THREE.Mesh(geometry, whitewater);
    scene.add(mesh);
    strips.push({ mesh, start: lip, end: lip });
  }
  for (const { mesh } of strips) freezeScenery(mesh);
  const particles = spray(scene);
  return {
    splash: particles.splash,
    spray: particles.points,
    update(time, dt, { player }, pixels, camera, wet, cinematic) {
      const reach = player.s;
      const back = cinematic ? 96 : 32;
      for (const { mesh, start, end } of strips)
        mesh.visible = end >= reach - back && start <= reach + (wet > 0.95 ? 32 : 96);
      const moving = !player.dead && !player.carried && !player.airborne && player.dive < 0.35;
      surface.uniforms.swimmer.value.set(player.x, moving ? Math.min(1, Math.max(0, player.speed / 7)) : 0, -reach);
      whitewater.map.offset.y = (time * 1.8) % 1;
      particles.update(dt, player);
    },
  };
}
