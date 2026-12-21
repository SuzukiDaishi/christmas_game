import { dishes } from './dishes.js';
import { CARD_INTERVAL, tiers, loadCollection } from './collection.js';
import { batchProgress, inlineProgress } from './loading.js';

const el = id => document.getElementById(id);
export const known = loadCollection(dishes);
export const tint = ['#eaf8fc', '#80d4ff', '#ffcf66'];
const directory = import.meta.env.BASE_URL + 'dishes/';
const count = () => known.size + ' / ' + dishes.length;

// Use one photo for the in-river sprite, album, and award reveal. Create
// the 2D cutout on demand so opening the game never decodes 108 originals.
export async function drawDish(canvas, dish, { plate = false, onLoad } = {}) {
  const img = new Image();
  if (onLoad) img.onload = onLoad;
  img.src = directory + dish.id + '.jpg';
  await img.decode();
  img.onload = null;
  const ctx = canvas.getContext('2d');
  const w = img.naturalWidth / 100, h = img.naturalHeight / 100;
  const pts = dish.frame.map((v,i) => v * (i % 2 ? h : w));
  const [x,y,a,b] = pts;
  const xs = pts.filter((v,i) => i%2 === 0), ys = pts.filter((v,i) => i%2);
  const oval = pts.length === 4;
  const l = oval ? x-a : Math.min(...xs), r = oval ? x+a : Math.max(...xs);
  const t = oval ? y-b : Math.min(...ys), bottom = oval ? y+b : Math.max(...ys);
  if (plate) {
    // Fill the china's circular well with the food, cropping the photographed
    // bowl or place setting. Use the album crop to keep the food centered.
    const side = Math.min(img.naturalWidth, img.naturalHeight,
      Math.max(.77 * Math.min(r-l, bottom-t), .54 * Math.max(r-l, bottom-t)));
    const sx = Math.max(0, Math.min(img.naturalWidth-side, (l+r-side)/2));
    const sy = Math.max(0, Math.min(img.naturalHeight-side, (t+bottom-side)/2));
    ctx.drawImage(img, sx, sy, side, side, 0, 0, canvas.width, canvas.height);
    return;
  }
  const scale = .95 * Math.min(canvas.width/(r-l), canvas.height/(bottom-t));
  ctx.save();
  ctx.translate(canvas.width/2,canvas.height/2);
  ctx.scale(scale,scale);
  ctx.translate(-(l+r)/2,-(t+bottom)/2);
  ctx.beginPath();
  if (oval) ctx.ellipse(x,y,a,b,0,0,Math.PI*2);
  else {
    for (let i = 0; i < xs.length; i++) {
      const j = (i+1)%xs.length;
      const dx = xs[j]-xs[i], dy = ys[j]-ys[i];
      if (!i) ctx.moveTo(xs[i]+dx*.12,ys[i]+dy*.12);
      ctx.lineTo(xs[j]-dx*.12,ys[j]-dy*.12);
      const k = (j+1)%xs.length;
      ctx.quadraticCurveTo(xs[j],ys[j],xs[j]*.88+xs[k]*.12,ys[j]*.88+ys[k]*.12);
    }
  }
  ctx.clip();
  ctx.drawImage(img,0,0);
  ctx.restore();
}

const albumPhotos = batchProgress(inlineProgress(el('album'), '料理写真を読み込み中'));
const rewardPhotos = batchProgress(inlineProgress(el('unlocks'), '料理写真を読み込み中'));
const lazy = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) if (isIntersecting) {
    lazy.unobserve(target);
    const track = target.closest('#album') ? albumPhotos : rewardPhotos;
    track(drawDish(target, dishes[target.dataset.index])).catch(() => {
      target.replaceWith('写真を読み込めませんでした');
    });
  }
}, {rootMargin:'140px'});

function photo(dish, detail = false) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = detail ? 512 : 256;
  canvas.dataset.index = dishes.indexOf(dish);
  if (!detail) lazy.observe(canvas);
  return canvas;
}

function showDish(dish) {
  const found = known.has(dish.id);
  const node = el('detail');
  node.style.setProperty('--tier', tint[dish.tier]);
  node.classList.toggle('locked', !found);
  const art = el('dish-art');
  const canvas = photo(dish, true);
  art.replaceChildren(canvas);
  const report = inlineProgress(art, '写真を読み込み中');
  report(0);
  drawDish(canvas, dish, {onLoad: () => report(50)}).then(() => report(100), () => {
    report(null);
    canvas.replaceWith('写真を読み込めませんでした');
  });
  el('dish-id').textContent = 'No. ' + dish.number + '　' + tiers[dish.tier];
  el('dish-name').textContent = found ? dish.name : '未発見の料理';
  el('dish-description').textContent = found ? dish.description : '川で拾い、完走すると図鑑に登録されます。';
  const flag = new Image();
  flag.src = directory + dish.country.toLowerCase() + '.png';
  flag.alt = '';
  el('region-info').replaceChildren(flag, dish.region);
  el('region-info').hidden = !found;
  el('dish-source').hidden = !found;
  el('dish-source').onclick = () => showCredits(dish);
  node.showModal();
}

export function updateTotal() {
  el('total').textContent = el('owned').textContent = count();
}

function filterAlbum(onlyKnown) {
  el('only-known').setAttribute('aria-pressed', String(onlyKnown));
  for (const button of el('dish-grid').children) {
    button.hidden = onlyKnown && button.classList.contains('locked');
  }
  el('album').scrollTop = 0;
}
el('only-known').onclick = () => filterAlbum(el('only-known').getAttribute('aria-pressed') !== 'true');

export function openAlbum() {
  const grid = el('dish-grid');
  updateTotal();
  if (!grid.childElementCount) {
    for (const dish of dishes) {
      const button = document.createElement('button');
      button.innerHTML = '<small></small><span></span>';
      button.querySelector('small').textContent = 'No. ' + dish.number;
      button.style.setProperty('--tier', tint[dish.tier]);
      button.querySelector('span').before(photo(dish));
      button.onclick = () => showDish(dish);
      grid.append(button);
    }
  }
  dishes.forEach((dish,i) => {
    const button = grid.children[i];
    const found = known.has(dish.id);
    button.classList.toggle('locked', !found);
    button.querySelector('span').textContent = found ? dish.name : '？？？';
  });
  el('empty-album').hidden = known.size > 0;
  el('only-known').hidden = !known.size;
  filterAlbum(false);
  el('album').querySelector('button').focus({preventScroll:true});
}

export function reveal(added, failed) {
  const row = el('new-dishes');
  row.replaceChildren();
  added.forEach((dish,i) => {
    const card = document.createElement('div');
    card.style.setProperty('--delay', (CARD_INTERVAL * i) + 's');
    card.style.setProperty('--tier', tint[dish.tier]);
    card.innerHTML = '<small>NEW　' + tiers[dish.tier] + '</small>';
    card.append(photo(dish), dish.name);
    row.append(card);
  });
  el('saved').textContent = failed ? 'このブラウザでは保存できません。今回のプレイ中のみ有効です。' : '収集数　' + count();
}

let credits;
const creditsProgress = inlineProgress(el('photo-sources'), '出典を読み込み中');
async function loadCredits() {
  creditsProgress(0);
  const response = await fetch(directory+'credits.json');
  if (!response.ok) throw new Error('Credits unavailable');
  creditsProgress(50);
  return response.json();
}
async function showCredits(dish) {
  if (!el('credits').open) el('credits').showModal();
  const details = el('photo-sources');
  const list = details.querySelector('ol');
  details.open = !!dish;
  el('credits').scrollTop = 0;
  try {
    if (!credits) {
      list.replaceChildren();
      credits = loadCredits();
    }
    const data = await credits;
    if (!list.childElementCount) for (const food of dishes) {
      const info = data[food.id];
      const li = document.createElement('li');
      const link = (url,text) => {
        const a = document.createElement('a');
        a.href=url; a.target='_blank'; a.rel='noreferrer'; a.textContent=text;
        return a;
      };
      li.append(link(info.url, food.name), ' · ', info.author, ' · ',
        info.link ? link(info.link,info.license) : info.license);
      if (info.artistSite) li.append(' · ',link(info.artistSite,'DelishPlan'));
      list.append(li);
    }
    creditsProgress(100);
    if (dish) list.children[dishes.indexOf(dish)].scrollIntoView({block:'center'});
  } catch {
    creditsProgress(null);
    credits = null;
    list.textContent = '出典の読み込みに失敗しました。もう一度開いてください。';
  }
}
el('food-info').onclick = () => showCredits();
el('credits-button').onclick = () => showCredits();
el('close-credits').onclick = () => el('credits').close();

