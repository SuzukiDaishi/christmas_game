import { MathUtils, Vector3 } from 'three';

const { clamp, smoothstep } = MathUtils;
// Seconds on the audio clock, independent of frame rate and slow game time.
const SLOW_DOWN = 0.78;
const SPEED_UP = 0.58;

// Three.js view space looks down -Z. A source high above the listener
// should not flip hard between ears as it crosses the camera's vertical.
export function spatialParams(local, { ref = 2, range = 32, width = 0 } = {}) {
  const { x, y, z } = local;
  const d = Math.hypot(x, y, z);
  const direction = Math.max(0.7, d);
  const rear = smoothstep(z / direction, 0, 1);
  const farFade = 1 - smoothstep(d, range * 0.72, range);
  const rolloff = ref / Math.max(ref, d);
  return {
    pan: 0.94 * (1 - width) * x / direction,
    gain: rolloff * farFade * (1 - 0.52 * rear),
    // Approximate head shadow with both a broadband loss and extra HF loss.
    cutoff: 19500 * Math.exp(-0.019 * Math.max(0, d - ref)) * (1 - 0.81 * rear),
  };
}

export function immersionParams(depth) {
  const wet = smoothstep(depth, 0, 1);
  return {
    cutoff: 19500 * (720 / 19500) ** wet,
    surface: 1 - 0.5 * wet,
    underwater: wet,
  };
}

function follow(param, value, now, immediate, smoothing = 0.035) {
  if (immediate) param.setValueAtTime(value, now);
  else param.setTargetAtTime(value, now, smoothing);
}

function lowpass(context) {
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.Q.value = -3;
  filter.frequency.value = Math.min(19500, context.sampleRate * 0.47);
  return filter;
}

// One mixer per audio context. Data-only events use fixed world points,
// while actors can be passed by reference and followed throughout a sound.
export class SpatialMixer {
  constructor(context, destination = context.destination) {
    this.context = context;
    this.voices = new Set();
    this.timeScale = 1;
    this.ramp = null;
    this.fresh = true;
    this.local = new Vector3();
    this.master = context.createGain();
    this.master.gain.value = 0;
    this.surface = lowpass(context);
    this.surfaceGain = context.createGain();
    this.underwater = context.createGain();
    this.underwater.gain.value = 0;
    this.surface.connect(this.surfaceGain).connect(this.master);
    this.underwater.connect(this.master);
    const limiter = context.createDynamicsCompressor();
    limiter.threshold.value = -8;
    limiter.knee.value = 5;
    limiter.ratio.value = 12;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.15;
    this.master.connect(limiter).connect(destination);
  }

  // Exponential playback speed gives an even glide in musical pitch.
  // A splash starting midway must join the same glide as the waterfall.
  scaleAt(now) {
    if (!this.ramp || now >= this.ramp.end) return this.timeScale;
    const { from, start, end } = this.ramp;
    return from * (this.timeScale / from) ** ((now - start) / (end - start));
  }

  scheduleRate(voice, now) {
    const rate = voice.source.playbackRate;
    const base = voice.options.rate ?? 1;
    rate.cancelScheduledValues(now);
    rate.setValueAtTime(base * this.scaleAt(now), now);
    if (this.ramp && now < this.ramp.end) {
      rate.exponentialRampToValueAtTime(base * this.timeScale, this.ramp.end);
    }
  }

  setTimeScale(scale) {
    if (scale === this.timeScale) return;
    const now = this.context.currentTime;
    const from = this.scaleAt(now);
    this.ramp = { from, start: now, end: now + (scale < from ? SLOW_DOWN : SPEED_UP) };
    this.timeScale = scale;
    for (const voice of this.voices) this.scheduleRate(voice, now);
  }

  play(buffer, point, options = {}) {
    if (!buffer) return null;
    const { context } = this;
    const source = context.createBufferSource();
    const volume = context.createGain();
    const panner = context.createStereoPanner();
    const filter = point ? lowpass(context) : null;
    source.buffer = buffer;
    source.loop = !!options.loop;
    volume.gain.value = 0;
    panner.pan.value = options.pan ?? 0;
    const tail = filter ? source.connect(filter) : source;
    tail.connect(volume).connect(panner).connect(options.submerged ? this.underwater : this.surface);
    const voice = { source, point, options, filter, panner, volume, level: options.level ?? 1, fresh: true };
    this.scheduleRate(voice, context.currentTime);
    this.voices.add(voice);
    source.onended = () => {
      this.voices.delete(voice);
      source.disconnect();
      filter?.disconnect();
      volume.disconnect();
      panner.disconnect();
    };
    source.start(context.currentTime + (options.delay ?? 0), options.offset ?? 0);
    return voice;
  }

  stop(voice, immediate = false) {
    if (!this.voices.delete(voice)) return;
    // When returning to the picker the audio clock is about to freeze.
    // Disconnect now so a queued fade cannot play on the next start.
    if (immediate) {
      voice.panner.disconnect();
      voice.source.stop();
      return;
    }
    const now = this.context.currentTime;
    voice.volume.gain.cancelScheduledValues(now);
    voice.volume.gain.setTargetAtTime(0, now, 0.008);
    voice.source.stop(now + 0.05);
  }

  clear(immediate = false) {
    for (const voice of this.voices) this.stop(voice, immediate);
    this.timeScale = 1;
    this.ramp = null;
    this.fresh = true;
  }

  update(camera, depth, level = 1) {
    const now = this.context.currentTime;
    const nyquist = this.context.sampleRate * 0.47;
    const water = immersionParams(depth);
    follow(this.master.gain, level, now, false, 0.055);
    follow(this.surface.frequency, Math.min(water.cutoff, nyquist), now, this.fresh, 0.045);
    follow(this.surfaceGain.gain, water.surface, now, this.fresh);
    follow(this.underwater.gain, water.underwater, now, this.fresh);
    this.fresh = false;
    camera.updateWorldMatrix(true, false);
    for (const voice of this.voices) {
      const { point, options, filter, panner, volume, fresh } = voice;
      let gain = voice.level;
      if (point) {
        // Race positions increase upstream in metres. World Z runs downstream.
        const local = this.local.set(point.x, point.y, -point.s).applyMatrix4(camera.matrixWorldInverse);
        const params = spatialParams(local, options);
        follow(panner.pan, params.pan, now, fresh);
        follow(filter.frequency, Math.min(params.cutoff, nyquist), now, fresh);
        gain *= params.gain;
      }
      follow(volume.gain, gain, now, fresh);
      voice.fresh = false;
    }
  }
}
