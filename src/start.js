import './style.css';
import './interface.css';
import { openAlbum, updateTotal } from './museum.js';
import { saveGame, lite } from './app.js';
import { afterPaint, bootProgress, displayProgress } from './loading.js';

const el = id => document.getElementById(id);
const mode = () => el('game').dataset.mode;
const trivia = [
  '川に戻ったシロザケのオスには、赤紫の波打つ縞が現れます。',
  'サケのメスは川底の砂利にくぼみを作り、卵を産んだあとに砂利をかぶせます。',
  'ふ化したばかりのサケは、砂利の中でお腹の卵黄から栄養をもらいます。',
  '海にいるシロザケの背は青緑色。産卵が近づくと体の色が大きく変わります。',
  'シロザケの尾びれは深く二つに分かれ、銀色の筋が入っています。',
];
let game;
let audio;
function navigate(next) {
  if (game) game.menu(next);
  else el('game').dataset.mode = next;
  el('lobby').hidden = !['home','title','loading','error'].includes(next);
  el('title-start').hidden = next !== 'title';
  el('home').hidden = next !== 'home';
  el('loading').hidden = next !== 'loading';
  el('album').hidden = next !== 'album';
  el('load-failed').hidden = next !== 'error';
  el('back-home').hidden = next !== 'intro';
  if (next === 'home') {
    updateTotal();
    el('play').focus({preventScroll:true});
  }
  if (next === 'album') openAlbum();
}
function fail(error) {
  console.error(error);
  navigate('error');
  el('reload').focus();
}
function unlockAudio() {
  if (!window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') audio.resume().catch(()=>{});
  } catch { /* Silent play is supported. */ }
}
async function enter() {
  if (mode() !== 'title') return;
  unlockAudio();
  navigate('loading');
  const progress = bootProgress((percent, stage) => displayProgress(el('loading'), percent, stage));
  let i = Math.floor(Math.random()*trivia.length);
  el('trivia').textContent = trivia[i];
  const interval = setInterval(()=>{ el('trivia').textContent = trivia[++i % trivia.length]; }, 4250);
  try {
    const [{ boot }] = await Promise.all([import('./main.js'), afterPaint()]);
    progress.done('game');
    game = await boot({audio, goHome:()=>navigate('home'), controls:()=>pad, progress, fail});
    progress.done('ready');
    await afterPaint();
    navigate('home');
    if (!lite) saveGame();
  } catch (error) { fail(error); }
  finally { clearInterval(interval); }
}
el('enter').onclick=enter;
el('reload').onclick=()=>location.reload();
el('items').onclick=()=>navigate('album');
el('play').onclick=()=>navigate('intro');
document.querySelectorAll('[data-home]').forEach(b=>b.onclick=()=>navigate('home'));
displayProgress(el('title-loading'), 100);
el('title-loading').hidden=true;
el('title-start').hidden=false;
el('enter').focus({preventScroll:true});

function modal() { return document.querySelector('dialog[open]#credits, #app-info[open]') ?? document.querySelector('dialog[open]'); }
function back() {
  if (modal()) modal().close();
  else if (mode()==='dead') el('death').querySelector('[data-home]').click();
  else if (['album','intro','dinner'].includes(mode())) navigate('home');
  else if (mode()==='unlocks') el('after-album').click();
  else if (mode()==='complete') el('continue').click();
  else if (mode()==='playing') el('choose').click();
}
function move(dir) {
  const dialog = modal();
  if (dialog) {
    if (dialog === el('credits') && dir.y) {
      dialog.scrollBy(0,dir.y * 100);
      return;
    }
  } else if (mode()==='intro' && dir.x) {
    el(dir.x<0?'previous':'next').click();
    el('start').focus();
    return;
  }
  const parent = dialog ?? el('game');
  const nodes=[...parent.querySelectorAll('button:not(:disabled),summary,a')].filter(b=>b.getClientRects().length);
  if (!nodes.length) return;
  const current = document.activeElement;
  const grid = el('dish-grid');
  const index = nodes.indexOf(current);
  let target = index < 0 ? 0 : index + (dir.x || dir.y);
  if (!dialog && mode()==='album' && dir.y) {
    const first = nodes.findIndex(button => button.parentElement === grid);
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    if (current.parentNode === grid) {
      target = index + dir.y * cols;
      if (target < first) target = 0;
      if (target >= nodes.length) target = nodes.length-1;
    } else if (dir.y > 0) target = first;
  }
  const next = nodes[target < 0 ? nodes.length-1 : target % nodes.length];
  next.focus({preventScroll:true});
  next.scrollIntoView({block:'nearest'});
}
function accept() {
  if (modal()) {
    const current = document.activeElement;
    if (modal().contains(current) && current.matches('button,a,summary')) current.click();
    else modal().close();
    return;
  }
  if (mode()==='playing') { game.jump(); return; }
  if (mode()==='intro') {
    (document.activeElement === el('hat-toggle') ? el('hat-toggle') : el('start')).click();
    return;
  }
  if (mode()==='title' && !document.activeElement.matches('button')) { enter(); return; }
  if (mode()==='dead' && !document.activeElement.matches('button')) {el('death-retry').click();return;}
  if (document.activeElement.matches('button,summary,a')) document.activeElement.click();
}
const directions={ArrowLeft:{x:-1},ArrowRight:{x:1},ArrowUp:{y:-1},ArrowDown:{y:1}};
addEventListener('keydown',e=>{
  if (el('game').inert) return;
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (modal()) {
    if (directions[e.code]) {
      e.preventDefault();
      move(directions[e.code]);
    }
    return;
  }
  if (e.code==='Escape') { if (!e.repeat) back(); return; }
  if (mode()==='playing' || mode()==='intro') return;
  if (directions[e.code]) { e.preventDefault();move(directions[e.code]); }
  if (['Enter','Space'].includes(e.code)) { e.preventDefault();if (!e.repeat)accept(); }
});

let pad={};
let previous = {};
let repeatAt = 0;
function poll(now) {
  if (!navigator.getGamepads) return;
  let gp;
  try {
    if (!document.hidden) gp = Array.from(navigator.getGamepads()).find(g=>g?.connected);
  } catch {
    // Embedded browsers may block the Gamepad API by permissions policy.
    pad = {};
    return;
  }
  requestAnimationFrame(poll);
  if (!gp) {pad={};previous={};return;}
  const button=i=>!!gp.buttons[i]?.pressed;
  const axis=i=>Math.abs(gp.axes[i])>.18 ? gp.axes[i] : 0;
  const x = axis(0) || (Number(button(15))-Number(button(14)));
  const y = axis(1) || (Number(button(13))-Number(button(12)));
  const a=button(0)||button(9), b=button(1);
  const dir = Math.abs(x)>.5 ? Math.sign(x) : Math.abs(y)>.5 ? Math.sign(y)*2 : 0;
  pad={connected:true, x, forward:gp.buttons[7]?.value>.14, dive:gp.buttons[6]?.value>.2};
  // Track held buttons without treating the start press as a new input on resume.
  if (el('game').inert) { previous={a,b,dir}; return; }
  if (b&&!previous.b) back();
  else if (a&&!previous.a) accept();
  else if (dir && (previous.dir!==dir || now>repeatAt) && (modal() || mode()!=='playing')) {
    move(Math.abs(dir)===1?{x:dir}:{y:dir/2});
    repeatAt=now+(previous.dir===dir?150:360);
  }
  previous={a,b,dir};
}
requestAnimationFrame(poll);

