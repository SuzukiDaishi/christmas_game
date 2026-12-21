import { FALL, PICKUP_STOP, SECOND_FALL, THIRD_FALL, riverCenter, riverHalfWidth, START } from './route.js';

export const COLLECTION_KEY = 'ishikari.dishes.v1';
export const tiers = ['NORMAL', 'RARE', 'LEGENDARY'];
const slots = [START + 38, FALL + 74, FALL + 272, SECOND_FALL + 118, THIRD_FALL + 48];
export const MAX_PICKUPS = slots.length;
export const CARD_INTERVAL = 0.55;
export const revealDuration = count => count * CARD_INTERVAL + 3.5;
// The last beat is for the racer's platter, separate from the collectible dishes.
export const plateTime = (index, count) => index === count
  ? Math.max(1.1, .68 + count * .18)
  : .60 + index * .18;

// Registration only presents discoveries. Every pickup earns a place at dinner.
export function afterAwards(bag, added) {
  if (added.length) return 'unlocks';
  return bag.length ? 'dinner' : 'home';
}
const reach = 1.45;

export function loadCollection(menu, read = () => localStorage.getItem(COLLECTION_KEY)) {
  try {
    const saved = JSON.parse(read());
    if (Array.isArray(saved)) return new Set(menu.filter(d => saved.includes(d.id)).map(d => d.id));
  } catch { /* Storage is optional in private browsing. */ }
  return new Set();
}

export function drawDish(menu, known, random = Math.random) {
  const roll = random();
  const tier = roll < .05 ? 2 : roll < .30 ? 1 : 0;
  const pool = menu.filter(d => d.tier === tier);
  const fresh = pool.filter(d => !known.has(d.id));
  // Keep uniform odds while at least half are new. Otherwise split the
  // probability evenly between the two groups without changing tier odds.
  let choices = pool;
  if (fresh.length && fresh.length * 2 < pool.length) {
    choices = random() < .5 ? fresh : pool.filter(d => known.has(d.id));
  }
  return choices[Math.floor(random() * choices.length)];
}

export function placeDishes(race, menu, known, random = Math.random) {
  race.pickups = slots.filter(s => s > race.player.s).map(s => {
    // The town starting line is 9 m off the centre of the main channel.
    const lane = s < FALL ? race.startOffset : (random() - .5) * 5.6;
    return { s, x: riverCenter(s) + lane, dish: drawDish(menu, known, random), taken: false };
  });
  race.bag = [];
}

// Compare lanes, not world coordinates. Swimming straight follows the bends.
export function dishGuide({ player, pickups }) {
  const item = pickups.find(p => !p.taken && p.s > player.s && p.s <= player.s + 25);
  if (!item) return null;
  const taper = Math.min(1, riverHalfWidth(item.s) / riverHalfWidth(player.s));
  const offset = (item.x - riverCenter(item.s)) - taper * (player.x - riverCenter(player.s));
  return {
    distance: Math.ceil(item.s - player.s),
    direction: Math.abs(offset) < reach * .85 ? 0 : Math.sign(offset),
    tier: item.dish.tier,
  };
}

export function collectNearby(race) {
  const p = race.player;
  if (!race.pickups || p.dead || p.carried || p.thrown || p.dropping) return;
  for (const item of race.pickups) {
    if (item.taken || Math.abs(p.s - item.s) > 1.15 || Math.abs(p.x - item.x) > reach) continue;
    item.taken = true;
    p.foodStop = PICKUP_STOP;
    p.foodBoost = 0;
    race.bag.push(item.dish);
  }
}

export function bankDishes(race, known, save = ids => localStorage.setItem(COLLECTION_KEY, JSON.stringify(ids))) {
  const added = [];
  if (race.phase !== 'finished') return added;
  for (const dish of race.bag) {
    if (known.has(dish.id)) continue;
    known.add(dish.id);
    added.push(dish);
  }
  if (added.length) {
    try { save([...known]); }
    catch { race.storageError = true; }
  }
  return added;
}

