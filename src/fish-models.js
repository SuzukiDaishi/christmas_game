import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createSpine, neutralizeStroke } from './body-motion.js';
import { animateSwimmer } from './swim.js';
import { lightBelowSurface } from './optics.js';
import { fanTail, reddCamera } from './redd.js';

// The selector, race, and podium animate the same player models. Opponents
// share their geometry but get independent materials and spine uniforms.
export function createFishModels(clock, { lite, lowQuality }) {
  const spines = new WeakMap();

  async function loadFish(url, name, fillet, onProgress) {
    const gltf = await new GLTFLoader().loadAsync(url, onProgress);
    const model = gltf.scene;
    const previewRoll = fillet ? 1.78 : 0;
    if (fillet) {
      // Align the thick end with the swimming direction (-Z), sliced face up.
      model.traverse((mesh) => {
        if (mesh.isMesh) mesh.geometry.rotateY(-1.18).rotateZ(-previewRoll);
      });
    } else {
      model.traverse((mesh) => {
        if (mesh.isMesh) neutralizeStroke(mesh.geometry);
      });
    }
    const bounds = new THREE.Box3().setFromObject(model);
    model.position.sub(bounds.getCenter(new THREE.Vector3()));
    model.traverse((mesh) => {
      if (!mesh.isMesh) return;
      mesh.frustumCulled = lite;
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const material of materials) {
        // Keep three selectable skins resident without three 4K textures on mobile.
        const map = material.map;
        if (lowQuality && map?.image.width > 2048) {
          const skin = document.createElement('canvas');
          skin.width = 2048;
          skin.height = Math.round((skin.width * map.image.height) / map.image.width);
          skin.getContext('2d').drawImage(map.image, 0, 0, skin.width, skin.height);
          map.image = skin;
          map.needsUpdate = true;
        }
        // A shallow relief from the scan catches light as the surface flexes.
        if (!lite) material.bumpMap = map;
        material.bumpScale = fillet ? 0.0018 : 0.0011;
        material.roughness = fillet ? 0.26 : 0.31;
        mesh.receiveShadow = true;
      }
    });
    const fish = new THREE.Group();
    fish.name = name;
    fish.userData.fillet = fillet;
    fish.userData.previewRoll = previewRoll;
    fish.add(model);
    fish.scale.setScalar(1.28 / bounds.getSize(new THREE.Vector3()).z);
    fish.rotation.order = 'YXZ';
    bindSwimShader(fish, 1);
    return fish;
  }

  function bindSwimShader(fish, brightness) {
    const light = { value: brightness };
    const spine = createSpine(fish);
    spines.set(fish, spine);
    fish.traverse((mesh) => {
      if (!mesh.isMesh) return;
      for (const material of [mesh.material].flat()) {
        material.customProgramCacheKey = () => 'swim-' + fish.userData.fillet;
        material.onBeforeCompile = (shader) => {
          if (!lite) lightBelowSurface(shader, clock);
          spine.bind(shader);
          if (fish.userData.fillet) {
            shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', /* glsl */ `
            #include <map_fragment>
            // Keep the pale fat seams and silvery skin distinct from the meat.
            float fleshMask = smoothstep(.045,.39,diffuseColor.r-diffuseColor.g);
            diffuseColor.rgb *= mix(vec3(.95), vec3(.98,.60,.57), fleshMask);
          `);
          }
          shader.uniforms.brightness = light;
          if (lite) {
            shader.fragmentShader = 'uniform float brightness;\n' + shader.fragmentShader.replace(
              '#include <opaque_fragment>', 'outgoingLight *= brightness;\n#include <opaque_fragment>',
            );
            return;
          }
          // Soft sky glints along the wet flanks, following the fish in the jump.
          shader.fragmentShader =
            'uniform float brightness, sprayLight;\n' +
            shader.fragmentShader.replace(
              '#include <opaque_fragment>',
              /* glsl */ `
          vec3 wetRay = reflect(-normalize(vViewPosition), normal);
          float sheen = pow(1.0 - max(0.0, dot(normal, normalize(vViewPosition))), 3.);
          // Diffuse bounce from bright whitewater under the leaping fish.
          outgoingLight += sprayLight * diffuseColor.rgb * vec3(.49,.53,.56) * (.72-.37*normal.y);
          float skyStrip = smoothstep(.58,.92,wetRay.y) * (.42+.58*sheen);
          outgoingLight += vec3(.19,.24,.26) * skyStrip * (.55 + .45 * sprayLight);
          outgoingLight += vec3(.54,.73,.89) * (.026+.21*sheen) * smoothstep(-.14,.68,wetRay.y);
          outgoingLight *= brightness;
          #include <opaque_fragment>
        `,
            );
        };
      }
    });
  }

  const lanes = new WeakMap();
  function makeOpponent(source, index) {
    let pool = lanes.get(source);
    if (!pool) lanes.set(source, pool = []);
    if (pool[index]) {
      pool[index].fish.visible = true;
      return pool[index];
    }
    // Only the body is shared with the CPU. Accessories belong to the player.
    const fish = source.clone(false);
    fish.add(source.children[0].clone());
    const phase = { value: 1.9 * (index + 1) };
    fish.traverse((mesh) => {
      if (!mesh.isMesh) return;
      // Share the geometry and texture, but isolate tint and tail motion.
      mesh.material = Array.isArray(mesh.material)
        ? mesh.material.map((material) => material.clone())
        : mesh.material.clone();
    });
    bindSwimShader(fish, 0.24);
    pool[index] = { fish, phase };
    return pool[index];
  }

  function updateFish({ fish, phase }, swimmer, dt, raceTime) {
    const fan = swimmer.spawn ? fanTail(swimmer.spawn.age) : 0;
    animateSwimmer(fish, spines.get(fish), swimmer, dt, raceTime, phase.value, fan);
  }

  return { spines, loadFish, makeOpponent, updateFish };
}
