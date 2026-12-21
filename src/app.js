import { displayProfile } from './quality.js';

const params = new URLSearchParams(location.search);
const recentKey = 'ishikari.graphics.v1';
function recentGraphics() {
  try {
    const value = JSON.parse(localStorage.getItem(recentKey));
    return value?.until > Date.now();
  } catch { /* Private browsing may deny access. */ }
}
export function rememberInterruption() {
  try {
    localStorage.setItem(recentKey, JSON.stringify({ until: Date.now() + 30 * 60 * 1000 }));
  } catch { /* Recovery does not require persistent storage. */ }
}
export const display = displayProfile({
  requested: params.get('quality'),
  coarse: matchMedia('(pointer: coarse)').matches,
  handheld: /iPhone|iPod|iPad|Android/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
  memory: navigator.deviceMemory, cores: navigator.hardwareConcurrency,
  saveData: navigator.connection?.saveData, recent: recentGraphics(),
});
export const { quality } = display;
export const lite = quality === 'mobile';
const profile = lite ? 'mobile' : 'desktop';
document.documentElement.toggleAttribute('data-save-data', !!navigator.connection?.saveData);
document.documentElement.dataset.quality = quality;

const el = id => document.getElementById(id);
const app = el('app-info');
const install = el('install');
const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = matchMedia('(display-mode: standalone)');
const installed = () => standalone.matches || navigator.standalone === true;
// Some iOS Home Screen launches only expose the legacy standalone flag.
document.documentElement.toggleAttribute('data-standalone', navigator.standalone === true);
const production = import.meta.env.PROD;
let installPrompt;
let worker;

// Suppress selection on game surfaces, including the overlay dialogs. Leave
// scrolling, links, assistive focus and the browser's own shortcuts intact.
for (const type of ['selectstart', 'copy', 'cut', 'dragstart', 'contextmenu']) {
  document.addEventListener(type, event => {
    if (event.target === document || event.target === document.body ||
        event.target === document.documentElement || el('game').contains(event.target)) {
      event.preventDefault();
    }
  });
}
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey &&
      ['a', 'c', 'x'].includes(event.key.toLowerCase())) event.preventDefault();
});

// Let the browser ask once for both keyboard and toolbar reloads.
// In-game actions such as R to retry never unload the page.
window.addEventListener('beforeunload', event => {
  event.preventDefault();
  event.returnValue = true;
});

function updateGuide() {
  const guide = el('install-guide');
  install.hidden = installed() || !installPrompt;
  guide.hidden = installed() || !install.hidden;
  guide.textContent = apple
    ? 'Safariの共有メニューで「ホーム画面に追加」を選んでください。'
    : '対応ブラウザのメニューから「インストール」または「ホーム画面に追加」を選んでください。';
  el('open-app').hidden = false;
}
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  if (!production) return;
  installPrompt = event;
  updateGuide();
});
window.addEventListener('appinstalled', () => {
  installPrompt = null;
  updateGuide();
  if (!lite) saveGame();
  app.close();
});
standalone.addEventListener('change', updateGuide);
install.onclick = async () => {
  const prompt = installPrompt;
  if (!prompt) return;
  installPrompt = null;
  try { await prompt.prompt(); } finally { updateGuide(); }
};
el('open-app').onclick = () => {
  if (!production) {
    location.assign('./docs/?app');
    return;
  }
  app.showModal();
  send('ishikari-check');
};

function showOffline({ state, bytes, total }) {
  const progress = el('offline-progress');
  const save = el('save-app');
  const badge = el('app-percent');
  const percent = state === 'ready' ? 100 : total > 0
    ? Math.min(99, Math.floor((bytes || 0) * 100 / total)) : 0;
  const size = Math.ceil(total / 1e6);
  const messages = {
    idle: percent + '% 保存済み　' + (lite ? 'レース終了後に自動保存します。約' : '初回プレイ時に自動保存します。約') + size + ' MB',
    saving: '保存中　' + percent + '%',
    ready: '100% 保存済みです。通信がなくても遊べます。',
    error: '保存できませんでした。通信状態と空き容量を確認してください。',
    unavailable: 'この環境ではオフライン保存を利用できません。',
  };
  el('offline-status').textContent = messages[state];
  clearTimeout(checkTimeout);
  checkTimeout = undefined;
  el('open-app').classList.toggle('ready', state === 'ready');
  badge.hidden = state !== 'saving';
  badge.textContent = percent + '%';
  progress.hidden = state !== 'saving' && state !== 'ready';
  progress.value = percent;
  save.hidden = state !== 'idle' && state !== 'error';
  save.textContent = state === 'error' ? 'もう一度保存' : '今すぐ保存';
}

let checkTimeout;
let requested = false;
let racing = false;
function send(type) {
  worker?.postMessage({ type, profile });
}
export function saveGame() {
  requested = true;
  if (!racing) send('ishikari-save');
}
export function raceSaveState(mode) {
  if (mode === 'playing') {
    racing = true;
    send('ishikari-pause');
  } else if (racing) {
    racing = false;
    if (requested || mode === 'dead' || mode === 'complete') saveGame();
  }
}
el('save-app').onclick = saveGame;
el('offline').hidden = !production;
updateGuide();

async function register() {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) throw new Error('No worker');
  navigator.serviceWorker.addEventListener('message', event => {
    if (event.data?.type === 'ishikari-status' && event.data.profile === profile) showOffline(event.data);
  });
  await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
  if (checkTimeout) el('offline-status').textContent = '保存状況を確認中　50%';
  worker = (await navigator.serviceWorker.ready).active;
  send(racing ? 'ishikari-pause' : requested || (!lite && installed()) ? 'ishikari-save' : 'ishikari-check');
}
if (production) {
  if (new URLSearchParams(location.search).has('app')) app.showModal();
  el('offline-status').textContent = '保存状況を確認中　0%';
  checkTimeout = setTimeout(() => showOffline({state:'unavailable'}), 30000);
  register().catch(() => showOffline({state:'unavailable'}));
}
