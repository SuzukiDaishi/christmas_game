import { swimDirection } from './controls.js';
import { nextFall, SUBMERGED } from './route.js';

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

// Event handlers outlive each race. Resolve the active player at the time of the input.
export function createRaceInput(ui, { getMode, getPlayer, mobile }) {
  const held = new Set();
  const captured = new Map();
  let pendingDiveJump = false;
  let capturedBreach = false;
  let backingUp = false;

  function clear() {
    held.clear();
    pendingDiveJump = capturedBreach = false;
    for (const [button] of captured.values()) button.classList.remove('pressed');
    captured.clear();
  }

  // Loading clears old presses, but new movement keys held during loading must survive.
  function resetRunUp() {
    backingUp = false;
  }

  function active(...keys) {
    for (const key of keys) {
      if (held.has(key)) return true;
      for (const [, action] of captured.values()) {
        if (action === key) return true;
      }
    }
    return false;
  }

  function read(pad) {
    const player = getPlayer();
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
    const manual = Number(active('KeyD', 'ArrowRight')) - Number(active('KeyA', 'ArrowLeft'));
    return {
      forward: direction.forward,
      sideways: manual || pad.x || 0,
      boost: direction.forward > 0 && (active('ShiftLeft', 'ShiftRight') || touchBoost || !!pad.forward),
      dive: active('KeyE') || !!pad.dive || pendingDiveJump || (capturedBreach && player.jumpBuffer > 0),
    };
  }

  function handleKey(event, restart) {
    if (ui.credits.open || !gameKeys.has(event.code) || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.code === 'KeyR' && event.shiftKey) return;
    if (!ui['grid-loading'].hidden) {
      event.preventDefault();
      if (movement.has(event.code) && ui.recovering.hidden) held.add(event.code);
      return;
    }
    const mode = getMode();
    if (mode !== 'playing' && !((mode === 'complete' || mode === 'dead') && event.code === 'KeyR')) return;
    if (ui.game.inert || (event.code === 'Space' && event.target instanceof HTMLButtonElement)) return;
    event.preventDefault();
    if (movement.has(event.code)) {
      // Once steering resumes, Space should jump even after clicking restart.
      if (event.target instanceof HTMLButtonElement) event.target.blur();
      held.add(event.code);
    } else if (!event.repeat) {
      if (event.code === 'Space') getPlayer().jumpBuffer = 0.12;
      if (event.code === 'KeyR') {
        if (mode === 'dead') ui['death-retry'].click();
        else restart();
      }
    }
  }

  ui['credits-button'].addEventListener('click', clear);
  addEventListener('blur', clear);
  document.addEventListener('visibilitychange', clear);
  addEventListener('keyup', (event) => held.delete(event.code));

  for (const [id, key] of [
    ['touch-left', 'KeyA'],
    ['touch-dive', 'KeyE'],
    ['touch-right', 'KeyD'],
    ['view', 'KeyE'],
    ['river', 'KeyE'],
  ]) {
    const button = ui[id];
    button.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || getMode() !== 'playing') return;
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
      if (!getPlayer().airborne) pendingDiveJump = true;
    });
    const release = (event) => {
      captured.delete(event.pointerId);
      if (![...captured.values()].some(([active]) => active === button)) button.classList.remove('pressed');
    };
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);
  }

  ui['touch-jump'].addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || getMode() !== 'playing') return;
    event.preventDefault();
    getPlayer().jumpBuffer = 0.16;
  });

  return {
    read, handleKey, clear, resetRunUp,
    get backingUp() { return backingUp; },
  };
}
