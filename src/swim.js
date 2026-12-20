import { MathUtils } from 'three';
import { heading } from './route.js';

const { clamp, damp, smoothstep } = MathUtils;
const { sin, cos, exp, abs, atan2 } = Math;

// Animation is driven by the race clock, including slow motion. Nothing in
// the pose feeds back into collision, steering or jump timing.
const strokes = new WeakMap();
function newStroke(p, seed) {
  const state = {
    phase: seed, time: seed * 0.61, beat: seed, speed: p.speed, dive: p.dive,
    load: 0, turn: 0, plunge: 0, surge: 0, arch: 0, roll: 0,
    airborne: false, impactAge: 5, pitch: 0, bank: 0, yaw: -heading(p.s),
  };
  strokes.set(p, state);
  return state;
}

export function animateSwimmer(fish, spine, p, dt, raceTime, seed, fan = 0) {
  const m = strokes.get(p) ?? newStroke(p, seed);
  const fillet = fish.userData.fillet;
  const speed = Math.max(0, p.speed);
  const air = p.airborne && !p.carried;
  const age = p.jumpAge;
  const kick = air ? exp(-age * 2.8) : 0;
  const steer = atan2(p.vx, Math.max(2.6, speed));
  const yaw = -heading(p.s) - steer;
  const turn = clamp((m.yaw - yaw) * 2.75 + 0.19 * steer, -1, 1);
  const effort = smoothstep(Math.hypot(speed, p.vx), 0.12, 7.7);
  if (dt > 0) {
    // Changes of speed and depth cause short impulses. They are separate
    // from effort so a level swim at depth doesn't keep pitching down.
    const surge = air ? 0 : clamp((speed - m.speed) / (dt * 18), -1, 1);
    const plunge = air ? 0 : clamp((p.dive - m.dive) / (dt * 4.5), -1, 1);
    m.surge = damp(m.surge, surge, 10, dt);
    m.plunge = damp(m.plunge, plunge, 17, dt);
    m.load = damp(m.load, air ? kick : Math.max(effort, fan), 8, dt);
    m.turn = damp(m.turn, turn, 12, dt);
    m.yaw = damp(m.yaw, yaw, fillet ? 5.5 : 8, dt);
    m.impactAge = m.airborne && !air ? 0 : m.impactAge + dt;
    m.airborne = air;
    m.speed = speed;
    m.dive = p.dive;
    m.time += dt;
  }

  const t = m.time;
  const recoil = exp(-6.8 * m.impactAge) * cos(26 * m.impactAge);
  m.recoil = recoil;
  // Let each animal glide between bouts. At sprint speed it maintains a
  // stronger continuous thrust. The opercula keep their own slower rhythm.
  const pause = smoothstep(sin(t * 2.7) + 0.47 * sin(t * 4.13), 0.32, 1.18) * (1 - m.load);
  const drive = clamp(m.load + 0.39 * Math.max(0, m.surge) + 0.25 * abs(m.turn), 0, 1);
  const cadence = (3.7 + 16.9 * drive + 1.6 * abs(m.plunge)) * (1 - 0.56 * pause);
  const rate = p.spawn ? 3.8 + 19 * fan : p.carried ? 16 : air ? 10 + 18 * kick : cadence;
  m.phase += dt * rate * (1 + 0.048 * sin(3.26 * t) + 0.026 * cos(5.83 * t)) * (fillet ? 0.79 : 1);
  m.beat += dt * (4.9 + 3.7 * m.load + 0.38 * sin(1.55 * t));
  const phase = m.phase + 0.09 * sin(m.phase * 2 + 0.36);
  const wave = sin(phase);
  const swish = (0.036 + drive * 0.096) * (1 - pause * 0.64) * (1 + 0.086 * sin(3.05 * t));
  let strength = air ? 0.061 + 0.136 * kick : swish + 0.025 * abs(recoil);
  if (p.spawn) strength = 0.027 + 0.147 * fan;
  if (p.carried) strength = 0.075 + 0.048 * sin(t * 6.7);
  m.arch = air
    ? -0.48 + 0.38 * sin(phase - 0.8) * kick
    : -0.26 * m.surge - 0.56 * m.plunge + 0.34 * recoil;
  m.roll = 0.38 * m.turn + 0.086 * wave + 0.13 * m.plunge;
  spine.bend(phase, strength * (fillet ? 0.13 : 1), age, air, m);

  let pitch, bank;
  const glide = 0.013 * sin(t * 2.42) + 0.005 * cos(phase * 2);
  let heave = air ? 0 : glide - 0.082 * exp(-6 * m.impactAge) * sin(14 * m.impactAge);
  if (p.spawn) {
    pitch = -0.18 * sin(Math.min(1, p.spawn.age / 1.6) * Math.PI) + 0.06 * fan * wave;
    bank = 0.04 * wave + fan * (fillet ? 0.29 * wave : 0.89 + 0.16 * wave);
    m.yaw = damp(m.yaw, 0.038 * wave, 6, dt);
  } else if (p.carried) {
    pitch = -0.16 + 0.22 * wave;
    bank = 0.66 + 0.24 * sin(phase * 0.6);
    heave = 0;
  } else {
    const swimPitch = -0.014 - 0.51 * m.plunge + 0.075 * m.surge - 0.22 * recoil;
    pitch = air ? atan2(p.vy, Math.max(4.5, speed)) * 0.89 - 0.09 : swimPitch + glide;
    bank = -0.54 * m.turn - 0.23 * steer;
    if (fillet) {
      // Broad cut face catches water, then rolls free of it. On impact
      // the dense end dips first and the thinner end rings down behind it.
      bank += -0.18 + 0.095 * sin(phase * 0.59) - 0.24 * recoil;
      if (air) bank -= 0.52 * sin(Math.min(age, 1) * Math.PI);
      pitch += 0.052 * cos(phase) + 0.12 * kick - 0.09 * recoil;
      heave += 0.013 * wave * (1 - kick);
    } else {
      bank += (0.037 + 0.048 * drive + 0.24 * kick) * sin(phase - 0.74);
    }
    heave += 0.073 * (1 - smoothstep(raceTime, 0, 1.2));
  }
  m.pitch = damp(m.pitch, pitch, air ? 19 : 13, dt);
  const bankDelta = atan2(sin(bank - m.bank), cos(bank - m.bank));
  m.bank = p.thrown ? (5.65 - p.vy) * 0.56 : damp(m.bank, m.bank + bankDelta, 13, dt);
  fish.rotation.set(m.pitch, m.yaw, m.bank);
  fish.position.set(p.x, p.y + heave, -p.s);
  spine.sample(p, dt);
}
