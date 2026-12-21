import { DirectionalLight, Group, HemisphereLight, OrthographicCamera, Scene } from 'three';
import { drawDish } from './museum.js';
import { batchProgress, inlineProgress } from './loading.js';
import { plateTime } from './collection.js';

// Seconds from the first black frame. The dialogue and final clink share
// this clock with the picture, even if the browser cannot play inline video.
export const FACE_CUT = 2.5;
export const BLACKOUT = 5.5;
export const DINNER_END = 6.5;

// x/y in landscape, x/y in portrait, then diameter. Keep the center
// clear for the player and leave the bottom right free for Skip.
const settings = [
  [],
  [[23,25,46,21,38]],
  [[20,26,39,20,35], [84,64,57,81,33]],
  [[19,28,29,20,33], [84,64,52,80,32], [15,78,71,20,33]],
  [[19,28,28,20,33], [84,64,68,79,32], [15,77,29,81,33], [84,22,70,19,33]],
  [[18,28,19,21,30], [84,64,68,79,32], [15,77,29,81,32], [84,22,81,20,30], [49,14,50,16,25]],
];

function image(src, className) {
  const img = new Image();
  img.alt = '';
  img.className = className;
  img.src = src;
  return img;
}

// Borrow the river renderer for one frame before the podium is drawn. The
// clone shares the player's skin and pose without moving the actual winner.
function playerPlatter(renderer, fish) {
  const platter = document.createElement('div');
  platter.className = 'feast-platter';
  const canvas = document.createElement('canvas');
  canvas.width = 1000;
  canvas.height = fish.getObjectByName('santa-hat') ? 580 : 400;
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label', '大皿に盛られたあなたの' + fish.name);
  const scene = new Scene();
  const halfHeight = .7 * canvas.height / canvas.width;
  const camera = new OrthographicCamera(-.7, .7, halfHeight, -halfHeight, .1, 10);
  const pivot = new Group();
  // Keep the entire fish above the swim shader's waterline.
  camera.position.set(0, 1, 4);
  pivot.position.y = 1;
  const model = fish.clone();
  model.visible = true;
  model.position.set(0, 0, 0);
  model.rotation.set(0, 0, fish.userData.previewRoll);
  pivot.add(model);
  pivot.rotation.set(fish.userData.fillet ? .24 : .06, Math.PI / 2, 0);
  const key = new DirectionalLight(0xffefd1, 2.5);
  key.position.set(-2, 4, 3);
  const rim = new DirectionalLight(0xffdfb2, 2.4);
  rim.position.set(1, 3, -2);
  scene.add(pivot, key, rim, new HemisphereLight(0xfff9e8, 0xffe2c4, 1.7));
  renderer.render(scene, camera);
  canvas.getContext('2d').drawImage(renderer.domElement, 0, 0, canvas.width, canvas.height);
  platter.append(image(new URL('./dinner/platter.webp', import.meta.url), ''), canvas);
  return platter;
}

export function prepareDinner(root, bag, reduced, renderer, fish) {
  const report = inlineProgress(root, '食卓を準備中');
  const track = batchProgress(report);
  const table = root.querySelector('.feast-table');
  const closeup = root.querySelector('.feast-faces');
  const backdrop = image(new URL('./dinner/table.webp', import.meta.url), 'feast-cloth');
  const portrait = image(new URL('./dinner/smiles.webp', import.meta.url), 'feast-still');
  const plates = bag.map((dish, i) => {
    const [x,y,px,py,size] = settings[bag.length][i];
    const place = document.createElement('div');
    place.className = 'feast-plate';
    place.style.setProperty('--x', x + '%');
    place.style.setProperty('--y', y + '%');
    place.style.setProperty('--px', px + '%');
    place.style.setProperty('--py', py + '%');
    place.style.setProperty('--size', size);
    const plate = image(new URL('./dinner/plate.webp', import.meta.url), '');
    const food = document.createElement('canvas');
    food.width = food.height = 512;
    food.setAttribute('role','img');
    food.setAttribute('aria-label', dish.name);
    place.append(plate, food);
    track(drawDish(food, dish, {plate:true})).catch(() => {
      const label = document.createElement('span');
      label.textContent = dish.name;
      food.replaceWith(label);
    });
    return place;
  });
  plates.push(playerPlatter(renderer, fish));
  table.replaceChildren(backdrop, ...plates);
  closeup.replaceChildren(portrait.cloneNode(), portrait);
  for (const img of root.querySelectorAll('img')) track(img.decode()).catch(() => {});
  const video = document.createElement('video');
  video.playsInline = video.muted = true;
  video.poster = portrait.src;
  video.preload = 'auto';
  const abort = new AbortController();
  let url;
  // Fetch the whole short clip through the PWA cache. A direct video URL
  // issues byte-range requests that bypass our offline worker.
  if (!reduced) {
    track(fetch(new URL('./dinner/faces.mp4', import.meta.url), {signal:abort.signal})
      .then(response => {
        if (!response.ok) throw Error(response.status);
        return response.blob();
      }).then(blob => {
        if (abort.signal.aborted) return;
        url = URL.createObjectURL(blob);
        video.src = url;
      })).catch(() => { /* keep the matching still */ });
  }
  let shot;
  function still() {
    video.remove();
    portrait.hidden = false;
  }
  video.addEventListener('error', still);
  video.addEventListener('playing', () => { portrait.hidden = true; });
  function play() {
    video.play().catch(() => {
      if (!document.hidden && !abort.signal.aborted) still();
    });
  }
  function update(age, silent) {
    root.classList.toggle('captioned', !!silent && age >= 3.5 && age < BLACKOUT);
    const next = age < .4 ? 'in' : age < FACE_CUT ? 'table' : age < BLACKOUT ? 'faces' : 'out';
    if (shot !== next) {
      shot = root.dataset.shot = next;
      if (shot === 'faces' && url && !video.error) {
        closeup.append(video);
        play();
      }
      if (shot === 'out') video.pause();
    }
    if (shot === 'table') {
      table.style.opacity = reduced ? 1 : Math.min(1, (age - .4) / .23);
      plates.forEach((el, i) => {
        const t = Math.max(0, Math.min(1, (age - plateTime(i, bag.length) + .16) / .16));
        el.style.opacity = reduced ? 1 : t;
        el.style.scale = reduced ? 1 : 1 + .15 * (1 - t);
      });
    }
    if (shot === 'faces' && video.isConnected && video.readyState >= 2 && !video.seeking &&
        Math.abs(video.currentTime - (age - FACE_CUT)) > .13) {
      video.currentTime = age - FACE_CUT;
    }
  }
  return {
    update,
    pause(paused) {
      if (shot !== 'faces' || !video.isConnected) return;
      if (paused) video.pause();
      else play();
    },
    dispose() {
      report(null);
      abort.abort();
      video.pause();
      video.removeAttribute('src');
      video.load();
      if (url) URL.revokeObjectURL(url);
      table.replaceChildren();
      closeup.replaceChildren();
      delete root.dataset.shot;
    },
  };
}
