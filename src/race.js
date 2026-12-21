import { advanceEagle, createEagle, ruralFlights, forestFlights, threatenedByBird } from './eagle.js';
import { advanceHunt, createBears } from './hunt.js';
import { MathUtils } from 'three';
import { collectNearby } from './collection.js';
import {
  advanceFrame,
  advancePlayer,
  canClearFall,
  nextFall,
  takeoffZone,
  ruralBlend,
  FALL,
  FALLS,
  FINISH,
  REDD_DEPTH,
  REDD_SPACING,
  SUBMERGED,
  makePlayer,
  riverCenter,
  riverHalfWidth,
  START,
  SECOND_FALL,
  THIRD_FALL,
  waterLevel,
} from './route.js';

// Speeds are through the water, before the downstream current. The quicker
// starters tire earlier. No computer swimmer teleports to match the player.
const field = [
  { lane: -2, launch: 8.37, pace: 8.0, ruralPace: 8.26, forestPace: 8.01, kick: 8.55, jump: 4.3, earlyChance: .12 },
  { lane: -1, launch: 8.49, pace: 8.17, ruralPace: 8.15, forestPace: 8.1, kick: 8.33, jump: 5.2, earlyChance: .30 },
  { lane: 1, launch: 8.14, pace: 7.95, ruralPace: 8.05, forestPace: 8.21, kick: 8.52, jump: 3.5, earlyChance: .22 },
  { lane: 2, launch: 7.93, pace: 7.96, ruralPace: 8.12, forestPace: 8.13, kick: 8.46, jump: 4.8, earlyChance: .36 },
];
export const CPU_COUNT = field.length;
const spacing = 1.14;

const FILLET_CHANCE = 0.25;

export function chooseOpponentModels({ autumn, silver, fillet }, selected, random = Math.random) {
  const pair = () => (random() < 0.5 ? [autumn, silver] : [silver, autumn]);
  const lineup = [...pair(), ...pair()];
  // Draw once per race, not once per lane. The player can always take the sole fillet slot.
  if (selected !== fillet && random() < FILLET_CHANCE) {
    lineup[Math.floor(random() * lineup.length)] = fillet;
  }
  return lineup;
}

export function createRace(bears = createBears(), eagle = createEagle(),
  flights = eagle ? [...ruralFlights(), ...forestFlights()] : [], random = Math.random) {
  const player = makePlayer();
  const opponents = field.map((plan, index) => ({
    ...makePlayer(),
    index,
    plan,
    // Roll before the race so frame rate and the player's rank never affect the odds.
    earlyJumps: FALLS.filter(() => random() < plan.earlyChance),
    backingUp: false,
    x: player.x + plan.lane * spacing,
  }));
  return {
    player,
    opponents,
    bears,
    eagle,
    flights,
    racers: [...opponents, player],
    time: 0,
    phase: 'grid',
    countdown: 3,
    startOffset: player.x - riverCenter(START),
  };
}

// Standalone practice uses a fresh grid. The through race never calls this
// on landing, so times, eliminations and a split field all survive the jump.
export const FOREST_START = SECOND_FALL + 8;
export const SOURCE_START = THIRD_FALL + 7;
export const RURAL_START = FALL + 8;
function practiceRace(start) {
  const race = createRace();
  race.eagle.phase = 'away';
  race.flights = race.flights.filter(bird => bird.trigger >= start);
  race.startOffset = 0;
  for (const f of race.racers) {
    f.s = start;
    f.x = riverCenter(f.s) + (f.plan?.lane ?? 0) * spacing;
    f.y += waterLevel(f.s);
  }
  return race;
}
export const createForestRace = () => practiceRace(FOREST_START);
export const createSourceRace = () => practiceRace(SOURCE_START);
export const createRuralRace = () => practiceRace(RURAL_START);

function evadeBird(cpu, bird) {
  if (!bird?.reactions || cpu.airborne || bird.age - bird.lock < bird.reactions[cpu.index]) return false;
  return threatenedByBird(cpu, bird);
}

function steer(cpu, race) {
  const { lane, launch, pace, ruralPace, forestPace, kick, jump } = cpu.plan;
  const lip = nextFall(cpu.s);
  const distance = lip - cpu.s;
  const fatigue =
    lane === 2 ? MathUtils.smoothstep(race.time, 0.5, 3.55) : MathUtils.smoothstep(race.time, 2, 8);
  const fields = MathUtils.lerp(MathUtils.lerp(launch, pace, fatigue), ruralPace, ruralBlend(cpu.s));
  const forest = MathUtils.lerp(fields, forestPace, MathUtils.smoothstep(cpu.s, SECOND_FALL, SECOND_FALL + 28));
  // A finishing kick takes several strokes to build up. No position-based catch-up.
  const sprint = MathUtils.smoothstep(cpu.s, THIRD_FALL, THIRD_FALL + 42);
  const closingPace = MathUtils.lerp(7.78, kick, MathUtils.smoothstep(race.time, 0, 12));
  const effort = MathUtils.lerp(forest, closingPace, sprint);
  const cruise = effort + 0.27 * Math.sin(0.77 * race.time + lane * 1.65);
  // The outside swimmer saves energy for a sprint up each rapid.
  const stroke =
    lane === 2 ? MathUtils.lerp(cruise, 8.1, 1 - MathUtils.smoothstep(distance, 10, 21)) : cruise;
  const channel =
    riverCenter(cpu.s) + race.startOffset * Math.min(1, riverHalfWidth(cpu.s) / riverHalfWidth(START));
  let target = channel + lane * spacing + 0.17 * Math.sin(race.time * 1.6 + lane);
  // Give the player room to change lines, even through the river bends.
  const gap = cpu.s - race.player.s;
  const dx = cpu.x - race.player.x;
  if (Math.abs(gap) < 1.9 && Math.abs(dx) < 0.9) {
    target += Math.sign(dx || lane) * (0.9 - Math.abs(dx)) * 2.4;
  }
  // The inside sprinter takes risks in town. Across the fields even the
  // fast starters watch the banks, keeping the pack together for the birds.
  const dodge =
    (lane !== -1 || cpu.s > FALL) &&
    race.bears.some((bear) => bear.phase === 'swipe' && bear.target === cpu && bear.age >= 0.14);
  if (!cpu.airborne) {
    // A blocked swimmer must rebuild momentum. Stay inside the protected run-up.
    if (distance < 2) cpu.backingUp = true;
    if (distance >= 10) cpu.backingUp = false;
    if (!cpu.backingUp) {
      const zone = takeoffZone(lip);
      const early = zone && distance > zone.far && distance <= zone.far + .65
        && cpu.speed >= zone.speed && cpu.earlyJumps.includes(lip);
      if (early) cpu.earlyJumps.length = 0; // One misjudgement per swimmer per race.
      if (early || dodge || (distance <= jump && canClearFall(lip, cpu.s, cpu.speed))) cpu.jumpBuffer = 0.12;
    }
  }
  // Only one rival ever converts an evasive dive into a burst, at most once.
  const dive = evadeBird(cpu, race.eagle);
  const allowBurst = lane === 1 && !cpu.usedBurst && !dive && cpu.dive > SUBMERGED + .04
    && cpu.s > SECOND_FALL && distance > 28 && !cpu.airborne && !cpu.jumpBuffer;
  if (allowBurst) {
    cpu.usedBurst = true;
    cpu.jumpBuffer = .12;
  }
  return {
    forward: cpu.backingUp ? -1 : 1,
    stroke,
    dive, allowBurst,
    sideways: MathUtils.clamp((target - cpu.x) * 0.75, -0.8, 0.8),
  };
}

// Interpolate crossings so two swimmers finishing in one physics step are
// ordered by their actual finish times, independent of iteration order.
function crossing(start, dt, before, after) {
  const part = after > before ? MathUtils.clamp((FINISH - before) / (after - before), 0, 1) : 1;
  return start + part * dt;
}

// The same interval is added to every swimmer's split. Keep sub-step
// timing even when several racers settle into the gravel in one frame.
export const SPAWN_DURATION = 6.4;
export const FIRST_ROE = 2.55;
export const LAST_ROE = 4.35;
function settle(fish, arrival) {
  fish.spawn = { arrival, age: 0, x: fish.x, y: fish.y, s: fish.s, submerged: fish.dive >= SUBMERGED };
  fish.speed = fish.vx = fish.dive = fish.jumpBuffer = 0;
}

function spawn(fish, now) {
  const start = fish.spawn;
  const t = MathUtils.clamp(now - start.arrival, 0, SPAWN_DURATION);
  start.age = t;
  const down = MathUtils.smoothstep(t, 0, 1.55);
  const away = MathUtils.smoothstep(t, LAST_ROE, SPAWN_DURATION);
  const lane = fish.plan?.lane ?? 0;
  fish.x = MathUtils.lerp(start.x, riverCenter(FINISH) + lane * REDD_SPACING, down) - 0.18 * away;
  fish.s = MathUtils.lerp(start.s, FINISH + 0.58, down) + 0.57 * away;
  fish.y = MathUtils.lerp(start.y, waterLevel(FINISH) - REDD_DEPTH + 0.245, down) + 0.12 * away;
  if (now + 1e-8 >= start.arrival + SPAWN_DURATION) fish.finishTime = start.arrival + SPAWN_DURATION;
}

function swimOpponent(cpu, race, dt, splash) {
  if (cpu.dead || cpu.finishTime != null) return;
  if (cpu.spawn) {
    spawn(cpu, race.time + dt);
    return;
  }
  const before = cpu.s;
  const airborne = cpu.airborne;
  const event = advancePlayer(cpu, steer(cpu, race), dt);
  if (event.splashed || event.breached || (!airborne && cpu.airborne && !cpu.breaching)) {
    splash?.(cpu.x, waterLevel(cpu.s), cpu.s, event.splashed ? 0.85 : 0.65);
  }
  if (event.complete) settle(cpu, crossing(race.time, dt, before, cpu.s));
}

export function positionInRace(race) {
  const { player, opponents } = race;
  // Use the podium's tie order once all of the player's time is recorded.
  if (player.finishTime != null) return finishOrder(race).indexOf(player) + 1;
  return (
    1 +
    opponents
      .filter((cpu) => !cpu.dead)
      .filter((cpu) =>
        cpu.spawn
          ? !player.spawn || cpu.spawn.arrival < player.spawn.arrival
          : cpu.s > player.s && !player.spawn,
      ).length
  );
}

function advanceSpawning(race, seconds, splash) {
  const { player, opponents } = race;
  const stop = player.spawn.arrival + SPAWN_DURATION;
  const end = Math.min(stop, race.time + seconds);
  while (race.time < end) {
    const dt = Math.min(1 / 120, end - race.time);
    for (const cpu of opponents) swimOpponent(cpu, race, dt, splash);
    race.time += dt;
  }
  spawn(player, race.time);
  if (player.finishTime != null) {
    race.phase = 'finished';
    race.time = player.finishTime;
  }
  return { elapsed: seconds, landed: false, complete: race.phase === 'finished' };
}

export function advanceRace(race, controls, seconds, splash) {
  const { player, opponents } = race;
  let waiting = 0;
  const idle = { elapsed: seconds, landed: false, complete: race.phase === 'finished' };
  if (race.phase === 'finished' || race.phase === 'dead') return idle;
  if (race.phase === 'spawning') return advanceSpawning(race, seconds, splash);
  if (race.phase === 'grid' && controls.forward > 0) race.phase = 'countdown';
  if (race.phase !== 'racing') {
    player.jumpBuffer = 0;
    if (race.phase === 'grid') return idle;
    waiting = Math.min(seconds, race.countdown);
    race.countdown -= waiting;
    if (race.countdown > 1e-8) return idle;
    race.phase = 'racing';
    // Only the fraction of this frame after the signal counts toward the race.
    race.countdown = 0;
    seconds -= waiting;
    if (seconds <= 1e-8) return idle;
  }
  const events = advanceFrame(player, controls, seconds, splash, (dt, before, complete) => {
    for (const cpu of opponents) swimOpponent(cpu, race, dt, splash);
    advanceHunt(race.bears, race.racers, dt, splash);
    if (player.s >= race.flights[0]?.trigger &&
        (!race.eagle || race.eagle.phase === 'away' || race.eagle.phase === 'leave')) {
      race.eagle = race.flights.shift();
    }
    if (!player.dead) advanceEagle(race.eagle, race, dt, splash);
    collectNearby(race);
    if (player.dead) race.phase = 'dead';
    if (complete) {
      settle(player, crossing(race.time, dt, before, player.s));
      race.phase = 'spawning';
    }
    race.time += dt;
  });
  if (events.complete) {
    const extra = advanceSpawning(race, Math.max(0, seconds - events.elapsed), splash);
    events.elapsed += extra.elapsed;
    events.complete = extra.complete;
  }
  events.elapsed += waiting;
  return events;
}

// Continue the same simulation without drawing frames or advancing the
// player's stopwatch. A stranded swimmer is DNF, never given a guessed time.
export function finishStandings(race) {
  if (race.phase !== 'finished') return [];
  const end = race.time;
  const dt = 1 / 120;
  const pending = () => race.opponents.some(f => !f.dead && f.finishTime == null);
  for (let step = 0; pending() && step < 240 / dt; step++) {
    for (const cpu of race.opponents) swimOpponent(cpu, race, dt);
    advanceHunt(race.bears, race.racers, dt);
    advanceEagle(race.eagle, race, dt);
    race.time += dt;
  }
  race.time = end;
  return finishOrder(race);
}

function finishOrder(race) {
  return [...race.racers].sort((a, b) => (a.finishTime ?? Infinity) - (b.finishTime ?? Infinity));
}

export function formatTime(t) {
  const hundredths = Math.floor(t * 100);
  const pair = (n) => String(n).padStart(2, '0');
  return (
    pair(Math.floor(hundredths / 6000)) +
    ':' +
    pair(Math.floor(hundredths / 100) % 60) +
    '.' +
    pair(hundredths % 100)
  );
}
