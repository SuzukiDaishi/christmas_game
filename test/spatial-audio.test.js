import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PerspectiveCamera } from 'three';
import { spatialParams, immersionParams } from '../src/spatial-audio.js';
import { RiverAudio } from '../src/river-audio.js';
import { MAX_PICKUPS, revealDuration } from '../src/collection.js';
import { createRace, SPAWN_DURATION } from '../src/race.js';
import { advanceFrame, FALL, riverCenter } from '../src/route.js';

test('distance follows an inverse law outside the near field and fades to silence', () => {
  const at = z => spatialParams({ x: 0, y: 0, z: -z });
  assert.equal(at(0).gain, 1);
  assert.equal(at(0).pan, 0);
  assert.equal(at(2).gain, 1);
  assert.equal(at(8).gain, 0.25);
  assert.ok(at(8).cutoff < at(2).cutoff);
  assert.ok(at(30).gain < 2 / 30);
  assert.equal(at(32).gain, 0);
  assert.equal(at(40).gain, 0);
});

test('panning is mirrored, softens overhead and filters the rear hemisphere', () => {
  const at = (x, y, z) => spatialParams({ x, y, z });
  const left = at(-3, 0, 0);
  const right = at(3, 0, 0);
  assert.equal(left.pan, -right.pan);
  assert.ok(right.pan > 0.9);
  assert.equal(right.gain, left.gain);
  assert.ok(at(3, 6, 0).pan < right.pan);
  assert.equal(at(0, 6, 0).pan, 0);
  const front = at(0, 0, -2);
  const rear = at(0, 0, 2);
  assert.equal(rear.gain, front.gain * 0.48);
  assert.ok(rear.cutoff < front.cutoff / 5);
  assert.equal(at(1, 0, -1).gain, front.gain);
});

test('submersion trades filtered surface sound for an independent bed of bubbles', () => {
  const dry = immersionParams(0);
  const middle = immersionParams(0.5);
  const wet = immersionParams(1);
  assert.equal(dry.underwater, 0);
  assert.ok(dry.cutoff > middle.cutoff && middle.cutoff > wet.cutoff);
  assert.ok(dry.surface > middle.surface && middle.surface > wet.surface);
  assert.equal(middle.underwater, 0.5);
  assert.equal(wet.underwater, 1);
  assert.ok(Math.abs(wet.cutoff - 720) < 0.01);
  assert.deepEqual(immersionParams(-1), dry);
  assert.deepEqual(immersionParams(2), wet);
});

// Capture Web Audio automation targets without a browser or an audio device.
function fakeContext() {
  const param = () => ({
    setValueAtTime(v) { this.value = v; },
    setTargetAtTime(v) { this.value = v; },
    exponentialRampToValueAtTime(target, end) {
      this.ramp = { from: this.value, target, end };
      this.value = target;
    },
    cancelScheduledValues() { this.ramp = null; },
  });
  const node = () => ({
    connect(next) { this.output = next; return next; },
    disconnect() { this.output = null; },
  });
  return {
    currentTime: 0, sampleRate: 48000, destination: node(),
    createBuffer(channels, frames, rate) {
      const data = Array.from({ length: channels }, () => new Float32Array(frames));
      return { duration: frames / rate, getChannelData: ch => data[ch] };
    },
    createConvolver: node,
    createGain: () => ({ ...node(), gain: param() }),
    createBiquadFilter: () => ({ ...node(), Q: param(), frequency: param() }),
    createStereoPanner: () => ({ ...node(), pan: param() }),
    createDynamicsCompressor: () => ({
      ...node(), threshold: param(), knee: param(), ratio: param(), attack: param(), release: param(),
    }),
    createBufferSource: () => ({
      ...node(), playbackRate: { ...param(), value: 1 },
      start(t, offset) { this.when = t; this.offset = offset; },
      stop(when) { this.stoppedAt = when; this.onended(); },
    }),
  };
}

test('dinner schedules each plate once, bypasses river filtering and stops on skip', () => {
  const context = fakeContext();
  const camera = new PerspectiveCamera();
  const clips = { feast:{duration:6.5}, setting:{duration:.28} };
  const audio = new RiverAudio(context, clips);
  for (const n of [0, 1, 2, 3, 4, 5]) {
    audio.updateDinner(camera,n,0);
    audio.updateDinner(camera,n,.2);
    const voices = [...audio.mixer.voices];
    assert.equal(voices.length, n+2);
    assert.ok(voices.every(v=>v.options.bypassWater));
    assert.equal(voices[0].source.buffer,clips.feast);
    assert.deepEqual(voices.slice(1,-1).map(v=>v.source.when),
      Array.from({length:n},(_,i)=>.60+.18*i));
    const platter = voices.at(-1);
    assert.equal(platter.source.buffer,clips.setting);
    assert.equal(platter.source.when,n === 0 ? .60 : Math.max(1.1,.68+.18*n));
    assert.ok(platter.options.rate < .9);
    audio.muted = true;
    audio.updateDinner(camera,n,.7);
    assert.equal(audio.mixer.master.gain.value,0);
    audio.reset({immediate:true});
    assert.equal(audio.mixer.voices.size,0);
  }
  audio.updateDinner(camera,5,2);
  assert.equal(audio.mixer.voices.size,1);
  assert.equal(audio.feast.source.offset,2);
});

test('mobile defers ending music and decodes only the earned album cue', async t => {
  const requests = [];
  const context = fakeContext();
  context.decodeAudioData = async () => ({ duration: 10 });
  const original = globalThis.document;
  globalThis.document = { baseURI: 'https://example.test/game/' };
  t.after(() => {
    if (original === undefined) delete globalThis.document;
    else globalThis.document = original;
  });
  t.mock.method(globalThis, 'fetch', async url => {
    requests.push(url.pathname.split('/').at(-1));
    return new Response('clip');
  });
  const audio = new RiverAudio(context, undefined, undefined, { lite: true });
  assert.equal(requests.length, 3);
  await audio.ready;
  assert.equal(requests[0], 'lace-game-pulse-clean.mp3');
  assert.ok(requests.includes('fathoms.mp3'));
  assert.ok(requests.includes('splash-a.wav'));
  for (const name of ['hawk', 'eagle', 'crow-a', 'crow-b', 'crow-c', 'crow-d',
    'flutter-a', 'flutter-b', 'flutter-c', 'wing-a', 'wing-b', 'wing-c']) {
    assert.ok(requests.includes(name + '.wav'), name);
    const wav = readFileSync(new URL(`../public/sfx/${name}.wav`, import.meta.url));
    assert.equal(wav.readUInt16LE(22), 1, name);
  }
  assert.ok(!requests.some(file => /headwaters|riverlight|undertow|keepsakes/.test(file)));
  const beforeFinish = requests.length;
  const race = createRace();
  const camera = new PerspectiveCamera();
  audio.update(race, camera, 0);
  assert.equal(audio.finishReady, undefined);
  race.player.s = 850;
  audio.update(race, camera, 0);
  await audio.finishReady;
  assert.deepEqual(requests.slice(beforeFinish), ['headwaters.wav', 'riverlight.wav', 'undertow.wav']);
  const beforeAlbum = requests.length;
  await audio.prepareAlbum(2);
  await audio.prepareAlbum(2);
  await audio.prepareAlbum(0);
  assert.deepEqual(requests.slice(beforeAlbum), ['keepsakes-2.mp3']);
});

test('race music shares the river low-pass without slowing or restarting on a dive', () => {
  const camera = new PerspectiveCamera();
  const race = createRace([], null);
  const audio = new RiverAudio(fakeContext(), { race: {}, 'river-left': {} });
  const tick = depth => audio.update(race, camera, depth);
  race.phase = 'countdown';
  tick(0);
  assert.ok(!audio.loops.has('race'));
  race.phase = 'racing';
  tick(0);
  const music = audio.loops.get('race');
  const river = audio.loops.get('left');
  assert.equal(music.source.buffer, audio.clips.race);
  assert.equal(music.source.loop, true);
  assert.equal(music.source.offset, 0.125);
  assert.equal(music.source.loopStart, music.source.offset);
  assert.equal(music.source.loopEnd - music.source.loopStart, 3782687 / 48000);
  assert.equal(music.panner.output, river.panner.output);
  assert.equal(music.panner.output, audio.mixer.surface);
  for (const depth of [0.5, 1, 0]) {
    tick(depth);
    assert.equal(music.panner.output.frequency.value, immersionParams(depth).cutoff);
    assert.equal(audio.mixer.surfaceGain.gain.value, immersionParams(depth).surface);
  }
  race.player.airborne = race.player.attemptingFall = true;
  tick(0);
  assert.equal(river.source.playbackRate.value, 0.34);
  assert.equal(music.source.playbackRate.value, 1);
  assert.equal(audio.loops.get('race'), music);
  assert.equal(audio.mixer.voices.size, 2);
});

test('late race music stops on death, reset and the handoff to the clear piano', () => {
  const race = createRace([], null);
  const camera = new PerspectiveCamera();
  const audio = new RiverAudio(fakeContext(), { piano: {} });
  const tick = () => audio.update(race, camera, 1);
  race.phase = 'racing';
  tick();
  assert.equal(audio.mixer.voices.size, 0);
  audio.clips.race = {};
  tick();
  assert.equal(audio.mixer.voices.size, 1);
  race.phase = 'dead';
  tick();
  assert.equal(audio.mixer.voices.size, 0);
  audio.reset();
  race.phase = 'racing';
  tick();
  const music = audio.loops.get('race');
  audio.muted = true;
  tick();
  assert.equal(audio.mixer.master.gain.value, 0);
  audio.muted = false;
  tick();
  assert.equal(audio.loops.get('race'), music);
  audio.reset({ immediate: true });
  assert.equal(audio.mixer.voices.size, 0);
  tick();
  assert.notEqual(audio.loops.get('race'), music);
  race.phase = 'spawning';
  race.player.spawn = { age: 0 };
  tick();
  assert.deepEqual([...audio.mixer.voices], [audio.piano]);
  assert.equal(audio.piano.panner.output, audio.mixer.master);
  assert.ok(!audio.piano.reverb && !audio.mixer.tail);
});

test('pickup chimes once per dish, answers on release and shares the water filter', () => {
  const audio = new RiverAudio(fakeContext(), { pickup: {}, race: {} });
  const camera = new PerspectiveCamera();
  const race = createRace([], null);
  race.phase = 'racing';
  race.bag = [{ tier: 2 }];
  race.player.foodStop = .075;
  const tick = () => audio.update(race, camera, 1);
  tick();
  tick();
  const chimes = [...audio.mixer.voices].filter(v => v.source.buffer === audio.clips.pickup);
  assert.equal(chimes.length, 4);
  assert.equal(chimes[0].source.when, 0);
  assert.equal(chimes[1].source.when, .075);
  assert.ok(chimes.every(v => v.panner.output === audio.mixer.surface));
  assert.equal(audio.loops.get('race').source.playbackRate.value, 1);
  audio.reset({ immediate: true });
  race.bag = [{ tier: 0 }];
  tick();
  assert.equal(audio.mixer.voices.size, 3);
});

test('the death toll joins the title once, ignores submersion and clears on retry', () => {
  const race = createRace([], null);
  const camera = new PerspectiveCamera();
  const audio = new RiverAudio(fakeContext(), { awards: {}, offPodium: {} });
  race.phase = 'dead';
  audio.update(race, camera, 1, 0);
  assert.equal(audio.death, null);
  audio.clips.death = { duration: 8.5 };
  audio.update(race, camera, 1, 0.25);
  const toll = audio.death;
  assert.equal(toll.source.buffer, audio.clips.death);
  assert.equal(toll.source.offset, 0.25);
  assert.equal(toll.source.loop, false);
  assert.equal(toll.panner.output, audio.mixer.master);
  audio.muted = true;
  audio.update(race, camera, 0, 2);
  assert.equal(audio.mixer.master.gain.value, 0);
  assert.deepEqual([...audio.mixer.voices], [toll]);
  audio.reset();
  assert.equal(audio.death, null);
  assert.equal(audio.mixer.voices.size, 0);
  audio.update(race, camera, 0, 9);
  assert.equal(audio.death, null);
  audio.update(race, camera, 0, 0);
  assert.notEqual(audio.death, toll);
  audio.reset({ immediate: true });
  assert.equal(audio.mixer.voices.size, 0);
});

test('death releases only the race track into a three-second hall and quiets the river', () => {
  const audio = new RiverAudio(fakeContext(), { race: {}, 'river-left': {} });
  const camera = new PerspectiveCamera();
  const race = createRace([], null);
  race.phase = 'racing';
  audio.update(race, camera, 0);
  const music = audio.loops.get('race');
  const river = audio.loops.get('left');
  assert.ok(!river.reverb);
  assert.equal(audio.mixer.impulse.duration, 3);
  const { level } = music.reverb;
  assert.equal(level.gain.value, 0);
  assert.equal(level.output, audio.mixer.master);
  audio.context.currentTime = 4;
  race.phase = 'dead';
  audio.update(race, camera, 0);
  assert.equal(music.source.stoppedAt, 4.08);
  assert.ok(!audio.loops.has('race'));
  assert.ok(level.gain.value > 0);
  assert.equal(audio.mixer.master.gain.value, 1);
  assert.equal(audio.mixer.surfaceGain.gain.value, 0.19);
  assert.ok(audio.mixer.voices.has(river));
  audio.muted = true;
  audio.update(race, camera, 0);
  assert.equal(audio.mixer.master.gain.value, 0);
  audio.reset();
  assert.equal(level.gain.value, 0);
  assert.ok(!audio.mixer.tail);
});

test('an underwater tail keeps its tone on surfacing and cannot leak into the next run', () => {
  const audio = new RiverAudio(fakeContext(), { race: {} });
  const camera = new PerspectiveCamera();
  const race = createRace([], null);
  race.phase = 'racing';
  audio.update(race, camera, 1);
  const { tone, level } = audio.loops.get('race').reverb;
  race.phase = 'dead';
  audio.update(race, camera, 1);
  audio.update(race, camera, 0);
  assert.equal(tone.frequency.value, immersionParams(1).cutoff);
  assert.ok(level.gain.value > 0 && level.gain.value < 1);
  audio.reset({ immediate: true });
  assert.equal(level.output, null);
  race.phase = 'racing';
  audio.update(race, camera, 0);
  const next = audio.loops.get('race').reverb;
  assert.notEqual(next.level, level);
  audio.muted = true;
  race.phase = 'dead';
  audio.update(race, camera, 0);
  assert.equal(next.level.gain.value, 0);
});

test('the stereo piano rings into the awards and fades out', () => {
  const wav = readFileSync(new URL('../src/headwaters.wav', import.meta.url));
  assert.equal(wav.toString('ascii', 0, 4), 'RIFF');
  assert.equal(wav.readUInt16LE(22), 2);
  const bytesPerSecond = wav.readUInt32LE(28);
  const data = wav.indexOf('data');
  assert.ok(data > 0);
  const duration = wav.readUInt32LE(data + 4) / bytesPerSecond;
  assert.equal(duration, SPAWN_DURATION + 2);
  const peakAt = seconds => {
    const start = data + 8 + Math.round(seconds * bytesPerSecond);
    let peak = 0;
    for (let i = start; i < start + bytesPerSecond / 10; i += 2) {
      peak = Math.max(peak, Math.abs(wav.readInt16LE(i)));
    }
    return peak;
  };
  assert.ok(peakAt(SPAWN_DURATION + 0.5) > 100);
  assert.ok(peakAt(duration - 0.1) < 10);
});

test('both awards cues fit the 8.5-second podium shot', () => {
  for (const name of ['riverlight', 'undertow']) {
    const wav = readFileSync(new URL(`../src/${name}.wav`, import.meta.url));
    const data = wav.indexOf('data');
    assert.ok(data > 0);
    assert.equal(wav.readUInt32LE(data + 4) / wav.readUInt32LE(28), 8.5);
  }
});

test('only fourth and fifth place hear the alternate awards cue', () => {
  const camera = new PerspectiveCamera();
  const clips = { awards: {}, offPodium: {} };
  const audio = new RiverAudio(fakeContext(), clips);
  for (const rank of [1, 2, 3, 4, 5]) {
    const race = createRace([], null);
    race.phase = 'finished';
    race.player.finishTime = 10;
    race.opponents.forEach((cpu, i) => {
      cpu.finishTime = i < rank - 1 ? 6 + i : 11 + i;
    });
    audio.update(race, camera, 0);
    audio.update(race, camera, 0, 0.2);
    assert.equal(audio.awards.source.buffer, rank <= 3 ? clips.awards : clips.offPodium);
    assert.equal(audio.mixer.voices.size, 1);
    audio.reset({ immediate: true });
  }
});

test('a tie at the podium cutoff follows the displayed order even if the cue loads late', () => {
  const camera = new PerspectiveCamera();
  const race = createRace([], null);
  race.phase = 'finished';
  race.player.finishTime = 10;
  race.opponents[0].finishTime = 8;
  race.opponents[1].finishTime = 9;
  race.opponents[2].finishTime = 10;
  race.opponents[3].dead = true;
  const audio = new RiverAudio(fakeContext(), { awards: {} });
  audio.update(race, camera, 0);
  assert.equal(audio.awards, null);
  audio.clips.offPodium = {};
  audio.update(race, camera, 0, 0.3);
  assert.equal(audio.awards.source.buffer, audio.clips.offPodium);
  assert.equal(audio.awards.source.offset, 0.3);
});

test('the podium overlaps the piano once, honors mute and clears on skip', () => {
  const camera = new PerspectiveCamera();
  const race = createRace([], null);
  const audio = new RiverAudio(fakeContext(), { piano: {}, awards: {} });
  race.phase = 'spawning';
  race.player.spawn = { age: 0 };
  audio.update(race, camera, 1);
  assert.equal(audio.awards, null);
  race.phase = 'finished';
  audio.update(race, camera, 1, 0);
  const fanfare = audio.awards;
  assert.deepEqual([...audio.mixer.voices], [audio.piano, fanfare]);
  assert.equal(fanfare.source.buffer, audio.clips.awards);
  assert.equal(fanfare.source.loop, false);
  assert.equal(fanfare.panner.output, audio.mixer.master);
  audio.muted = true;
  audio.update(race, camera, 0, 0.5);
  assert.equal(audio.mixer.master.gain.value, 0);
  audio.muted = false;
  audio.update(race, camera, 0, 1);
  assert.equal(audio.awards, fanfare);
  audio.reset({ immediate: true });
  assert.equal(audio.mixer.voices.size, 0);
  assert.equal(fanfare.panner.output, null);
  assert.equal(audio.awards, null);
});

test('a late awards clip joins at the camera time and never repeats', () => {
  const camera = new PerspectiveCamera();
  const race = createRace([], null);
  const audio = new RiverAudio(fakeContext(), {});
  race.phase = 'finished';
  audio.update(race, camera, 0, 0);
  assert.equal(audio.mixer.voices.size, 0);
  audio.clips.awards = {};
  audio.update(race, camera, 0, 0.27);
  assert.equal(audio.awards.source.offset, 0.27);
  audio.awards.source.onended();
  audio.update(race, camera, 0, 8.5);
  assert.equal(audio.mixer.voices.size, 0);
});

test('the collection reveal selects one full phrase per new dish count', () => {
  const camera = new PerspectiveCamera();
  const clips = {};
  for (let n = 1; n <= MAX_PICKUPS; n++) {
    const buffer = readFileSync(new URL(`../src/album/keepsakes-${n}.mp3`, import.meta.url));
    assert.ok(buffer.length > 0);
    clips['album' + n] = buffer;
  }
  const audio = new RiverAudio(fakeContext(), clips);
  audio.updateUnlocks(camera, 0, 0);
  assert.equal(audio.mixer.voices.size, 0);
  for (let n = 1; n <= MAX_PICKUPS; n++) {
    audio.updateUnlocks(camera, n, 0);
    const cue = audio.album;
    assert.equal(cue.source.buffer, clips['album' + n]);
    assert.equal(cue.source.loop, false);
    assert.equal(cue.source.offset, 0);
    assert.equal(cue.panner.output, audio.mixer.master);
    audio.muted = true;
    audio.updateUnlocks(camera, n, 0.1);
    assert.equal(audio.mixer.master.gain.value, 0);
    audio.muted = false;
    audio.updateUnlocks(camera, n, 0.2);
    assert.deepEqual([...audio.mixer.voices], [cue]);
    audio.reset({ immediate: true });
    assert.equal(cue.panner.output, null);
    assert.equal(audio.album, null);
  }
});

test('late reveal audio catches up and stays silent after the last card even on save failure', () => {
  const camera = new PerspectiveCamera();
  const audio = new RiverAudio(fakeContext(), {});
  audio.updateUnlocks(camera, 2, 0);
  assert.equal(audio.album, null);
  audio.clips.album2 = {};
  audio.updateUnlocks(camera, 2, 0.7);
  assert.equal(audio.album.source.offset, 0.7);
  audio.album.source.onended();
  audio.updateUnlocks(camera, 2, revealDuration(2) + 1);
  assert.equal(audio.mixer.voices.size, 0);
  audio.reset();
  audio.updateUnlocks(camera, 2, revealDuration(2));
  assert.equal(audio.album, null);
});

test('only the player cues the piano, once per race at the elapsed scene time', () => {
  const camera = new PerspectiveCamera();
  const race = createRace([], null);
  const audio = new RiverAudio(fakeContext(), { piano: {} });
  const tick = () => audio.update(race, camera, 1);
  race.phase = 'racing';
  race.opponents[0].spawn = { age: 1 };
  tick();
  assert.equal(audio.mixer.voices.size, 0);

  race.phase = 'spawning';
  race.player.spawn = { age: 0.013 };
  tick();
  const [piano] = audio.mixer.voices;
  assert.equal(piano.source.buffer, audio.clips.piano);
  assert.equal(piano.source.loop, false);
  assert.equal(piano.source.offset, 0.013);
  assert.ok(audio.mixer.underwater.gain.value < 1);
  audio.muted = true;
  tick();
  assert.equal(audio.mixer.master.gain.value, 0);
  audio.muted = false;
  tick();
  assert.equal(audio.mixer.voices.size, 1);
  assert.ok(audio.mixer.voices.has(piano));

  race.phase = 'finished';
  tick();
  assert.ok(audio.mixer.voices.has(piano));
  assert.equal(audio.mixer.master.gain.value, 1);
  assert.equal(audio.mixer.underwater.gain.value, 0.19);
  audio.muted = true;
  tick();
  assert.equal(audio.mixer.master.gain.value, 0);

  audio.reset({ immediate: true });
  assert.equal(audio.mixer.voices.size, 0);
  audio.muted = false;
  race.phase = 'spawning';
  tick();
  const [next] = audio.mixer.voices;
  assert.notEqual(next, piano);
  next.source.onended();
  tick();
  assert.equal(audio.mixer.voices.size, 0);
  race.phase = 'finished';
  tick();
  assert.equal(audio.mixer.voices.size, 0);
});

test('waterfall loops and splashes glide together on takeoff and landing', () => {
  const camera = new PerspectiveCamera();
  const race = createRace([], null);
  const p = race.player;
  Object.assign(p, { x: riverCenter(FALL - 4), s: FALL - 4, speed: 7.6 });
  camera.position.set(p.x, 1, -p.s);
  const clips = { cascade: {}, 'splash-a': {}, 'splash-b': {} };
  const audio = new RiverAudio(fakeContext(), clips);
  const tick = () => {
    audio.context.currentTime += 1 / 60;
    const event = advanceFrame(p, { forward: 1, sideways: 0, boost: true }, 1 / 60, audio.splash.bind(audio));
    audio.update(race, camera, 0);
    return event;
  };
  tick();
  const [water] = audio.mixer.voices;
  const rate = v => v.source.playbackRate.value;
  const original = rate(water);
  p.jumpBuffer = 0.12;
  tick();
  const takeoff = [...audio.mixer.voices].find(v => v.source.buffer === clips['splash-a']);
  const down = water.source.playbackRate.ramp;
  assert.equal(down.from, original);
  assert.equal(down.end, audio.context.currentTime + 0.78);
  assert.equal(takeoff.source.playbackRate.ramp.from, takeoff.options.rate);
  assert.equal(takeoff.source.playbackRate.ramp.end, down.end);
  assert.equal(rate(takeoff), takeoff.options.rate * 0.34);
  assert.equal(rate(water), original * 0.34);
  assert.ok(Math.abs(tick().elapsed * 60 - 0.34) < 1e-9);
  for (let i = 0; i < 240 && p.airborne; i++) tick();
  assert.ok(!p.airborne && p.s > FALL);
  const landing = [...audio.mixer.voices].find(v => v.source.buffer === clips['splash-b']);
  const up = water.source.playbackRate.ramp;
  assert.equal(up.from, original * 0.34);
  assert.equal(up.end, audio.context.currentTime + 0.58);
  assert.equal(landing.source.playbackRate.ramp.from, landing.options.rate * 0.34);
  assert.equal(landing.source.playbackRate.ramp.end, up.end);
  assert.equal(rate(landing), landing.options.rate);
  assert.ok(audio.mixer.voices.has(water));
  assert.equal(rate(water), original);
  assert.equal(rate(takeoff), takeoff.options.rate);
});

test('a new sound joins mid-glide and a quick reversal continues from the current pitch', () => {
  const context = fakeContext();
  const { mixer } = new RiverAudio(context, {});
  const water = mixer.play({}, null);
  mixer.setTimeScale(0.34);
  const end = water.source.playbackRate.ramp.end;
  context.currentTime = end / 2;
  const spray = mixer.play({}, null, { rate: 1.3 });
  const midway = 1.3 * Math.sqrt(0.34);
  assert.equal(spray.source.playbackRate.ramp.from, midway);
  assert.equal(spray.source.playbackRate.ramp.end, end);
  mixer.setTimeScale(1);
  assert.equal(spray.source.playbackRate.ramp.from, midway);
  assert.equal(spray.source.playbackRate.ramp.target, 1.3);
  assert.equal(mixer.scaleAt(context.currentTime + 1), 1);
});

test('only a player waterfall attempt slows effects and restart clears the slowdown', () => {
  const race = createRace([], null);
  const camera = new PerspectiveCamera();
  const audio = new RiverAudio(fakeContext(), { 'river-left': {}, bubbles: {} });
  race.player.airborne = true;
  race.opponents[0].attemptingFall = true;
  audio.update(race, camera, 0);
  assert.equal(audio.loops.get('left').source.playbackRate.value, 1);
  race.player.attemptingFall = true;
  audio.update(race, camera, 0);
  assert.equal(audio.loops.get('deep').source.playbackRate.value, 0.34);
  audio.reset();
  audio.update(createRace([], null), camera, 0);
  assert.equal(audio.loops.get('left').source.playbackRate.value, 1);
});

test('each raptor uses its own warning and beats only when a nearby wing starts down', () => {
  const camera = new PerspectiveCamera();
  const clips = { hawk: {}, eagle: {}, raptor: {}, 'wing-a': {}, 'wing-b': {}, 'wing-c': {} };
  for (const [kind, speed] of [['hawk', 18.4], ['eagle', 13.1]]) {
    const bird = { kind, phase: 'dive', x: 1, s: 4, y: 2 };
    const race = createRace([], bird);
    race.phase = 'racing';
    const audio = new RiverAudio(fakeContext(), clips);
    const tick = cycles => audio.update(race, camera, 0, 0, cycles * Math.PI * 2 / speed);
    tick(0);
    tick(.24);
    const [call] = audio.mixer.voices;
    assert.equal(call.source.buffer, clips[kind]);
    assert.equal(audio.mixer.voices.size, 1);
    tick(.26);
    tick(.26);
    assert.equal(audio.mixer.voices.size, 2);
    bird.phase = 'carry';
    tick(1.26);
    const [, glide, lift] = audio.mixer.voices;
    assert.equal(glide.source.buffer, clips['wing-a']);
    assert.equal(lift.source.buffer, clips['wing-b']);
    assert.equal(lift.point, bird);
    assert.ok(lift.level > glide.level);
    bird.s = 42;
    tick(2.26);
    bird.phase = 'away';
    bird.s = 4;
    tick(3.26);
    assert.equal(audio.mixer.voices.size, 3);
    audio.reset();
    assert.equal(audio.mixer.voices.size, 0);
  }
});

test('four crows call in order and their offset wings use the lighter recordings', () => {
  const camera = new PerspectiveCamera();
  const wingmen = [-2, 1, 3].map(x => ({ x, s: 5, y: 2 }));
  const bird = { kind: 'crow', phase: 'dive', x: 0, s: 4, y: 2, wingmen };
  const race = createRace([], bird);
  race.phase = 'racing';
  const clips = { 'crow-a': {}, 'crow-b': {}, 'crow-c': {}, 'crow-d': {}, 'flutter-a': {} };
  const audio = new RiverAudio(fakeContext(), clips);
  audio.update(race, camera, 0, 0, 0);
  const calls = [...audio.mixer.voices];
  assert.equal(calls.length, 4);
  calls.forEach((call, i) => {
    assert.equal(call.source.buffer, clips['crow-' + 'abcd'[i]]);
    assert.equal(call.point, [bird, ...wingmen][i]);
    if (i) assert.ok(call.source.when > calls[i - 1].source.when);
  });
  audio.update(race, camera, 0, 0, .07);
  const flap = [...audio.mixer.voices].at(-1);
  assert.equal(flap.source.buffer, clips['flutter-a']);
  assert.equal(flap.point, bird);
});

test('a moving flock is cued once per bird, turns with the camera, and stops on restart', () => {
  const camera = new PerspectiveCamera();
  const race = createRace([], null);
  const wing = { x: 3, s: 4, y: 0 };
  race.eagle = { kind: 'crow', phase: 'dive', x: -3, s: 4, y: 0, wingmen: [wing] };
  const audio = new RiverAudio(fakeContext(), { crow: {} });
  const tick = () => audio.update(race, camera, 0);
  tick();
  const [first, second] = audio.mixer.voices;
  assert.ok(first.panner.pan.value < 0 && second.panner.pan.value > 0);
  assert.ok(second.source.when > first.source.when);
  const gain = second.volume.gain.value;
  wing.x = -3;
  tick();
  assert.ok(second.panner.pan.value < 0);
  camera.rotation.y = Math.PI;
  tick();
  assert.ok(second.panner.pan.value > 0);
  assert.ok(second.volume.gain.value < gain);
  assert.equal(audio.mixer.voices.size, 2);
  audio.reset();
  assert.equal(audio.mixer.voices.size, 0);
});

test('falls enter and leave audible range and splash positions stay fixed', () => {
  const camera = new PerspectiveCamera();
  const race = createRace([], null);
  const audio = new RiverAudio(fakeContext(), { cascade: {}, 'splash-a': {} });
  camera.position.set(riverCenter(FALL), 0.5, -FALL + 5);
  audio.splash(camera.position.x + 1, 0, FALL);
  audio.splash(camera.position.x, 0, FALL + 50);
  audio.update(race, camera, 0);
  assert.equal(audio.loops.size, 2);
  const [left, right, splash] = audio.mixer.voices;
  assert.equal(audio.mixer.voices.size, 3);
  assert.ok(left.panner.pan.value < 0 && right.panner.pan.value > 0);
  assert.ok(splash.panner.pan.value > 0);
  camera.position.x += 2;
  audio.update(race, camera, 0);
  assert.ok(splash.panner.pan.value < 0);
  camera.position.z = -FALL - 60;
  audio.update(race, camera, 1);
  assert.equal(audio.loops.size, 0);
  assert.equal(splash.volume.gain.value, 0);
  assert.equal(audio.mixer.underwater.gain.value, 1);
  audio.muted = true;
  audio.update(race, camera, 0);
  assert.equal(audio.mixer.master.gain.value, 0);
});

test('wakes follow nearby swimmers and a new grid has no leftover dive or predator sounds', () => {
  const camera = new PerspectiveCamera();
  const bear = { x: 3, s: 6, phase: 'chase' };
  const race = createRace([bear], null);
  const rival = race.opponents[1];
  const audio = new RiverAudio(fakeContext(), { wake: {}, bear: {} });
  audio.update(race, camera, 0);
  assert.equal(audio.loops.size, 0);
  Object.assign(rival, { speed: 7, x: -2, s: 3 });
  bear.phase = 'swipe';
  audio.update(race, camera, 0);
  assert.equal(audio.mixer.voices.size, 2);
  assert.ok(audio.loops.get(rival).panner.pan.value < 0);
  rival.s = 17;
  audio.update(race, camera, 1);
  assert.equal(audio.loops.size, 0);
  audio.reset({ immediate: true });
  audio.update(createRace([], null), camera, 0);
  assert.equal(audio.mixer.voices.size, 0);
  assert.equal(audio.mixer.underwater.gain.value, 0);
  assert.equal(audio.mixer.surface.frequency.value, 19500);
});
