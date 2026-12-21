// All death shortcuts activate these same buttons. Discard early presses
// instead of queuing a retry, even when a frame takes longer than expected.
export function holdDeathActions(buttons, nextFrame = requestAnimationFrame) {
  for (const button of buttons) button.disabled = true;
  // The first impact render can be expensive. Count from its presentation.
  nextFrame(() => {
    setTimeout(() => {
      for (const button of buttons) button.disabled = false;
    }, 1000);
  });
}

// Keyboard braking has priority over every source of forward thrust.
// Keep W held so releasing S immediately resumes swimming upstream.
export function swimDirection(keys, touch, pad, player, remaining, backingUp) {
  if (keys.has('KeyS') || keys.has('ArrowDown')) return { forward: -1, backingUp: false };
  if (keys.has('KeyW') || keys.has('ArrowUp')) return { forward: 1, backingUp: false };

  // Touch and gamepad players have no dedicated reverse button. After a
  // failed jump, leave enough space for the next run-up even underwater.
  const missed = !player.airborne && remaining < 2 && (player.notice > 0 || player.speed < 0);
  const retry = !!(touch || pad.connected) && remaining < 11 && (backingUp || missed);
  return {
    forward: retry ? -1 : Number(touch || !!pad.forward),
    backingUp: retry,
  };
}
