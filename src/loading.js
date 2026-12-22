// Each boot job counts once, regardless of the order the network finishes in.
// For GLBs, transfer is only part of the job: parsing and skin setup come next.
export function bootProgress(report) {
  const jobs = new Map([
    'game', 'world', 'scenery', 'salmon', 'silver', 'fillet',
    'bear', 'eagle', 'raven', 'river', 'graphics', 'ready',
  ].map(name => [name, 0]));
  let previous = 0;
  let stage = 'モデルを読み込み中';
  report(0, stage);
  function update(name, value) {
    if (!jobs.has(name)) throw new Error('Unknown loading job: ' + name);
    if (value <= jobs.get(name)) return;
    jobs.set(name, value);
    const sum = [...jobs.values()].reduce((total, n) => total + n, 0);
    const percent = Math.floor(100 * sum / jobs.size);
    if (percent === previous) return;
    previous = percent;
    report(percent, stage);
  }
  return {
    stage(label) {
      if (label === stage) return;
      stage = label;
      report(previous, stage);
    },
    graphics(value, label) {
      this.stage(label);
      update('graphics', value);
    },
    done(name) {
      if (name === 'ready') stage = '準備完了';
      update(name, 1);
    },
    async model(name, load) {
      const model = await load(({ loaded, total }) => {
        if (total > 0) update(name, Math.min(.9, .9 * loaded / total));
      });
      update(name, 1);
      return model;
    },
  };
}

export function displayProgress(root, percent, label) {
  root.querySelector('progress').value = percent;
  root.querySelector('strong').textContent = percent + '%';
  if (label) root.querySelector('[data-stage]').textContent = label;
}

// Let the browser present the latest progress before more synchronous work.
export function afterPaint() {
  return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

// Optional media must not strand the player on the loading overlay.
export async function waitForMedia(ready, timeout) {
  if (!ready) return;
  let timer;
  try {
    await Promise.race([ready, new Promise(resolve => { timer = setTimeout(resolve, timeout); })]);
  } finally {
    clearTimeout(timer);
  }
}

// Count the work requested by this screen, including photos that enter the
// viewport while the previous row is still loading. Never block navigation.
export function batchProgress(report) {
  let total = 0, finished = 0, previous = 0;
  return async task => {
    if (++total === 1) report(0);
    try {
      return await task;
    } finally {
      finished++;
      const percent = Math.floor(100 * finished / total);
      if (percent > previous) {
        previous = percent;
        report(percent);
      }
      if (finished === total) finished = total = previous = 0;
    }
  };
}

export function inlineProgress(root, label) {
  const meter = document.createElement('div');
  meter.className = 'inline-load load-meter';
  meter.innerHTML = '<span></span><div class="load-track"><progress value="0" max="100"></progress></div><strong aria-hidden="true"></strong>';
  meter.querySelector('span').textContent = label;
  meter.querySelector('progress').setAttribute('aria-label', label);
  let current = 0;
  return percent => {
    if (percent == null) return meter.remove();
    if (percent === 0) root.append(meter);
    current = percent;
    displayProgress(meter, percent);
    if (percent === 100) afterPaint().then(() => {
      if (current === 100) meter.remove();
    });
  };
}

// The delayed CSS fade runs on the compositor, even if the first render
// occupies the main thread. The frame before setup lets that layer paint.
export function prepareView({ setup, draw, report, stages }) {
  let phase = 'paint';
  let fence;
  let submitted = false;
  report(0, stages[0]);
  return {
    step(gl) {
      if (gl.isContextLost()) return false;
      if (phase === 'paint') {
        phase = 'setup';
      } else if (phase === 'setup') {
        const ready = setup();
        if (ready?.then) {
          phase = 'media';
          ready.then(() => { phase = 'draw'; }, error => {
            console.warn('素材を読み込めませんでした', error);
            phase = 'draw';
          });
        } else phase = 'draw';
        report(33, stages[1]);
      } else if (phase === 'media') {
        return false;
      } else if (phase === 'draw') {
        draw();
        // Wait for this frame's WebGL commands without blocking the UI.
        fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        if (!submitted) report(66, stages[2]);
        submitted = true;
        phase = 'wait';
      } else if (phase === 'wait') {
        if (fence && gl.clientWaitSync(fence, 0, 0) === gl.TIMEOUT_EXPIRED) return false;
        if (fence) gl.deleteSync(fence);
        report(100, '準備完了');
        phase = 'ready';
      } else {
        return true;
      }
      return false;
    },
    restore() {
      // A restored context cannot use the previous fence or framebuffer.
      if (phase === 'wait' || phase === 'ready') phase = 'draw';
    },
  };
}
