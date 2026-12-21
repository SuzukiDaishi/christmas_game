import { MathUtils } from 'three';
import { birdEffects, createCalls, playCall, playWingbeats } from './calls.js';
import { MAX_PICKUPS, plateTime, revealDuration } from './collection.js';
import { positionInRace } from './race.js';
import { SpatialMixer } from './spatial-audio.js';
import { CASCADES, FALLS, FALL_HALF_WIDTH, SECOND_FALL, THIRD_FALL, raceTimeScale, riverCenter, waterLevel } from './route.js';

const effects = [
  'river-left', 'river-right', 'bubbles', 'wake', 'cascade',
  'splash-a', 'splash-b', 'splash-c', 'bear',
  ...birdEffects,
];

// The MP3 wraps 125 ms of the opposite end onto each side of the 44-bar
// master. Loop inside that padding to keep codec silence out of the seam.
const loopStart = 0.125;
const raceMusic = { music: true, reverb: true, loopStart, loopEnd: loopStart + 44 * 4 * 60 / 134 };

const finishFiles = [
  ['piano', new URL('./headwaters.wav', import.meta.url)],
  ['awards', new URL('./riverlight.wav', import.meta.url)],
  ['offPodium', new URL('./undertow.wav', import.meta.url)],
];
const albumFile = n => ['album' + n, new URL(`./album/keepsakes-${n}.mp3`, import.meta.url)];

async function loadSounds(context, clips, files, concurrency = files.length) {
  async function load([name, url]) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(String(response.status));
      clips[name] = await context.decodeAudioData(await response.arrayBuffer());
    } catch (error) {
      // A single failed request should not silence the remaining cues.
      console.warn('音声を読み込めませんでした', name, error);
    }
  }
  const queue = files.values();
  await Promise.all(Array.from({ length: concurrency }, async () => {
    for (const file of queue) await load(file);
  }));
}

// Represent the wide falls by two independent streams across the lip.
// Small tributaries have a single emitter where they hit the river.
const streams = [
  ...FALLS.flatMap(s => [-1, 1].map(side => ({
    s, x: riverCenter(s) + side * FALL_HALF_WIDTH / 2, y: waterLevel(s - 1) + 0.5,
    ref: 7, range: 54, level: 1.85, rate: side === 1 ? 0.83 : 0.91,
  }))),
  ...CASCADES.map(c => ({
    ...c, y: waterLevel(c.s) + 0.35, ref: 3.5, range: 29,
    level: 0.88 + c.height * 0.052, rate: 1.05 + c.width * 0.08,
  })),
];

function distanceTo(point, camera) {
  const { x, y, z } = camera.position;
  return Math.hypot(point.x - x, point.y - y, point.s + z);
}

export class RiverAudio {
  constructor(context, clips, destination, { lite = false } = {}) {
    this.context = context;
    this.mixer = new SpatialMixer(context, destination);
    this.clips = clips ?? createCalls(context);
    this.deferMusic = lite && !clips;
    if (!clips) {
      const files = [['race', new URL('./lace-game-pulse-clean.mp3', import.meta.url)],
        ['death', new URL('./fathoms.mp3', import.meta.url)],
        ...effects.map(name => [name, new URL('sfx/' + name + '.wav', document.baseURI)])];
      if (!lite) files.push(...finishFiles, ...Array.from({ length: MAX_PICKUPS }, (_, i) => albumFile(i + 1)));
      this.ready = loadSounds(context, this.clips, files, lite ? 3 : files.length);
    }
    this.loops = new Map();
    this.pending = [];
    this.bears = new Set();
    this.muted = false;
    this.reset();
  }

  reset({ immediate = false } = {}) {
    this.mixer.clear(immediate);
    this.take = 0;
    this.pending.length = 0;
    this.loops.clear();
    this.bears.clear();
    this.bird = null;
    this.birdTime = 0;
    this.death = null;
    this.piano = null;
    this.awards = null;
    this.album = null;
    this.feast = null;
    this.platesScheduled = false;
    this.pickupCount = 0;
    this.wet = false;
  }

  // Pause the audio clock too, including the other birds in a delayed call.
  pause(paused) {
    if (this.paused === paused && (paused || this.context.state === 'running')) return;
    this.paused = paused;
    const change = paused ? this.context.suspend() : this.context.resume();
    change.catch(() => {});
  }

  // Buffer events until this frame's camera has taken its final position.
  splash(x, y, s, scale = 1) {
    this.pending.push({ x, y, s, scale });
  }

  playSplashes(camera) {
    let count = 0;
    for (const point of this.pending) {
      if (count >= 8) break;
      if (distanceTo(point, camera) >= 24) continue;
      const scale = point.scale;
      const i = this.take++ % 3;
      const sample = this.clips[['splash-a', 'splash-b', 'splash-c'][i]];
      this.mixer.play(sample, point, {
        ref: 3.2, range: 24,
        level: [1.06, 0.81, 0.92][i] * scale,
        rate: MathUtils.clamp(1.65 - scale * 0.48 + 0.07 * i, 0.84, 1.7),
      });
      count++;
    }
    this.pending.length = 0;
  }

  loop(key, name, point, level, options) {
    const clip = this.clips[name];
    if (!clip) return;
    let voice = this.loops.get(key);
    if (!voice) {
      if (!level) return;
      voice = this.mixer.play(clip, point, { ...options, loop: true, level });
      this.loops.set(key, voice);
    }
    voice.level = level;
  }

  stopLoop(key, options) {
    const voice = this.loops.get(key);
    if (!voice) return;
    this.mixer.stop(voice, options);
    this.loops.delete(key);
  }

  water(race, camera, wet) {
    const { player } = race;
    const shallow = MathUtils.smoothstep(player.s, THIRD_FALL + 6, THIRD_FALL + 62);
    // Diffuse water at the listener, with each side using a different take.
    const bed = 0.56 - shallow * 0.15;
    this.loop('left', 'river-left', null, bed, { pan: -0.68 });
    this.loop('right', 'river-right', null, bed, { pan: 0.68, rate: 0.967 });
    this.loop('deep', 'bubbles', null, 1.45 + player.speed * 0.045, { submerged: true });
    for (const [i, stream] of streams.entries()) {
      if (distanceTo(stream, camera) < stream.range) {
        this.loop(stream, 'cascade', stream, stream.level, {
          ref: stream.ref, range: stream.range, rate: stream.rate, width: 0.18, offset: (i * 1.79) % 6,
        });
      } else this.stopLoop(stream);
    }

    // The wake moves with the swimmer. Offsets keep adjacent racers from
    // summing identical phases when the entire field accelerates together.
    race.racers.forEach((fish, i) => {
      const range = 16;
      if (fish.dead || fish.spawn || distanceTo(fish, camera) >= range) {
        this.stopLoop(fish);
        return;
      }
      const swimming = !(fish.airborne || fish.carried);
      const power = swimming ? MathUtils.smoothstep(fish.speed, 0.3, 7.5) * (1 - fish.dive) : 0;
      const level = power * (fish === player ? 1.02 : 0.54);
      this.loop(fish, 'wake', fish, level, {
        ref: 2.4, range, rate: 1.05 + 0.053 * i, offset: i * 1.29,
      });
    });

    if (wet > 0.52 && !this.wet) {
      this.wet = true;
      if (player.dive > 0) this.splash(player.x, waterLevel(player.s), player.s, 0.72);
    } else if (wet < 0.28 && this.wet) {
      this.wet = false;
      if (!player.airborne && !player.spawn) this.splash(player.x, waterLevel(player.s), player.s, 0.5);
    }
  }

  predators(race, camera, time) {
    const bird = race.eagle;
    if (bird && bird.phase !== 'waiting' && bird.phase !== 'away') {
      if (this.bird !== bird) {
        if (bird.phase === 'dive') playCall(this.mixer, this.clips, bird);
      } else if (race.phase === 'racing' && distanceTo(bird, camera) < 20) {
        playWingbeats(this.mixer, this.clips, bird, this.birdTime, time);
      }
      this.bird = bird;
      this.birdTime = time;
    }
    for (const bear of race.bears) {
      if ((bear.phase === 'chase' || bear.phase === 'swipe') && !this.bears.has(bear)) {
        this.bears.add(bear);
        if (Math.abs(bear.s - race.player.s) < 32) {
          // Sample the bear's moving head, not the waterline of its ford.
          const head = {
            get x() { return bear.x; },
            get s() { return bear.s; },
            get y() { return waterLevel(bear.s) + 1.1; },
          };
          this.mixer.play(this.clips.bear, head, { level: 2.35, ref: 6, range: 32, rate: 0.94 });
        }
      }
      if (bear.phase !== 'chase' && bear.phase !== 'swipe') this.bears.delete(bear);
    }
  }

  // Use the award sequence to decode only the take the player earned.
  prepareAlbum(count) {
    if (this.deferMusic && count && !this.clips['album' + count])
      return loadSounds(this.context, this.clips, [albumFile(count)]);
  }

  prepareDinner() {
    const cues = [
      ['feast', new URL('./dinner/feast.mp3', import.meta.url)],
      ['setting', new URL('./dinner/setting.wav', import.meta.url)],
    ];
    return loadSounds(this.context, this.clips, cues.filter(([name]) => !this.clips[name]));
  }

  updateDinner(camera, count, age) {
    if (this.paused) return;
    if (!this.feast && this.clips.feast && age < this.clips.feast.duration) {
      this.feast = this.mixer.play(this.clips.feast, null, {
        bypassWater:true, level:.76, offset:age,
      });
    }
    if (!this.platesScheduled && this.clips.setting) {
      this.platesScheduled = true;
      for (let i = 0; i <= count; i++) {
        const platter = i === count;
        const delay = plateTime(i, count) - age;
        if (delay < 0) continue;
        this.mixer.play(this.clips.setting, null, {
          delay, bypassWater:true, rate:platter ? .76 : [1,.93,1.06,.97,1.03][i],
          level:platter ? .75 : .56,
        });
      }
    }
    this.mixer.update(camera, 0, this.muted ? 0 : 1);
  }

  // A separate take for each card count keeps the last phrase intact.
  updateUnlocks(camera, count, age) {
    if (this.paused) return;
    const clip = this.clips['album' + count];
    if (!this.album && clip && age < revealDuration(count)) {
      this.album = this.mixer.play(clip, null, {
        music: true, bypassWater: true, level: 0.42, offset: age,
      });
    }
    this.mixer.update(camera, 0, this.muted ? 0 : 1);
  }

  update(race, camera, wet, ceremonyAge = 0, animationTime = this.context.currentTime) {
    if (this.paused) return;
    if (this.deferMusic && race.player.s >= SECOND_FALL) {
      this.finishReady ??= loadSounds(this.context, this.clips, finishFiles, 1);
    }
    // Start the glide before adding the takeoff or landing splash.
    this.mixer.setTimeScale(raceTimeScale(race.player));
    this.water(race, camera, wet);
    this.predators(race, camera, animationTime);
    this.playSplashes(camera);
    if (race.bag?.length > this.pickupCount) {
      this.pickupCount = race.bag.length;
      // A short answer at the end of hit stop, with extra notes for rare dishes.
      const release = race.player.foodStop;
      const tier = race.bag.at(-1).tier;
      this.mixer.play(this.clips.pickup, null, { level: .23, pan: -.12 });
      for (let i = 0; i <= tier; i++) {
        this.mixer.play(this.clips.pickup, null, {
          delay: release + i * .052, rate: [1.5, 2, 3][i], pan: i === 1 ? -.25 : .18,
          level: .25 - i * .055,
        });
      }
    }
    const dead = race.phase === 'dead';
    if (race.phase === 'racing') this.loop('race', 'race', null, 0.36, raceMusic);
    else this.stopLoop('race', { ringOut: dead && !this.muted });
    // The toll follows the title, independently of the slow-motion impact.
    if (dead && !this.death && this.clips.death && ceremonyAge < this.clips.death.duration) {
      this.death = this.mixer.play(this.clips.death, null, {
        music: true, bypassWater: true, level: 0.49, offset: ceremonyAge,
      });
    }
    const spawning = race.phase === 'spawning';
    if (spawning && !this.piano && this.clips.piano) {
      // Follow the player's crossing time even if the frame or decode was late.
      this.piano = this.mixer.play(this.clips.piano, null, {
        music: true, bypassWater: true, level: 0.5, offset: race.player.spawn.age,
      });
    }
    // The opening strings overlap the piano tail. Keep both outside the water filter.
    const finished = race.phase === 'finished';
    if (finished && !this.awards) {
      const clip = positionInRace(race) <= 3 ? this.clips.awards : this.clips.offPodium;
      if (clip) {
        this.awards = this.mixer.play(clip, null, {
          music: true, bypassWater: true, level: 0.42, offset: ceremonyAge,
        });
      }
    }
    const effectsLevel = dead || finished ? 0.19 : spawning && this.piano ? 0.45 : 1;
    this.mixer.update(camera, wet, this.muted ? 0 : 1, effectsLevel);
  }
}
