import * as THREE from 'three';
import './outcomes.css';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { quality, lite, raceSaveState, display, rememberInterruption } from './app.js';
import { drawingRatio, frameBudget, mobileResolution } from './quality.js';
import { holdDeathActions } from './controls.js';
import { createRaceInput } from './race-input.js';
import { afterPaint, displayProgress, prepareView, waitForMedia } from './loading.js';
import { watchGraphics } from './graphics-recovery.js';
import { warmCourse } from './warmup.js';
import { advanceEagle } from './eagle.js';
import { createFrameStats } from './frame-stats.js';
import { createRaceHud, warmRaceHud } from './race-hud.js';
import { createRaceCamera } from './race-camera.js';
import { createBirdViews } from './eagle-view.js';
import { RiverAudio } from './river-audio.js';
import { createFishModels } from './fish-models.js';
import { createBearView } from './bear-view.js';
import { createImpacts } from './impact.js';
import { createSelection } from './selection.js';
import {
  advanceRace,
  chooseOpponentModels,
  createRace,
  createForestRace,
  createSourceRace,
  SOURCE_START,
  createRuralRace,
  RURAL_START,
  FOREST_START,
  formatTime,
  finishStandings,
  positionInRace,
} from './race.js';
import {
  BRIDGE,
  FALLS,
  SECOND_FALL,
  THIRD_FALL,
  SUBMERGED,
  riverCenter,
  START,
  waterLevel,
} from './route.js';
import { createCelebration } from './celebration.js';
import { drawPickup } from './pickup-fx.js';
import { afterAwards, bankDishes, placeDishes, revealDuration } from './collection.js';
import { prepareDinner, DINNER_END } from './dinner.js';
import { dishes } from './dishes.js';
import { known, reveal, tint } from './museum.js';

const byId = (name) => document.getElementById(name);
const ui = Object.fromEntries(
  [
    'game',
    'river',
    'intro',
    'start',
    'grid-loading',
    'recovering',
    'route',
    'rank',
    'timer',
    'collected',
    'found',
    'burst',
    'dish-guide',
    'signal',
    'region',
    'grid-guide',
    'swimmer-tags',
    'result-time',
    'place',
    'objective',
    'progress',
    'markers',
    'distance',
    'view',
    'touch-left',
    'touch-right',
    'touch-dive',
    'touch-jump',
    'restart',
    'choose',
    'mute',
    'credits-button',
    'credits',
    'play-hud',
    'message',
    'death',
    'death-retry',
    'finish',
    'finish-title',
    'continue',
    'unlocks',
    'dinner',
  ].map((name) => [name, byId(name)]),
);
const gridLoading = ui['grid-loading'];

const smooth = THREE.MathUtils.damp;
const dryFog = new THREE.Color(0xc7d9e0);
const forestFog = new THREE.Color(0xb6c9bd);
const wetFog = new THREE.Color(0x185053);
const springFog = new THREE.Color(0x367e79);
const morning = new THREE.Color(0xffefd0);
const clock = { value: 0 };
const swimTime = { value: 0 };
const pixels = new THREE.Vector2();
const params = new URLSearchParams(location.search);
const [newRace, firstMetre] = selectCourse(params.get('start'));

function selectCourse(start) {
  switch (start) {
    case 'source':
      return practice(createSourceRace, SOURCE_START, '石狩岳', '源流エリア練習　石狩沢から産卵床へ');
    case 'rural':
      return practice(createRuralRace, RURAL_START, '上川盆地', '田舎エリア練習　田園から源流へ');
    case 'forest':
      return practice(createForestRace, FOREST_START, '層雲峡', '森エリア練習　大函から源流へ');
    default:
      return [createRace, START];
  }

  function practice(create, metre, region, title) {
    document.querySelector('.course-info small').textContent = '北海道・' + region + '　／　9月の朝';
    document.querySelector('.course-info strong').textContent = title;
    document.querySelector('.result-label').textContent = start.toUpperCase() + ' PRACTICE';
    return [create, metre];
  }
}

const lowQuality = quality !== 'high';
const fishModels = createFishModels(clock, { lite, lowQuality });

const mobile = matchMedia('(pointer: coarse)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const pickupFlare = byId('pickup-flare');
let mode = 'loading';
let race = newRace();
let player = race.player;
let underwaterView = false;

const hud = createRaceHud(ui, race, { firstMetre, mobile, reducedMotion });
const input = createRaceInput(ui, { getMode: () => mode, getPlayer: () => player, mobile });

function setMode(next) {
  if (lite) raceSaveState(next);
  mode = next;
  ui.game.dataset.mode = next;
  ui.game.classList.remove('spawning');
  ui.intro.hidden = next !== 'intro';
  byId('back-home').hidden = next !== 'intro';
  ui.unlocks.hidden = next !== 'unlocks';
  ui.dinner.hidden = next !== 'dinner';
  ui.death.hidden = next !== 'dead';
  if (next === 'dead') {
    holdDeathActions(ui.death.querySelectorAll('button'));
    byId('death-title').focus();
  }
  for (const element of [ui.route, ui.view, ui.restart, ui.choose, ui['play-hud']]) {
    element.hidden = next !== 'playing';
  }
  ui.finish.hidden = next !== 'complete';
  if (next !== 'complete') delete ui.game.dataset.result;
  if (next === 'complete') {
    const rank = positionInRace(race);
    ui.game.dataset.result = ['gold','silver','bronze'][rank - 1] ?? 'missed';
    ui['result-time'].textContent = rank + '位 / 5体　　' + formatTime(race.time);
    ui.continue.focus();
  }
}

function setView(underwater) {
  if (underwater === underwaterView) return;
  underwaterView = underwater;
  ui.view.setAttribute('aria-pressed', String(underwater));
  ui.view.firstChild.textContent = underwater ? '潜水中 ' : '潜水 ';
}

ui.start.addEventListener('click', () => {
  if (mode === 'error') location.reload();
});

function addLights(scene, sunDirection) {
  scene.add(new THREE.HemisphereLight(0xc5ddec, 0x9e8b6d, 1.65));
  const sun = new THREE.DirectionalLight(0xffe4ba, 2.95);
  sun.position
    .copy(sunDirection)
    .multiplyScalar(179)
    .add(new THREE.Vector3(0, 0, -BRIDGE));
  sun.target.position.set(0, 0, -BRIDGE);
  sun.castShadow = true;
  sun.shadow.mapSize.set(lowQuality ? 768 : 2048, lowQuality ? 768 : 2048);
  Object.assign(sun.shadow.camera, { left: -98, right: 98, top: 98, bottom: -98, near: 6, far: 345 });
  sun.shadow.normalBias = 0.105;
  sun.shadow.bias = -0.0002;
  sun.shadow.camera.updateProjectionMatrix();
  scene.add(sun, sun.target);
  // Static scenery only. Refresh the sun's shadow map at overlapping intervals
  // so it follows the race beyond the bridge without rendering it every frame.
  return (s) => {
    const center = BRIDGE + Math.max(0, Math.floor((s - BRIDGE + 32) / 84)) * 84;
    if (sun.target.position.z === -center) return false;
    sun.target.position.set(riverCenter(center), waterLevel(center), -center);
    sun.position.copy(sunDirection).multiplyScalar(179).add(sun.target.position);
    return true;
  };
}

function createRenderer() {
  const renderer = new THREE.WebGLRenderer({
    canvas: ui.river,
    alpha: true,
    antialias: !lowQuality,
    powerPreference: lite ? 'default' : 'high-performance',
  });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.03;
  renderer.shadowMap.enabled = !lowQuality;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  return renderer;
}

const fishNames = ['秋サケ', '銀毛のサケ', '切り身'];
async function loadWorld(scene, progress) {
  const { addScenery, addWater, sunDirection, assets } = lite
    ? await import('./mobile-world.js')
    : await import('./desktop-world.js');
  progress.done('world');
  const moveSun = addLights(scene, sunDirection);
  const fish = (name, i) => progress.model(name, notify =>
    fishModels.loadFish(assets[name], fishNames[i], i === 2, notify));
  const predator = name => progress.model(name, notify =>
    new GLTFLoader().loadAsync(assets[name], notify));
  async function scenery() {
    progress.stage('川と森を生成中');
    await afterPaint();
    const world = await addScenery(scene, clock, lowQuality);
    const panorama = await world.panorama;
    progress.done('scenery');
    return { ...world, panorama };
  }
  const [{ skySubmerged, updateForest, updateRedd, panorama }, autumn, silver, fillet, grizzly, eagle, raven] = await Promise.all([
    scenery(), fish('salmon', 0), fish('silver', 1), fish('fillet', 2),
    predator('bear'), predator('eagle'), predator('raven'),
  ]);
  const water = addWater(scene, clock, lowQuality, panorama);
  const celebration = createCelebration(scene, lite);
  const birds = createBirdViews(scene, eagle.scene, raven.scene);
  const { showBirds } = birds;
  const showBears = createBearView(scene, grizzly.scene, race.bears.length);
  progress.done('river');
  const models = [autumn, silver, fillet];
  const impacts = createImpacts(scene, models, race.racers.length);
  return { models, moveSun, skySubmerged, updateForest, updateRedd,
    water, celebration, birds, showBirds, showBears, impacts };
}

export async function boot({ audio, goHome, controls, progress, fail }) {
  const scene = new THREE.Scene();
  // The reflector renders this scene a second time with the very same poses.
  // Update world matrices once, immediately before the main camera draw.
  scene.matrixAutoUpdate = false;
  scene.matrixWorldAutoUpdate = false;
  scene.fog = new THREE.FogExp2(dryFog, 0.0048);
  scene.background = lite ? scene.fog.color : dryFog;
  const camera = new THREE.PerspectiveCamera(56, 1, 0.036, lite ? 180 : 730);
  const raceCamera = createRaceCamera(camera);
  let afterJump = 0;
  let inCut = false;
  let previousFrame = 0;
  let renderer;
  try {
    renderer = createRenderer();
  } catch (error) {
    byId('load-failed').querySelector('p').textContent =
      '3D描画を開始できませんでした。ほかのタブを閉じて再読み込みしてください。プレイにはWebGL 2が必要です。';
    throw error;
  }
  let interrupted = false;
  let preparing = null;
  let limitFrames = display.steady;
  const needsLimit = frameBudget();
  let sampleResolution = lite && !limitFrames && devicePixelRatio >= 1.25 ? mobileResolution() : null;
  let qualityLimit = lowQuality ? 1 : 1.35;
  let screenRatio = 0;
  const stats = params.get('stats') === '1' ? createFrameStats(
    () => quality + ' ' + pixels.x + '×' + pixels.y + ' ×' + renderer.getPixelRatio().toFixed(2)) : null;

  function resize() {
    if (document.hidden || renderer.getContext().isContextLost()) return;
    // The installed game can fill more than innerHeight during iOS startup.
    const w = Math.max(1, ui.game.clientWidth), h = Math.max(1, ui.game.clientHeight);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.83 ? 64 : 56;
    camera.updateProjectionMatrix();
    screenRatio = window.devicePixelRatio;
    const ratio = drawingRatio(w, h, screenRatio, qualityLimit);
    // Set both at once. Updating the ratio on the old viewport first can
    // allocate a full 4K buffer when moving the window to a smaller monitor.
    if (renderer.getPixelRatio() !== ratio ||
        ui.river.width !== Math.floor(w * ratio) || ui.river.height !== Math.floor(h * ratio)) {
      renderer.setDrawingBufferSize(w, h, ratio);
    }
    renderer.getDrawingBufferSize(pixels);
  }

  let sound;
  function prepareAudio() {
    if (sound || !audio) return;
    try {
      sound = new RiverAudio(audio, undefined, undefined, { lite });
      return sound.ready;
    } catch (error) {
      console.warn('音声を開始できませんでした', error);
    }
  }
  const worldReady = loadWorld(scene, progress);
  const audioReady = prepareAudio();
  const world = await worldReady;
  if (!renderer.getContext().isContextLost())
    await warmCourse(renderer, scene, world, (fraction, label) => progress.graphics(fraction, label));
  progress.graphics(.9, '音楽と効果音を準備中');
  await waitForMedia(audioReady, 2000);
  progress.done('graphics');
  progress.stage('描画の最終確認');
  await warmRaceHud(pickupFlare);
  if (renderer.getContext().isContextLost()) {
    rememberInterruption();
    byId('load-failed').querySelector('p').textContent =
      '起動中に3D描画が中断されました。再読み込みしてもう一度お試しください。';
    throw new Error('WebGL context lost during startup');
  }
  resize();
  new ResizeObserver(resize).observe(ui.game);
  const choices = world.models;
  const [autumn, silver, fillet] = choices;
  const models = { autumn, silver, fillet };
  const { spines, makeOpponent, updateFish } = fishModels;
  const picker = createSelection(renderer, models, spines, lite);
  let playerModel;
  let rivals = [];
  let submersion = 0;
  let winners = [];
  let added = [];
  let dinner;
  let audioTime;
  let ceremonyAge = 0;
  function clearDinner() {
    dinner?.dispose();
    dinner = null;
    audioTime = undefined;
  }
  function syncAudio() {
    const paused = interrupted || !!preparing || document.hidden || ui.credits.open;
    sound?.pause(paused || !['playing','dead','complete','unlocks','dinner'].includes(mode));
    if (mode === 'dinner') dinner.pause(paused);
  }
  document.addEventListener('visibilitychange', syncAudio);
  ui['credits-button'].addEventListener('click', syncAudio);
  ui.credits.addEventListener('close', syncAudio);

  function toggleMute() {
    if (!sound || ui.mute.hidden) return;
    sound.muted = !sound.muted;
    ui.mute.setAttribute('aria-pressed', String(sound.muted));
    ui.mute.title = sound.muted ? '音楽と効果音をオンにする (M)' : '音楽と効果音をミュート (M)';
    if (!sound.muted) syncAudio();
  }
  ui.mute.addEventListener('click', toggleMute);
  addEventListener('keydown', (event) => {
    if (event.code === 'KeyM' && !event.repeat && !event.altKey && !event.ctrlKey && !event.metaKey && !ui.credits.open)
      toggleMute();
  });
  function splash(x, y, s, scale, count) {
    world.water.splash(x, y, s, scale, count);
    sound?.splash(x, y, s, scale);
  }

  function removeRivals() {
    for (const rival of rivals) scene.remove(rival.fish);
    rivals = [];
  }

  function loadView(title, stages, setup, draw) {
    if (preparing || interrupted) return;
    input.clear();
    ui.game.inert = true;
    gridLoading.querySelector('h2').textContent = title;
    gridLoading.hidden = false;
    preparing = prepareView({
      setup, draw, stages,
      report: (percent, label) => displayProgress(gridLoading, percent, label),
    });
    syncAudio();
  }

  function restart() {
    loadView('スタート地点へ', ['サケを配置中', 'コースを描画中', 'スタート地点を表示中'],
      setupRace, () => drawRace(0, 0, true));
  }

  function updateHud() {
    hud.update(race, { mode, pad: controls(), underwater: underwaterView, backingUp: input.backingUp });
  }

  function setupRace() {
    clearDinner();
    // Some browsers only permit AudioContext creation at the start button.
    const pendingAudio = prepareAudio();
    sound?.reset();
    ceremonyAge = 0;
    world.impacts.reset();
    playerModel.fish.visible = true;
    removeRivals();
    rivals = chooseOpponentModels(models, playerModel.fish).map(makeOpponent);
    scene.add(...rivals.map((rival) => rival.fish));
    world.impacts.prepare(playerModel.fish, 0);
    rivals.forEach((rival, i) => world.impacts.prepare(rival.fish, i + 1));
    submersion = 0;
    race = newRace();
    placeDishes(race, dishes, known);
    const photos = world.celebration.reset(race.pickups, renderer);
    input.resetRunUp();
    hud.reset();
    pickupFlare.hidden = true;
    player = race.player;
    afterJump = 0;
    raceCamera.reset();
    setView(false);
    if (document.activeElement instanceof HTMLButtonElement) document.activeElement.blur();
    setMode('playing');
    ui.mute.hidden = !sound;
    syncAudio();
    updateHud();
    return Promise.all([waitForMedia(photos, 650), waitForMedia(pendingAudio, 2000)]);
  }

  function choose() {
    if (preparing || interrupted) return;
    clearDinner();
    world.impacts.reset();
    if (playerModel) playerModel.fish.visible = true;
    inCut = false;
    ui.game.classList.remove('cinematic');
    removeRivals();
    setMode('intro');
    ui.start.disabled = true;
    ui.mute.hidden = true;
    sound?.reset({ immediate: true });
    loadView('サケを選択', ['サケを準備中', 'モデルを描画中', '選択画面を表示中'],
      () => picker.open(), () => picker.render(0));
  }
  function startSelected() {
    if (mode !== 'intro' || preparing || interrupted) return;
    if (!audio && window.AudioContext) {
      try {
        audio = new AudioContext();
      } catch (error) {
        console.warn('音声を開始できませんでした', error);
      }
    }
    const fish = picker.take();
    playerModel = { fish, phase: swimTime };
    scene.add(fish);
    renderer.shadowMap.needsUpdate = !lowQuality;
    restart();
  }
  ui.restart.addEventListener('click', restart);
  ui.continue.addEventListener('click', advanceCeremony);
  byId('after-album').addEventListener('click', () => {
    if (mode === 'unlocks') serveDinner();
  });
  ui['death-retry'].addEventListener('click', restart);
  byId('death-choose').addEventListener('click', choose);
  addEventListener('keydown', input.handleKey);
  ui.choose.addEventListener('click', choose);

  ui.start.addEventListener('click', startSelected);
  addEventListener('keydown', (event) => {
    if (ui.game.inert || mode !== 'intro' || ui.credits.open || event.altKey || event.ctrlKey || event.metaKey) return;
    if (['ArrowLeft', 'KeyA', 'ArrowRight', 'KeyD'].includes(event.code)) {
      event.preventDefault();
      if (!event.repeat) picker.cycle(event.code === 'ArrowLeft' || event.code === 'KeyA' ? -1 : 1);
    } else if (
      event.code === 'Enter' &&
      (event.target === document.body || event.target.matches('.choice[aria-pressed="true"]'))
    ) {
      event.preventDefault();
      if (!event.repeat) startSelected();
    }
  });
  const reloadGame = byId('reload-game');
  const recovery = ui.recovering;
  reloadGame.onclick = () => location.reload();
  function limitRendering() {
    sampleResolution = null;
    limitFrames = true;
    qualityLimit = 1;
  }

  function suspendGraphics(paused) {
    interrupted = paused;
    previousFrame = 0;
    input.clear();
    ui.game.inert = paused || !!preparing;
    reloadGame.hidden = true;
    recovery.hidden = !paused;
    syncAudio();
  }
  let recoveryId = 0;
  watchGraphics(ui.river, {
    pause() {
      recoveryId++;
      rememberInterruption();
      displayProgress(recovery, 0, '3D描画の復旧を待っています。復旧すると自動で再開します。');
      suspendGraphics(true);
    },
    restore() {
      if (renderer.getContext().isContextLost()) throw new Error('WebGL context still lost');
      displayProgress(recovery, 50, '描画設定を復元中');
      limitRendering();
      renderer.shadowMap.needsUpdate = !lowQuality;
      preparing?.restore();
      reloadGame.hidden = true;
      // Keep the game paused until the restored drawing buffer is ready.
      const id = recoveryId;
      requestAnimationFrame(async () => {
        if (id !== recoveryId || renderer.getContext().isContextLost()) return;
        try {
          resize();
          await warmCourse(renderer, scene, world, (fraction, label) => {
            if (id === recoveryId) displayProgress(recovery, 50 + Math.round(fraction * 49), label);
          });
          if (id !== recoveryId || renderer.getContext().isContextLost()) return;
          displayProgress(recovery, 100, '描画設定の復元が完了しました');
          requestAnimationFrame(() => {
            if (id === recoveryId && !renderer.getContext().isContextLost()) suspendGraphics(false);
          });
        } catch (error) {
          console.warn('3D描画を復旧できませんでした', error);
          reloadGame.hidden = false;
        }
      });
    },
    offerReload() {
      reloadGame.hidden = false;
    },
  });

  function finishLoading() {
    preparing = null;
    gridLoading.hidden = true;
    ui.game.inert = false;
  }

  function stepLoading() {
    previousFrame = 0;
    try {
      if (!preparing.step(renderer.getContext())) return false;
    } catch (error) {
      finishLoading();
      fail(error);
      return false;
    }
    finishLoading();
    if (mode === 'intro') {
      ui.start.disabled = false;
      ui.start.focus({preventScroll:true});
    }
    syncAudio();
    return true;
  }

  function updateFrameBudget(frameMs) {
    const active = mode === 'playing' && race.phase === 'racing' && !ui.credits.open;
    const countdown = mode === 'playing' && !ui.credits.open && race.phase === 'countdown'
      && race.countdown < 2.7 && race.countdown > .35;
    const sampleMs = countdown || active ? frameMs : 0;
    const previousLimit = qualityLimit;
    if (lite && !limitFrames && needsLimit(sampleMs)) {
      limitRendering();
    } else if (sampleResolution) {
      qualityLimit = sampleResolution(sampleMs, countdown);
    }
    if (qualityLimit !== previousLimit || screenRatio !== window.devicePixelRatio) resize();
    stats?.(active ? frameMs : 0, race, afterJump, underwaterView);
  }

  function drawSelection(elapsed) {
    swimTime.value += elapsed * 2.45;
    for (const model of choices) {
      const t = swimTime.value;
      spines.get(model).bend(t + 0.24 * Math.sin(t), model.userData.fillet ? 0.005 : 0.044, 0, false,
        { beat: t * 1.9, load: 0.08, roll: 0.062 * Math.sin(0.83 * t) });
    }
    picker.render(elapsed);
  }

  function stepRace(dt) {
    afterJump = Math.max(0, afterJump - dt);
    const events = advanceRace(race, input.read(controls()), dt, splash);
    ui.game.classList.toggle('spawning', race.phase === 'spawning');
    setView(player.dive >= SUBMERGED);
    if (events.landed) {
      afterJump = 0.14;
      const stage = FALLS.indexOf(player.jumpLip);
      if (player.s >= player.jumpLip && stage !== -1) hud.showRegion(stage);
    }
    if (player.dead) {
      input.clear();
      setView(false);
      ceremonyAge = 0;
      setMode('dead');
    } else if (events.complete) {
      input.clear();
      showAwards();
    }
    updateHud();
    return events.elapsed;
  }

  function stepDeath(elapsed) {
    elapsed *= player.deathAge < 0.7 ? 0.55 : 1;
    for (const bear of race.bears) {
      bear.speed = 0;
      if (bear.phase === 'recover') bear.age += elapsed;
    }
    if (race.eagle.phase === 'leave') advanceEagle(race.eagle, race, elapsed);
    return elapsed;
  }

  function stepDinner(dt) {
    // Follow the audio clock through dropped frames. Silent browsers still
    // complete the sequence even if their AudioContext never starts.
    const now = sound?.context.state === 'running' ? sound.context.currentTime : undefined;
    ceremonyAge += now != null && audioTime != null ? now - audioTime : dt;
    audioTime = now;
    if (ceremonyAge >= DINNER_END) return goHome();
    dinner.update(ceremonyAge, !sound?.clips.feast || sound.muted || now == null);
    sound?.updateDinner(camera, race.bag.length, ceremonyAge);
  }

  function stepUnlocks(dt) {
    ceremonyAge += dt;
    sound?.updateUnlocks(camera, added.length, ceremonyAge);
    if (ceremonyAge > revealDuration(added.length) && !race.storageError) serveDinner();
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden || interrupted) {
      previousFrame = 0;
      return;
    }
    if (preparing && !stepLoading()) return;
    const frameMs = previousFrame ? now - previousFrame : 0;
    if (limitFrames && previousFrame && frameMs < 1000 / 30 - 2) return;
    const dt = previousFrame ? Math.min(0.16, frameMs / 1000) : 1 / 60;
    previousFrame = now;
    updateFrameBudget(frameMs);

    const paused = ui.credits.open;
    let elapsed = paused ? 0 : dt;
    switch (mode) {
      case 'intro':
        return drawSelection(elapsed);
      case 'dinner':
        if (!paused) stepDinner(dt);
        return;
      case 'unlocks':
        if (!paused) stepUnlocks(dt);
        return;
      case 'complete':
        if (!paused) {
          ceremonyAge += dt;
          if (ceremonyAge > 8.5) return advanceCeremony();
        }
        break;
      case 'playing':
        if (!paused) elapsed = stepRace(dt);
        break;
      case 'dead':
        if (!paused) ceremonyAge += dt;
        break;
      default:
        return;
    }
    // A fatal collision also slows the impact frame, before the death timer starts.
    if (mode === 'dead') elapsed = stepDeath(elapsed);
    drawRace(elapsed, dt, paused);
  }

  function drawRace(elapsed, dt, paused) {
    clock.value += elapsed;
    const { showBears, showBirds, celebration, impacts, skySubmerged, updateForest, updateRedd, water, moveSun } = world;
    showBears(race.bears, clock.value, elapsed, splash, lite ? player.s : undefined);
    showBirds(race.eagle, clock.value);
    const complete = mode === 'complete';
    celebration.update(race,clock.value,complete);
    if (complete) {
      winners.forEach((fish,i) => spines.get(fish).bend(clock.value*3+i,.024,0,false,
        {beat:clock.value*4, load:.12,roll:0}));
      celebration.awards(camera,ceremonyAge,winners,winners.indexOf(playerModel.fish),reducedMotion.matches);
    } else {
      updateFish(playerModel, player, elapsed, race.time);
      rivals.forEach((rival, i) => updateFish(rival, race.opponents[i], elapsed, race.time));
      impacts.update(player, playerModel.fish, elapsed, 0);
      rivals.forEach((rival, i) => impacts.update(race.opponents[i], rival.fish, elapsed, i + 1));
      const cut = player.attemptingFall || afterJump > 0;
      raceCamera.update(race, player.foodStop ? 0 : dt, {
        underwater: underwaterView, cinematic: cut, cutChanged: cut !== inCut, reducedMotion: reducedMotion.matches,
      });
      if (cut !== inCut) {
        ui.game.classList.toggle('cinematic', cut);
        inCut = cut;
      }
      hud.updateTags(race, camera, mode === 'playing' && !underwaterView, picker.wearingHat);
    }
    const hideFlare = race.phase !== 'racing' || !(player.foodStop || player.foodBoost);
    if (pickupFlare.hidden !== hideFlare) pickupFlare.hidden = hideFlare;
    if (!pickupFlare.hidden) {
      const { tier } = race.bag.at(-1);
      drawPickup(pickupFlare, camera, player, tint[tier], tier, reducedMotion.matches, pixels);
    }
    const currentlyWet = camera.position.y < waterLevel(-camera.position.z) - 0.022;
    submersion = inCut ? 0 : smooth(submersion, currentlyWet ? 1 : 0, 10.5, dt);
    if (!paused) sound?.update(race, camera, submersion, ceremonyAge, clock.value);
    skySubmerged.value = submersion;
    const cinematic = inCut || complete || player.spawn || player.dead;
    updateForest(player.s, submersion, camera, cinematic);
    updateRedd(race);
    const woods = THREE.MathUtils.smoothstep(player.s, SECOND_FALL - 13, SECOND_FALL + 18);
    const alpine = THREE.MathUtils.smoothstep(player.s, THIRD_FALL + 4, THIRD_FALL + 42);
    scene.fog.color.copy(dryFog).lerp(forestFog, woods).lerp(morning, alpine * 0.68)
      .lerp(wetFog, submersion).lerp(springFog, alpine * submersion);
    const dryDensity = lite ? 0.013 + 0.006 * woods - 0.004 * alpine : 0.0048 + 0.0135 * woods - 0.007 * alpine;
    scene.fog.density = THREE.MathUtils.lerp(dryDensity, 0.135 - 0.036 * alpine, submersion);
    water.update(clock.value, elapsed, race, pixels, camera, submersion, cinematic);
    if (!lowQuality && moveSun(player.s)) renderer.shadowMap.needsUpdate = true;
    // The world root is fixed at identity. Inactive impact rigs, unloaded
    // reaches and offscreen animals will update when they become visible.
    for (const child of scene.children) if (child.visible) child.updateMatrixWorld();
    renderer.render(scene, camera);
  }

  function showAwards() {
    const results = finishStandings(race);
    const place = results.indexOf(player);
    const earnedHat = picker.finish(player, results);
    byId('result-label').textContent = earnedHat ? 'サンタ帽を獲得！ 次回から着用できます' : 'RACE RESULT';
    const title = ui['finish-title'];
    if (place < 3) {
      title.textContent = ['優勝','準優勝','3位入賞'][place];
    } else {
      const gap = player.finishTime - results[2].finishTime;
      const target = document.createElement('small');
      target.textContent = '表彰台まで';
      title.replaceChildren(target, gap < .01 ? 'あと一歩' : 'あと' + gap.toFixed(2) + '秒');
    }
    added = bankDishes(race,known);
    dinner = prepareDinner(ui.dinner, race.bag, reducedMotion.matches, renderer, playerModel.fish);
    sound?.prepareDinner();
    sound?.prepareAlbum(added.length);
    ceremonyAge = 0;
    const list = byId('standings');
    list.replaceChildren();
    winners = [];
    results.forEach((swimmer,i)=>{
      const mine = swimmer === player;
      const fish = mine ? playerModel.fish : rivals[swimmer.index].fish;
      fish.visible = false;
      if (i < 3 && swimmer.finishTime != null) winners.push(fish);
      const li = document.createElement('li');
      if (mine) li.classList.add('mine');
      const who = mine ? 'YOU' : 'CPU ' + (swimmer.index+1);
      const finish = swimmer.finishTime != null;
      const result = finish ? formatTime(swimmer.finishTime) : 'DNF';
      for (const value of [finish ? i+1 : '—',who,fish.name,result]) {
        const part = document.createElement('span');
        part.textContent = value;
        li.append(part);
      }
      list.append(li);
    });
    ui.continue.textContent = added.length ? '図鑑に登録　→' : '次へ　→';
    setMode('complete');
  }
  function advanceCeremony() {
    if (mode !== 'complete') return;
    const next = afterAwards(race.bag, added);
    if (next === 'dinner') return serveDinner();
    sound?.reset({ immediate: true });
    ceremonyAge = 0;
    setMode('unlocks');
    reveal(added,race.storageError);
    ui.unlocks.querySelector('button').focus();
    syncAudio();
    sound?.updateUnlocks(camera, added.length, ceremonyAge);
  }
  function serveDinner() {
    sound?.reset();
    ceremonyAge = 0;
    setMode('dinner');
    dinner.update(0);
    ui.dinner.querySelector('button').focus({preventScroll:true});
    syncAudio();
    audioTime = sound?.context.state === 'running' ? sound.context.currentTime : undefined;
    sound?.updateDinner(camera, race.bag.length, 0);
  }
  requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => {
    previousFrame = 0;
    if (!document.hidden) resize();
  });
  return {
    jump() { if (mode === 'playing') player.jumpBuffer = .12; },
    menu(next) {
      if (next === 'intro') return choose();
      if (mode === 'unlocks' || mode === 'dead' || mode === 'dinner') sound?.reset({ immediate: true });
      clearDinner();
      input.clear();
      ui.mute.hidden = true;
      ui.game.classList.remove('cinematic','boosting');
      setMode(next);
      syncAudio();
    },
  };
}
