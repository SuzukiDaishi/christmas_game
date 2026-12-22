import * as THREE from 'three';
import { threatenedByBird } from './eagle.js';
import { formatTime, positionInRace } from './race.js';
import {
  BRIDGE, BRIDGE_WIDTH, FALL, FALLS, SECOND_FALL, FINISH,
  canClearFall, takeoffZone, safeWater, nextFall, waterLevel,
} from './route.js';
import { dishGuide } from './collection.js';
import { afterPaint } from './loading.js';
import { tint } from './museum.js';

export async function warmRaceHud(flare) {
  // Prefer software raster for this short, size-capped 2D overlay. Compiling
  // its gradient on the first pickup can stall the WebGL queue.
  flare.getContext('2d', { willReadFrequently: true });
  // Raster the clipped banner and rank glow during the last loading frame.
  // Fully transparent content gets culled. Leave the live HUD untouched.
  const sample = document.createElement('div');
  sample.setAttribute('aria-hidden', 'true');
  sample.style.cssText = 'position:absolute;inset:0;pointer-events:none;opacity:.002;overflow:hidden';
  const banner = document.createElement('div');
  banner.className = 'pickup-name';
  banner.style.willChange = 'transform,opacity';
  banner.textContent = '料理';
  const rank = document.createElement('div');
  rank.className = 'placing rank-up';
  rank.style.cssText = 'position:absolute;top:50%;left:50%';
  rank.appendChild(document.createElement('b')).textContent = '1';
  sample.append(banner, rank);
  document.body.append(sample);
  try {
    for (const animation of rank.getAnimations({ subtree: true })) {
      animation.currentTime = 125; // Peak of the ring and digit, before they fade.
      animation.pause();
    }
    await afterPaint();
  } finally {
    sample.remove();
  }
}

function setLabel(element, text) {
  if (element.textContent !== text) element.textContent = text;
}

function setHidden(element, hidden) {
  if (element.hidden !== hidden) element.hidden = hidden;
}

function placeName(s, beforeBridge, reached) {
  if (beforeBridge) return '石狩川 · 旭橋下流';
  if (reached) return '石狩川源流 · 石狩沢';
  if (s >= SECOND_FALL) return s < SECOND_FALL + 105 ? '石狩川 · 層雲峡 大函' : '石狩川 · 大雪山の原生林';
  return s >= FALL ? '石狩川 · 上川盆地の田園' : '石狩川 · 旭橋上流';
}

function objective(complete, beforeBridge, lip) {
  if (complete) return '到着';
  if (beforeBridge) return '橋をくぐる';
  if (lip === Infinity) return '浅瀬の産卵床へ';
  return lip === FALL ? '最初の滝を越える' : FALLS.indexOf(lip) + 1 + 'つ目の滝を越える';
}

export function createRaceHud(ui, initialRace, { firstMetre, mobile, reducedMotion }) {
  const courseProgress = (s) => THREE.MathUtils.clamp((s - firstMetre) / (FINISH - firstMetre), 0, 1);
  let lastBag = 0;
  let lastRank = null;
  const tags = initialRace.racers.map((swimmer, i) => {
    const label = document.createElement('span');
    label.textContent = swimmer === initialRace.player ? 'YOU' : 'CPU ' + (i + 1);
    ui['swimmer-tags'].append(label);
    return label;
  });
  for (const lip of FALLS) {
    if (lip <= firstMetre) continue;
    const tick = document.createElement('span');
    tick.className = 'cascade';
    tick.style.left = courseProgress(lip) * 100 + '%';
    ui.markers.before(tick);
  }
  const lastProgress = new Float64Array(initialRace.racers.length).fill(-1);
  const markers = initialRace.racers.map(() => ui.markers.appendChild(document.createElement('i')));
  const point = new THREE.Vector3();

  ui.region.addEventListener('animationend', () => {
    ui.region.hidden = true;
  });
  ui.rank.addEventListener('animationend', () => {
    ui.rank.parentElement.classList.remove('rank-up');
  });

  function reset() {
    ui.found.hidden = true;
    lastBag = 0;
    ui.region.hidden = true;
  }

  function showRegion(stage) {
    ui.region.querySelector('small').textContent = ['田舎エリア', '森エリア', '源流エリア'][stage];
    ui.region.querySelector('span').textContent = ['上川盆地', '層雲峡・大函', '石狩岳・石狩沢'][stage];
    ui.region.hidden = false;
  }

  function updateRank(race) {
    const rank = race.phase === 'racing' ? positionInRace(race) : null;
    if (rank === lastRank) return;
    const gained = rank !== null && lastRank !== null && rank < lastRank;
    lastRank = rank;
    const placing = ui.rank.parentElement;
    ui.rank.textContent = rank ?? '–';
    placing.classList.toggle('leading', rank === 1);
    // A second pass can happen before the first number has settled.
    if (gained && placing.classList.contains('rank-up')) {
      for (const animation of placing.getAnimations({ subtree: true })) {
        animation.currentTime = 0;
        animation.play();
      }
    }
    placing.classList.toggle('rank-up', gained);
  }

  function updateDishes(race) {
    const { player } = race;
    const guide = race.phase === 'racing' && dishGuide(race);
    const marker = ui['dish-guide'];
    setHidden(marker, !guide);
    if (guide) {
      const arrow = guide.direction < 0 ? '↖' : guide.direction > 0 ? '↗' : '↑';
      const label = arrow + '　料理まで ' + guide.distance + ' m';
      setLabel(marker, label);
      marker.style.color = tint[guide.tier];
    }
    const boosting = !player.foodStop && (player.burst > 0 || player.foodBoost > 0);
    setHidden(ui.burst, !boosting);
    ui.game.classList.toggle('boosting', boosting);
    if (race.bag.length > lastBag) {
      lastBag = race.bag.length;
      const dish = race.bag.at(-1);
      const found = ui.found;
      found.textContent = dish.name;
      found.style.color = tint[dish.tier];
      found.hidden = false;
      const pop = reducedMotion.matches ? [] : [
        { transform: 'translateX(-50%) scale(.8)' },
        { transform: 'translateX(-50%) scale(1.13)', offset: .08 },
        { transform: 'translateX(-50%) scale(1)', offset: .18 },
      ];
      const animation = found.animate([...pop, {opacity:1,offset:.72},{opacity:0}],{duration:1500});
      animation.onfinish = () => { if (!found.getAnimations().length) found.hidden=true; };
    }
  }

  function updateSignal(race) {
    setHidden(ui['grid-guide'], race.phase !== 'grid');
    const signal =
      race.phase === 'countdown'
        ? String(Math.ceil(race.countdown))
        : race.phase === 'racing' && race.time < 0.9
          ? 'GO!'
          : '';
    if (signal !== ui.signal.textContent) {
      ui.signal.textContent = signal;
      ui.signal.hidden = !signal;
      if (signal)
        ui.signal.animate(
          [
            { opacity: 0.25, scale: 1.38 },
            { opacity: 1, scale: 1 },
          ],
          { duration: 210 },
        );
    }
  }

  function updateMessage(race, lip, zone, safe, { pad, underwater, backingUp }) {
    const { player } = race;
    const toFall = lip - player.s;
    let text = '';
    const ready = !player.airborne && canClearFall(lip, player.s, player.speed);
    const targeted = race.bears.find((b) => b.target === player);
    const nearby = !safe && race.bears.some((b) =>
      b.s >= player.s && Math.hypot(b.x - player.x, b.s - player.s) < 15);
    const bird = race.eagle;
    const cue = !underwater && threatenedByBird(player, bird);
    if (player.carried) text = bird.kind === 'hawk' ? '鷹に捕まった！' : '鷲に捕まった！';
    else if (cue) text = (bird.kind === 'crow' ? 'カラスの群れ' : bird.kind === 'hawk' ? '鷹' : '鷲') + '！ 潜れ！';
    else if (player.slowed > 0) text = 'カラスに襲われて減速中';
    else if (player.thrown) text = 'ヒグマにはたかれた！';
    else if (targeted && !player.airborne)
      text = targeted.phase === 'swipe' ? '今だ、ジャンプ！' : 'ヒグマ接近　左右にかわそう';
    else if (nearby && !player.airborne) text = '前方にヒグマ';
    else if (ready) text = underwater ? '今だ、水中ジャンプ！' : '今だ、ジャンプ！';
    else if (zone && !player.airborne && (toFall < zone.near || (player.notice > 0 && toFall < zone.far))) {
      text = '少し下がって、もう一度助走しよう';
    } else if (zone && safe && !player.airborne) {
      text = toFall <= zone.far ? 'もっと加速して助走しよう'
        : (mobile.matches ? '残り' : '加速して、残り') + Math.ceil(zone.near) + '〜' + Math.floor(zone.far) + 'mでジャンプ';
    } else if (race.phase === 'countdown') {
      text = mobile.matches ? '「潜水」から「跳ぶ」へ滑らせて加速'
        : pad.connected ? 'LT / L2 で潜って A / × で跳ぶと加速' : 'E で潜って Space で跳ぶと加速';
    }
    if (backingUp) text = 'もう一度助走中…';
    setLabel(ui.message, text);
    ui.message.classList.toggle('ready', ready);
    ui.message.classList.toggle('danger', !!targeted || nearby || player.thrown || player.carried);
    ui.message.classList.toggle('bird-cue', cue);
    setHidden(ui.message, !text);
  }

  function update(race, state) {
    const { mode, pad } = state;
    const { player } = race;
    const bridgeExit = BRIDGE + BRIDGE_WIDTH / 2;
    const beforeBridge = player.s < bridgeExit;
    const lip = nextFall(player.s);
    const reached = lip === Infinity;
    const routeProgress = courseProgress(player.s);
    const remaining = Math.ceil(Math.max(0, (reached ? FINISH : beforeBridge ? bridgeExit : lip) - player.s));
    setLabel(ui.place, placeName(player.s, beforeBridge, reached));
    setLabel(ui.objective, objective(mode === 'complete', beforeBridge, lip));
    updateRank(race);
    setLabel(ui.timer, formatTime(race.time));
    setLabel(ui.collected, '料理 ' + race.bag.length + '/' + race.pickups.length);
    ui.game.classList.toggle('with-pad', !!pad.connected && !mobile.matches);
    updateDishes(race);
    updateSignal(race);
    race.racers.forEach((swimmer, i) => {
      const part = courseProgress(swimmer.s);
      setHidden(markers[i], !!swimmer.dead);
      if (lastProgress[i] === part) return;
      lastProgress[i] = part;
      markers[i].style.left = part * 100 + '%';
    });
    if (ui.progress.value !== routeProgress) ui.progress.value = routeProgress;
    const toFall = lip - player.s;
    const zone = takeoffZone(lip);
    const safe = safeWater(player.s);
    const distance = zone && safe ? toFall.toFixed(1) : remaining;
    setLabel(ui.distance, mode === 'complete' ? 'ゴール' : distance + ' m');
    updateMessage(race, lip, zone, safe, state);
  }

  function updateTags(race, camera, visible, wearingHat) {
    const showing = visible && race.time < 1.5;
    setHidden(ui['swimmer-tags'], !showing);
    if (!showing) return;
    ui['swimmer-tags'].style.opacity = Math.min(1, (1.5 - race.time) * 2);
    camera.updateMatrixWorld();
    race.racers.forEach((racer, i) => {
      const lift = racer === race.player && wearingHat ? .43 : .255;
      point.set(racer.x, waterLevel(racer.s) + lift, -racer.s - 0.38).project(camera);
      tags[i].style.left = (1 + point.x) * 50 + '%';
      tags[i].style.top = (1 - point.y) * 50 + '%';
    });
  }

  return { reset, showRegion, update, updateTags };
}
