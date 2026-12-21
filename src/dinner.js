import { drawDish } from './museum.js';
import { plateTime } from './collection.js';

// Seconds from the first black frame. The dialogue and final clink share
// this clock with the picture, even if the browser cannot play inline video.
export const FACE_CUT = 2.5;
export const BLACKOUT = 5.5;
export const DINNER_END = 6.5;

// Positions in a landscape frame, transposed in portrait. The cutlery and
// candle occupy the lower right and upper left corners respectively.
const settings = [
  [],
  [[50,50,75]],
  [[31,53,58], [69,47,58]],
  [[50,50,56], [19,67,40], [81,33,40]],
  [[36,28,41], [62,72,41], [27,72,41], [71,28,41]],
  [[50,50,48], [27,73,37], [73,27,37], [22,32,35], [78,68,35]],
];

function image(src, className) {
  const img = new Image();
  img.alt = '';
  img.className = className;
  img.src = src;
  return img;
}

export function prepareDinner(root, bag, reduced) {
  const table = root.querySelector('.feast-table');
  const closeup = root.querySelector('.feast-faces');
  const backdrop = image(new URL('./dinner/table.webp', import.meta.url), 'feast-cloth');
  const portrait = image(new URL('./dinner/smiles.webp', import.meta.url), 'feast-still');
  const plates = bag.map((dish, i) => {
    const [x,y,size] = settings[bag.length][i];
    const place = document.createElement('div');
    place.className = 'feast-plate';
    place.style.setProperty('--x', x + '%');
    place.style.setProperty('--y', y + '%');
    place.style.setProperty('--size', size);
    const plate = image(new URL('./dinner/plate.webp', import.meta.url), '');
    const food = document.createElement('canvas');
    food.width = food.height = 512;
    food.setAttribute('role','img');
    food.setAttribute('aria-label', dish.name);
    place.append(plate, food);
    drawDish(food, dish, {plate:true}).catch(() => {
      const label = document.createElement('span');
      label.textContent = dish.name;
      food.replaceWith(label);
    });
    return place;
  });
  table.replaceChildren(backdrop, ...plates);
  closeup.replaceChildren(portrait.cloneNode(), portrait);
  const video = document.createElement('video');
  video.playsInline = video.muted = true;
  video.poster = portrait.src;
  video.preload = 'auto';
  const abort = new AbortController();
  let url;
  // Fetch the whole short clip through the PWA cache. A direct video URL
  // issues byte-range requests that bypass our offline worker.
  if (!reduced) {
    fetch(new URL('./dinner/faces.mp4', import.meta.url), {signal:abort.signal})
      .then(response => {
        if (!response.ok) throw Error(response.status);
        return response.blob();
      }).then(blob => {
        if (abort.signal.aborted) return;
        url = URL.createObjectURL(blob);
        video.src = url;
      }).catch(() => { /* keep the matching still */ });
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
        const t = Math.max(0, Math.min(1, (age - plateTime(i) + .16) / .16));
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
