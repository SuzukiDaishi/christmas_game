// Three.js restores its own GL objects first. Keep the race intact during
// that interval, and avoid a loop of GPU resets if the device loses it again.
export function watchGraphics(canvas, { pause, restore, fallback }, delay = 2500) {
  let losses = 0;
  let pending = false;
  let timer;
  function useCanvas() {
    if (!pending) return;
    pending = false;
    clearTimeout(timer);
    canvas.removeEventListener('webglcontextlost', lost);
    canvas.removeEventListener('webglcontextrestored', restored);
    fallback();
  }
  function lost(event) {
    event.preventDefault();
    if (pending) return;
    pending = true;
    pause();
    if (++losses > 1) return useCanvas();
    timer = setTimeout(useCanvas, delay);
  }
  function restored() {
    if (!pending) return;
    clearTimeout(timer);
    try {
      restore();
      pending = false;
    } catch (error) {
      console.warn('3D描画を復旧できませんでした', error);
      useCanvas();
    }
  }
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restored);
}
