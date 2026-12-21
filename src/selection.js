import * as THREE from 'three';
import { createSantaHat, fitHat, hatPreference } from './santa-hat.js';

// The same model moves between the preview turntable and the river.
export function createSelection(renderer, roster, spines, lite = false) {
  const models = Object.values(roster);
  const kinds = Object.keys(roster);
  const hats = kinds.map(kind => hatPreference(kind));
  const toggle = document.getElementById('hat-toggle');
  let hat;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-0.76, 0.76, 0.323, -0.323, 0.1, 10);
  camera.position.z = 4;
  const pivot = new THREE.Group();
  const key = new THREE.DirectionalLight(0xfff5df, 2.35);
  key.position.set(2, 4, 3);
  const rim = new THREE.DirectionalLight(0x94e6ff, 3.6);
  rim.position.set(-1.5, 3, -2);
  scene.add(pivot, key, rim, new THREE.HemisphereLight(0xd4f6ff, 0x8fa8b0, 1.65));

  const lineup = document.getElementById('lineup');
  const stage = document.getElementById('rotate');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let yaw = 0,
    tilt = 0,
    transition = 0,
    time = 0;
  let drag = null;
  let heightLimit = 0;
  function mount(fish) {
    fish.position.set(0, 0, 0);
    // Unroll the fillet to show its cross-section with the skin along the top.
    fish.rotation.set(0, 0, fish.userData.previewRoll);
    pivot.add(fish);
  }

  // Capture each thumbnail once, before adding the background. The camera
  // uses the card aspect ratio so the canvas copy restores its proportions.
  const cards = models.map((fish, i) => {
    const button = document.createElement('button');
    button.className = 'choice';
    button.innerHTML =
      '<small aria-hidden="true"></small><canvas width="376" height="160" aria-hidden="true"></canvas><strong></strong>';
    button.querySelector('small').textContent = String(i + 1).padStart(2, '0');
    button.querySelector('strong').textContent = fish.name;
    const thumb = button.querySelector('canvas');
    mount(fish);
    pivot.rotation.set(fish.userData.fillet ? .24 : .06, -Math.PI / 2, 0);
    renderer.render(scene, camera);
    thumb.getContext('2d').drawImage(renderer.domElement, 0, 0, thumb.width, thumb.height);
    pivot.remove(fish);
    lineup.append(button);
    button.addEventListener('click', () => select(i));
    return button;
  });

  const backdrop = lite ? null : underwaterBackdrop();
  if (backdrop) scene.add(backdrop);
  else scene.background = new THREE.Color(0x174a57);
  function layout() {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    // Fit the model to the space between the heading and the controls.
    const pixelsPerUnit = Math.min(rect.width * 0.9, rect.height * 2.45) / 1.28;
    heightLimit = .93 * rect.height / (pixelsPerUnit * 1.28);
    camera.left = -innerWidth / (2 * pixelsPerUnit);
    camera.right = -camera.left;
    camera.top = (rect.top + rect.height / 2) / pixelsPerUnit;
    camera.bottom = camera.top - innerHeight / pixelsPerUnit;
    camera.updateProjectionMatrix();
    if (backdrop) backdrop.material.uniforms.aspect.value = innerWidth / innerHeight;
  }
  new ResizeObserver(layout).observe(stage);

  function showHat() {
    const pref = hats[index];
    toggle.hidden = !pref.unlocked;
    toggle.setAttribute('aria-checked', String(pref.enabled));
    toggle.querySelector('strong').textContent = pref.enabled ? 'ON' : 'OFF';
    hat?.removeFromParent();
    if (pref.enabled) {
      hat ??= createSantaHat();
      fitHat(hat, kinds[index], false);
      spines.get(models[index]).headMount().add(hat);
    }
  }
  toggle.addEventListener('click', () => {
    hats[index].toggle();
    showHat();
  });
  function select(next) {
    pivot.clear();
    index = (next + models.length) % models.length;
    const fish = models[index];
    mount(fish);
    showHat();
    yaw = tilt = 0;
    transition = reducedMotion.matches ? 0 : 1;
    drag = null;
    cards.forEach((card, i) => card.setAttribute('aria-pressed', String(i === index)));
    stage.setAttribute('aria-label', fish.name + '、ドラッグで回転');
  }

  document.getElementById('selection-hint').textContent = 'ドラッグで回転';
  document.getElementById('previous').addEventListener('click', () => select(index - 1));
  document.getElementById('next').addEventListener('click', () => select(index + 1));
  stage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || drag) return;
    stage.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, yaw, tilt };
  });
  stage.addEventListener('pointermove', (event) => {
    if (drag?.id !== event.pointerId) return;
    yaw = drag.yaw + ((event.clientX - drag.x) * 6) / stage.clientWidth;
    tilt = THREE.MathUtils.clamp(drag.tilt + (event.clientY - drag.y) * 0.006, -1.25, 1.25);
  });
  stage.addEventListener('lostpointercapture', () => {
    drag = null;
  });

  return {
    get wearingHat() { return !!hat?.parent; },
    open() {
      select(index);
      layout();
    },
    cycle(direction) {
      select(index + direction);
      cards[index].focus({ preventScroll: true });
    },
    take() {
      const selected = models[index];
      selected.rotation.set(0, 0, 0);
      if (hat?.parent) fitHat(hat, kinds[index], true);
      return selected;
    },
    finish(player, standings) {
      if (hat?.parent) fitHat(hat, kinds[index], false);
      return hats[index].award(player, standings);
    },
    render(dt) {
      if (!reducedMotion.matches) time += dt;
      if (backdrop) backdrop.material.uniforms.time.value = time;
      transition *= Math.exp(-9 * dt);
      const angle = -Math.PI / 2 - 0.19 + yaw + 0.085 * Math.sin(time * 0.75) - 0.42 * transition;
      const baseTilt = models[index].userData.fillet ? .28 : 0.05;
      const pitch = baseTilt + tilt + 0.025 * Math.sin(time * 1.12);
      pivot.rotation.set(pitch, angle, 0.038, 'ZXY');
      pivot.position.y = 0.012 * Math.sin(time * 1.37) - (hat?.parent ? .055 : 0);
      // Allow enough headroom for the nose and tail when tilted end-on.
      const projectedHeight = (hat?.parent ? .49 : .32) + .92 * Math.abs(Math.cos(angle) * Math.sin(pitch));
      pivot.scale.setScalar((1 - 0.12 * transition) * Math.min(1, heightLimit / projectedHeight));
      renderer.render(scene, camera);
    },
  };
}

// Screen-space light filtering through a rippled surface. Only rendered in the picker.
function underwaterBackdrop() {
  const material = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, aspect: { value: 1 } },
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, .999, 1.);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      uniform float time, aspect;
      float hash(vec2 p) {
        vec3 v = fract(p.xyx * vec3(.1031, .1030, .0973));
        v += dot(v, v.yzx + 33.33);
        return fract((v.x + v.y) * v.z);
      }
      float noise(vec2 p) {
        vec2 i = floor(p), u = fract(p);
        u = u*u*(3.-2.*u);
        return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
                   mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
      }
      float motes(vec2 p, float scale, float t) {
        vec2 cell = p * scale + vec2(-.19, -.11) * t;
        vec2 id = floor(cell);
        float rnd = hash(id);
        vec2 center = .17+.66*vec2(hash(id+1.5),hash(id+.75));
        center.x += .08*sin(t*.33+13.*rnd);
        float dist = length(fract(cell) - center);
        return pow(rnd, 4.)*(1.-smoothstep(.0,.055,dist));
      }
      void main() {
        float d = 1. - vUv.y;
        float x = (vUv.x-.5)*aspect;
        float t = time * .15;
        vec2 p = vec2(x, d);
        float light = exp(-1.6*x*x - 3.*d*d);
        float ray = (x+.36) / (.7+d) - .49;
        float bands = noise(vec2(ray*11.,t))*.48 +
                      noise(vec2(ray*30.,t+.7))*.32 +
                      noise(vec2(ray*79.,t*1.2))*.2;
        float lightShafts = smoothstep(.26,.92,bands) * exp(-3.8*d);
        float haze = noise(p*4. + t*.09)*.6 + noise(p*9.-t*.13)*.4;
        vec3 col = vec3(.012,.055,.091) + vec3(.018,.189,.235)*light;
        col += vec3(.04,.22,.23) * (lightShafts * 1.52 + haze * .32) * light;
        if(d < .24) {
          vec2 sheet = vec2(x,.8)/(.26-d*.84);
          vec2 q = sheet*4.;
          float waves = noise(q + t);
          q += waves+noise(q*2.1-t)*.5;
          float caustic = noise(q*3.2-t)*.57 + noise(q*6.8+t)*.29 + noise(q*13.1)*.14;
          float ripple = smoothstep(.37,.8, caustic)*(.3+waves);
          col += vec3(.27,.50,.54) * ripple * pow(1.-d/.24, 3.) * light;
        }
        col += vec3(.43,.78,.86) * (motes(p,22.,time)*.62+motes(p,57.,time*.8)*.51
               +motes(p,10.,time*.7)*.18) * (.18 + light);
        col *= 1.-.40*pow(2.*abs(vUv.x-.5),2.);
        col += (hash(gl_FragCoord.xy)-.5)*.012;
        gl_FragColor = vec4(col,1.);
      }
    `,
  });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  plane.frustumCulled = false;
  plane.renderOrder = 1;
  return plane;
}
