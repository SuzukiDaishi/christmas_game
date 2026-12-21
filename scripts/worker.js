// The optional fourth field marks assets used exclusively by one world.
const base = self.registration.scope;
const cacheName = 'ishikari:' + base;
const profiles = ['desktop', 'mobile'];
const saved = profile => new URL('.offline-complete-' + profile, base).href;
const assets = new Map(files.map(([path, revision, size, profile]) => {
  const url = new URL(path, base).href;
  return [url, { url, key: url + '?v=' + revision, size, path, profile }];
}));
const forProfile = profile => [...assets.values()].filter(a => !a.profile || a.profile === profile);
const cachePromise = caches.open(cacheName);
const pending = new Map();

// A failing cache write must not break an online race. Only report a completed
// download when every response is actually in Cache Storage.
async function load(asset, required) {
  const cache = await cachePromise;
  const hit = await cache.match(asset.key);
  if (hit) return hit;
  if (pending.has(asset.key)) {
    await pending.get(asset.key);
    const copy = await cache.match(asset.key);
    if (copy) return copy;
  }

  const response = await fetch(asset.url, { cache: 'no-cache' });
  if (!response.ok || response.redirected) {
    if (required) throw new Error('Missing file: ' + asset.path);
    return response;
  }
  const writing = cache.put(asset.key, response.clone());
  pending.set(asset.key, writing);
  try {
    await writing;
  } catch (error) {
    if (required) throw error;
  } finally {
    pending.delete(asset.key);
  }
  return response;
}

async function download(list, progress, paused = () => false) {
  const queue = list.values();
  async function next() {
    for (const asset of queue) {
      if (paused()) return;
      await load(asset, true);
      progress?.(asset.size);
    }
  }
  await Promise.all(Array.from({ length: 3 }, next));
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await cachePromise;
    const upgrades = [];
    for (const profile of profiles) if (await cache.match(saved(profile))) upgrades.push(profile);
    // Only the original, unsplit cache lacks a profile. No page can send
    // pointer information to an installing worker during that migration.
    if (!upgrades.length && await cache.match(new URL('.offline-complete', base).href)) {
      upgrades.push(/iPhone|iPad|iPod|Android|Mobile/i.test(self.navigator?.userAgent) ? 'mobile' : 'desktop');
    }
    const shell = asset => /^(index\.html|manifest\.webmanifest|favicon\.ico|icons\/|assets\/(index-|ishikari-))/.test(asset.path);
    const list = [...assets.values()].filter(asset => upgrades.length
      ? !asset.profile || upgrades.includes(asset.profile)
      : shell(asset));
    await download(list);
    for (const profile of upgrades) await cache.put(saved(profile), new Response('ready'));
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const cache = await cachePromise;
    const keep = new Set([...profiles.map(saved), ...Array.from(assets.values(), file => file.key)]);
    for (const request of await cache.keys()) {
      if (!keep.has(request.url)) await cache.delete(request);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('Range')) return;
  const url = new URL(request.url);
  if (request.mode === 'navigate') url.search = '';
  if (url.href === base + 'play.html') {
    // Network-first entry for clients updating from a cached release. Reuse
    // the installed index offline without caching a second copy of the shell.
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request.url, { cache: 'no-cache' });
        if (fresh.ok) return fresh;
      } catch { /* offline */ }
      return load(assets.get(base + 'index.html'), false);
    })());
    return;
  }
  const asset = assets.get(url.href === base ? base + 'index.html' : url.href);
  if (!asset) return;
  event.respondWith(load(asset, false).catch(() => fetch(request)));
});

const preparing = new Map();
const paused = new Set();
async function status(list) {
  const cache = await cachePromise;
  const keys = new Set((await cache.keys()).map(request => request.url));
  const missing = list.filter(file => !keys.has(file.key));
  const total = list.reduce((n, file) => n + file.size, 0);
  const bytes = total - missing.reduce((n, file) => n + file.size, 0);
  return { missing, bytes, total };
}
async function report(profile, state, bytes, total) {
  const clients = await self.clients.matchAll({ type: 'window' });
  for (const client of clients) client.postMessage({ type: 'ishikari-status', profile, state, bytes, total });
}
async function prepare(profile, save) {
  const list = forProfile(profile);
  const { missing, bytes, total } = await status(list);
  let done = bytes;
  const show = state => report(profile, state, done, total);
  if (missing.length && !save) return show('idle');
  try {
    if (missing.length) {
      await show('saving');
      let last = 0;
      await download(missing, size => {
        done += size;
        if (Date.now() - last > 300 && done < total) {
          last = Date.now();
          show('saving');
        }
      }, () => paused.has(profile));
      if (paused.has(profile)) return show('idle');
      if ((await status(list)).missing.length) throw new Error('Cache incomplete');
    }
    await (await cachePromise).put(saved(profile), new Response('ready'));
    await show('ready');
  } catch {
    await show('error');
  }
}

self.addEventListener('message', event => {
  const type = event.data?.type ?? event.data;
  const profile = event.data?.profile === 'mobile' ? 'mobile' : 'desktop';
  if (type === 'ishikari-pause') {
    paused.add(profile);
  } else if (type === 'ishikari-save') {
    const resume = paused.delete(profile);
    const previous = preparing.get(profile);
    if (!previous || resume) {
      const task = Promise.resolve(previous).then(() => prepare(profile, true)).finally(() => {
        if (preparing.get(profile) === task) preparing.delete(profile);
      });
      preparing.set(profile, task);
    }
    event.waitUntil(preparing.get(profile));
  } else if (type === 'ishikari-check') {
    event.waitUntil(preparing.get(profile) || prepare(profile, false));
  }
});
