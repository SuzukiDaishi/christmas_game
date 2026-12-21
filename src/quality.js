// Decide once, before loading the world or asking the worker for a cache status.
// Input handling remains independent (e.g. high quality with touch controls).
export function resolveQuality(value, coarse) {
  if (['mobile', 'low', 'high'].includes(value)) return value;
  return coarse ? 'mobile' : 'high';
}

// CSS covers the window at native size. Only WebGL and its framebuffer
// textures share the pixel budget, including when the CSS viewport is 4K.
export function drawingRatio(width, height, deviceRatio, qualityLimit) {
  const budget = Math.sqrt((1920 * 1080) / (width * height));
  return Math.min(deviceRatio, qualityLimit, budget);
}

// Missing hints are normal on iOS. Never classify a device as slow solely
// because of its screen size or a missing memory / CPU estimate.
export function displayProfile({ requested, coarse, handheld, memory, cores, saveData, recent = false }) {
  const constrained = (memory > 0 && memory <= 2) || (cores > 0 && cores <= 2);
  const quality = resolveQuality(requested, coarse || handheld || constrained || saveData || recent);
  return { quality, steady: quality === 'mobile' && (constrained || recent) };
}

// Judge the real race, including countdown frames. Do not penalize a single
// long frame or keep switching the frame budget in the middle of a jump.
export function frameBudget() {
  let elapsed = 0, frames = 0, late = 0;
  return ms => {
    if (ms <= 0) {
      elapsed = frames = late = 0;
      return false;
    }
    elapsed += ms;
    frames++;
    if (ms > 45) late++;
    if (elapsed < 2000) return false;
    const steady = frames * 1000 < 38 * elapsed || (late >= 4 && late > .05 * frames);
    elapsed = frames = late = 0;
    return steady;
  };
}

// Measure the *race* scene during the countdown. Never allocate a larger
// buffer after GO, especially when the first flock is approaching.
export function mobileResolution() {
  let ratio = 1, locked = false;
  let elapsed = 0, frames = 0, late = 0;
  return function sample(ms, countdown) {
    if (locked) return ratio;
    if (ms <= 0 || (ratio === 1 && !countdown)) {
      elapsed = frames = late = 0;
      return ratio;
    }
    elapsed += ms;
    frames++;
    if (ms > (ratio === 1 ? 22 : 40)) late++;
    if (elapsed < 2000) return ratio;
    const fps = frames * 1000 / elapsed;
    if (ratio === 1 && fps >= 55 && late <= frames * 0.05) ratio = 1.25;
    else if (ratio > 1 && (fps < 32 || late > frames * 0.05)) {
      ratio = 1;
      locked = true;
    }
    elapsed = frames = late = 0;
    return ratio;
  };
}
