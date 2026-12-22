import { PerspectiveCamera, Scene, Vector4, WebGLRenderTarget } from 'three';

function renderPasses(renderer, scene, camera, reflection) {
  renderer.render(scene, camera);
  if (!reflection) return;
  // The reflector renders to a linear target. Three uses a different
  // program for that pass even when the material and lights are identical.
  const target = renderer.getRenderTarget();
  try {
    renderer.setRenderTarget(reflection);
    renderer.render(scene, camera);
  } finally {
    renderer.setRenderTarget(target);
  }
}

// Shader compilation alone leaves vertex buffers and per-skeleton bone
// textures uninitialized. Draw the actual rigs before the race clock starts.
export function warmPredators(renderer, scene, { eagle, eagleMaterial, hawkMaterial }, spray, reflection) {
  const camera = new PerspectiveCamera(56, 1, .1, 20);
  camera.position.z = 5;
  const viewport = renderer.getViewport(new Vector4());
  const original = eagle.material;
  const visible = scene.children.map(child => child.visible);
  try {
    for (const child of scene.children) {
      child.visible = !!(child.isLight || child.isSkinnedMesh || child === spray);
    }
    renderer.setViewport(0, 0, 2, 2);
    eagle.material = eagleMaterial;
    renderPasses(renderer, scene, camera, reflection);
    // Hawks use vertex colours and therefore a different GPU program.
    for (const child of scene.children) child.visible = !!(child.isLight || child === eagle);
    eagle.material = hawkMaterial;
    renderPasses(renderer, scene, camera, reflection);
  } finally {
    renderer.setViewport(viewport);
    eagle.material = original;
    scene.children.forEach((child, i) => { child.visible = visible[i]; });
  }
}

// Only submit a few vertices. Three still uploads the actual geometry,
// instance attributes and textures. Suppress Water's recursive mirror and
// framebuffer copy here, before the game has allocated its full-size buffer.
function warmBatch(renderer, stage, camera, reflection, lights, objects) {
  const ranges = new Map();
  const states = [];
  const viewport = renderer.getViewport(new Vector4());
  try {
    for (const object of objects) {
      states.push([object, object.visible, object.frustumCulled, object.onBeforeRender, object.count]);
      object.visible = true;
      object.frustumCulled = false;
      object.onBeforeRender = noRenderHook;
      if (object.isInstancedMesh) object.count = Math.min(1, object.instanceMatrix.count);
      const geometry = object.geometry;
      if (!ranges.has(geometry)) {
        ranges.set(geometry, { ...geometry.drawRange });
        geometry.setDrawRange(0, 3);
      }
    }
    // Borrow references only. No reparenting or visibility changes survive
    // a yield, including when the context disappears during a draw.
    stage.children = lights.concat(objects);
    renderer.setViewport(0, 0, 2, 2);
    if (renderer.shadowMap.enabled && objects.some(object => object.castShadow))
      renderer.shadowMap.needsUpdate = true;
    renderPasses(renderer, stage, camera, reflection);
  } finally {
    renderer.setViewport(viewport);
    for (const [geometry, range] of ranges) geometry.setDrawRange(range.start, range.count);
    for (const [object, visible, cull, hook, count] of states) {
      object.visible = visible;
      object.frustumCulled = cull;
      object.onBeforeRender = hook;
      if (object.isInstancedMesh) object.count = count;
    }
    stage.children = [];
  }
}

function noRenderHook() {}
const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve));

// Warm a context once, never per retry. No calls to simulation, audio,
// animation, dish selection or other gameplay code are needed.
export async function warmCourse(renderer, scene, { birds, water, models }, report) {
  const gl = renderer.getContext();
  const reflection = water.reflectsScene ? new WebGLRenderTarget(2, 2) : null;
  const stage = new Scene();
  stage.fog = scene.fog;
  stage.matrixWorldAutoUpdate = false;
  const camera = new PerspectiveCamera(56, 1, .1, 20);
  camera.position.z = 5;
  camera.layers.enable(1);
  scene.updateMatrixWorld();
  const lights = scene.children.filter(child => child.isLight);
  const meshes = new Set();
  for (const root of [scene, ...models]) root.traverse(object => {
    if (object.geometry && object.material && !object.isSkinnedMesh && object !== water.spray)
      meshes.add(object);
  });
  const objects = [...meshes];
  const scissor = new Vector4();
  function drawHidden(draw) {
    renderer.getScissor(scissor);
    const test = renderer.getScissorTest();
    try {
      renderer.setScissor(0, 0, 2, 2);
      renderer.setScissorTest(true);
      draw();
    } finally {
      renderer.setScissor(scissor);
      renderer.setScissorTest(test);
    }
  }
  const size = 64;
  try {
    // Three draws shadows before updating its light counts. Prime those
    // counts first so the first cliff also gets the in-race depth program.
    if (renderer.shadowMap.enabled) {
      drawHidden(() => warmBatch(renderer, stage, camera, null, lights, []));
    }
    for (let i = 0; i < objects.length; i += size) {
      report(.8 * i / objects.length, '水面・光・反射を準備中');
      await nextFrame();
      if (gl.isContextLost()) return;
      drawHidden(() => warmBatch(renderer, stage, camera, reflection, lights, objects.slice(i, i + size)));
    }
    report(.85, 'サケと動物の演出を準備中');
    await nextFrame();
    if (gl.isContextLost()) return;
    drawHidden(() => warmPredators(renderer, scene, birds, water.spray, reflection));
  } finally {
    reflection?.dispose();
    renderer.shadowMap.needsUpdate = renderer.shadowMap.enabled;
  }
  // Finish all uploads before releasing the loading screen. Never block
  // the browser thread waiting on the GPU.
  const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  if (fence) {
    while (!gl.isContextLost() && gl.clientWaitSync(fence, 0, 0) === gl.TIMEOUT_EXPIRED) await nextFrame();
    if (!gl.isContextLost()) gl.deleteSync(fence);
  }
}
