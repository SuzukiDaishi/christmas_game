import { MathUtils } from 'three';
import { FALL, SECOND_FALL, THIRD_FALL, SUBMERGED, safeWater, riverCenter, riverHalfWidth, waterLevel } from './route.js';

// One possible pass per race. Leave the starting line, bear encounters and
// waterfall approach clear. Positions use the river's upstream coordinate s.
const SITES = [46, 101, 157];
export const DIVE = 1.9;
export const LOCK = DIVE - 0.68;
const CARRY = 1.38;
export const SETBACK = 5;
const RELEASE_HEIGHT = 1.38;
const { clamp, lerp, smoothstep } = MathUtils;

// Give the two fords at 99 and 260 m room for a warning, chase and recovery.
// Offsets are measured from the first lip, not the start of the race.
export const CROW_COUNT = 4;

// Shared by the wing rig and the sound of each downstroke.
export function wingPhase(kind, index, time) {
  const speed = kind === 'crow' ? 25.2 + index * 0.63 : kind === 'hawk' ? 18.4 : 13.1;
  return time * speed + index * 2.3;
}

export function ruralFlights(random = Math.random) {
  return flights(FALL, [15, 47, 130, 165, 201, 289, 322, 356], LOCK, random);
}

// Two shorter waves around the fords at 96 and 177 m. The call still
// precedes the attack by 1.9 seconds, but the bird tracks for longer.
export function forestFlights(random = Math.random) {
  return flights(SECOND_FALL, [12, 38, 63, 114, 140, 191], DIVE - 0.54, random);
}

function flights(start, offsets, lock, random) {
  return offsets.map((distance, i) => {
    const flock = i % 2 === 0;
    const side = random() < 0.5 ? -1 : 1;
    return {
      kind: flock ? 'crow' : 'hawk',
      phase: 'waiting',
      trigger: start + distance,
      lock,
      age: 0, x: 0, s: 0, y: 0, yaw: 0, side,
      target: null,
      choice: random(),
      lethal: !flock && random() < 0.25,
      // Delays are individual reaction times measured from the lock-on.
      reactions: [0.16, 0.38, 0.52, 0.32].map((delay) => delay + random() * 0.21),
      wingmen: flock ? Array.from({ length: CROW_COUNT - 1 }, () => ({})) : [],
    };
  });
}

export function createEagle(random = Math.random) {
  const trigger = SITES[Math.floor(random() * (SITES.length + 1))];
  return {
    kind: 'eagle',
    lock: LOCK,
    phase: trigger == null ? 'away' : 'waiting',
    trigger,
    age: 0,
    x: 0,
    s: 0,
    y: 0,
    yaw: 0,
    target: null,
    side: random() < 0.5 ? -1 : 1,
    choice: random(),
    lethal: random() < 0.25,
  };
}

function canCatch(f, bird) {
  const inReach = bird.kind === 'eagle' ? f.s < FALL
    : bird.trigger < SECOND_FALL ? f.s >= FALL && f.s < SECOND_FALL : f.s >= SECOND_FALL && f.s < THIRD_FALL;
  return inReach && !safeWater(f.s) && !f.dead && !f.thrown && !f.carried && f.grace <= 0 && f.finishTime == null;
}

// A nearby racer can also be caught in the fan of crows. Use the same
// predicted crossing for the human warning and a CPU's decision to dive.
export function threatenedByBird(fish, bird) {
  if (bird?.phase !== 'locked' || !canCatch(fish, bird)) return false;
  if (bird.target === fish) return true;
  if (bird.kind !== 'crow') return false;
  const s = fish.s + fish.speed * (DIVE - bird.age);
  const x = fish.x + riverCenter(s) - riverCenter(fish.s);
  return Math.abs(s - bird.hitS) < 1.3 && Math.abs(x - bird.hitX) < 2.1;
}

function startDive(bird, race) {
  const { player, opponents } = race;
  const candidates = opponents.filter(
    (f) => canCatch(f, bird) && f.s >= player.s - 3 && f.s <= player.s + 5 && Math.abs(f.x - player.x) < 7,
  );
  const aimAtPlayer = canCatch(player, bird) && (!candidates.length || bird.choice < 0.55);
  const cpuRoll = canCatch(player, bird) ? (bird.choice - 0.55) / 0.45 : bird.choice;
  const target = aimAtPlayer ? player : candidates[Math.floor(cpuRoll * candidates.length)];
  if (!target) return;
  bird.phase = 'dive';
  bird.target = target;
  bird.age = 0;
  bird.fromS = target.s + 29;
  bird.fromX = riverCenter(bird.fromS) + target.x - riverCenter(target.s) + bird.side * 6;
  bird.x = bird.fromX;
  bird.s = bird.fromS;
  bird.base = waterLevel(target.s);
  bird.y = bird.base + 6.4;
}

function aim(bird) {
  const f = bird.target;
  const remaining = DIVE - bird.age;
  bird.hitS = f.s + clamp(f.speed, 0, 8.4) * remaining;
  const ratio = Math.min(1, riverHalfWidth(bird.hitS) / riverHalfWidth(f.s));
  bird.hitX = riverCenter(bird.hitS) + (f.x - riverCenter(f.s)) * ratio + f.vx * 0.26;
}

function leave(bird) {
  bird.phase = 'leave';
  bird.age = 0;
  bird.target = null;
  bird.fromX = bird.x;
  bird.fromS = bird.s;
  bird.fromY = bird.y;
  bird.fromYaw = bird.yaw;
}

function seize(bird, racers, splash) {
  if (bird.kind === 'crow') {
    // Resolve the flock as one sweep. Overlapping wings never stack a penalty.
    for (const f of racers) {
      if (!canCatch(f, bird) || f.dive >= SUBMERGED || f.breaching || Math.abs(f.y - bird.y) > 0.65) continue;
      if (Math.hypot((f.x - bird.x) * 0.55, f.s - bird.s) < 1.14) f.slowed = 1.55;
    }
    for (const c of [bird, ...bird.wingmen]) {
      if (c.y < bird.base + 0.32) splash?.(c.x, bird.base, c.s, 0.47, 28);
    }
    return leave(bird);
  }
  if (bird.y < bird.base + 0.32) splash?.(bird.x, bird.base, bird.s, 1.15);
  // The strike point is fixed. A dodging swimmer can escape, or a different
  // swimmer may cross the talons' path in its place.
  let best = 0.65,
    victim = null;
  for (const f of racers) {
    if (!canCatch(f, bird) || f.dive >= SUBMERGED || f.breaching || f.y > bird.y + 0.48) continue;
    const d = Math.hypot(bird.x - f.x, (bird.s - f.s) * 0.8, f.y - (bird.y - 0.035));
    if (d < best) {
      best = d;
      victim = f;
    }
  }
  if (!victim) return leave(bird);
  victim.vx = victim.vy = victim.speed = victim.jumpBuffer = 0;
  victim.dive = 0;
  if (bird.lethal && best < 0.45) {
    victim.dead = true;
    victim.airborne = false;
    victim.deathYaw = bird.yaw;
    splash?.(victim.x, bird.base, victim.s, 1.5);
    leave(bird);
    return;
  }
  bird.target = victim;
  bird.age = 0;
  bird.phase = 'carry';
  bird.grabX = bird.x = victim.x;
  bird.grabS = bird.s = victim.s;
  bird.grabY = victim.y;
  victim.airborne = victim.carried = true;
}

function carry(bird) {
  const t = Math.min(1, bird.age / CARRY);
  const f = bird.target;
  // The bird brakes, lifts the fish clear of the water, then opens its feet.
  const travel = SETBACK * (1 - (1 - t) ** 1.34);
  bird.s = bird.grabS - travel;
  bird.x =
    bird.grabX + riverCenter(bird.s) - riverCenter(bird.grabS) + 0.38 * bird.side * Math.sin(Math.PI * t);
  bird.y = 0.1 + lerp(bird.grabY, bird.base + RELEASE_HEIGHT, t) + 1.19 * Math.sin(Math.PI * t);
  f.x = bird.x;
  f.s = bird.s;
  f.y = bird.y - 0.1;
  f.jumpBuffer = 0;
  if (t >= 1) {
    f.carried = false;
    f.dropping = true;
    f.grace = 2.5;
    f.vy = -1.55;
    leave(bird);
  }
}

// A staggered fan closes around the lead bird and opens on the climb out.
function formation(bird) {
  const height = bird.y - bird.base;
  const spread = smoothstep(height, 0, 4);
  bird.wingmen.forEach((c, i) => {
    const lane = [-1, 1, -2][i] * bird.side;
    const x = lane * (1.03 + spread * 0.77);
    const z = (i === 1 ? -1 : 1) * (0.49 + spread * 1.35) * Math.abs(lane);
    c.x = bird.x + Math.cos(bird.yaw) * x + Math.sin(bird.yaw) * z;
    c.s = bird.s + Math.sin(bird.yaw) * x - Math.cos(bird.yaw) * z;
    c.y = bird.y + 0.025 + (0.12 + 0.39 * spread) * (1 + Math.sin(bird.age * 5 + i * 2 + (bird.phase === 'leave' ? DIVE * 5 : 0)));
    c.yaw = bird.yaw + 0.12 * Math.sign(lane) * spread;
  });
}

export function advanceEagle(bird, race, dt, splash) {
  if (!bird || bird.phase === 'away') return;
  if (bird.phase === 'waiting') {
    if (race.player.s < bird.trigger) return;
    if (race.player.s > bird.trigger + 4) {
      bird.phase = 'away';
      return;
    }
    startDive(bird, race);
    if (bird.phase === 'waiting') return;
  }
  const x = bird.x,
    s = bird.s;
  bird.age += dt;
  if (bird.phase === 'leave') {
    const t = bird.age;
    const yaw = bird.fromYaw + bird.side * Math.min(1, t) * 0.68;
    bird.x += Math.sin(yaw) * dt * (6 + 4 * t);
    bird.s -= Math.cos(yaw) * dt * (6 + 4 * t);
    bird.y = bird.fromY + 4.9 * t + t * t;
    if (t > 2) bird.phase = 'away';
  } else if (bird.phase === 'carry') {
    carry(bird);
  } else {
    if (bird.phase === 'dive') {
      aim(bird);
      if (bird.age >= bird.lock) bird.phase = 'locked';
    }
    const t = Math.min(1, bird.age / DIVE);
    const glide = t + 0.28 * t * (1 - t);
    bird.x = lerp(bird.fromX, bird.hitX, glide);
    bird.s = lerp(bird.fromS, bird.hitS, glide);
    bird.y = bird.base + 0.035 + 6.365 * (1 - t) ** 1.65;
    // A leap above the shallows evades a paw, but exposes the fish to
    // airborne predators. Keep the original fixed town eagle trajectory.
    if (bird.kind !== 'eagle') {
      bird.y += Math.max(0, bird.target.y - bird.base) * smoothstep(bird.age, bird.lock, DIVE);
    }
  }
  if (Math.hypot(bird.x - x, bird.s - s) > 0.001 && bird.phase !== 'away') {
    const delta = Math.atan2(bird.x - x, s - bird.s) - bird.yaw;
    bird.yaw += Math.atan2(Math.sin(delta), Math.cos(delta)) * (1 - Math.exp(-dt * 12));
  }
  if (bird.kind === 'crow') formation(bird);
  if (bird.phase === 'locked' && bird.age >= DIVE) seize(bird, race.racers, splash);
}

export function flightFocus(bird) {
  if (!bird || bird.phase === 'away' || bird.phase === 'waiting') return 0;
  if (bird.phase === 'leave') return 1 - smoothstep(bird.age, 0.13, 1.16);
  return bird.phase === 'dive' ? smoothstep(bird.age, 0, 0.55) : 1;
}
