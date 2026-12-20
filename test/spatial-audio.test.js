import test from 'node:test';
import assert from 'node:assert/strict';
import { PerspectiveCamera } from 'three';
import { spatialParams, immersionParams } from '../src/spatial-audio.js';
import { RiverAudio } from '../src/river-audio.js';
import { createRace } from '../src/race.js';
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
  const node = () => ({ connect(next) { return next; }, disconnect() {} });
  return {
    currentTime: 0, sampleRate: 48000, destination: node(),
    createGain: () => ({ ...node(), gain: param() }),
    createBiquadFilter: () => ({ ...node(), Q: param(), frequency: param() }),
    createStereoPanner: () => ({ ...node(), pan: param() }),
    createDynamicsCompressor: () => ({
      ...node(), threshold: param(), knee: param(), ratio: param(), attack: param(), release: param(),
    }),
    createBufferSource: () => ({
      ...node(), playbackRate: param(), start(t) { this.when = t; }, stop() { this.onended(); },
    }),
  };
}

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
