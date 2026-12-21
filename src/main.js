import * as THREE from 'three';
import './outcomes.css';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { quality, lite, raceSaveState, display, rememberInterruption } from './app.js';
import { drawingRatio, frameBudget, mobileResolution } from './quality.js';
import { holdDeathActions, swimDirection } from './controls.js';
import { afterPaint, displayProgress, prepareView } from './loading.js';
import { watchGraphics } from './graphics-recovery.js';
import { warmPredators } from './warmup.js';
import { advanceEagle, flightFocus, threatenedByBird } from './eagle.js';
import { createBirdViews } from './eagle-view.js';
import { RiverAudio } from './river-audio.js';
import { createSpine, neutralizeStroke } from './body-motion.js';
import { animateSwimmer } from './swim.js';
import { createBearView } from './bear-view.js';
import { createImpacts } from './impact.js';
import { createSelection } from './selection.js';
import { lightBelowSurface } from './optics.js';
import { fanTail, reddCamera } from './redd.js';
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
  BRIDGE_WIDTH,
  heading,
  FALL,
  FALLS,
  SECOND_FALL,
  THIRD_FALL,
  canClearFall,
  takeoffZone,
  safeWater,
  SUBMERGED,
  nextFall,
  nearestFall,
  FINISH,
  PICKUP_BOOST,
  riverbed,
  riverCenter,
  START,
  waterLevel,
} from './route.js';
import { createCelebration } from './celebration.js';
import { drawPickup } from './pickup-fx.js';
import { afterAwards, bankDishes, dishGuide, placeDishes, revealDuration } from './collection.js';
import { prepareDinner, DINNER_END } from './dinner.js';
import { dishes } from './dishes.js';
import { known, reveal, tint } from './museum.js';

const byId = (name) => document.getElementById(name);
const gridLoading = byId('grid-loading');
const ui = Object.fromEntries(
  [
    'game',
    'river',
    'intro',
    'start',
    'load-error',
    'route',
    'rank',
    'timer',
    'signal',
    'region',
    'grid-guide',
    'swimmer-tags',
    'result-time',
    'place',
    'objective',
    'progress',
    'distance',
    'view',
    'restart',
    'choose',
    'mute',
    'credits-button',
    'credits',
    'play-hud',
    'message',
    'death',
    'finish',
    'finish-title',
    'continue',
    'unlocks',
    'dinner',
  ].map((name) => [name, byId(name)]),
);

const held = new Set();
const captured = new Map();
const movement = new Set([
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ShiftLeft',
  'ShiftRight',
  'KeyE',
]);
const gameKeys = new Set([...movement, 'Space', 'KeyR']);
const smooth = THREE.MathUtils.damp;
const dryFog = new THREE.Color(0xc7d9e0);
const forestFog = new THREE.Color(0xb6c9bd);
const wetFog = new THREE.Color(0x185053);
const springFog = new THREE.Color(0x367e79);
const morning = new THREE.Color(0xffefd0);
const aim = new THREE.Vector3();
const desired = new THREE.Vector3();
const look = new THREE.Vector3();
const clock = { value: 0 };
const swimTime = { value: 0 };
const spines = new WeakMap();
const pixels = new THREE.Vector2();
const params = new URLSearchParams(location.search);
const practice = params.get('start') === 'forest';
const ruralPractice = params.get('start') === 'rural';
const sourcePractice = params.get('start') === 'source';
const [newRace, firstMetre] = sourcePractice ? [createSourceRace, SOURCE_START]
  : practice ? [createForestRace, FOREST_START] : ruralPractice ? [createRuralRace, RURAL_START] : [createRace, START];
const courseProgress = (s) => THREE.MathUtils.clamp((s - firstMetre) / (FINISH - firstMetre), 0, 1);
if (sourcePractice) {
  document.querySelector('.course-info small').textContent = '北海道・石狩岳　／　9月の朝';
  document.querySelector('.course-info strong').textContent = '源流エリア練習　石狩沢から産卵床へ';
  document.querySelector('.result-label').textContent = 'SOURCE PRACTICE';
} else if (ruralPractice) {
  document.querySelector('.course-info small').textContent = '北海道・上川盆地　／　9月の朝';
  document.querySelector('.course-info strong').textContent = '田舎エリア練習　田園から源流へ';
  document.querySelector('.result-label').textContent = 'RURAL PRACTICE';
} else if (practice) {
  document.querySelector('.course-info small').textContent = '北海道・層雲峡　／　9月の朝';
  document.querySelector('.course-info strong').textContent = '森エリア練習　大函から源流へ';
  document.querySelector('.result-label').textContent = 'FOREST PRACTICE';
}
const lowQuality = quality !== 'high';

const mobile = matchMedia('(pointer: coarse)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const pickupFlare = byId('pickup-flare');
let controller = () => ({});
let pendingDiveJump = false;
let capturedBreach = false;
let backingUp = false;
let lastBag = 0;
let lastRank = null;
let mode = 'loading';
let race = newRace();
let player = race.player;
const tags = race.racers.map((swimmer, i) => {
  const label = document.createElement('span');
  label.textContent = swimmer === player ? 'YOU' : 'CPU ' + (i + 1);
  ui['swimmer-tags'].append(label);
  return label;
});
for (const lip of FALLS) {
  if (lip <= firstMetre) continue;
  const tick = document.createElement('span');
  tick.className = 'cascade';
  tick.style.left = courseProgress(lip) * 100 + '%';
  byId('markers').before(tick);
}
const markers = race.racers.map(() => byId('markers').appendChild(document.createElement('i')));
const point = new THREE.Vector3();
const gridPoint = new THREE.Vector3();
let underwaterView = false;
let cameraReady = false;
let previousFrame = 0;
let boostView = 0;
let afterJump = 0;
let inCut = false;
let sideView = 1;
let lastX = 0;
let lastS = firstMetre;

ui['credits-button'].addEventListener('click', clearInput);

function clearInput() {
  held.clear();
  pendingDiveJump = capturedBreach = false;
  for (const [button] of captured.values()) button.classList.remove('pressed');
  captured.clear();
}
addEventListener('blur', clearInput);
document.addEventListener('visibilitychange', clearInput);

function setMode(next) {
  if (lite) raceSaveState(next);
  mode = next;
  ui.game.dataset.mode = next;
  ui.game.classList.remove('spawning');
  const playing = next === 'playing';
  ui.intro.hidden = next !== 'intro';
  byId('back-home').hidden = next !== 'intro';
  ui.unlocks.hidden = next !== 'unlocks';
  ui.dinner.hidden = next !== 'dinner';
  ui.death.hidden = next !== 'dead';
  if (next === 'dead') {
    holdDeathActions(ui.death.querySelectorAll('button'));
    byId('death-title').focus();
  }
  ui.route.hidden = !playing;
  ui.view.hidden = !playing;
  ui.restart.hidden = !playing;
  ui.choose.hidden = !playing;
  ui['play-hud'].hidden = !playing;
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

function readControls() {
  const active = (...keys) =>
    keys.some((key) => held.has(key) || [...captured.values()].some(([, action]) => action === key));
  const pad = controller();
  if (player.jumpBuffer <= 0) capturedBreach = false;
  const touchBoost = mobile.matches;
  const remaining = nextFall(player.s) - player.s;
  const direction = swimDirection(held, touchBoost, pad, player, remaining, backingUp);
  backingUp = direction.backingUp;
  if (pendingDiveJump && player.dive >= SUBMERGED && !player.airborne) {
    player.jumpBuffer = .16;
    capturedBreach = true;
    pendingDiveJump = false;
  }
  const manual = Number(active('KeyD','ArrowRight')) - Number(active('KeyA','ArrowLeft'));
  return {
    forward: direction.forward,
    sideways: manual || pad.x || 0,
    boost: direction.forward > 0 && (active('ShiftLeft', 'ShiftRight') || touchBoost || !!pad.forward),
    dive: active('KeyE') || !!pad.dive || pendingDiveJump || (capturedBreach && player.jumpBuffer > 0),
  };
}

function handleRaceKey(event, restart) {
  if (ui.credits.open || !gameKeys.has(event.code) || event.ctrlKey || event.altKey || event.metaKey) return;
  if (!gridLoading.hidden) {
    event.preventDefault();
    if (movement.has(event.code) && byId('recovering').hidden) held.add(event.code);
    return;
  }
  if (mode !== 'playing' && !((mode === 'complete' || mode === 'dead') && event.code === 'KeyR')) return;
  if (ui.game.inert || (event.code === 'Space' && event.target instanceof HTMLButtonElement)) return;
  event.preventDefault();
  if (movement.has(event.code)) {
    // Once steering resumes, Space should jump even after clicking restart.
    if (event.target instanceof HTMLButtonElement) event.target.blur();
    held.add(event.code);
  } else if (!event.repeat) {
    if (event.code === 'Space') player.jumpBuffer = 0.12;
    if (event.code === 'KeyR') {
      if (mode === 'dead') byId('death-retry').click();
      else restart();
    }
  }
}

addEventListener('keyup', (event) => held.delete(event.code));

for (const [id, key] of [
  ['touch-left', 'KeyA'],
  ['touch-dive', 'KeyE'],
  ['touch-right', 'KeyD'],
  ['view', 'KeyE'],
  ['river', 'KeyE'],
]) {
  const button = byId(id);
  button.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || mode !== 'playing') return;
    // Gaps around the touch controls hit the river canvas. Only a real
    // mouse press there is a dive shortcut.
    if (id === 'river' && event.pointerType !== 'mouse') return;
    event.preventDefault();
    if (document.activeElement instanceof HTMLButtonElement) document.activeElement.blur();
    button.setPointerCapture(event.pointerId);
    captured.set(event.pointerId, [button, key]);
    button.classList.add('pressed');
  });
  if (id === 'touch-dive') button.addEventListener('pointermove', event => {
    if (!captured.has(event.pointerId) || event.clientY > button.getBoundingClientRect().top - 3) return;
    captured.delete(event.pointerId);
    button.classList.remove('pressed');
    if (!player.airborne) pendingDiveJump = true;
  });
  const release = (event) => {
    captured.delete(event.pointerId);
    if (![...captured.values()].some(([active]) => active === button)) button.classList.remove('pressed');
  };
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', release);
}

byId('touch-jump').addEventListener('pointerdown', (event) => {
  if (event.button !== 0 || mode !== 'playing') return;
  event.preventDefault();
  player.jumpBuffer = 0.16;
});
ui.start.addEventListener('click', () => {
  if (mode === 'error') location.reload();
});
ui.region.addEventListener('animationend', () => {
  ui.region.hidden = true;
});
ui.rank.addEventListener('animationend', () => {
  ui.rank.parentElement.classList.remove('rank-up');
});

function setLabel(element, text) {
  if (element.textContent !== text) element.textContent = text;
}

function updateRank() {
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

function updateHud() {
  const bridgeExit = BRIDGE + BRIDGE_WIDTH / 2;
  const beforeBridge = player.s < bridgeExit;
  const lip = nextFall(player.s);
  const reached = lip === Infinity;
  const routeProgress = courseProgress(player.s);
  const remaining = Math.ceil(Math.max(0, (reached ? FINISH : beforeBridge ? bridgeExit : lip) - player.s));
  setLabel(ui.place, beforeBridge
    ? '石狩川 · 旭橋下流'
    : reached
      ? '石狩川源流 · 石狩沢'
      : player.s >= SECOND_FALL
        ? player.s < SECOND_FALL + 105
          ? '石狩川 · 層雲峡 大函'
          : '石狩川 · 大雪山の原生林'
        : player.s >= FALL
          ? '石狩川 · 上川盆地の田園'
          : '石狩川 · 旭橋上流');
  setLabel(ui.objective,
    mode === 'complete'
      ? '到着'
      : beforeBridge
        ? '橋をくぐる'
        : reached
          ? '浅瀬の産卵床へ'
          : lip === FALL
            ? '最初の滝を越える'
            : FALLS.indexOf(lip) + 1 + 'つ目の滝を越える');
  updateRank();
  setLabel(ui.timer, formatTime(race.time));
  setLabel(byId('collected'), '料理 ' + race.bag.length + '/' + race.pickups.length);
  const pad = controller();
  ui.game.classList.toggle('with-pad', !!pad.connected && !mobile.matches);
  const guide = race.phase === 'racing' && dishGuide(race);
  const marker = byId('dish-guide');
  marker.hidden = !guide;
  if (guide) {
    const arrow = guide.direction < 0 ? '↖' : guide.direction > 0 ? '↗' : '↑';
    const label = arrow + '　料理まで ' + guide.distance + ' m';
    setLabel(marker, label);
    marker.style.color = tint[guide.tier];
  }
  const boosting = !player.foodStop && (player.burst > 0 || player.foodBoost > 0);
  byId('burst').hidden = !boosting;
  ui.game.classList.toggle('boosting', boosting);
  if (race.bag.length > lastBag) {
    lastBag = race.bag.length;
    const dish = race.bag.at(-1);
    const found = byId('found');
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
  ui['grid-guide'].hidden = race.phase !== 'grid';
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
  race.racers.forEach((swimmer, i) => {
    const part = courseProgress(swimmer.s);
    markers[i].hidden = swimmer.dead;
    markers[i].style.left = part * 100 + '%';
  });
  ui.progress.value = routeProgress;
  const toFall = lip - player.s;
  const zone = takeoffZone(lip);
  const safe = safeWater(player.s);
  const distance = zone && safe ? toFall.toFixed(1) : remaining;
  setLabel(ui.distance, mode === 'complete' ? 'ゴール' : distance + ' m');

  let text = '';
  const ready = !player.airborne && canClearFall(lip, player.s, player.speed);
  const targeted = race.bears.find((b) => b.target === player);
  const nearby = !safe && race.bears.some((b) =>
    b.s >= player.s && Math.hypot(b.x - player.x, b.s - player.s) < 15);
  const bird = race.eagle;
  const cue = !underwaterView && threatenedByBird(player, bird);
  if (player.carried) text = bird.kind === 'hawk' ? '鷹に捕まった！' : '鷲に捕まった！';
  else if (cue) text = (bird.kind === 'crow' ? 'カラスの群れ' : bird.kind === 'hawk' ? '鷹' : '鷲') + '！ 潜れ！';
  else if (player.slowed > 0) text = 'カラスに襲われて減速中';
  else if (player.thrown) text = 'ヒグマにはたかれた！';
  else if (targeted && !player.airborne)
    text = targeted.phase === 'swipe' ? '今だ、ジャンプ！' : 'ヒグマ接近　左右にかわそう';
  else if (nearby && !player.airborne) text = '前方にヒグマ';
  else if (ready) text = underwaterView ? '今だ、水中ジャンプ！' : '今だ、ジャンプ！';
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
  ui.message.hidden = !text;
}

function updateTags(camera, wearingHat) {
  const showing = mode === 'playing' && race.time < 1.5 && !underwaterView;
  ui['swimmer-tags'].hidden = !showing;
  if (!showing) return;
  ui['swimmer-tags'].style.opacity = Math.min(1, (1.5 - race.time) * 2);
  camera.updateMatrixWorld();
  race.racers.forEach((racer, i) => {
    const lift = racer === player && wearingHat ? .43 : .255;
    point.set(racer.x, waterLevel(racer.s) + lift, -racer.s - 0.38).project(camera);
    tags[i].style.left = (1 + point.x) * 50 + '%';
    tags[i].style.top = (1 - point.y) * 50 + '%';
  });
}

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

async function loadFish(url, name, fillet, onProgress) {
  const gltf = await new GLTFLoader().loadAsync(url, onProgress);
  const model = gltf.scene;
  const previewRoll = fillet ? 1.78 : 0;
  if (fillet) {
    // Align the thick end with the swimming direction (-Z), sliced face up.
    model.traverse((mesh) => {
      if (mesh.isMesh) mesh.geometry.rotateY(-1.18).rotateZ(-previewRoll);
    });
  } else {
    model.traverse((mesh) => {
      if (mesh.isMesh) neutralizeStroke(mesh.geometry);
    });
  }
  const bounds = new THREE.Box3().setFromObject(model);
  model.position.sub(bounds.getCenter(new THREE.Vector3()));
  model.traverse((mesh) => {
    if (!mesh.isMesh) return;
    mesh.frustumCulled = lite;
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const material of materials) {
      // Keep three selectable skins resident without three 4K textures on mobile.
      const map = material.map;
      if (lowQuality && map?.image.width > 2048) {
        const skin = document.createElement('canvas');
        skin.width = 2048;
        skin.height = Math.round((skin.width * map.image.height) / map.image.width);
        skin.getContext('2d').drawImage(map.image, 0, 0, skin.width, skin.height);
        map.image = skin;
        map.needsUpdate = true;
      }
      // A shallow relief from the scan catches light as the surface flexes.
      if (!lite) material.bumpMap = map;
      material.bumpScale = fillet ? 0.0018 : 0.0011;
      material.roughness = fillet ? 0.26 : 0.31;
      mesh.receiveShadow = true;
    }
  });
  const fish = new THREE.Group();
  fish.name = name;
  fish.userData.fillet = fillet;
  fish.userData.previewRoll = previewRoll;
  fish.add(model);
  fish.scale.setScalar(1.28 / bounds.getSize(new THREE.Vector3()).z);
  fish.rotation.order = 'YXZ';
  bindSwimShader(fish, 1);
  return fish;
}

function bindSwimShader(fish, brightness) {
  const light = { value: brightness };
  const spine = createSpine(fish);
  spines.set(fish, spine);
  fish.traverse((mesh) => {
    if (!mesh.isMesh) return;
    for (const material of [mesh.material].flat()) {
      material.customProgramCacheKey = () => 'swim-' + fish.userData.fillet;
      material.onBeforeCompile = (shader) => {
        if (!lite) lightBelowSurface(shader, clock);
        spine.bind(shader);
        if (fish.userData.fillet) {
          shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', /* glsl */ `
            #include <map_fragment>
            // Keep the pale fat seams and silvery skin distinct from the meat.
            float fleshMask = smoothstep(.045,.39,diffuseColor.r-diffuseColor.g);
            diffuseColor.rgb *= mix(vec3(.95), vec3(.98,.60,.57), fleshMask);
          `);
        }
        shader.uniforms.brightness = light;
        if (lite) {
          shader.fragmentShader = 'uniform float brightness;\n' + shader.fragmentShader.replace(
            '#include <opaque_fragment>', 'outgoingLight *= brightness;\n#include <opaque_fragment>',
          );
          return;
        }
        // Soft sky glints along the wet flanks, following the fish in the jump.
        shader.fragmentShader =
          'uniform float brightness, sprayLight;\n' +
          shader.fragmentShader.replace(
            '#include <opaque_fragment>',
            /* glsl */ `
          vec3 wetRay = reflect(-normalize(vViewPosition), normal);
          float sheen = pow(1.0 - max(0.0, dot(normal, normalize(vViewPosition))), 3.);
          // Diffuse bounce from bright whitewater under the leaping fish.
          outgoingLight += sprayLight * diffuseColor.rgb * vec3(.49,.53,.56) * (.72-.37*normal.y);
          float skyStrip = smoothstep(.58,.92,wetRay.y) * (.42+.58*sheen);
          outgoingLight += vec3(.19,.24,.26) * skyStrip * (.55 + .45 * sprayLight);
          outgoingLight += vec3(.54,.73,.89) * (.026+.21*sheen) * smoothstep(-.14,.68,wetRay.y);
          outgoingLight *= brightness;
          #include <opaque_fragment>
        `,
          );
      };
    }
  });
}

function makeOpponent(source, index) {
  // Only the body is shared with the CPU. Accessories belong to the player.
  const fish = source.clone(false);
  fish.add(source.children[0].clone());
  const phase = { value: 1.9 * (index + 1) };
  fish.traverse((mesh) => {
    if (!mesh.isMesh) return;
    // Share the geometry and texture, but isolate tint and tail motion.
    mesh.material = Array.isArray(mesh.material)
      ? mesh.material.map((material) => material.clone())
      : mesh.material.clone();
  });
  bindSwimShader(fish, 0.24);
  return { fish, phase };
}

function updateCamera(camera, dt) {
  const portrait = camera.aspect < 0.82;
  const reach = player.s;
  const landingLevel = waterLevel(reach);
  const cinematic = player.attemptingFall || afterJump > 0;
  const sprint = THREE.MathUtils.smoothstep(player.speed, 4.2, 7);
  boostView = smooth(boostView, sprint, sprint > boostView ? 4.4 : 5.6, dt);
  const above = !underwaterView || player.carried || player.dropping;
  const near = above ? boostView : 0;
  let fov = portrait ? 66 : 53;
  if (player.spawn) {
    fov = reddCamera(player.spawn, portrait, desired, look);
  } else if (player.dead) {
    const yaw = player.deathYaw;
    const retreat = reducedMotion.matches ? 0 : THREE.MathUtils.smoothstep(player.deathAge ?? 0, .4, 5);
    const distance = (portrait ? 4.5 : 3.6) + 1.25 * retreat;
    desired.set(
      player.x + distance * Math.sin(yaw + 0.55),
      landingLevel + 2.55 + 3.8 * retreat,
      -reach + distance * Math.cos(yaw + 0.55),
    );
    look.set(player.x, landingLevel + 0.2, -reach);
    fov = portrait ? 62 : 50;
  } else if (cinematic) {
    const lip = nearestFall(reach);
    const base = waterLevel(lip - 1);
    const rise = Math.max(0, player.y - base);
    if (!inCut) {
      // Film from open water, even for a leap right beside the bank.
      sideView = player.x <= riverCenter(lip) ? 1 : -1;
      cameraReady = false;
    }
    const offset = (portrait ? 4.3 : 3.1) * sideView;
    desired.set(player.x + offset, base + 1.39 + rise * 0.43, -reach + 0.95);
    look.set(player.x, base + 0.43 + rise * 0.69, -reach - 0.3);
    fov = portrait ? 58 : 47;
  } else {
    if (!above) fov = portrait ? 73 : 66;
    const theta = heading(reach);
    const turn = Math.atan2(player.vx, Math.max(2.6, player.speed));
    const closeRace = race.opponents.some(
      (cpu) => !cpu.dead && Math.abs(cpu.s - player.s) < 2.8 && Math.abs(cpu.x - player.x) < 3.2,
    );
    const extraRoom = above && closeRace ? THREE.MathUtils.clamp(1.55 / camera.aspect - 0.6, 0.35, 1.45) : 0;
    const distance = (above ? 2.52 - near * 1.29 : 2.32) + (portrait ? 0.56 : 0) + extraRoom;
    const offset = above ? 0.62 * (1 - near) + 0.08 : 0.54;
    const angle = theta + 0.34 * turn;
    const cx = player.x + offset * Math.cos(angle) - distance * Math.sin(angle);
    const cs = reach - distance * Math.cos(angle) - offset * Math.sin(angle);
    const surface = waterLevel(cs);
    const lift = Math.max(0, player.y - landingLevel);
    // Avoid looking through the cascade for the first strokes after a
    // barely successful leap, when the camera is still below the lip.
    const height = above
      ? Math.max(surface, landingLevel) + 0.94 - near * 0.61 + extraRoom * 0.24 + lift * 0.53
      : Math.max(player.y + 0.08, riverbed(cx, cs) + 0.19);
    desired.set(cx, height, -cs);
    const gaze = theta + 0.19 * turn;
    const ahead = above ? 2.05 - near * 0.96 : 1.5;
    look.set(
      player.x + ahead * Math.sin(gaze) + offset * 0.1,
      above ? landingLevel + 0.41 - 0.115 * near + 0.68 * lift : player.y + 0.13,
      -reach - ahead * Math.cos(gaze),
    );
    if (above) {
      fov += near * 4;
      // Show the entire starting line, then ease down to the water as the
      // pack stretches out. Preserve the close chase shot at full speed.
      const pack = 1 - THREE.MathUtils.smoothstep(race.time, 1.7, 7.5);
      const gridFov = portrait ? 67 : 54;
      const radius = Math.max(2.96, 3.0 / (camera.aspect * Math.tan(THREE.MathUtils.degToRad(gridFov / 2))));
      const gridAngle = theta * THREE.MathUtils.smoothstep(race.time, 1, 4);
      const rise = radius * (portrait ? 0.64 : 0.42);
      const tilt = Math.atan(rise / radius) - (portrait ? 0.18 : 0.17);
      desired.lerp(
        gridPoint.set(
          player.x - radius * Math.sin(gridAngle),
          landingLevel + rise + lift * 0.53,
          -reach + radius * Math.cos(gridAngle),
        ),
        pack,
      );
      look.lerp(
        gridPoint.set(
          player.x + 2 * Math.sin(gridAngle),
          landingLevel + rise - Math.tan(tilt) * (radius + 2) + lift * 0.65,
          -reach - 2 * Math.cos(gridAngle),
        ),
        pack,
      );
      fov = THREE.MathUtils.lerp(fov, gridFov, pack);
      // Open up the chase shot briefly as the narrow gorge gives way to fields.
      const reveal =
        THREE.MathUtils.smoothstep(reach, FALL + 3, FALL + 25) *
        (1 - THREE.MathUtils.smoothstep(reach, FALL + 31, FALL + 55));
      if (reveal > 0) {
        const back = portrait ? 6.5 : 5.4;
        desired.lerp(
          gridPoint.set(
            player.x - back * Math.sin(theta),
            landingLevel + 2.94 + lift * 0.53,
            -reach + back * Math.cos(theta),
          ),
          reveal,
        );
        look.lerp(
          gridPoint.set(
            player.x + 3 * Math.sin(theta),
            landingLevel + 0.93 + lift * 0.67,
            -reach - 3 * Math.cos(theta),
          ),
          reveal,
        );
      }
      const spring = THREE.MathUtils.smoothstep(reach, THIRD_FALL + 8, THIRD_FALL + 32);
      if (spring > 0) {
        const open = THREE.MathUtils.smoothstep(reach, THIRD_FALL + 41, THIRD_FALL + 65);
        const back = (portrait ? 3.55 : 2.76) + open * 0.44;
        desired.lerp(gridPoint.set(player.x - back * Math.sin(theta) + 0.18,
          landingLevel + 0.83 + 0.52 * open + lift * 0.52, -reach + back * Math.cos(theta)), spring);
        look.lerp(gridPoint.set(player.x + 2.2 * Math.sin(theta),
          landingLevel + 0.42 + 0.67 * lift, -reach - 2.2 * Math.cos(theta)), spring);
      }
      const hazard = Math.min(...race.bears.map((b) => Math.hypot(b.x - player.x, b.s - reach)));
      const danger = player.thrown ? 1 : 1 - THREE.MathUtils.smoothstep(hazard, 3.8, 11);
      if (danger > 0) {
        const back = portrait ? 5.1 : 3.85;
        desired.lerp(
          gridPoint.set(
            player.x - back * Math.sin(theta),
            landingLevel + 1.64 + lift * 0.43,
            -reach + back * Math.cos(theta),
          ),
          danger,
        );
        look.lerp(
          gridPoint.set(
            player.x + Math.sin(theta),
            landingLevel + 0.48 + lift * 0.56,
            -reach - Math.cos(theta),
          ),
          danger,
        );
        fov = THREE.MathUtils.lerp(fov, portrait ? 70 : 60, danger);
      }
      const flight = safeWater(reach) ? 0 : flightFocus(race.eagle);
      if (flight > 0) {
        // Keep the talons and fish in frame throughout the descent and lift.
        const left = race.eagle.side;
        const orbit = player.carried
          ? THREE.MathUtils.smoothstep(race.eagle.age, 0, 0.9)
          : player.dropping
            ? 1
            : 0;
        const angle = theta + left * (0.16 + 0.74 * orbit);
        const back = portrait ? 5 : 3.83;
        desired.lerp(
          gridPoint.set(
            player.x - back * Math.sin(angle),
            landingLevel + 1.22 + 0.48 * lift,
            -reach + back * Math.cos(angle),
          ),
          flight,
        );
        look.lerp(
          gridPoint.set(
            player.x + 0.54 * Math.sin(theta),
            landingLevel + 0.7 + 0.81 * lift,
            -reach - 0.54 * Math.cos(theta),
          ),
          flight,
        );
        fov = THREE.MathUtils.lerp(fov, portrait ? 72 : 58, flight);
      }
    }
  }

  if (cinematic !== inCut) {
    ui.game.classList.toggle('cinematic', cinematic);
    cameraReady = false;
    inCut = cinematic;
  }
  if (!cinematic && !player.dead && !player.spawn) {
    const kick = reducedMotion.matches ? 0 : 11 * player.foodBoost / PICKUP_BOOST;
    fov += Math.max(kick, 8 * Math.min(1, player.burst * 7));
  }
  const ease = cameraReady ? 1 - Math.exp(-(cinematic ? 24 : 13) * dt) : 1;
  // Track world translation without lag. Damping only the relative offset
  // keeps the camera close at high swimming speeds.
  if (cameraReady) {
    const dx = player.x - lastX,
      dz = lastS - reach;
    camera.position.x += dx;
    camera.position.z += dz;
    aim.x += dx;
    aim.z += dz;
  }
  lastX = player.x;
  lastS = reach;
  camera.position.lerp(desired, ease);
  aim.lerp(look, ease);
  if (Math.abs(camera.fov - fov) > 0.005) {
    camera.fov = THREE.MathUtils.lerp(camera.fov, fov, ease);
    camera.updateProjectionMatrix();
  }
  camera.lookAt(aim);
  cameraReady = true;
}

// Opt-in on-device diagnostics. Use wall time before the simulation caps it.
function createFrameStats(display) {
  const output = document.createElement('div');
  output.style.cssText = 'position:fixed;top:0;left:0;z-index:99;pointer-events:none;background:#001b;color:white;font:11px monospace';
  document.body.append(output);
  let elapsed = 0;
  const samples = [];
  return ms => {
    if (!ms) {
      if (output.textContent) output.textContent = '';
      elapsed = samples.length = 0;
      return;
    }
    samples.push(ms);
    elapsed += ms;
    if (elapsed < 1000) return;
    const fps = Math.round(samples.length * 1000 / elapsed);
    samples.sort((a, b) => a - b);
    const p95 = Math.round(samples[Math.ceil(samples.length * 0.95) - 1]);
    const worst = Math.round(samples.at(-1));
    output.textContent = display() + ' ' + fps + ' fps / p95 ' + p95 + ' / max ' + worst + ' ms';
    elapsed = samples.length = 0;
  };
}

function updateFish({ fish, phase }, swimmer, dt) {
  const fan = swimmer.spawn ? fanTail(swimmer.spawn.age) : 0;
  animateSwimmer(fish, spines.get(fish), swimmer, dt, race.time, phase.value, fan);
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
async function loadWorld(scene, renderer, progress) {
  const { addScenery, addWater, sunDirection, assets } = lite
    ? await import('./mobile-world.js')
    : await import('./desktop-world.js');
  progress.done('world');
  const moveSun = addLights(scene, sunDirection);
  const fish = (name, i) => progress.model(name, notify =>
    loadFish(assets[name], fishNames[i], i === 2, notify));
  const predator = name => progress.model(name, notify =>
    new GLTFLoader().loadAsync(assets[name], notify));
  async function scenery() {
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
  const celebration = createCelebration(scene);
  const birds = createBirdViews(scene, eagle.scene, raven.scene);
  const { showBirds } = birds;
  const showBears = createBearView(scene, grizzly.scene, race.bears.length);
  progress.done('river');
  await afterPaint();
  if (!renderer.getContext().isContextLost()) warmPredators(renderer, scene, birds, water.spray);
  const impacts = createImpacts(scene);
  progress.done('graphics');
  return { models: [autumn, silver, fillet], moveSun, skySubmerged, updateForest, updateRedd,
    water, celebration, showBirds, showBears, impacts };
}

export async function boot({ audio, goHome, controls, progress, fail }) {
  controller = controls;
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(dryFog, 0.0048);
  scene.background = lite ? scene.fog.color : dryFog;
  const camera = new THREE.PerspectiveCamera(56, 1, 0.036, lite ? 180 : 730);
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

  const world = await loadWorld(scene, renderer, progress);
  await afterPaint();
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
  const picker = createSelection(renderer, models, spines, lite);
  let playerModel;
  let rivals = [];
  let submersion = 0;
  let sound;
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
    for (const { fish } of rivals) {
      scene.remove(fish);
      fish.traverse((mesh) => {
        if (mesh.isMesh) for (const material of [mesh.material].flat()) material.dispose();
      });
    }
    rivals = [];
  }

  function loadView(title, stages, setup, draw) {
    if (preparing || interrupted) return;
    clearInput();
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

  function setupRace() {
    clearDinner();
    // Sound synthesis can take time too. Keep only AudioContext creation
    // inside the user gesture so the loading layer can paint first.
    if (!sound && audio) {
      try {
        sound = new RiverAudio(audio, undefined, undefined, { lite });
      } catch (error) {
        console.warn('音声を開始できませんでした', error);
      }
    }
    sound?.reset();
    ceremonyAge = 0;
    world.impacts.reset();
    playerModel.fish.visible = true;
    removeRivals();
    rivals = chooseOpponentModels(models, playerModel.fish).map(makeOpponent);
    scene.add(...rivals.map((rival) => rival.fish));
    submersion = 0;
    race = newRace();
    placeDishes(race, dishes, known);
    world.celebration.reset(race.pickups, lite ? renderer : null, camera);
    backingUp = false;
    byId('found').hidden = true;
    pickupFlare.hidden = true;
    lastBag = 0;
    player = race.player;
    ui.region.hidden = true;
    afterJump = boostView = 0;
    cameraReady = false;
    setView(false);
    if (document.activeElement instanceof HTMLButtonElement) document.activeElement.blur();
    setMode('playing');
    ui.mute.hidden = !sound;
    syncAudio();
    updateHud();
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
  byId('death-retry').addEventListener('click', restart);
  byId('death-choose').addEventListener('click', choose);
  addEventListener('keydown', (event) => handleRaceKey(event, restart));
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
  const recovery = byId('recovering');
  reloadGame.onclick = () => location.reload();
  function suspendGraphics(paused) {
    interrupted = paused;
    previousFrame = 0;
    clearInput();
    ui.game.inert = paused || !!preparing;
    reloadGame.hidden = true;
    recovery.hidden = !paused;
    syncAudio();
  }
  watchGraphics(ui.river, {
    pause() {
      rememberInterruption();
      displayProgress(recovery, 0, '3D描画の復旧を待っています。復旧すると自動で再開します。');
      suspendGraphics(true);
    },
    restore() {
      if (renderer.getContext().isContextLost()) throw new Error('WebGL context still lost');
      displayProgress(recovery, 50, '描画設定を復元中');
      sampleResolution = null;
      limitFrames = true;
      qualityLimit = 1;
      renderer.shadowMap.needsUpdate = !lowQuality;
      preparing?.restore();
      reloadGame.hidden = true;
      // Keep the game paused until the restored drawing buffer is ready.
      requestAnimationFrame(() => {
        if (renderer.getContext().isContextLost()) return;
        try {
          resize();
          displayProgress(recovery, 100, '描画設定の復元が完了しました');
          requestAnimationFrame(() => {
            if (!renderer.getContext().isContextLost()) suspendGraphics(false);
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

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden || interrupted) {
      previousFrame = 0;
      return;
    }
    if (preparing) {
      previousFrame = 0;
      try {
        if (!preparing.step(renderer.getContext())) return;
      } catch (error) {
        preparing = null;
        gridLoading.hidden = true;
        ui.game.inert = false;
        fail(error);
        return;
      }
      preparing = null;
      gridLoading.hidden = true;
      ui.game.inert = false;
      if (mode === 'intro') {
        ui.start.disabled = false;
        ui.start.focus({preventScroll:true});
      }
      syncAudio();
    }
    const frameMs = previousFrame ? now - previousFrame : 0;
    if (limitFrames && previousFrame && frameMs < 1000 / 30 - 2) return;
    const dt = previousFrame ? Math.min(0.16, frameMs / 1000) : 1 / 60;
    previousFrame = now;
    const active = mode === 'playing' && race.phase === 'racing' && !ui.credits.open;
    const countdown = mode === 'playing' && !ui.credits.open && race.phase === 'countdown'
      && race.countdown < 2.7 && race.countdown > .35;
    const sampleMs = countdown || active ? frameMs : 0;
    const previousLimit = qualityLimit;
    if (lite && !limitFrames && needsLimit(sampleMs)) {
      limitFrames = true;
      sampleResolution = null;
      qualityLimit = 1;
    } else if (sampleResolution) {
      qualityLimit = sampleResolution(sampleMs, countdown);
    }
    if (qualityLimit !== previousLimit || screenRatio !== window.devicePixelRatio) resize();
    stats?.(active ? frameMs : 0);
    const paused = ui.credits.open;
    if (mode === 'dinner') {
      if (paused) return;
      // Follow the audio clock through dropped frames. Silent browsers still
      // complete the sequence even if their AudioContext never starts.
      const now = sound?.context.state === 'running' ? sound.context.currentTime : undefined;
      ceremonyAge += now != null && audioTime != null ? now - audioTime : dt;
      audioTime = now;
      if (ceremonyAge >= DINNER_END) return goHome();
      dinner.update(ceremonyAge, !sound?.clips.feast || sound.muted || now == null);
      sound?.updateDinner(camera, race.bag.length, ceremonyAge);
      return;
    }
    if (!['intro','playing','complete','dead','unlocks'].includes(mode)) return;
    if (mode === 'unlocks') {
      if (!paused) {
        ceremonyAge += dt;
        sound?.updateUnlocks(camera, added.length, ceremonyAge);
        if (ceremonyAge > revealDuration(added.length) && !race.storageError) serveDinner();
      }
      return;
    }
    if (mode === 'dead' && !paused) ceremonyAge += dt;
    if (mode === 'complete' && !paused) {
      ceremonyAge += dt;
      if (ceremonyAge > 8.5) { advanceCeremony(); return; }
    }
    let elapsed = paused ? 0 : dt;
    if (mode === 'intro') {
      swimTime.value += elapsed * 2.45;
      for (const model of choices) {
        const t = swimTime.value;
        spines.get(model).bend(t + 0.24 * Math.sin(t), model.userData.fillet ? 0.005 : 0.044, 0, false,
          { beat: t * 1.9, load: 0.08, roll: 0.062 * Math.sin(0.83 * t) });
      }
      picker.render(elapsed);
      return;
    }
    if (mode === 'playing' && !paused) {
      afterJump = Math.max(0, afterJump - dt);
      const events = advanceRace(race, readControls(), dt, splash);
      ui.game.classList.toggle('spawning', race.phase === 'spawning');
      setView(player.dive >= SUBMERGED);
      elapsed = events.elapsed;
      if (events.landed) {
        afterJump = 0.14;
        if (player.s >= player.jumpLip && FALLS.includes(player.jumpLip)) {
          const stage = FALLS.indexOf(player.jumpLip);
          ui.region.querySelector('small').textContent = ['田舎エリア', '森エリア', '源流エリア'][stage];
          ui.region.querySelector('span').textContent = ['上川盆地', '層雲峡・大函', '石狩岳・石狩沢'][stage];
          ui.region.hidden = false;
        }
      }
      if (player.dead) {
        clearInput();
        setView(false);
        ceremonyAge = 0;
        setMode('dead');
      } else if (events.complete) {
        clearInput();
        showAwards();
      }
      updateHud();
    }
    if (mode === 'dead') {
      elapsed *= player.deathAge < 0.7 ? 0.55 : 1;
      for (const bear of race.bears) {
        bear.speed = 0;
        if (bear.phase === 'recover') bear.age += elapsed;
      }
      if (race.eagle.phase === 'leave') advanceEagle(race.eagle, race, elapsed);
    }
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
      updateFish(playerModel, player, elapsed);
      rivals.forEach((rival, i) => updateFish(rival, race.opponents[i], elapsed));
      impacts.update(player, playerModel.fish, elapsed);
      rivals.forEach((rival, i) => impacts.update(race.opponents[i], rival.fish, elapsed));
      updateCamera(camera, player.foodStop ? 0 : dt);
      updateTags(camera, picker.wearingHat);
    }
    pickupFlare.hidden = race.phase !== 'racing' || !(player.foodStop || player.foodBoost);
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
      clearInput();
      ui.mute.hidden = true;
      ui.game.classList.remove('cinematic','boosting');
      setMode(next);
      syncAudio();
    },
  };
}
