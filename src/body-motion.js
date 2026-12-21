import { Box3, Group, MathUtils, Vector3, Vector4 } from 'three';

const SEGMENTS = 24;
const { smoothstep, lerp, clamp } = MathUtils;
const { sin, cos, exp } = Math;
const table = () => Array.from({ length: SEGMENTS + 1 }, () => new Vector3());

// The imported salmon are frozen midway through a left stroke. Sample the
// midline between the flanks, excluding fins, before animating either side.
// This runs just once per source mesh, before opponents share the geometry.
export function neutralizeStroke(geometry) {
  const { position, normal } = geometry.attributes;
  const box = new Box3().setFromBufferAttribute(position);
  const length = box.max.z - box.min.z;
  const mid = (box.max.y + box.min.y) / 2;
  const left = new Float64Array(SEGMENTS + 1).fill(Infinity);
  const right = new Float64Array(SEGMENTS + 1).fill(-Infinity);
  const station = i => (position.getZ(i) - box.min.z) * SEGMENTS / length;
  for (let i = 0; i < position.count; i++) {
    if (Math.abs(position.getY(i) - mid + length * 0.02) > length * 0.045) continue;
    const j = Math.round(station(i));
    left[j] = Math.min(left[j], position.getX(i));
    right[j] = Math.max(right[j], position.getX(i));
  }
  const line = left.map((x, i) => isFinite(x) ? (x + right[i]) / 2 : 0);
  const blur = a => a.map((x, i) => ((a[i - 1] ?? x) + 2 * x + (a[i + 1] ?? x)) / 4);
  const offset = blur(blur(line));
  const slope = offset.map((x, i) => ((offset[i + 1] ?? x) - (offset[i - 1] ?? x)) * SEGMENTS / (2 * length));
  const n = new Vector3();
  for (let i = 0; i < position.count; i++) {
    const f = station(i), j = Math.min(Math.floor(f), SEGMENTS - 1);
    position.setX(i, position.getX(i) - lerp(offset[j], offset[j + 1], f - j));
    n.fromBufferAttribute(normal, i);
    n.z += n.x * lerp(slope[j], slope[j + 1], f - j);
    n.normalize();
    normal.setXYZ(i, n.x, n.y, n.z);
  }
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
}

// A longitudinal section carries two perpendicular axes. Integrating unit
// tangents keeps the animal's length constant even in a hard escape stroke.
export function createSpine(fish) {
  const center = table(), across = table(), up = table(), direction = table();
  const model = fish.children[0];
  const mesh = model.getObjectByProperty('isMesh', true);
  const positions = mesh.geometry.attributes.position;
  const bounds = new Box3().setFromBufferAttribute(positions);
  const origin = bounds.getCenter(new Vector3());
  const length = bounds.max.z - bounds.min.z;
  const fillet = !!fish.userData.fillet;
  const sprayLight = { value: 0 };
  const muscles = new Vector4();
  const shift = new Vector3(), side = new Vector3(), vertical = new Vector3();
  let head;
  function alignHead() {
    // Use the same moving cross section as the shader, one sixth of the
    // body length behind the nose. The mount's children use body lengths.
    const i = SEGMENTS / 6;
    head.matrix.makeBasis(across[i], up[i], direction[i]).scale(shift.setScalar(length));
    head.matrix.setPosition(shift.copy(center[i]).add(model.position));
    head.matrixWorldNeedsUpdate = true;
  }

  function bend(phase, strength, jumpAge = 0, leaping = false, pose = {}) {
    const { turn = 0, arch = 0, roll = 0, load = 0, beat = phase, recoil = 0 } = pose;
    const kick = leaping ? exp(-1.65 * jumpAge) : 0;
    sprayLight.value = leaping ? smoothstep(jumpAge, 0, 0.14) : 0;
    if (fillet) muscles.set(phase, load, kick, recoil);
    else muscles.set(beat, phase, load, turn);
    center[0].set(0, 0, 0);
    for (let i = 0; i < SEGMENTS; i++) {
      const u = (i + 0.5) / SEGMENTS;
      const fin = smoothstep(u, 0.79, 1);
      const wave = phase - (u - 0.5) * 6.35 - 0.47 * fin;
      let yaw, pitch;
      if (fillet) {
        // The broad end resists the flow. The narrower strip flutters behind
        // it, with a second, faster vibration after leaving or hitting water.
        const flap = 0.16 + 0.84 * u * u;
        yaw = strength * (0.3 + 4.2 * u * u) * sin(wave) + turn * (u - 0.42) * 0.44;
        pitch = arch * (u - 0.45) + flap * (
          (0.035 + 0.165 * load) * sin(phase - 4.6 * u) +
          0.49 * kick * sin(jumpAge * 33 - 4.85 * u) + 0.38 * recoil * cos(u * 3.6)
        );
      } else {
        // Small counter-motion at the snout, a large sweep at the peduncle,
        // then a delayed change of angle in the flexible caudal fin.
        yaw = strength * (0.29 + 6.1 * u * u) * sin(wave) + turn * (u - 0.42);
        pitch = arch * (u - 0.43) + (0.019 * load + 0.28 * kick) * u * u * sin(wave - 1.1);
      }
      const axis = direction[i].set(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch));
      center[i + 1].copy(center[i]).addScaledVector(axis, length / SEGMENTS);
    }

    // Pin the centre of mass, not the nose. Average adjacent tangents so
    // each ring of the mesh swings around its own centre without shearing.
    shift.copy(origin).sub(center[10]);
    shift.z -= length * (0.5 - 10 / SEGMENTS);
    for (let i = SEGMENTS; i >= 0; i--) {
      const u = i / SEGMENTS;
      const tangent = direction[i];
      if (i === SEGMENTS) tangent.copy(direction[i - 1]);
      else if (i > 0) tangent.add(direction[i - 1]).normalize();
      side.set(tangent.z, 0, -tangent.x).normalize();
      vertical.crossVectors(tangent, side);
      const twist = fillet
        ? (u - 0.36) * (roll + (0.075 + load * 0.21) * sin(phase - 5 * u)
          + 0.44 * kick * sin(jumpAge * 39 - 4 * u) + 0.34 * recoil)
        : (u - 0.36) * roll + smoothstep(u, 0.63, 1) * strength * 1.28 * cos(phase - 3.3);
      across[i].copy(side).multiplyScalar(cos(twist)).addScaledVector(vertical, sin(twist));
      up[i].copy(vertical).multiplyScalar(cos(twist)).addScaledVector(side, -sin(twist));
      if (fillet) {
        const squash = 1 + (0.009 * load + 0.064 * kick + 0.046 * Math.abs(recoil)) * sin(phase * 1.9 - 5.4 * u);
        up[i].multiplyScalar(squash);
        across[i].multiplyScalar(1 / squash);
      }
      center[i].add(shift);
    }
    if (head?.children.length) alignHead();
  }

  // Pick the actual trailing edge from the model. The two lobes of the
  // tail and the corners of a fillet shed spray from different positions.
  const end = new Box3(), p = new Vector3();
  for (let i = 0; i < positions.count; i++) {
    p.fromBufferAttribute(positions, i);
    if (p.z > bounds.max.z - length * 0.05) end.expandByPoint(p);
  }
  const tip = end.getCenter(new Vector3());
  const edge = fillet ? 'x' : 'y';
  const a = tip.clone(), b = tip.clone();
  a[edge] = end.min[edge];
  b[edge] = end.max[edge];
  function toWorld(point, world) {
    const f = clamp((point.z - bounds.min.z) * SEGMENTS / length, 0, SEGMENTS);
    const i = Math.min(Math.floor(f), SEGMENTS - 1);
    world.copy(center[i]).lerp(center[i + 1], f - i);
    world.addScaledVector(side.copy(across[i]).lerp(across[i + 1], f - i), point.x - origin.x);
    world.addScaledVector(vertical.copy(up[i]).lerp(up[i + 1], f - i), point.y - origin.y);
    world.add(model.position).multiply(fish.scale).applyQuaternion(fish.quaternion).add(fish.position);
  }
  bend(0, 0.01);
  return {
    bend,
    headMount() {
      if (!head) {
        head = new Group();
        head.matrixAutoUpdate = false;
        fish.add(head);
      }
      alignHead();
      return head;
    },
    bind(shader) {
      shader.uniforms.spineCenter = { value: center };
      shader.uniforms.spineAcross = { value: across };
      shader.uniforms.spineUp = { value: up };
      shader.uniforms.muscles = { value: muscles };
      shader.uniforms.sprayLight = sprayLight;
      shader.vertexShader = /* glsl */ `
        uniform vec3 spineCenter[${SEGMENTS + 1}], spineAcross[${SEGMENTS + 1}], spineUp[${SEGMENTS + 1}];
        uniform vec4 muscles;
        uniform vec3 bodyOrigin;
        uniform float bodyLength;
      ` + shader.vertexShader
        .replace('#include <beginnormal_vertex>', /* glsl */ `
          #include <beginnormal_vertex>
          vec3 rest = (position - bodyOrigin) / bodyLength;
          float snoutToTail = clamp(rest.z + 0.5, 0., 1.);
          ${fillet ? flesh : fins}
          float station = clamp(rest.z + 0.5, 0., 1.) * ${SEGMENTS}.0;
          int j = min(int(station), ${SEGMENTS - 1});
          float blend = station - float(j);
          vec3 axisX = mix(spineAcross[j], spineAcross[j+1], blend);
          vec3 axisY = mix(spineUp[j], spineUp[j+1], blend);
          vec3 axisZ = normalize(cross(axisX, axisY));
          mat3 frame = mat3(axisX, axisY, axisZ);
          vec3 anchor = mix(spineCenter[j], spineCenter[j+1], blend);
          objectNormal = mat3(cross(axisY,axisZ), cross(axisZ,axisX), axisZ) * objectNormal;
          #ifdef USE_TANGENT
            objectTangent = frame * objectTangent;
          #endif
        `)
        .replace('#include <begin_vertex>', 'vec3 transformed = anchor + (frame * vec3(rest.xy, 0.)) * bodyLength;');
      shader.uniforms.bodyOrigin = { value: origin };
      shader.uniforms.bodyLength = { value: length };
    },
    sample(swimmer, dt) {
      if (dt <= 0) return;
      const first = !swimmer.tail;
      const trail = (swimmer.tail ??= {
        tip: new Vector3(), velocity: new Vector3(), a: new Vector3(), b: new Vector3(), fillet,
      });
      const { tip: world, velocity } = trail;
      velocity.copy(world);
      toWorld(tip, world);
      toWorld(a, trail.a);
      toWorld(b, trail.b);
      if (first) velocity.set(0, 0, 0);
      else velocity.subVectors(world, velocity).multiplyScalar(1 / dt).clampLength(0, 16);
    },
  };
}

// The skin runs down the +X flank. Let the cut face slip slightly against
// that taut edge while leaving both ends attached to the sampled spine.
const flesh = /* glsl */ `
  float soft = (1. - smoothstep(-.12,.11,rest.x))
    * smoothstep(.0,.12,snoutToTail) * (1. - smoothstep(.86,.94,snoutToTail));
  float ripple = sin(1.83 * muscles.x - 7.8 * snoutToTail + 3. * rest.y);
  rest.y += soft * ((.002 + .011 * muscles.y + .023 * muscles.z) * ripple + .018 * muscles.w);
`;

// Local weights for the two salmon scans. The mandible leads the gill
// cover slightly. Both pectorals fold in at speed and flare while braking.
const fins = /* glsl */ `
  float u = snoutToTail;
  float breath = muscles.x, cycle = muscles.y, effort = muscles.z, steer = muscles.w;
  float flank = abs(rest.x);
  float jaw = (1. - smoothstep(.035,.145,u)) * (1. - smoothstep(-.05,-.023,rest.y));
  rest.y += jaw * (.011 + .011 * sin(breath));
  float cover = smoothstep(.105,.175,u) * (1. - smoothstep(.185,.24,u))
    * smoothstep(.036,.07,flank) * (1. - smoothstep(.04,.093,abs(rest.y+.016)));
  rest.x += sign(rest.x) * cover * (.0038 + .0038 * sin(breath - 1.42));
  float blade = smoothstep(.068,.149,flank) * (1. - smoothstep(-.074,-.036,rest.y))
    * smoothstep(.19,.26,u) * (1. - smoothstep(.365,.435,u));
  float paddle = sin(breath * 1.54 + sign(rest.x) * .42);
  float sweep = clamp(.14 + .68 * effort + .26 * paddle + sign(rest.x) * steer * .34, -.24, 1.);
  rest.x -= sign(rest.x) * .038 * sweep * blade;
  rest.z += .036 * sweep * blade;
  rest.y += blade * (.021 * paddle - .022 * abs(steer) + .009 * sin(cycle));
  float dorsal = smoothstep(.093,.166,rest.y) * smoothstep(.33,.45,u) * (1. - smoothstep(.55,.66,u));
  rest.x += dorsal * (.009 + .012 * effort) * sin(cycle - 1.2);
  rest.y -= dorsal * effort * .012;
  rest.z += dorsal * effort * .012;
`;
