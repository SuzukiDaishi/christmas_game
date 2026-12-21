import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const base = 'https://example.test/christmas_game/';
const file = path => readFileSync(new URL('../' + path, import.meta.url));

test('the installed game and all its icons work under a Pages project path', () => {
  const manifest = JSON.parse(file('public/manifest.webmanifest'));
  assert.equal(manifest.name, '石狩川');
  assert.equal(manifest.short_name, manifest.name);
  assert.equal(manifest.display, 'standalone');
  for (const key of ['start_url', 'id', 'scope']) assert.equal(new URL(manifest[key], base).href, base);
  const icons = manifest.icons.map(icon => icon.sizes + ' ' + icon.purpose);
  for (const item of ['192x192 any', '512x512 any', '512x512 maskable']) assert.ok(icons.includes(item));
  for (const {src, sizes} of [...manifest.icons, {src:'icons/apple-touch-icon.png',sizes:'180x180'}]) {
    assert.ok(new URL(src, base).href.startsWith(base));
    const png = file('public/' + src);
    assert.equal(png.readUInt32BE(0), 0x89504e47);
    assert.equal(png.readUInt32BE(16) + 'x' + png.readUInt32BE(20), sizes);
  }
  assert.equal(file('public/favicon.ico').readUInt16LE(4), 3);
});

function createWorker(store, fetch, revision = 'first', extraFiles = [], userAgent = '') {
  const handlers = {};
  const statuses = [];
  const messages = [];
  const cache = {
    keys: async () => [...store.keys()].map(url => ({ url })),
    match: async key => store.get(key)?.clone(),
    put: async (key, res) => store.set(key, res),
    delete: async request => store.delete(request.url),
  };
  const files = [
    ['index.html', revision, 10], ['assets/index-ui.css', 'styles', 2],
    ['assets/実写のサケ fish.glb', 'model', 30], ['dishes/414.jpg', 'photo', 5],
    ...extraFiles,
  ];
  const self = {
    registration: { scope: base },
    navigator: { userAgent },
    addEventListener: (name, handler) => { handlers[name] = handler; },
    clients: { claim() {}, matchAll: async () => [{postMessage: s => {
      statuses.push(s.state);
      messages.push(s);
    }}] },
  };
  runInNewContext(file('scripts/worker.js').toString(), {
    files, self, URL, Response, fetch, caches: {open: async () => cache},
  });
  function dispatch(name, event = {}) {
    let result;
    handlers[name]({...event, waitUntil(p) {result = p;}, respondWith(p) {result = p;}});
    return result;
  }
  return {
    statuses,
    messages,
    send: (type, profile = 'mobile') => dispatch('message', { data: { type, profile } }),
    async install() {await dispatch('install'); await dispatch('activate');},
    save: () => dispatch('message', {data:'ishikari-save'}),
    get: path => dispatch('fetch', {request: {
      method:'GET', url:new URL(path, base).href, mode:'navigate', headers:new Headers(),
    }}),
  };
}

test('a light title load, recoverable save, offline practice and incremental updates', async () => {
  const store = new Map();
  const requests = [];
  let online = true, fail = true;
  function fetch(url) {
    if (!online) throw new Error('network disconnected');
    requests.push(url);
    if (fail && url.endsWith('.jpg')) return new Response('', {status:503});
    return new Response(url);
  }
  const sw = createWorker(store, fetch);
  await sw.install();
  assert.equal(requests.length, 2);
  assert.equal(sw.get('/another-game/'), undefined);
  await sw.save();
  assert.equal(sw.statuses.at(-1), 'error');
  fail = false;
  await sw.save();
  assert.equal(sw.statuses.at(-1), 'ready');
  online = false;
  assert.equal(await (await sw.get('?start=source')).text(), base + 'index.html');
  assert.ok((await sw.get('assets/実写のサケ%20fish.glb')).ok);
  assert.ok((await sw.get('dishes/414.jpg')).ok);
  requests.length = 0;
  online = true;
  await createWorker(store, fetch, 'updated').install();
  assert.deepEqual(requests, [base + 'index.html']);
  assert.equal([...store.keys()].filter(k => k.includes('index.html')).length, 1);
});

test('install caches the title posters, offline save covers rotation without a connection', async () => {
  const posters = ['assets/ishikari-still-wide-a.webp', 'assets/ishikari-still-tall-b.webp'];
  const movies = ['assets/asahibashi-wide-c.webp', 'assets/asahibashi-tall-d.webp'];
  const requests = [];
  let online = true;
  const sw = createWorker(new Map(), async url => {
    if (!online) throw new Error('offline');
    requests.push(url);
    return new Response(url);
  }, 'v1', [...posters, ...movies].map(path => [path, 'v1', 30]));
  await sw.install();
  assert.ok(posters.every(path => requests.includes(base + path)));
  assert.ok(movies.every(path => !requests.includes(base + path)));
  await sw.send('ishikari-save');
  online = false;
  for (const path of [...posters, ...movies]) assert.ok((await sw.get(path)).ok);
});

const variants = [
  ['assets/desktop-world.js', 'pc', 120, 'desktop'],
  ['assets/forest.jpg', 'trees', 600, 'desktop'],
  ['assets/mobile-world.js', 'phone', 5, 'mobile'],
  ['assets/lite-bear.glb', 'small', 10, 'mobile'],
];

test('the release link loads fresh HTML online and the installed game offline', async () => {
  let connected = true;
  const sw = createWorker(new Map(), async url => {
    if (!connected) throw new Error('offline');
    return new Response(url);
  });
  await sw.install();
  const url = 'play.html?quality=mobile&stats=1';
  assert.equal(await (await sw.get(url)).text(), base + url);
  connected = false;
  assert.equal(await (await sw.get(url)).text(), base + 'index.html');
});

test('mobile saves only its own world, reports its own size and upgrades offline', async () => {
  const store = new Map(), requests = [];
  let online = true;
  const fetch = async url => {
    if (!online) throw new Error('offline');
    requests.push(url);
    return new Response(url);
  };
  const sw = createWorker(store, fetch, 'v1', variants);
  await sw.install();
  await sw.send('ishikari-check');
  assert.equal(requests.length, 2);
  assert.equal(sw.messages.at(-1).total, 62);
  await sw.send('ishikari-save');
  assert.equal(sw.statuses.at(-1), 'ready');
  assert.equal(sw.messages.at(-1).bytes, 62);
  assert.equal(requests.length, 6);
  assert.ok(!requests.some(s => /desktop|forest/.test(s)));
  await sw.send('ishikari-check', 'desktop');
  assert.equal(sw.statuses.at(-1), 'idle');
  assert.equal(sw.messages.at(-1).total, 767);
  requests.length = 0;
  const next = createWorker(store, fetch, 'v2', variants);
  await next.install();
  assert.deepEqual(requests, [base + 'index.html']);
  online = false;
  assert.ok((await next.get('?quality=mobile&start=source')).ok);
  assert.ok((await next.get('assets/lite-bear.glb')).ok);
  await assert.rejects(next.get('assets/forest.jpg'), /offline/);
});

test('retry pauses an in-progress download and the next finish fetches only missing assets', async () => {
  const store = new Map(), requests = [];
  const extra = Array.from({length: 10}, (_, i) => ['dishes/' + i + '.jpg', 'img', 20]);
  const sw = createWorker(store, async url => {
    requests.push(url);
    if (requests.length === 3) sw.send('ishikari-pause');
    return new Response(url);
  }, 'v1', [...variants, ...extra]);
  await sw.install();
  await sw.send('ishikari-save');
  assert.equal(sw.statuses.at(-1), 'idle');
  assert.ok(requests.length <= 5);
  await sw.send('ishikari-save');
  assert.equal(sw.statuses.at(-1), 'ready');
  assert.equal(requests.length, 16);
  assert.equal(new Set(requests).size, 16);
});

test('a saved legacy installation migrates to only the appropriate world', async () => {
  for (const [agent, expected] of [['iPhone Mobile Safari', 'mobile'], ['Windows', 'desktop']]) {
    const store = new Map([[base + '.offline-complete', new Response('ready')]]);
    const sw = createWorker(store, async url => new Response(url), 'v1', variants, agent);
    await sw.install();
    assert.ok(store.has(base + '.offline-complete-' + expected));
    assert.ok(!store.has(base + '.offline-complete'));
    for (const [file, version, , profile] of variants)
      assert.equal(store.has(base + file + '?v=' + version), profile === expected);
  }
});
