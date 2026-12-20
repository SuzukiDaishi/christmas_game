import { MathUtils } from 'three';
import { CHASE_RADIUS, FORDS, FALL, SECOND_FALL, safeWater, riverCenter, waterLevel } from './route.js';

// The front pad reaches the surface at this point in the stroke. The rig and
// the collision test use the same bearing, shoulder offset and strike time.
export const STRIKE_TIME = 0.52;
export const PAW_FORWARD = 1.04;
export const PAW_SIDE = 0.36;
const LUNGE = 0.6;
const REACH = Math.hypot(PAW_FORWARD, PAW_SIDE);
export const BEAR_COUNT = FORDS.length;

export function createBears() {
  return FORDS.map(({ x, s, paw }, index) => {
    return {
      x,
      s,
      homeX: x,
      homeS: s,
      chaseSpeed: s < FALL ? 3.85 : s < SECOND_FALL ? 4.1 : 4.55,
      recovery: s < FALL ? 2.1 : s < SECOND_FALL ? 1.95 : 1.8,
      yaw: -paw * 0.85,
      paw,
      phase: 'idle',
      age: 0,
      stride: index * 2.1,
      speed: 0,
      target: null,
    };
  });
}

function vulnerable(fish) {
  return (
    !fish.dead &&
    !fish.carried &&
    !fish.thrown &&
    !safeWater(fish.s) &&
    fish.finishTime == null &&
    fish.grace <= 0 &&
    fish.y < waterLevel(fish.s) + 0.65
  );
}

function closest(swimmers, x, s, radius) {
  let best = null;
  for (const fish of swimmers) {
    if (!vulnerable(fish)) continue;
    const distance = Math.hypot(fish.x - x, fish.s - s);
    if (distance < radius) {
      best = fish;
      radius = distance;
    }
  }
  return best;
}

function approach(bear, x, s, speed, dt) {
  const dx = x - bear.x,
    ds = s - bear.s;
  const distance = Math.hypot(dx, ds);
  if (distance < 0.02) return;
  const turn = Math.atan2(dx, -ds) - bear.yaw;
  bear.yaw += MathUtils.clamp(Math.atan2(Math.sin(turn), Math.cos(turn)), -dt * 5, dt * 5);
  const step = Math.min(speed * dt, distance);
  bear.x += (dx * step) / distance;
  bear.s += (ds * step) / distance;
  bear.stride += step * 3.6;
  bear.speed = step / dt;
}

export function pawPosition(bear) {
  const sin = Math.sin(bear.yaw),
    cos = Math.cos(bear.yaw);
  return {
    x: bear.x + PAW_FORWARD * sin + bear.paw * PAW_SIDE * cos,
    s: bear.s - PAW_FORWARD * cos + bear.paw * PAW_SIDE * sin,
  };
}

function strike(bear, racers, splash) {
  const p = pawPosition(bear);
  splash?.(p.x, waterLevel(p.s), p.s, 1.45);
  const victim = closest(racers, p.x, p.s, 1.04);
  if (!victim) return;
  const miss = Math.hypot(victim.x - p.x, 0.8 * (victim.s - p.s), Math.max(0, victim.y - waterLevel(victim.s)));
  if (miss > 0.91) return;
  victim.jumpBuffer = 0;
  victim.dive = 0;
  victim.vx = victim.speed = victim.vy = 0;
  if (miss < 0.4) {
    victim.dead = true;
    victim.airborne = false;
    victim.deathYaw = bear.yaw;
    splash?.(victim.x, waterLevel(victim.s), victim.s, 1.55);
  } else {
    // A lateral sweep carries the fish for about four metres before re-entry.
    victim.thrown = victim.airborne = true;
    victim.vy = 5.65;
    victim.vx = (victim.x < bear.x ? -1 : 1) * 4.9;
    victim.speed = -3.3;
    victim.grace = 2.55;
  }
}

export function advanceHunt(bears, racers, dt, splash) {
  for (const bear of bears) {
    bear.age += dt;
    bear.speed = 0;
    if (bear.phase === 'swipe') {
      const t = MathUtils.smoothstep(bear.age, 0.24, STRIKE_TIME);
      bear.x = bear.startX + bear.dx * t;
      bear.s = bear.startS + bear.ds * t;
      if (bear.age >= STRIKE_TIME) {
        strike(bear, racers, splash);
        bear.phase = 'recover';
        bear.age = 0;
        bear.target = null;
      }
      continue;
    }
    if (bear.phase === 'recover' && bear.age < bear.recovery) continue;
    const atHome = Math.hypot(bear.x - bear.homeX, bear.s - bear.homeS);
    // A bear that reached the edge of its territory walks back before it can
    // give chase again. Separate radii prevent jitter at the turnaround.
    const returning = atHome >= CHASE_RADIUS || (bear.phase === 'return' && atHome > 1.25);
    const target = !returning && closest(racers, bear.x, bear.s, 12.5);
    bear.target = target || null;
    if (!target) {
      bear.phase = returning ? 'return' : 'idle';
      if (atHome > 0.08) approach(bear, bear.homeX, bear.homeS, 1.45, dt);
      else {
        const turn = -bear.paw * 0.85 - bear.yaw;
        bear.yaw += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-3 * dt));
      }
      continue;
    }
    bear.phase = 'chase';
    // Lead a moving fish along a bend, then commit. The paw cannot home in
    // on a fish that steers or jumps after the wind-up starts.
    const aimS = target.s + target.speed * STRIKE_TIME;
    const aimX = target.x + riverCenter(aimS) - riverCenter(target.s) + target.vx * 0.26;
    const dx = aimX - bear.x,
      ds = aimS - bear.s;
    const distance = Math.hypot(dx, ds);
    if (distance > REACH + LUNGE + 0.24) {
      approach(bear, aimX, aimS, bear.chaseSpeed, dt);
      continue;
    }
    const direction = Math.atan2(dx, -ds);
    const step = MathUtils.clamp(distance - REACH, 0, LUNGE);
    bear.startX = bear.x;
    bear.startS = bear.s;
    bear.dx = Math.sin(direction) * step;
    bear.ds = -Math.cos(direction) * step;
    bear.yaw = direction - Math.atan2(bear.paw * PAW_SIDE, PAW_FORWARD);
    bear.phase = 'swipe';
    bear.age = 0;
  }
}
