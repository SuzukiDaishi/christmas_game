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

function createWorker(store, fetch, revision = 'first') {
  const handlers = {};
  const statuses = [];
  const cache = {
    keys: async () => [...store.keys()].map(url => ({ url })),
    match: async key => store.get(key)?.clone(),
    put: async (key, res) => store.set(key, res),
    delete: async request => store.delete(request.url),
  };
  const files = [
    ['index.html', revision, 10], ['assets/index-ui.css', 'styles', 2],
    ['assets/実写のサケ fish.glb', 'model', 30], ['dishes/414.jpg', 'photo', 5],
  ];
  const self = {
    registration: { scope: base },
    addEventListener: (name, handler) => { handlers[name] = handler; },
    clients: { claim() {}, matchAll: async () => [{postMessage: s => statuses.push(s.state)}] },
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
