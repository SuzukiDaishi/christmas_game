import { PerspectiveCamera, Vector4 } from 'three';

// Shader compilation alone leaves vertex buffers and per-skeleton bone
// textures uninitialized. Draw the actual rigs before the race clock starts.
export function warmPredators(renderer, scene, { eagle, hawkMaterial }, spray) {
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
    renderer.render(scene, camera);
    // Hawks use vertex colours and therefore a different GPU program.
    for (const child of scene.children) child.visible = !!(child.isLight || child === eagle);
    eagle.material = hawkMaterial;
    renderer.render(scene, camera);
  } finally {
    renderer.setViewport(viewport);
    eagle.material = original;
    scene.children.forEach((child, i) => { child.visible = visible[i]; });
  }
}
