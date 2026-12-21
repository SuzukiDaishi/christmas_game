import { BRIDGE, FALLS, FINISH, riverCenter, riverHalfWidth, waterLevel } from './route.js';

function oval(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

// The same three silhouettes work on the cards and in the chase view.
function salmon(ctx, skin, phase) {
  const fillet = skin === 2;
  const edge = ['#442f36', '#163b48', '#782d27'][skin];
  const light = ['#ff9b79', '#d4f7fc', '#ff9866'][skin];
  const tail = 12 * Math.sin(phase);
  const body = ctx.createLinearGradient(-16, 0, 16, 0);
  body.addColorStop(0, light);
  body.addColorStop(.55, fillet ? '#ef6946' : edge);
  body.addColorStop(1, light);
  if (!fillet) {
    ctx.fillStyle = edge;
    ctx.beginPath();
    ctx.moveTo(0, 25);
    ctx.lineTo(tail - 17, 52);
    ctx.lineTo(tail, 46);
    ctx.lineTo(tail + 17, 52);
    ctx.closePath();
    ctx.fill();
    oval(ctx, 0, -9, 23, 6, edge);
  }
  ctx.fillStyle = body;
  ctx.strokeStyle = '#fff5ce';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, -50);
  ctx.bezierCurveTo(-22, -38, -14, 1, tail * .6 - 3, 37);
  ctx.lineTo(tail * .6 + 3, 37);
  ctx.bezierCurveTo(14, 1, 22, -38, 0, -50);
  ctx.fill();
  ctx.stroke();
  for (let j = 0; j < 6; j++) {
    const y = -24 + 7 * j;
    const x = tail * .05 * j;
    if (fillet) {
      ctx.beginPath();
      ctx.moveTo(x - 11 + j, y);
      ctx.quadraticCurveTo(x, y + 10, x + 11 - j, y);
      ctx.stroke();
    } else {
      oval(ctx, x - 5, y, 2, 1.6, light);
      oval(ctx, x + 4, y + 2, 1.5, 1, light);
    }
  }
}

export function drawCard(canvas, index, angle = 0, time = 0) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  const size = Math.min(canvas.width / 128, canvas.height / 55);
  ctx.scale(size, size);
  ctx.rotate(-Math.PI / 2 + angle);
  salmon(ctx, index, time * 4);
  ctx.restore();
}

// Keep the WebGL canvas as the touch target. This surface never requests a
// second WebGL context and reads positions directly from the existing race.
export function canvasRiver(river) {
  const canvas = document.createElement('canvas');
  canvas.id = 'river-2d';
  canvas.setAttribute('aria-hidden', 'true');
  river.after(canvas);
  const ctx = canvas.getContext('2d', { alpha: false });
  function resize() {
    const scale = Math.min(1, 1024 / Math.max(innerWidth, innerHeight));
    canvas.width = Math.round(innerWidth * scale);
    canvas.height = Math.round(innerHeight * scale);
    ctx.fillStyle = '#164353';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  resize();

  function draw(race, skins, time, wet, tint) {
    const { width: w, height: h } = canvas;
    const { player, eagle } = race;
    const unit = Math.min(w / 7.5, h / 9);
    const offset = player.x - riverCenter(player.s);
    const horizon = .29 * h;
    // Follow the meanders. Keep the same lane offsets used by the race.
    function project(s, x) {
      const d = s - player.s;
      const k = 7 / (7 + Math.max(-3, d));
      return { x: w / 2 + (x - riverCenter(s) - offset) * k * unit,
        y: horizon + h * .35 * k, size: k * unit };
    }
    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, wet ? '#085a69' : '#54a5c8');
    sky.addColorStop(1, wet ? '#45aba3' : '#fff2c8');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, horizon + 1);
    for (let i = 0; i < 2; i++) {
      ctx.fillStyle = wet ? '#247885' : i ? '#406763' : '#7b9690';
      ctx.beginPath();
      ctx.moveTo(0, horizon);
      for (let x = 0; x <= w + 10; x += 10)
        ctx.lineTo(x, horizon - h * (.095 - .043 * i + .036 * Math.sin(x * .028 + i) + .011 * Math.sin(x * .12)));
      ctx.lineTo(w, horizon);
      ctx.fill();
    }
    const water = ctx.createLinearGradient(0, horizon, 0, h);
    water.addColorStop(0, wet ? '#29958f' : '#72c6c4');
    water.addColorStop(1, wet ? '#062835' : '#084357');
    ctx.fillStyle = water;
    ctx.fillRect(0, horizon, w, h);
    for (let i = 0; i < 76; i++) {
      const f = ((i * .381966 + time * .14 + player.s * .045) % 1 + 1) % 1;
      ctx.fillStyle = '#dcfffe66';
      ctx.fillRect((i * 127.2) % w, horizon + f * f * h * .72, 3 + f * 15, 1.4);
    }
    for (const side of [-1, 1]) {
      ctx.fillStyle = wet ? '#195059' : '#294f42';
      ctx.beginPath();
      const edge = side < 0 ? 0 : w;
      ctx.moveTo(edge, horizon);
      for (let d = 56; d >= -4; d--) {
        const s = player.s + d;
        const p = project(s, riverCenter(s) + side * riverHalfWidth(s));
        ctx.lineTo(p.x, p.y);
      }
      ctx.lineTo(edge, h);
      ctx.fill();
    }
    for (const s of [BRIDGE, ...FALLS, FINISH]) {
      if (s < player.s - 2 || s > player.s + 50) continue;
      const { y, size } = project(s, 0);
      if (s === BRIDGE) {
        ctx.fillStyle = '#314f50';
        ctx.fillRect(0, y - 7 * size, w, size);
      } else if (s === FINISH) {
        ctx.fillStyle = '#ffe9a6';
        ctx.fillRect(0, y, w, .28 * size);
      } else {
        ctx.fillStyle = '#afedeb';
        ctx.fillRect(0, y - size, w, size);
        ctx.fillStyle = '#f0ffff';
        for (let i = 0; i < w; i += 8)
          ctx.fillRect(i, y - size, 4, size * (.6 + .4 * Math.cos(i + time * 11)));
        ctx.fillRect(0, y, w, 3);
      }
    }
    for (const item of race.pickups) {
      if (item.taken || item.s < player.s - 2 || item.s > player.s + 40) continue;
      const { x, y, size } = project(item.s, item.x);
      const r = Math.max(6, size * .47);
      oval(ctx, x, y, r, r, tint[item.dish.tier]);
      oval(ctx, x, y, r * .8, r * .8, '#103245');
      ctx.fillStyle = '#ffe2ab';
      ctx.font = 'bold ' + r + 'px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('食', x, y + .33 * r);
    }
    for (const bear of race.bears) {
      if (bear.s < player.s - 3 || bear.s > player.s + 38) continue;
      const { x, y, size: r } = project(bear.s, bear.x);
      oval(ctx, x, y - r * .64, r * .76, r * .9, '#493227');
      for (const side of [-1, 1]) {
        oval(ctx, x + side * r * .36, y - r * 1.49, r * .18, r * .18, '#302523');
        oval(ctx, x + side * r * .68, y - r * (bear.phase === 'swipe' ? 1.32 : .56), r * .23, r * .5, '#302523');
      }
      oval(ctx, x, y - r * 1.17, r * .49, r * .49, '#674636');
      oval(ctx, x, y - r, r * .25, r * .18, '#cea07a');
      oval(ctx, x, y - r * 1.09, r * .12, r * .08, '#211811');
    }
    race.racers.forEach((fish, i) => {
      if (fish.dead || Math.abs(fish.s - player.s) > 32 || fish.s < player.s - 3) return;
      const { x, y, size } = project(fish.s, fish.x);
      const lift = Math.max(0, fish.y - waterLevel(fish.s)) * size * .64;
      const mine = fish === player;
      oval(ctx, x, y + 4, size * .3, size * .65, '#001b3270');
      if (mine) oval(ctx, x, y, size * .47, size * .72, '#ffdb8a50');
      ctx.save();
      ctx.translate(x, y - lift);
      ctx.scale(size * .012, size * .012);
      ctx.globalAlpha = mine ? 1 : .7;
      salmon(ctx, skins[i], 10 * time + i);
      ctx.restore();
      if (race.time < 1.5 && !wet) {
        ctx.fillStyle = mine ? '#ffe2ab' : 'white';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(mine ? 'YOU' : 'CPU ' + (i + 1), x, y - size * .8);
      }
    });
    if (eagle && !['waiting','away'].includes(eagle.phase)) {
      const { x, y, size } = project(eagle.s, eagle.x);
      const fy = y - Math.max(0, eagle.y - waterLevel(eagle.s)) * size * .64;
      oval(ctx, x, fy, size * 1.2, size * (.16 + .06 * Math.sin(time * 15)), '#29242a');
      oval(ctx, x, fy, size * .19, size * .45, '#352925');
      oval(ctx, x, fy + size * .33, size * .16, size * .16, '#ffc570');
    }
  }
  return { draw, resize };
}
