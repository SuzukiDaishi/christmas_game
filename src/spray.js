import * as THREE from 'three';
import { seeded } from './geometry.js';
import { CASCADES, FALL_HALF_WIDTH, SUBMERGED, heading, nearestFall, riverCenter, waterLevel } from './route.js';

function write3(array, index, x, y, z) {
  const offset = 3 * index;
  array[offset] = x;
  array[offset + 1] = y;
  array[offset + 2] = z;
}

function makeParticles(scene, count, kind) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const opacities = new Float32Array(count);
  const sizes = new Float32Array(count);
  const motion = new Float32Array(count * 3);
  for (const [name, values, length] of [
    ['position', positions, 3],
    ['opacity', opacities, 1],
    ['radius', sizes, 1],
    ['velocity', motion, 3],
  ]) {
    geometry.setAttribute(name, new THREE.BufferAttribute(values, length).setUsage(THREE.DynamicDrawUsage));
  }
  const pixels = { value: 550 };
  const material = new THREE.ShaderMaterial({
    uniforms: { pixels },
    defines: { MIST: Number(kind === 'mist'), AIR: Number(kind === 'bubble') },
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      attribute float opacity, radius;
      attribute vec3 velocity;
      uniform float pixels;
      varying float vOpacity, stretch, diameter;
      varying vec2 axis;
      void main() {
        vec4 p = modelViewMatrix * vec4(position,1.);
        if(opacity<=.001 || p.z>-.075) { gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return; }
        vec2 d=(mat3(viewMatrix)*velocity).xy;
        float speed=length(d);
        axis = speed>.001 ? vec2(d.x,-d.y)/speed : vec2(1.,0.);
        stretch=1.+min(1.47,speed*.193);
        diameter=radius*pixels/max(.12,-p.z);
        gl_PointSize=clamp(diameter*stretch,1.,MIST==1 ? 208.:48.);
        vOpacity=opacity*smoothstep(.09,.34,-p.z)*smoothstep(.12,1.16,diameter);
        #if AIR
          vOpacity*=1.-smoothstep(2.8,8.,-p.z);
        #endif
        gl_Position = projectionMatrix*p;
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vOpacity,stretch,diameter;
      varying vec2 axis;
      void main() {
        vec2 p = gl_PointCoord*2.-1.;
        vec2 uv = vec2(dot(p,axis),dot(p,vec2(-axis.y,axis.x))*stretch);
        float rr=dot(uv,uv);
        if (rr>=1.) discard;
        #if MIST
          gl_FragColor=vec4(.63,.79,.78,vOpacity*pow(1.-rr,3.6));
        #else
          // A translucent core, a dark refractive band and a thin silver rim.
          vec2 xy=axis*uv.x+vec2(-axis.y,axis.x)*uv.y;
          float facing=sqrt(1.-rr);
          float rim=smoothstep(.46,.9,rr);
          float sky=smoothstep(-.26,.18,xy.y-.24*xy.x);
          float spark=pow(max(0.,dot(vec3(xy,facing),vec3(.42,-.55,.721))),65.);
          float gleam=pow(max(0.,dot(vec3(xy,facing),vec3(-.39,.66,.642))),11.);
          float small=1.-smoothstep(1.7,6.,diameter);
          vec3 tint=mix(vec3(.022,.058,.064),vec3(.42,.7,.78),sky);
          vec3 rgb=tint+vec3(.7,.94,1.)*(.52*rim+.47*gleam)+vec3(1.,.96,.89)*spark*7.;
          float alpha=.19+.58*rim+.5*gleam+spark;
          #if AIR
            rgb+=vec3(.22,.47,.51)*rim;
            alpha+=.22*sky;
          #endif
          float edge=1.-smoothstep(.96-.45*small,1.,rr);
          gl_FragColor=vec4(mix(rgb,vec3(1.2,1.56,1.59),small*.86),vOpacity*edge*clamp(alpha+.55*small,0.,1.));
        #endif
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = kind === 'mist' ? 5 : kind === 'bubble' ? 0 : 6;
  scene.add(points);
  const attributes = Object.values(geometry.attributes);
  return {
    pixels,
    positions,
    opacities,
    sizes,
    motion,
    points,
    update(active = count) {
      if (active < geometry.drawRange.count) opacities.fill(0, active, geometry.drawRange.count);
      points.visible = active > 0;
      geometry.setDrawRange(0, active);
      if (!active) return;
      for (const attr of attributes) {
        if (attr.array === motion && kind !== 'drop') continue;
        attr.clearUpdateRanges();
        if (active < count) attr.addUpdateRange(0, active * attr.itemSize);
        attr.needsUpdate = true;
      }
    },
  };
}

// Entrained air has a short downward impulse, followed by buoyant rise.
// Bubbles drift downstream independently of the swimmer that made them.
function makeBubbles(scene, lowQuality) {
  const rng = seeded(3117);
  const count = lowQuality ? 960 : 2440;
  const falls = lowQuality ? 520 : 1450;
  const cloud = makeParticles(scene, count + falls, 'bubble');
  const plumes = makeParticles(scene, lowQuality ? 68 : 166, 'mist');
  const jets = Array.from({ length: plumes.sizes.length }, () => ({
    x: (rng() * 2 - 1) * FALL_HALF_WIDTH,
    depth: 0.23 + 0.96 * rng(),
    phase: rng(),
    speed: 0.47 + rng() * 0.51,
    size: 0.48 + 0.88 * rng(),
  }));
  const pool = Array.from({ length: count }, () => ({ age: 3 }));
  const curtain = Array.from({ length: falls }, () => ({
    x: (rng() * 2 - 1) * FALL_HALF_WIDTH,
    phase: rng(),
    depth: 0.13 + 1.19 * rng() ** 1.75,
    size: 0.005 + 0.036 * rng() ** 3,
    life: 1.1 + rng() * 2,
    spread: rng() * 1.38,
  }));
  let cursor = 0;
  function inject(x, z, depth, strength) {
    const b = pool[cursor];
    cursor = (cursor + 1) % count;
    const r = rng();
    b.age = 0;
    b.x = x;
    b.z = z;
    b.depth = depth;
    b.vx = (rng() - 0.5) * 1.28 * strength;
    b.push = (0.071 + 0.57 * rng() ** 1.6) * strength;
    b.vz = 0.55 + rng() * 0.42;
    b.rise = 0.089 + r * 0.22;
    b.size = 0.0021 + 0.011 * r ** 3;
    b.phase = rng() * 6.28;
  }
  return {
    reset() {
      for (const b of pool) b.age = 3;
    },
    inject,
    update(time, dt, height, lip, center, near, submerged) {
      // From below, particles must blend over the reflecting surface.
      cloud.points.renderOrder = submerged ? 7 : 0;
      cloud.pixels.value = plumes.pixels.value = height;
      plumes.points.renderOrder = cloud.points.renderOrder;
      plumes.points.visible = near > 0;
      if (near > 0) {
        for (let i = 0; i < jets.length; i++) {
          const jet = jets[i],
            t = (jet.phase + time * jet.speed) % 1;
          const drop = Math.sin(Math.PI * Math.pow(t, 0.73));
          const x = jet.x + 0.2 * Math.sin(i + t * 5);
          write3(plumes.positions, i, center + x, waterLevel(lip - 1) - 0.11 - drop * jet.depth, -lip + 1.12 + 1.8 * t);
          plumes.sizes[i] = jet.size * (0.68 + t * 0.91);
          plumes.opacities[i] = near * 0.245 * Math.sin(Math.PI * t) ** 0.68;
        }
        plumes.update();
      }
      // Pack only live particles, retaining their original blending order.
      let active = 0;
      for (let j = 0; j < count; j++) {
        const b = pool[j],
          t = (b.age += dt);
        if (t >= 2.4) continue;
        const d = b.depth + b.push * (1 - Math.exp(-t * 6)) - t * b.rise;
        if (d <= 0) continue;
        const phase = 7.3 * t + b.phase,
          z = b.z + t * b.vz + 0.041 * Math.cos(phase);
        const i = active++;
        write3(cloud.positions, i, b.x + b.vx * t + 0.044 * Math.sin(phase), waterLevel(-z) - d, z);
        cloud.sizes[i] = b.size * (1 + t * 0.19);
        cloud.opacities[i] = Math.min(d * 22, 1) * 0.66 * (1 - THREE.MathUtils.smoothstep(t, 1.23, 2.4));
      }
      for (let j = 0; near > 0 && j < falls; j++) {
        const b = curtain[j],
          i = active++;
        const t = (time / b.life + b.phase) % 1;
        const d = b.depth * Math.sin(Math.PI * Math.pow(t, 0.65));
        write3(cloud.positions, i, center + b.x + 0.18 * Math.sin(j + t * 9),
          waterLevel(lip - 1) - d, -lip + 0.86 + b.spread + t * 2.65);
        cloud.sizes[i] = b.size;
        cloud.opacities[i] = near * 0.77 * Math.min(1, d * 12);
      }
      cloud.update(active);
    },
  };
}

export function makeSpray(scene, lowQuality) {
  const rng = seeded(495);
  const sprayCount = lowQuality ? 460 : 1150;
  const mistCount = lowQuality ? 42 : 70;
  const burstCount = lowQuality ? 780 : 2050;
  const bubbles = makeBubbles(scene, lowQuality);
  const droplets = makeParticles(scene, sprayCount + burstCount, 'drop');
  const mists = makeParticles(scene, mistCount, 'mist');
  const drops = Array.from({ length: sprayCount }, () => ({
    x: (rng() * 2 - 1) * FALL_HALF_WIDTH,
    phase: rng(),
    life: 0.41 + rng() * 0.71,
    drift: (rng() - 0.5) * 1.2,
    height: 0.08 + rng() ** 2.18 * 1.52,
    size: 0.0065 + rng() ** 2.27 * 0.034,
    z: rng() * 1.38,
  }));
  const steam = Array.from({ length: mistCount }, () => ({
    x: (rng() * 2 - 1) * FALL_HALF_WIDTH,
    phase: rng(),
    life: 1.7 + rng() * 1.45,
    drift: (rng() - 0.5) * 1.08,
    height: 0.23 + rng() * 1.03,
    size: 0.53 + rng() * 1.09,
    z: rng(),
  }));
  const bursts = Array.from({ length: burstCount }, () => ({ life: 0, age: 0 }));
  let next = 0;
  function nextBurst() {
    const item = bursts[next];
    next = (next + 1) % burstCount;
    return item;
  }

  function splash(x, y, s, scale = 1, count = 95) {
    count = Math.round(count * (lowQuality ? 1.1 : 2.15));
    for (let i = 0; i < count; i += 1) {
      if (i % 2 === 0)
        bubbles.inject(
          x + (rng() - 0.5) * 0.68,
          -s + (rng() - 0.5) * 0.87,
          0.055 + rng() * 0.35 * scale,
          scale * 1.62,
        );
      const theta = rng() * Math.PI * 2;
      const speed = (0.35 + rng() * 1.7) * scale;
      const item = nextBurst();
      item.x = x + (rng() - 0.5) * 0.29;
      item.y = y;
      item.z = -s + (rng() - 0.5) * 0.68;
      item.vx = Math.cos(theta) * speed;
      item.vz = Math.sin(theta) * speed + 0.54;
      item.vy = (0.75 + rng() ** 1.23 * 2.83) * scale;
      item.age = 0;
      item.life = 0.45 + rng() * 0.54;
      item.size = 0.0045 + rng() ** 2.5 * 0.027;
    }
  }
  const emission = new WeakMap();
  let previous = null;
  const edge = new THREE.Vector3();
  // Emit from the moving corners instead of an upright strip in world space.
  function sheddingPoint(tail) {
    if (!tail?.a || !tail.b) return tail?.tip;
    const t = rng() ** 1.6 * 0.5;
    return edge.lerpVectors(tail.a, tail.b, rng() < 0.5 ? t : 1 - t);
  }
  function spray(player, dt, fraction) {
    if (player.dead || player.carried) return 0;
    const tail = player.tail;
    const power = THREE.MathUtils.smoothstep(player.speed, 0.8, 7);
    if (player.dive >= SUBMERGED || player.breaching) {
      // Entrained bubbles peel off the actual fin at depth. Do not keep
      // throwing a surface wake above an already submerged swimmer.
      fraction += dt * (lowQuality ? 105 : 236) * (0.18 + power);
      while (fraction >= 1) {
        fraction--;
        const tip = sheddingPoint(tail);
        const x = tip?.x ?? player.x;
        const z = tip?.z ?? -player.s + 0.54;
        const depth = waterLevel(player.s) - (tip?.y ?? player.y);
        bubbles.inject(x + (rng() - 0.5) * 0.15, z + rng() * 0.18,
          Math.max(0.04, depth - 0.12 * rng()), 0.43 + 0.19 * power);
      }
      return fraction;
    }
    if (player.airborne) {
      // Droplets leave the trailing fin with a fraction of its velocity.
      // No fresh surface wake is generated while the fish is in the air.
      if (player.vy < -3.2 || player.y < waterLevel(player.s) + 0.06) return 0;
      const energy = Math.exp(-3.2 * player.jumpAge);
      const flick = Math.min(1, Math.abs(tail?.velocity.x ?? 0) / 4);
      const hero = player.attemptingFall;
      const rate = hero ? (lowQuality ? 920 : 1650) : (lowQuality ? 320 : 780);
      fraction += dt * rate * energy * (1 + flick);
      const pitch = Math.atan2(player.vy, Math.max(4.5, player.speed)) * 0.78;
      while (fraction >= 1) {
        fraction--;
        const aft = 0.57;
        const lag = rng() * dt;
        const tip = sheddingPoint(tail);
        const vel = tail?.velocity;
        const x = tip?.x ?? player.x;
        const y = tip?.y ?? (player.y - Math.sin(pitch) * aft);
        const z = tip?.z ?? (-player.s + Math.cos(pitch) * aft);
        const carry = 0.45 + 0.47 * rng();
        const item = nextBurst();
        item.x = x - (vel?.x ?? 0) * lag + (rng() - 0.5) * 0.048;
        item.y = Math.max(waterLevel(-z), y - (vel?.y ?? 0) * lag + (rng() - 0.5) * 0.06);
        item.z = z - (vel?.z ?? 0) * lag + (rng() - 0.5) * 0.076;
        item.age = lag - dt;
        item.life = 0.37 + rng() * 0.5;
        item.vx = (vel?.x ?? player.vx) * carry + (rng() - 0.5) * 1.28;
        item.vy = (vel?.y ?? player.vy) * carry + (rng() - 0.5) * 1.7;
        item.vz = (vel?.z ?? -player.speed) * carry + rng() * 0.91;
        item.size = hero ? 0.006 + rng() ** 2.1 * 0.022 : 0.004 + rng() ** 2 * 0.018;
      }
      return fraction;
    }
    const theta = heading(player.s) + Math.atan2(player.vx, Math.max(2, player.speed));
    const sin = Math.sin(theta),
      cos = Math.cos(theta);
    const lateral = tail ? cos * tail.velocity.x + sin * tail.velocity.z : 0;
    const beat = Math.min(1, Math.abs(lateral) / 3.6);
    fraction += dt * power * (lowQuality ? 760 : 1620) * (0.83 + 0.39 * beat);
    while (fraction >= 1) {
      fraction--;
      const side = rng() < 0.5 ? 1 : -1;
      const spread = (0.43 + rng() * 2.14) * side * (0.31 + 0.69 * power);
      const tip = tail && rng() < 0.27 + 0.28 * beat ? sheddingPoint(tail) : null;
      const jet = tip ? 0.61 + 0.72 * beat : 1;
      const aft = (rng() - 0.43) * 0.84;
      const d = (0.093 + 0.075 * rng()) * side;
      if (rng() < 0.38) {
        bubbles.inject(
          (tail?.tip.x ?? player.x - sin * 0.57) + cos * d * 0.72,
          (tail?.tip.z ?? -player.s + cos * 0.57) + sin * d * 0.72,
          0.06 + rng() ** 1.45 * 0.27,
          power,
        );
      }
      const out = tip ? spread * 0.5 + lateral * 0.43 : spread;
      const item = nextBurst();
      item.x = tip?.x ?? player.x + cos * d - sin * aft;
      item.z = tip?.z ?? -player.s + sin * d + cos * aft;
      item.y = waterLevel(player.s) + 0.026;
      item.age = -rng() * dt;
      item.life = 0.22 + rng() * 0.39;
      item.vx = cos * out + sin * player.speed * 0.42;
      item.vz = sin * out - cos * player.speed * 0.42;
      item.vy = (0.53 + rng() ** 1.84 * 2.23) * (0.26 + 0.74 * power) * jet;
      item.size = 0.0024 + rng() ** 3.8 * 0.013;
    }
    return fraction;
  }
  function emit(fish, dt) {
    if (dt > 0) emission.set(fish, spray(fish, dt, emission.get(fish) ?? 0));
  }
  function update(time, dt, height, player, opponents, submerged) {
    const lip = nearestFall(player.s);
    const distance = Math.abs(lip - player.s);
    const base = waterLevel(lip - 1);
    const center = riverCenter(lip);
    if (previous !== player) {
      for (const b of bursts) b.life = 0;
      previous = player;
      bubbles.reset();
    }
    emit(player, dt);
    if (dt > 0)
      for (const creek of CASCADES) {
        if (Math.abs(creek.s - player.s) > 23) continue;
        const s = creek.s + (rng() - 0.5) * creek.width;
        splash(creek.x + (rng() - 0.5) * 0.6, waterLevel(s), s, 0.91, 230 * dt);
      }
    for (const cpu of opponents) {
      if (Math.abs(cpu.s - player.s) < 16) emit(cpu, dt * 0.36);
    }
    droplets.pixels.value = mists.pixels.value = height * 0.93;
    const near = 1 - THREE.MathUtils.smoothstep(distance, 42, 63);
    bubbles.update(time, dt, height, lip, center, near, submerged);
    let active = 0;
    for (let i = 0; near > 0 && i < sprayCount; i++) {
      const item = drops[i];
      const t = (time / item.life + item.phase) % 1;
      write3(droplets.positions, i, center + item.x + t * item.drift,
        base + 0.019 + 4 * item.height * t * (1 - t), -lip + item.z + t * (1.1 + item.height * 0.8));
      write3(droplets.motion, i, item.drift, (4 * item.height * (1 - 2 * t)) / item.life, 1.1);
      droplets.sizes[i] = item.size;
      droplets.opacities[i] = Math.sin(t * Math.PI) * 0.8 * near;
      active++;
    }
    for (let i = 0; near > 0 && i < mistCount; i++) {
      const item = steam[i];
      const t = (time / item.life + item.phase) % 1;
      write3(mists.positions, i, center + item.x + t * item.drift, base + 0.05 + t * item.height, -lip + item.z + t * 2.6);
      mists.sizes[i] = item.size * (1 + t * 0.5);
      mists.opacities[i] = Math.sin(t * Math.PI) * 0.215 * near;
    }
    for (let index = 0; index < burstCount; index++) {
      const item = bursts[index];
      item.age += dt;
      if (item.age >= item.life) continue;
      const t = item.age;
      const y = item.y + item.vy * t - 4.905 * t * t;
      const z = item.z + item.vz * t;
      if (y < waterLevel(-z) - 0.015) continue;
      const i = active++;
      write3(droplets.motion, i, item.vx, item.vy - 9.81 * t, item.vz);
      write3(droplets.positions, i, item.x + item.vx * t, y, z);
      droplets.sizes[i] = item.size;
      droplets.opacities[i] = (1 - THREE.MathUtils.smoothstep(t / item.life, 0.55, 1)) * 0.89;
    }
    droplets.update(active);
    mists.update(near > 0 ? mistCount : 0);
  }
  return { splash, update };
}
