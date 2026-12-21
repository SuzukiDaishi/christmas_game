// Decide once, before loading the world or asking the worker for a cache status.
// Input handling remains independent (e.g. high quality with touch controls).
export function resolveQuality(value, coarse) {
  if (['mobile', 'low', 'high'].includes(value)) return value;
  return coarse ? 'mobile' : 'high';
}

// A one-way fallback avoids reallocating the WebGL buffer at every bend.
export function mobileResolution() {
  let ratio = 1, locked = false;
  let elapsed = 0, frames = 0, late = 0;
  return function sample(ms) {
    if (locked) return ratio;
    if (ms <= 0) {
      elapsed = frames = late = 0;
      return ratio;
    }
    elapsed += ms;
    frames++;
    if (ms > (ratio === 1 ? 22 : 40)) late++;
    if (elapsed < (ratio === 1 ? 5000 : 2000)) return ratio;
    const fps = frames * 1000 / elapsed;
    if (ratio === 1 && fps >= 50 && late <= frames * 0.05) ratio = 1.25;
    else if (ratio > 1 && (fps < 32 || late > frames * 0.05)) {
      ratio = 1;
      locked = true;
    }
    elapsed = frames = late = 0;
    return ratio;
  };
}
