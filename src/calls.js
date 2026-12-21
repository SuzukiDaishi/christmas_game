// Generate short voiced calls once, after the first user gesture. A rough,
// low croak for the flock and a high, falling whistle for a solitary raptor.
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

// Give warning calls a longer audible range than local splashes. The
// delayed calls follow each wingman's actual flight even after scheduling.
export function playCall(mix, clips, bird) {
  const range = { ref: 16, range: 70 };
  if (bird.kind !== 'crow') {
    mix.play(clips.raptor, bird, { ...range, level: 0.34, rate: bird.kind === 'hawk' ? 1.08 : 0.86 });
    return;
  }
  [bird, ...bird.wingmen].forEach((actor, i) => {
    const take = clips[['crow-a', 'crow-b', 'crow-c', 'crow-a'][i]];
    mix.play(take ?? clips.crow, actor, {
      ...range,
      level: take ? 1.45 : 0.34,
      rate: [1, 0.9, 1.1, 0.83][i],
      delay: [0, 0.14, 0.45, 0.64][i],
    });
  });
}
