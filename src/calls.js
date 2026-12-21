import { wingPhase } from './eagle.js';

// Keep the warning audible even if a recording is still loading or unavailable.
function voice(context, crow) {
  const duration = crow ? 0.42 : 0.94;
  const rate = context.sampleRate;
  const clip = context.createBuffer(1, Math.floor(rate * duration), rate);
  const samples = clip.getChannelData(0);
  let phase = 0;
  let air = 0;
  for (let i = 0; i < samples.length; i++) {
    const t = i / rate, u = t / duration;
    air += (Math.random() * 2 - 1 - air) * 0.32;
    const hz = crow
      ? 395 + 81 * Math.sin(u * 4.4) + 46 * air + 17 * Math.sin(270 * t)
      : 2310 - 1180 * u + 270 * Math.sin(u * 4.8) + 56 * Math.sin(75 * t) + 34 * air;
    phase += 2 * Math.PI * hz / rate;
    const envelope = Math.min(1, u * 11) * (1 - u) ** 0.77;
    const throat = crow
      ? (0.29 * Math.sin(phase) + 0.32 * Math.sin(2 * phase) + 0.17 * Math.sin(3 * phase) +
          0.13 * Math.sin(5 * phase) + 0.23 * air) * (0.78 + 0.22 * Math.sin(201 * t))
      : 0.44 * Math.sin(phase) + 0.13 * Math.sin(2 * phase) + 0.14 * air;
    samples[i] = envelope * throat;
  }
  return clip;
}

// A water drop with a quick pitch scoop and a short, glassy attack.
function droplet(context) {
  const rate = context.sampleRate;
  const clip = context.createBuffer(1, Math.round(rate * .42), rate);
  const data = clip.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    const t = i / rate;
    const phase = 2 * Math.PI * (831 * t - 2.5 * (1 - Math.exp(-95 * t)));
    const strike = .28 * Math.sin(2.01 * phase) + .13 * Math.sin(3.96 * phase);
    data[i] = Math.min(1, t * 550) * Math.exp(-14 * t)
      * (.66 * Math.sin(phase) + strike * Math.exp(-28 * t));
  }
  return clip;
}

export function createCalls(context) {
  return { raptor: voice(context, false), crow: voice(context, true), pickup: droplet(context) };
}

const caws = ['crow-a', 'crow-b', 'crow-c', 'crow-d'];
const heavy = ['wing-a', 'wing-b', 'wing-c'];
const light = ['flutter-a', 'flutter-b', 'flutter-c'];
export const birdEffects = ['eagle', 'hawk', ...caws, ...heavy, ...light];

// Give warning calls a longer audible range than local splashes. The
// delayed calls follow each wingman's actual flight even after scheduling.
export function playCall(mix, clips, bird) {
  const range = { ref: 16, range: 70 };
  if (bird.kind !== 'crow') {
    const take = clips[bird.kind];
    if (take) mix.play(take, bird, { ...range, level: 0.72 });
    else mix.play(clips.raptor, bird, { ...range, level: 0.34, rate: bird.kind === 'hawk' ? 1.08 : 0.86 });
    return;
  }
  [bird, ...bird.wingmen].forEach((actor, i) => {
    const take = clips[caws[i]];
    mix.play(take ?? clips.crow, actor, {
      ...range,
      level: take ? 0.68 : 0.34,
      rate: [0.88, 0.96, 0.88, 0.93][i],
      delay: [0, 0.54, 0.83, 1.16][i],
    });
  });
}

// Start at the top of the wing arc. Each recording builds to its strongest
// sound as the wing sweeps down. Skip missed beats on a slow frame.
function stroke(kind, index, time) {
  return Math.floor((wingPhase(kind, index, time) - Math.PI / 2) / (2 * Math.PI));
}

const wingMix = {
  eagle: { level: .63, rate: .84 },
  hawk: { level: .53, rate: 1 },
  crow: { level: .39, rate: 1 },
};

export function playWingbeats(mix, clips, bird, previous, time) {
  const flock = bird.kind === 'crow';
  const count = flock ? bird.wingmen.length + 1 : 1;
  const takes = flock ? light : heavy;
  const mixSettings = wingMix[bird.kind];
  // A diving raptor holds its wings out until it brakes above the water.
  let effort = 1;
  if (bird.phase === 'dive') effort = flock ? .72 : .14;
  if (bird.phase === 'locked') effort = flock ? .72 : .53;
  for (let i = 0; i < count; i++) {
    const beat = stroke(bird.kind, i, time);
    if (beat <= stroke(bird.kind, i, previous)) continue;
    const clip = clips[takes[(beat + i) % takes.length]];
    if (!clip) continue;
    const actor = i ? bird.wingmen[i - 1] : bird;
    mix.play(clip, actor, {
      ref: 5, range: 17, width: .18,
      level: (i ? .26 : mixSettings.level) * effort,
      rate: mixSettings.rate + i * .032,
    });
  }
}
