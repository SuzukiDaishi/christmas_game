// Keep listening even when restoration takes long enough to offer a reload.
export function watchGraphics(canvas, { pause, restore, offerReload }, delay = 2500) {
  let pending = false;
  let timer;
  function lost(event) {
    event.preventDefault();
    if (pending) return;
    pending = true;
    pause();
    timer = setTimeout(offerReload, delay);
  }
  function restored() {
    if (!pending) return;
    clearTimeout(timer);
    try {
      restore();
      pending = false;
    } catch (error) {
      console.warn('3D描画を復旧できませんでした', error);
      offerReload();
    }
  }
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restored);
}
