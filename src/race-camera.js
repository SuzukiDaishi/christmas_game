import * as THREE from 'three';
import { flightFocus } from './eagle.js';
import { reddCamera } from './redd.js';
import {
  FALL, THIRD_FALL, PICKUP_BOOST, heading, nearestFall, riverCenter, riverbed, safeWater, waterLevel,
} from './route.js';

const { damp, lerp, smoothstep } = THREE.MathUtils;
const { sin, cos } = Math;

// Each camera keeps its own damping history and reuses the same vectors across frames.
export function createRaceCamera(camera) {
  const aim = new THREE.Vector3();
  const desired = new THREE.Vector3();
  const look = new THREE.Vector3();
  const point = new THREE.Vector3();
  let cameraReady = false;
  let boostView = 0;
  let sideView = 1;
  let lastX = 0;
  let lastS = 0;

  function reset() {
    boostView = 0;
    cameraReady = false;
  }

  function blendShot(weight, x, y, z, targetX, targetY, targetZ) {
    desired.lerp(point.set(x, y, z), weight);
    look.lerp(point.set(targetX, targetY, targetZ), weight);
  }

  function chase(race, portrait, above, landingLevel) {
    const { player } = race;
    const reach = player.s;
    const near = above ? boostView : 0;
    const theta = heading(reach);
    const turn = Math.atan2(player.vx, Math.max(2.6, player.speed));
    const closeRace = race.opponents.some(
      (cpu) => !cpu.dead && Math.abs(cpu.s - player.s) < 2.8 && Math.abs(cpu.x - player.x) < 3.2,
    );
    const extraRoom = above && closeRace ? THREE.MathUtils.clamp(1.55 / camera.aspect - 0.6, 0.35, 1.45) : 0;
    const distance = (above ? 2.52 - near * 1.29 : 2.32) + (portrait ? 0.56 : 0) + extraRoom;
    const offset = above ? 0.62 * (1 - near) + 0.08 : 0.54;
    const angle = theta + 0.34 * turn;
    const cx = player.x + offset * cos(angle) - distance * sin(angle);
    const cs = reach - distance * cos(angle) - offset * sin(angle);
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
      player.x + ahead * sin(gaze) + offset * 0.1,
      above ? landingLevel + 0.41 - 0.115 * near + 0.68 * lift : player.y + 0.13,
      -reach - ahead * cos(gaze),
    );
    if (!above) return portrait ? 73 : 66;

    let fov = (portrait ? 66 : 53) + near * 4;
    // Show the entire starting line, then ease down to the water as the
    // pack stretches out. Preserve the close chase shot at full speed.
    const pack = 1 - smoothstep(race.time, 1.7, 7.5);
    const gridFov = portrait ? 67 : 54;
    const radius = Math.max(2.96, 3.0 / (camera.aspect * Math.tan(THREE.MathUtils.degToRad(gridFov / 2))));
    const gridAngle = theta * smoothstep(race.time, 1, 4);
    const rise = radius * (portrait ? 0.64 : 0.42);
    const tilt = Math.atan(rise / radius) - (portrait ? 0.18 : 0.17);
    blendShot(pack,
      player.x - radius * sin(gridAngle), landingLevel + rise + lift * 0.53, -reach + radius * cos(gridAngle),
      player.x + 2 * sin(gridAngle), landingLevel + rise - Math.tan(tilt) * (radius + 2) + lift * 0.65, -reach - 2 * cos(gridAngle),
    );
    fov = lerp(fov, gridFov, pack);
    blendLandscape(player, portrait, theta, landingLevel, lift);
    return blendPredators(race, portrait, theta, landingLevel, lift, fov);
  }

  function blendLandscape(player, portrait, theta, landingLevel, lift) {
    const reach = player.s;
    // Open up the chase shot briefly as the narrow gorge gives way to fields.
    const reveal =
      smoothstep(reach, FALL + 3, FALL + 25) *
      (1 - smoothstep(reach, FALL + 31, FALL + 55));
    if (reveal > 0) {
      const back = portrait ? 6.5 : 5.4;
      blendShot(reveal,
        player.x - back * sin(theta), landingLevel + 2.94 + lift * 0.53, -reach + back * cos(theta),
        player.x + 3 * sin(theta), landingLevel + 0.93 + lift * 0.67, -reach - 3 * cos(theta),
      );
    }
    const spring = smoothstep(reach, THIRD_FALL + 8, THIRD_FALL + 32);
    if (spring > 0) {
      const open = smoothstep(reach, THIRD_FALL + 41, THIRD_FALL + 65);
      const back = (portrait ? 3.55 : 2.76) + open * 0.44;
      blendShot(spring,
        player.x - back * sin(theta) + 0.18, landingLevel + 0.83 + 0.52 * open + lift * 0.52, -reach + back * cos(theta),
        player.x + 2.2 * sin(theta), landingLevel + 0.42 + 0.67 * lift, -reach - 2.2 * cos(theta),
      );
    }
  }

  function blendPredators(race, portrait, theta, landingLevel, lift, fov) {
    const { player } = race;
    const reach = player.s;
    const hazard = Math.min(...race.bears.map((b) => Math.hypot(b.x - player.x, b.s - reach)));
    const danger = player.thrown ? 1 : 1 - smoothstep(hazard, 3.8, 11);
    if (danger > 0) {
      const back = portrait ? 5.1 : 3.85;
      blendShot(danger,
        player.x - back * sin(theta), landingLevel + 1.64 + lift * 0.43, -reach + back * cos(theta),
        player.x + sin(theta), landingLevel + 0.48 + lift * 0.56, -reach - cos(theta),
      );
      fov = lerp(fov, portrait ? 70 : 60, danger);
    }
    const flight = safeWater(reach) ? 0 : flightFocus(race.eagle);
    if (flight > 0) {
      // Keep the talons and fish in frame throughout the descent and lift.
      const left = race.eagle.side;
      const orbit = player.carried
        ? smoothstep(race.eagle.age, 0, 0.9)
        : player.dropping
          ? 1
          : 0;
      const angle = theta + left * (0.16 + 0.74 * orbit);
      const back = portrait ? 5 : 3.83;
      blendShot(flight,
        player.x - back * sin(angle), landingLevel + 1.22 + 0.48 * lift, -reach + back * cos(angle),
        player.x + 0.54 * sin(theta), landingLevel + 0.7 + 0.81 * lift, -reach - 0.54 * cos(theta),
      );
      fov = lerp(fov, portrait ? 72 : 58, flight);
    }
    return fov;
  }

  function update(race, dt, { underwater, cinematic, cutChanged, reducedMotion }) {
    const { player } = race;
    const portrait = camera.aspect < 0.82;
    const reach = player.s;
    const landingLevel = waterLevel(reach);
    const sprint = smoothstep(player.speed, 4.2, 7);
    boostView = damp(boostView, sprint, sprint > boostView ? 4.4 : 5.6, dt);
    const above = !underwater || player.carried || player.dropping;
    let fov;
    if (player.spawn) {
      fov = reddCamera(player.spawn, portrait, desired, look);
    } else if (player.dead) {
      const yaw = player.deathYaw;
      const retreat = reducedMotion ? 0 : smoothstep(player.deathAge ?? 0, .4, 5);
      const distance = (portrait ? 4.5 : 3.6) + 1.25 * retreat;
      desired.set(
        player.x + distance * sin(yaw + 0.55),
        landingLevel + 2.55 + 3.8 * retreat,
        -reach + distance * cos(yaw + 0.55),
      );
      look.set(player.x, landingLevel + 0.2, -reach);
      fov = portrait ? 62 : 50;
    } else if (cinematic) {
      const lip = nearestFall(reach);
      const base = waterLevel(lip - 1);
      const rise = Math.max(0, player.y - base);
      if (cutChanged) {
        // Film from open water, even for a leap right beside the bank.
        sideView = player.x <= riverCenter(lip) ? 1 : -1;
      }
      const offset = (portrait ? 4.3 : 3.1) * sideView;
      desired.set(player.x + offset, base + 1.39 + rise * 0.43, -reach + 0.95);
      look.set(player.x, base + 0.43 + rise * 0.69, -reach - 0.3);
      fov = portrait ? 58 : 47;
    } else {
      fov = chase(race, portrait, above, landingLevel);
    }

    if (cutChanged) cameraReady = false;
    if (!cinematic && !player.dead && !player.spawn) {
      const kick = reducedMotion ? 0 : 11 * player.foodBoost / PICKUP_BOOST;
      fov += Math.max(kick, 8 * Math.min(1, player.burst * 7));
    }
    applyShot(player, fov, cinematic, dt);
  }

  function applyShot(player, fov, cinematic, dt) {
    const reach = player.s;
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
      camera.fov = lerp(camera.fov, fov, ease);
      camera.updateProjectionMatrix();
    }
    camera.lookAt(aim);
    cameraReady = true;
  }

  return { reset, update };
}
