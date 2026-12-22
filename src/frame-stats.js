import { FALL, SECOND_FALL, THIRD_FALL } from './route.js';

// Classify the frame just drawn, before the next simulation step mutates it.
export function frameEvent({ player, eagle, opponents }, afterJump, underwater) {
  const area = player.s < FALL ? 'bridge' : player.s < SECOND_FALL ? 'rural'
    : player.s < THIRD_FALL ? 'forest' : 'source';
  let action = 'swim';
  if (player.attemptingFall) action = 'jump';
  else if (afterJump > 0) action = 'landing';
  else if (player.foodStop || player.foodBoost) action = 'pickup';
  else if (opponents.some(f => f.dead && f.deathAge < .3)) action = 'impact';
  else if (eagle && eagle.phase !== 'waiting' && eagle.phase !== 'away')
    action = eagle.kind + (player.carried ? '/grab' : underwater ? '/dive' : '');
  else if (underwater) action = 'dive';
  return area + ' ' + action;
}

// Opt in with ?stats=1. Keep the last event visible long enough to read
// a short landing or hit stop, even if it falls between display updates.
export function createFrameStats(display) {
  const output = document.createElement('div');
  output.style.cssText = 'position:fixed;top:0;left:0;z-index:99;pointer-events:none;background:#001b;color:white;font:11px monospace;white-space:pre-line';
  document.body.append(output);
  let elapsed = 0, previous = '', lastEvent = '', worst = 0, stalls = 0;
  const samples = [];
  return (ms, race, afterJump, underwater) => {
    if (!ms) {
      if (output.textContent) output.textContent = '';
      elapsed = samples.length = worst = stalls = 0;
      previous = lastEvent = '';
      return;
    }
    const event = frameEvent(race, afterJump, underwater);
    if (event !== previous) {
      if (previous && !previous.endsWith(' swim'))
        lastEvent = previous + ' max ' + Math.round(worst) + ' ms / >50 ms ' + stalls;
      previous = event;
      worst = stalls = 0;
    }
    worst = Math.max(worst, ms);
    if (ms > 50) stalls++;
    samples.push(ms);
    elapsed += ms;
    if (elapsed < 1000) return;
    const fps = Math.round(samples.length * 1000 / elapsed);
    samples.sort((a, b) => a - b);
    const p95 = Math.round(samples[Math.ceil(samples.length * .95) - 1]);
    output.textContent = display() + ' ' + fps + ' fps / p95 ' + p95 + ' / max ' + Math.round(samples.at(-1))
      + ' ms\n' + event + ' max ' + Math.round(worst) + ' ms / >50 ms ' + stalls + '\n' + lastEvent;
    elapsed = samples.length = 0;
  };
}
