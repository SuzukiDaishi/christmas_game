// Offline title shot. Only the two intact scans enter this scene.
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import autumnURL from '../../models/salmon fish 3d model.glb?url';
import silverURL from '../../models/salmon fish 3d model (1).glb?url';
import { addScenery, sunDirection } from '../../src/scenery.js';
import { createSpine, neutralizeStroke } from '../../src/body-motion.js';
import water from './water.frag?raw';

const TAU = Math.PI * 2;
const { sin, cos } = Math;
const V = T.Vector3;

async function scan(url) {
  const { scene } = await new GLTFLoader().loadAsync(url);
  scene.traverse(mesh => { if (mesh.isMesh) neutralizeStroke(mesh.geometry); });
  const bounds = new T.Box3().setFromObject(scene);
  scene.position.sub(bounds.getCenter(new V()));
  scene.scaleFactor = 1 / bounds.getSize(new V()).z;
  return scene;
}

function swimmer(scene, model, camera, [u, v, extent, depth, slope, beats], index) {
  function point(x,y) {
    const ray = new V(x * 2 - 1, 1 - y * 2, .5).unproject(camera).sub(camera.position);
    return camera.position.clone().addScaledVector(ray, -(camera.position.y + depth) / ray.y);
  }
  const base = point(u,v);
  const span = point(u + .01 * cos(slope) / camera.aspect, v - .01 * sin(slope)).sub(base);
  const course = Math.atan2(span.x, -span.z);
  const length = span.length() * extent * Math.min(1,camera.aspect) / .01;
  const fish = new T.Group();
  fish.add(model.clone());
  fish.scale.setScalar(length * model.scaleFactor);
  scene.add(fish);
  const spine = createSpine(fish);
  fish.traverse(mesh => {
    if (!mesh.isMesh) return;
    const material = mesh.material = mesh.material.clone();
    material.bumpMap = material.map;
    material.bumpScale = .001;
    material.roughness = .49;
    material.metalness = .08;
    material.onBeforeCompile = shader => {
      spine.bind(shader);
      shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
        float rim = pow(1. - max(0., dot(normal, normalize(vViewPosition))), 3.);
        outgoingLight += vec3(.13,.27,.24)*rim;
        #include <opaque_fragment>
      `);
    };
  });
  // Block the school in screen space, then animate in the river's coordinates.
  const seed = 1.79 * index;
  return t => {
    const drift = t + seed;
    const phase = beats * t + seed + .43 * sin(2 * drift) + .18 * sin(3 * t + seed);
    const surge = .125 * sin(drift) + .032 * sin(2 * t - seed);
    fish.position.copy(base);
    fish.position.z -= length * surge * cos(course);
    fish.position.x += length * (surge * sin(course) + .036 * cos(drift) + .008 * sin(phase));
    fish.position.y += depth * .13 * cos(2 * t + seed);
    fish.rotation.set(.05 * sin(drift), -course + .066 * cos(drift) + .024 * sin(phase),
      .07 + .09 * sin(phase - .5) + .11 * cos(drift), 'YXZ');
    spine.bend(phase, .112 + .018 * cos(drift), 0, false, {
      turn: .14 * sin(drift), arch: .04 * sin(drift), beat: seed + 2.4 * sin(phase), load: .38,
    });
  };
}

function lighting(scene, underwater) {
  scene.add(new T.HemisphereLight(0xd5efff, 0x97aa9d, underwater ? 2.2 : 1.65));
  const sun = new T.DirectionalLight(0xffe4b2, underwater ? 4.2 : 3.7);
  scene.add(sun, sun.target);
  sun.target.position.set(0, 0, -66);
  sun.position.copy(sun.target.position).addScaledVector(sunDirection, 135);
  if (underwater) return;
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  Object.assign(sun.shadow.camera, { left:-86, right:86, top:58, bottom:-58, near:1, far:280 });
  sun.shadow.normalBias = .045;
  sun.shadow.bias = -.00008;
}

export async function createShot(tall) {
  const width = tall ? 720 : 1280, height = tall ? 1280 : 720;
  const renderer = new T.WebGLRenderer({ antialias: false, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(width * 2, height * 2);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const out = document.createElement('canvas');
  out.width = width;
  out.height = height;
  const ctx = out.getContext('2d', {alpha:false});
  const landscape = new T.Scene();
  const school = new T.Scene();
  const clock = { value: 0 };
  const yaw = tall ? .30 : .53;
  const pitch = tall ? .565 : .292;
  const camera = new T.PerspectiveCamera(tall ? 85 : 62, width / height, .1, 1150);
  camera.position.set(tall ? 30 : 32, tall ? 18 : 15.5, tall ? 24 : 8);
  camera.rotation.set(-pitch, yaw, 0, 'YXZ');
  camera.updateMatrixWorld();
  sunDirection.set(tall ? .06 : .132, .178, -1).normalize();
  landscape.fog = new T.FogExp2(0xebdfc2, .0031);
  lighting(landscape, false);
  lighting(school, true);
  const [autumn, silver] = await Promise.all([
    scan(autumnURL), scan(silverURL), addScenery(landscape, clock, false),
  ]);
  const positions = tall ? [
    [.49,.456,.342,.45,.388,6], [.593,.355,.20,.42,.405,7], [.23,.38,.175,.44,.42,6],
    [.278,.568,.20,.36,.42,8], [.724,.528,.251,.39,.49,7],
  ] : [
    [.636,.688,.345,.48,.27,6], [.674,.501,.188,.42,.277,7], [.48,.55,.182,.44,.3,6],
    [.422,.823,.228,.36,.385,8], [.826,.774,.215,.37,.36,7],
  ];
  const close = camera.clone();
  close.position.set(0,2,0);
  close.updateMatrixWorld();
  const swim = positions.map((pos, i) => swimmer(school, i % 2 ? autumn : silver, close, pos, i));
  function target(depth = false) {
    const rt = new T.WebGLRenderTarget(width * 2, height * 2, { type:T.HalfFloatType });
    if (depth) rt.depthTexture = new T.DepthTexture(width * 2, height * 2);
    return rt;
  }
  const land = target(true), mirror = target(), fish = target();
  for (const rt of [fish,mirror]) {
    rt.texture.generateMipmaps = true;
    rt.texture.minFilter = T.LinearMipmapLinearFilter;
  }
  renderer.shadowMap.needsUpdate = true;
  renderer.setRenderTarget(land);
  renderer.render(landscape, camera);
  const reflected = camera.clone();
  reflected.position.y *= -1;
  reflected.rotation.set(pitch, yaw, 0, 'YXZ');
  renderer.clippingPlanes = [new T.Plane(new V(0, 1, 0), 0)];
  renderer.setRenderTarget(mirror);
  renderer.render(landscape, reflected);
  renderer.clippingPlanes = [];

  const view = new T.Scene();
  const uniform = value => ({ value });
  const time = uniform(0);
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
    uniforms: {
      land: uniform(land.texture), depth: uniform(land.depthTexture), mirror: uniform(mirror.texture),
      fish: uniform(fish.texture), eye: uniform(camera.position), sun: uniform(sunDirection),
      rays: uniform(camera.matrixWorld.clone().multiply(camera.projectionMatrixInverse)), time,
    },
    vertexShader: 'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: water,
  }));
  quad.frustumCulled = false;
  view.add(quad);
  return frame => {
    time.value = TAU * frame / 80;
    swim.forEach(move => move(time.value));
    renderer.setRenderTarget(fish);
    renderer.render(school, close);
    renderer.setRenderTarget(null);
    renderer.render(view, camera);
    ctx.drawImage(renderer.domElement, 0, 0, width, height);
    return out.toDataURL('image/png').split(',')[1];
  };
}
