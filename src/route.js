import { MathUtils } from 'three';

export const BRIDGE = 68;
export const BRIDGE_WIDTH = 18.3;
export const BRIDGE_SPAN = 91.4;
export const BRIDGE_LENGTH = 224.82;
export const FALL = 215;
export const FALL_HEIGHT = 1.42;
export const FALL_HALF_WIDTH = 7.6;
export const SECOND_FALL = FALL + 400;
export const RUN_UP = 15;
export const SAFE_START = SECOND_FALL - RUN_UP;
export const DIVE_SPEED = 0.75;
export const SUBMERGED = 0.4;
export const BURST_SECONDS = 0.5;
export const BURST_SPEED = 11.5;
export const PICKUP_STOP = 0.10;
export const PICKUP_BOOST = 0.56;
const PICKUP_SPEED = 6.4;
export const THIRD_FALL = SECOND_FALL + 228;
export const FALLS = [FALL, SECOND_FALL, THIRD_FALL];
// Both the prompt and the collision check refer to the same takeoff zone.
// Even the last speed threshold is achievable during a boosted dive.
const takeoffs = new Map([
  [FALL, { near: 0.38, far: 6.9, speed: 4.35 }],
  [SECOND_FALL, { near: 1, far: 6, speed: 4.75 }],
  [THIRD_FALL, { near: 1.8, far: 5.3, speed: 5.1 }],
]);
export function takeoffZone(lip) {
  return takeoffs.get(lip);
}

export function canClearFall(lip, s, speed) {
  const zone = takeoffZone(lip);
  return !!zone && lip - s >= zone.near && lip - s <= zone.far && speed >= zone.speed;
}
export const FINISH = THIRD_FALL + 96;
export const HEADWATER = FINISH + 68;
export const REDD_DEPTH = 0.79;
export const REDD_SPACING = 1.84;
export const REACHES = [-27, ...FALLS].map((start, i) => [start, FALLS[i] ?? HEADWATER]);
export const START = 7;
const SWIM_DEPTH = 0.102;
const { smoothstep, lerp } = MathUtils;
// Tributaries hit the edge of the channel, leaving the racing line open.
export const CASCADES = [
  { s: SECOND_FALL + 22, side: -1, height: 11.5, width: 1.65 },
  { s: SECOND_FALL + 79, side: 1, height: 15.8, width: 1.2 },
  { s: SECOND_FALL + 152, side: -1, height: 6.2, width: 2.05 },
  { s: THIRD_FALL + 21, side: 1, height: 4.6, width: 0.97 },
  { s: THIRD_FALL + 69, side: -1, height: 1.85, width: 1.24 },
].map((stream) => ({
  ...stream,
  x: riverCenter(stream.s) + stream.side * (riverHalfWidth(stream.s) - 0.98),
}));

export function riverCenter(s) {
  // Follow the main channel to the left of the confluence. The gravel bar
  // screens the shortened, fictional upstream section from the city.
  return (
    2.6 * (1 - smoothstep(s, -20, 51)) -
    33 * smoothstep(s, 79, 149) +
    25 * smoothstep(s, 151, 201) +
    32 * smoothstep(s, FALL + 7, FALL + 82) -
    56 * smoothstep(s, FALL + 83, FALL + 182) +
    44 * smoothstep(s, FALL + 185, FALL + 256) -
    37 * smoothstep(s, FALL + 258, FALL + 323) +
    19 * smoothstep(s, FALL + 325, SECOND_FALL - 14) -
    18 * smoothstep(s, SECOND_FALL + 8, SECOND_FALL + 51) +
    29 * smoothstep(s, SECOND_FALL + 52, SECOND_FALL + 113) -
    24 * smoothstep(s, SECOND_FALL + 110, SECOND_FALL + 163) +
    16 * smoothstep(s, SECOND_FALL + 169, THIRD_FALL - 16) -
    10.4 * smoothstep(s, THIRD_FALL + 9, THIRD_FALL + 38) +
    9.8 * smoothstep(s, THIRD_FALL + 39, THIRD_FALL + 74) -
    12 * smoothstep(s, FINISH + 6, FINISH + 37)
  );
}

export function heading(s) {
  return Math.atan2(riverCenter(s + 3) - riverCenter(s - 3), 6);
}

export function riverHalfWidth(s) {
  const width = 44.4 + 2.2 * Math.sin(s * 0.054) + 1.5 * Math.cos(s * 0.085);
  return (
    lerp(width, 14, smoothstep(s, 84, 153)) -
    6.4 * smoothstep(s, 157, FALL - 4) +
    ruralBlend(s) * (22 + 4.5 * Math.sin((s - FALL) * 0.059)) +
    forestBlend(s) *
      (1.03 * Math.sin((s - SECOND_FALL) * 0.081) -
        1.07 +
        1.94 *
          smoothstep(s, SECOND_FALL + 92, SECOND_FALL + 112) *
          (1 - smoothstep(s, SECOND_FALL + 130, SECOND_FALL + 166))) -
    3.18 * smoothstep(s, THIRD_FALL + 5, THIRD_FALL + 30) +
    2.48 * smoothstep(s, THIRD_FALL + 41, THIRD_FALL + 68) -
    4.75 * smoothstep(s, FINISH + 5, FINISH + 27)
  );
}

export function forestBlend(s) {
  return (
    smoothstep(s, SECOND_FALL + 4, SECOND_FALL + 25) * (1 - smoothstep(s, THIRD_FALL - 28, THIRD_FALL - 7))
  );
}

// Each reach is bounded by a lip. Derive progress from distance so racers
// on different reaches can approach and jump independently.
export function nextFall(s) {
  for (const lip of FALLS) if (s < lip) return lip;
  return Infinity;
}

export function safeWater(s) {
  const lip = nextFall(s);
  return lip === Infinity || lip - s <= RUN_UP;
}

export function nearestFall(s) {
  for (let i = 1; i < FALLS.length; i++) if (s < (FALLS[i - 1] + FALLS[i]) * 0.5) return FALLS[i - 1];
  return FALLS.at(-1);
}

export function waterLevel(s) {
  let level = 0;
  for (const lip of FALLS) {
    if (s < lip) break;
    level++;
  }
  return level * FALL_HEIGHT;
}

export function ruralBlend(s) {
  return smoothstep(s, FALL + 4, FALL + 54) * (1 - smoothstep(s, SECOND_FALL - 76, SECOND_FALL - 6));
}

// Broad, pale gravel on alternating inside banks. The outside bank is
// steeper and carries more willows close to the water.
export function barWidth(s, side) {
  const bend = Math.cos(((s - FALL - 81) * Math.PI) / 101);
  return 2.1 + ruralBlend(s) * (3.1 + 9.6 * (0.5 - side * bend * 0.5) ** 2);
}

// Allow for the paw reach and the last lunge beyond the chase boundary.
export const CHASE_RADIUS = 6.8;
const SHELF_RADIUS = CHASE_RADIUS + 2.2;
const SHELF_END = SHELF_RADIUS + 5.5;
export const FORDS = [
  [40, -4.7],
  [87, 4.6],
  [148, -3.8],
  [191, 3.4],
  [FALL + 99, 0.7],
  [FALL + 260, 4.6],
  [SECOND_FALL + 96, -1.65],
  [SECOND_FALL + 177, 1.25],
].map(([s, offset]) => ({
  x: riverCenter(s) - 9 * Math.min(1, riverHalfWidth(s) / riverHalfWidth(START)) + offset,
  s,
  paw: Math.sign(offset),
}));

export function riverbed(x, s) {
  const ratio = Math.abs(x - riverCenter(s)) / riverHalfWidth(s);
  const shelf = MathUtils.smoothstep(ratio, 0.45, 1.03);
  const stones = Math.sin(x * 2.8 + s * 0.88) * 0.09 + Math.cos(x * 0.85 - s * 1.16) * 0.095;
  let bed = -1.72 + shelf * 1.67 + stones;
  if (s > THIRD_FALL) {
    const pool = smoothstep(s, FINISH - 26, FINISH - 6);
    const depth = lerp(1.1 - stones * 0.7, REDD_DEPTH, pool);
    bed = lerp(bed, -depth + (depth - 0.04) * smoothstep(ratio, 0.61, 1.02),
      smoothstep(s, THIRD_FALL, THIRD_FALL + 26));
  }
  for (const ford of FORDS) {
    if (Math.abs(s - ford.s) > SHELF_END) continue;
    const radius = Math.hypot(x - ford.x, s - ford.s);
    const gravel = -0.46 + 0.15 * stones - 1.53 * smoothstep(radius, SHELF_RADIUS, SHELF_END);
    bed = Math.max(bed, gravel);
  }
  return waterLevel(s) + bed;
}

export function bankRise(offset, s, side = 1) {
  const upstream = smoothstep(s, 112, 181);
  const bar = 0.61 * smoothstep(offset, 0, 3.7) + 0.62 * smoothstep(offset, 2, 10);
  const levee = 5.95 * smoothstep(offset, 38, 66);
  const valley = 2.6 * smoothstep(offset, 1, 9) + 3.8 * smoothstep(offset, 8, 40);
  const wooded =
    bar +
    lerp(levee, valley, upstream) +
    (0.1 * Math.sin(0.42 * s + offset) + upstream * Math.sin(0.33 * s + offset * 0.31)) *
      smoothstep(offset, 0.3, 5);
  if (s > THIRD_FALL) {
    const hummock = 0.64 * Math.sin(s * 0.35 + side * offset * 0.26) + 0.3 * Math.cos(s * 0.77);
    const meadow = 0.22 * smoothstep(offset, 0, 1.9) + (1.35 + hummock) * smoothstep(offset, 1, 7)
      + (5.1 + hummock) * smoothstep(offset, 8, 29);
    return lerp(wooded, meadow, smoothstep(s, THIRD_FALL + 14, THIRD_FALL + 50));
  }
  const open = ruralBlend(s);
  if (!open) return wooded;
  const edge = barWidth(s, side);
  const floodplain =
    0.53 * smoothstep(offset, -1, edge) +
    0.87 * smoothstep(offset, edge - 1, edge + 3.6) +
    0.07 * Math.sin(s * 0.46 + offset * 1.08) * smoothstep(offset, 0, 2) +
    1.8 * smoothstep(offset, 53, 65);
  return lerp(wooded, floodplain, open);
}

export function makePlayer() {
  return {
    x: riverCenter(START) - 9,
    s: START,
    y: -SWIM_DEPTH,
    vx: 0,
    speed: 0,
    vy: 0,
    dive: 0,
    burst: 0,
    foodStop: 0,
    foodBoost: 0,
    landingBoost: false,
    breaching: false,
    slowed: 0,
    jumpAge: 0,
    airborne: false,
    jumpLip: null,
    jumpBuffer: 0,
    notice: 0,
    grace: 0,
    dead: false,
    thrown: false,
    carried: false,
    dropping: false,
    jumpingAtLip: false,
    attemptingFall: false,
  };
}

export function advancePlayer(player, controls, dt) {
  if (player.dead || player.carried) {
    player.foodBoost = 0;
    return { splashed: false, complete: false };
  }
  player.grace = Math.max(0, player.grace - dt);
  player.slowed = safeWater(player.s) ? 0 : Math.max(0, player.slowed - dt);
  // A short entry and a gentler rise. Depth itself is limited by the bed,
  // so a shallow ford still allows a diving start.
  if (!player.airborne) {
    player.dive = MathUtils.clamp(player.dive + dt * (controls.dive ? 4.8 : -3.8), 0, 1);
  }
  const { forward, sideways, boost } = controls;
  const lip = nextFall(player.s);
  const approach = 1 - smoothstep(lip - player.s, 1, RUN_UP);
  const current = lip === Infinity ? -0.5 : -0.56 - approach * 0.68;
  const stroke = controls.stroke ?? (boost ? 8.25 : 4.65);
  const swimmingSpeed = forward > 0 ? stroke + current : forward < 0 ? -2.25 + current : -0.28;
  const pace = lerp(1, DIVE_SPEED, player.dive) * (player.slowed > 0 ? 0.53 : 1);
  const targetSpeed = player.jumpingAtLip ? Math.max(swimmingSpeed, 6.7) : swimmingSpeed * pace;
  const uncontrolled = player.thrown || player.dropping;
  const damping = uncontrolled ? 0 : player.airborne ? 1.75 : 3.8;
  player.speed = MathUtils.damp(player.speed, targetSpeed, damping, dt);
  if (!uncontrolled) player.vx = MathUtils.damp(player.vx, sideways * (player.airborne ? 2.25 : 3.8), 5, dt);
  player.notice = Math.max(0, player.notice - dt);

  if (player.jumpBuffer > 0 && !player.airborne) {
    player.airborne = true;
    player.breaching = player.dive >= SUBMERGED;
    player.jumpAge = 0;
    const runUp = player.speed;
    const momentum = MathUtils.smoothstep(player.speed, 1.4, 6.5);
    player.speed = Math.max(player.speed, 2.8 + 3.5 * momentum);
    const remaining = lip - player.s;
    // A short or slow attempt still gets the side view. Only a jump with
    // enough momentum receives the extra impulse needed to scale the ledge.
    player.attemptingFall = remaining <= takeoffZone(FALL).far;
    player.jumpLip = player.attemptingFall ? lip : null;
    player.jumpingAtLip = canClearFall(lip, player.s, runUp);
    const boosted = player.breaching && (!player.plan || controls.allowBurst);
    player.landingBoost = boosted && player.jumpingAtLip;
    if (boosted && !player.attemptingFall) player.burst = BURST_SECONDS;
    player.vy = player.jumpingAtLip ? 7.8 + 0.24 * Math.max(0, remaining - 3.9) : 5.05 + 2.5 * momentum;
    if (player.dive > 0) {
      // Pay for the submerged part of the trajectory, then gain up to
      // 65 cm above the ordinary apex, independent of river depth.
      const extra = Math.max(0, waterLevel(player.s) - player.y - SWIM_DEPTH) + 0.65 * player.dive;
      player.vy = Math.sqrt(player.vy ** 2 + 2 * 14.4 * extra);
      player.dive = 0;
    }
    player.jumpBuffer = 0;
  }
  player.jumpBuffer = Math.max(0, player.jumpBuffer - dt);

  const backstop = FALLS.findLast((ledge) => player.s >= ledge) ?? START - 2;
  // Integrate only the active fraction of the step. The extra displacement
  // must never qualify as a run-up or change the trajectory over a lip.
  // A deliberate reversal cancels the forward impulse as well as the stroke.
  if (forward < 0 || uncontrolled || player.attemptingFall) player.burst = player.foodBoost = 0;
  // Integrate a kick that peaks on release and tapers back to swimming speed.
  const boostTime = Math.min(dt, player.foodBoost);
  const extraDistance = Math.max(0, BURST_SPEED - player.speed) * Math.min(dt, player.burst)
    + PICKUP_SPEED * boostTime * (player.foodBoost - boostTime / 2) / PICKUP_BOOST;
  player.burst = Math.max(0, player.burst - dt);
  player.foodBoost = Math.max(0, player.foodBoost - dt);
  let nextS = Math.max(backstop, player.s + player.speed * dt + extraDistance);
  // Carry a swimmer with the bend and the narrowing channel. Steering remains
  // relative to the current, so a forward stroke follows the river.
  const width = riverHalfWidth(player.s);
  const delta = player.x - riverCenter(player.s);
  let nextX = riverCenter(nextS) + delta * Math.min(1, riverHalfWidth(nextS) / width) + player.vx * dt;
  // Separate the five swimmers as they coast into their own gravel hollows.
  if (nextS > FINISH - 17) {
    const guide = smoothstep(nextS, FINISH - 17, FINISH - 1);
    nextX = MathUtils.damp(nextX, riverCenter(nextS) + (player.plan?.lane ?? 0) * REDD_SPACING, 6 * guide, dt);
  }
  if (player.airborne) {
    player.jumpAge += dt;
    player.vy -= 14.4 * dt;
    player.y += player.vy * dt;
  }
  // A launch from depth breaks the surface a few simulation steps after
  // the input. Fire the spray and wake once, where the fish actually emerges.
  const breached = player.breaching && player.y >= waterLevel(player.s) - 0.045;
  if (breached) player.breaching = false;

  // The lip only opens once the fish's belly has cleared the upper surface.
  if (nextS >= lip - 0.38) {
    const gap = Math.abs(nextX - riverCenter(lip)) < FALL_HALF_WIDTH - 0.55;
    if (player.jumpingAtLip && player.jumpLip === lip && player.y >= waterLevel(lip) + 0.035 && gap) {
      nextS = Math.max(lip + 0.02, nextS);
      player.notice = 0;
    } else if (player.jumpingAtLip && player.vy > 0 && gap) {
      // At the curtain, let a rising jump clear the ledge before moving upstream.
      nextS = lip - 0.39;
    } else {
      nextS = Math.min(player.s, lip - 0.39);
      if (player.speed > 0.5 && player.notice === 0) player.notice = 2.8;
      player.speed = Math.min(player.speed, -0.7);
    }
  }
  // A late leap lands over the hollow. Leave a swimming crossing
  // unclipped so the finish judge can interpolate the exact arrival.
  player.s = Math.max(nextS, START - 2);
  if (player.airborne) player.s = Math.min(player.s, FINISH);
  const middle = riverCenter(player.s);
  const pierClearance = 1 - smoothstep(Math.abs(player.s - BRIDGE), BRIDGE_WIDTH / 2, BRIDGE_WIDTH / 2 + 5);
  const margin = Math.min(riverHalfWidth(player.s) - 1.1, BRIDGE_SPAN / 2 - 2.7 * pierClearance);
  player.x = MathUtils.clamp(nextX, middle - margin, middle + margin);

  const depth = lerp(SWIM_DEPTH - 0.053 * smoothstep(player.speed, 4, 7), 0.86, smoothstep(player.dive, 0, 1));
  const restingHeight = Math.max(waterLevel(player.s) - depth, riverbed(player.x, player.s) + 0.19);
  let splashed = false;
  if (!player.airborne || (player.vy <= 0 && player.y <= restingHeight)) {
    splashed = player.airborne;
    if (uncontrolled) {
      player.thrown = player.dropping = false;
      player.vx *= 0.14;
      player.speed = 0;
    }
    player.airborne = false;
    if (player.attemptingFall && player.s < player.jumpLip) player.notice = 2.8;
    if (player.landingBoost && player.s >= player.jumpLip && !uncontrolled) player.burst = BURST_SECONDS;
    player.landingBoost = false;
    player.jumpingAtLip = false;
    player.attemptingFall = false;
    player.vy = 0;
    player.y = restingHeight;
  }
  return { splashed, breached, complete: player.s >= FINISH && !player.airborne };
}

// The simulation and the effects mixer follow the same clock. The camera
// can hold the side view briefly after landing, when time is normal again.
export function raceTimeScale(player) {
  return player.attemptingFall ? 0.34 : 1;
}

// The camera cuts on takeoff, including on missed attempts. All simulated
// objects advance on this clock. UI and camera recovery use real time.
export function advanceFrame(player, controls, seconds, onSplash, onStep) {
  const steps = Math.max(1, Math.ceil(seconds * 120));
  let elapsed = 0;
  let landed = false;
  let complete = false;
  for (let i = 0; i < steps && !complete && !player.dead; i++) {
    // A pickup can land partway through this frame. Consume real time here,
    // before advancing the swimmer, race clock, opponents or predators.
    let moving = seconds / steps;
    if (player.foodStop > 0) {
      const held = Math.min(moving, player.foodStop);
      player.foodStop -= held;
      moving -= held;
      if (player.foodStop < 1e-9) {
        player.foodStop = 0;
        player.foodBoost = PICKUP_BOOST;
        if (!player.airborne && player.dive < SUBMERGED) {
          onSplash?.(player.x, waterLevel(player.s), player.s, 1.65);
        }
      }
      if (moving < 1e-9) continue;
    }
    const timeScale = raceTimeScale(player);
    const airborne = player.airborne;
    const step = moving * timeScale;
    const before = player.s;
    const event = advancePlayer(player, controls, step);
    onStep?.(step, before, event.complete);
    elapsed += step;
    complete = event.complete;
    if (event.splashed || event.breached || (!airborne && player.airborne && !player.breaching)) {
      onSplash?.(player.x, waterLevel(player.s), player.s, event.splashed ? 1.18 : event.breached ? 1.32 : 0.95);
      if (timeScale < 1 && event.splashed) landed = true;
    }
  }
  return { elapsed, landed, complete };
}
