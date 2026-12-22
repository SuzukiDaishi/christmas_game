import { test } from 'node:test';
import assert from 'node:assert/strict';
import { batchProgress, bootProgress, prepareView, waitForMedia } from '../src/loading.js';

test('photo progress covers overlapping rows without going backwards and resets on the next visit', async () => {
  const values = [];
  const track = batchProgress(n => values.push(n));
  let finish;
  const last = track(new Promise(resolve => { finish = resolve; }));
  await track(Promise.resolve());
  assert.deepEqual(values, [0, 50]);
  await Promise.all([track(Promise.resolve()), track(Promise.resolve()), track(Promise.resolve())]);
  assert.deepEqual(values, [0, 50, 60, 80]);
  finish();
  await last;
  await track(Promise.resolve());
  assert.deepEqual(values.slice(-3), [100, 0, 100]);
});

test('a failed photo still releases the progress indicator and reaches its fallback', async () => {
  const values = [];
  const track = batchProgress(n => values.push(n));
  await assert.rejects(track(Promise.reject(new Error('offline'))), /offline/);
  assert.deepEqual(values, [0, 100]);
});

test('boot reports real transfers, keeps parsing outstanding and finishes only when ready', async () => {
  const values = [];
  const progress = bootProgress(n => values.push(n));
  assert.deepEqual(values, [0]);
  const loaded = await progress.model('salmon', notify => {
    notify({ loaded: 400, total: 0 });
    assert.deepEqual(values, [0]);
    notify({ loaded: 500, total: 1000 });
    const halfway = values.at(-1);
    assert.ok(halfway > 0);
    notify({ loaded: 300, total: 1000 });
    assert.equal(values.at(-1), halfway);
    notify({ loaded: 1000, total: 1000 });
    assert.ok(values.at(-1) > halfway);
    return 'parsed';
  });
  assert.equal(loaded, 'parsed');
  assert.ok(values.at(-1) > values.at(-2));
  for (const name of ['game', 'world', 'scenery', 'silver', 'fillet', 'bear', 'eagle', 'raven', 'river', 'graphics']) {
    progress.done(name);
  }
  assert.ok(values.at(-1) < 100);
  progress.done('ready');
  progress.done('ready');
  assert.equal(values.at(-1), 100);
  assert.ok(values.every((n, i) => !i || n > values[i - 1]));
});

test('failed model parsing cannot complete loading', async () => {
  let percent;
  const progress = bootProgress(n => { percent = n; });
  for (const name of ['game', 'world', 'scenery', 'salmon', 'silver', 'fillet', 'bear', 'eagle', 'river', 'graphics', 'ready']) {
    progress.done(name);
  }
  await assert.rejects(progress.model('raven', notify => {
    notify({ loaded: 120, total: 100 });
    throw new Error('invalid model');
  }), /invalid model/);
  assert.ok(percent < 100);
});

function grid() {
  const log = [];
  const gl = {
    SYNC_GPU_COMMANDS_COMPLETE: 1, TIMEOUT_EXPIRED: 2, CONDITION_SATISFIED: 3,
    fenceSync() { return {}; },
    flush() { log.push('flush'); },
    isContextLost() { return false; },
    clientWaitSync(fence, flags, timeout) {
      assert.equal(timeout, 0);
      return this.busy ? this.TIMEOUT_EXPIRED : this.CONDITION_SATISFIED;
    },
    deleteSync() { log.push('delete'); },
  };
  const prep = prepareView({
    stages: ['setup', 'draw', 'show'],
    setup: () => log.push('setup'),
    draw: () => log.push('draw'),
    report: percent => log.push(percent),
  });
  return { log, gl, step: () => prep.step(gl), restore: prep.restore };
}

test('start lets the overlay paint, waits for the first GPU frame and displays 100% before release', () => {
  const { gl, step, log } = grid();
  gl.busy = true;
  assert.equal(step(), false);
  assert.deepEqual(log, [0]);
  for (let i = 0; i < 10; i++) assert.equal(step(), false);
  assert.deepEqual(log, [0, 'setup', 33, 'draw', 'flush', 66]);
  gl.busy = false;
  assert.equal(step(), false);
  assert.deepEqual(log.slice(-2), ['delete', 100]);
  assert.equal(step(), true);
});

test('graphics recovery draws a fresh frame without resetting the race or reusing a lost fence', () => {
  const { gl, step, log, restore } = grid();
  step();
  step();
  step();
  gl.isContextLost = () => true;
  assert.equal(step(), false);
  gl.isContextLost = () => false;
  restore();
  assert.equal(step(), false);
  assert.equal(step(), false);
  assert.equal(step(), true);
  assert.equal(log.filter(item => item === 'draw').length, 2);
  assert.equal(log.filter(item => item === 'setup').length, 1);
  assert.equal(log.filter(item => item === 'delete').length, 1);
});

test('a missing GPU fence still allows the race to start', () => {
  const { gl, step, log } = grid();
  gl.fenceSync = () => null;
  gl.clientWaitSync = () => assert.fail('no fence to poll');
  for (let i = 0; i < 4; i++) assert.equal(step(), false);
  assert.equal(step(), true);
  assert.equal(log.at(-1), 100);
});

test('grid waits for photo uploads once, with a deadline for unavailable media', async () => {
  const { gl } = grid();
  let setups = 0, draws = 0, finish;
  const photos = new Promise(resolve => { finish = resolve; });
  const prep = prepareView({
    stages: ['setup', 'draw', 'show'],
    setup() { setups++; return photos; },
    draw() { draws++; },
    report() {},
  });
  for (let i = 0; i < 8; i++) assert.equal(prep.step(gl), false);
  assert.equal(draws, 0);
  prep.restore();
  finish();
  await photos;
  prep.step(gl);
  assert.deepEqual([setups, draws], [1, 1]);
  await waitForMedia(new Promise(() => {}), 5);
});
