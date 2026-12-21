import { Vector3 } from 'three';
import { PICKUP_BOOST, PICKUP_STOP } from './route.js';

const origin = new Vector3();
const TAU = Math.PI * 2;

// The shock wave expands during hit stop, when the river's clock is frozen.
// Drive both phases from the swimmer so pause, retry and slow frames stay in sync.
export function drawPickup(canvas, camera, player, color, tier, reduced) {
  const scale = Math.min(1, 1280 / Math.max(innerWidth, innerHeight));
  const w = Math.round(innerWidth * scale);
  const h = Math.round(innerHeight * scale);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  const size = Math.min(w, h);
  const launch = player.foodStop > 0 ? 0 : 1 - player.foodBoost / PICKUP_BOOST;
  const hit = 1 - player.foodStop / PICKUP_STOP;
  const fade = 1 - launch;
  const travel = 1 - fade ** 3;
  camera.updateMatrixWorld();
  origin.set(player.x, player.y + 0.14, -player.s).project(camera);
  const x = w * Math.max(.25, Math.min(.75, .5 + origin.x * .5));
  const y = h * Math.max(.35, Math.min(.72, .5 - origin.y * .5));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  const radius = reduced ? .14 : .08 + hit * .105 + travel * .34;
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 1.55);
  glow.addColorStop(0, '#ffffff00');
  glow.addColorStop(.55, color);
  glow.addColorStop(1, color + '00');
  ctx.fillStyle = glow;
  ctx.globalAlpha = (reduced ? .18 : .48) * fade ** 3;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.strokeStyle = color;
  ctx.globalAlpha = fade ** 3;
  ctx.lineWidth = .007 * fade;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, TAU);
  ctx.stroke();
  if (!reduced) {
    // Short shards fan out from the fish. Split their speeds and angles
    // so that the first ring breaks into a loose spray on release.
    for (let i = 0; i < 32 + 8 * tier; i++) {
      const seed = (i * .381966) % 1;
      const r = radius * (.66 + seed * .78) + travel * seed * .33;
      ctx.save();
      ctx.rotate(i * 2.4 + .16 * Math.sin(i * 17) + travel * .22);
      ctx.translate(r, 0);
      ctx.globalAlpha = fade ** 1.5;
      ctx.fillStyle = i % 3 === 0 ? '#fff' : i % 3 === 1 ? '#ffda79' : color;
      const length = (.025 + seed * .09) * (1 - travel * .78);
      ctx.beginPath();
      ctx.moveTo(-length, 0);
      ctx.lineTo(0, -.006);
      ctx.lineTo(length * .36, 0);
      ctx.lineTo(0, .006);
      ctx.fill();
      if (i % 4 === 0) {
        ctx.fillStyle = '#fff';
        ctx.fillRect(-.002, -.024, .004, .048);
      }
      ctx.restore();
    }
  }
  ctx.restore();
  if (reduced || launch <= 0) return;

  // Streaks start at the edges, leaving the route and the fish readable.
  ctx.save();
  ctx.translate(w / 2, h * .47);
  ctx.scale(w, h);
  ctx.globalAlpha = .85 * Math.min(1, launch * 12) * fade;
  for (let i = 0; i < 54; i++) {
    const angle = i * TAU / 54 + .038 * Math.sin(i * 49);
    const dx = Math.cos(angle), dy = Math.sin(angle);
    const edge = .54 / Math.max(Math.abs(dx), Math.abs(dy));
    const t = (i * .618 + launch * 2.3) % 1;
    const start = edge * (.46 + t * .52);
    const end = start + .08 + (i % 5) * .025;
    ctx.fillStyle = i % 3 ? color : '#ffffff';
    ctx.beginPath();
    ctx.moveTo(start * dx, start * dy);
    ctx.lineTo(end * dx + dy * .004, end * dy - dx * .004);
    ctx.lineTo(end * dx - dy * .004, end * dy + dx * .004);
    ctx.fill();
  }
  ctx.restore();
}
