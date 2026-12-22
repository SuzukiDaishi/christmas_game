import * as THREE from 'three';
import { waterLevel } from './route.js';

// Split the actual swimmer at two irregular cross-sections. All pieces
// sample the same cut function, so their edges fit together at impact.
function tear(fish, section) {
  const piece = fish.clone(false);
  piece.add(fish.children[0].clone());
  piece.visible = true;
  piece.position.set(0, 0, 0);
  piece.rotation.set(0, 0, 0);
  piece.traverse((mesh) => {
    if (!mesh.isMesh) return;
    const mat = mesh.material.clone();
    mesh.material = mat;
    mat.side = THREE.DoubleSide;
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
    const box = mesh.geometry.boundingBox;
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.section = { value: section };
      shader.uniforms.depthRange = { value: new THREE.Vector2(box.min.z, box.max.z - box.min.z) };
      shader.vertexShader =
        'varying vec3 cutPoint;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ncutPoint=position;');
      shader.fragmentShader =
        'varying vec3 cutPoint; uniform float section; uniform vec2 depthRange;\n' +
        shader.fragmentShader.replace(
          '#include <map_fragment>',
          /* glsl */ `
          #include <map_fragment>
          float cut=(cutPoint.z-depthRange.x)/depthRange.y+.029*sin(cutPoint.y*91.)+.016*cos(cutPoint.x*175.+cutPoint.y*118.);
          if(floor(clamp(cut,0.,.999)*3.)!=section) discard;
          if(!gl_FrontFacing || abs(fract(cut*3.)-.5)>.436)
            diffuseColor.rgb=vec3(.49,.018,.012);
        `,
        );
    };
  });
  return piece;
}

// One slot per swimmer. All copies of the same model and section share
// their geometry, maps and cut material, even across retries.
export function createImpacts(scene, models, count) {
  const droplet = new THREE.SphereGeometry(1, 5, 4);
  const red = new THREE.MeshStandardMaterial({ color: 0x920906, roughness: 0.28 });
  const matrix = new THREE.Object3D();
  const pieces = models.map(model => [0, 1, 2].map(i => tear(model, i)));
  const slots = Array.from({ length: count }, () => {
    const group = new THREE.Group();
    group.visible = false;
    const chunks = [-1, 0, 1].map(index => {
      const pivot = new THREE.Group();
      for (const variant of pieces) {
        const part = variant[index + 1].clone();
        part.position.z = -index * 0.405;
        pivot.add(part);
      }
      group.add(pivot);
      return pivot;
    });
    const spray = new THREE.InstancedMesh(droplet, red, 96);
    spray.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    spray.frustumCulled = false;
    group.add(spray);
    scene.add(group);
    return { group, chunks, spray };
  });
  return {
    reset() {
      for (const slot of slots) slot.group.visible = false;
    },
    prepare(fish, index) {
      const slot = slots[index];
      for (const pivot of slot.chunks)
        for (const part of pivot.children) part.visible = part.name === fish.name;
      // Keep the hat intact on the head piece. Capture the final head pose
      // on impact, outside the body's cut shader.
      slot.head = fish.getObjectByName('santa-hat')?.parent;
      slot.hat?.removeFromParent();
      slot.hat = slot.head?.clone();
      if (slot.hat) slot.chunks[0].getObjectByName(fish.name).add(slot.hat);
    },
    update(swimmer, fish, dt, index) {
      fish.visible = !swimmer.dead;
      if (!swimmer.dead) return;
      const effect = slots[index];
      if (swimmer.deathAge == null) {
        swimmer.deathAge = 0;
        effect.group.position.set(swimmer.x, waterLevel(swimmer.s), -swimmer.s);
        effect.group.rotation.y = fish.rotation.y;
        effect.group.visible = true;
        if (effect.hat) effect.hat.matrix.copy(effect.head.matrix);
      }
      const t = (swimmer.deathAge += dt);
      if (t > 2.35) {
        effect.group.visible = false;
        return;
      }
      const side = Math.sign(Math.sin(swimmer.deathYaw)) || 1;
      effect.chunks.forEach((part, i) => {
        const launch = [3.25, 4.4, 2.5][i];
        const contact = launch / 4.905;
        const flight = Math.min(t, contact);
        const sink = t - flight;
        const lift = launch * flight - 4.905 * flight * flight;
        part.position.set(
          side * [1.3, -0.78, 1.74][i] * flight,
          lift - 0.06 - 0.8 * sink,
          (i - 1) * (0.405 + flight * 1.59) + 0.76 * t,
        );
        part.rotation.set((i - 1.28) * flight * 5.6, flight * side * (i + 1.1), flight * 7.8);
      });
      effect.spray.visible = t < 1.1;
      if (!effect.spray.visible) return;
      for (let i = 0; i < effect.spray.count; i++) {
        const phi = i * 2.4,
          speed = 1.2 + (2.75 * ((i * 17) % 41)) / 41;
        matrix.position.set(
          t * speed * Math.cos(phi),
          0.08 + t * (1.7 + (3.1 * (i % 11)) / 11) - 4.905 * t * t,
          t * speed * Math.sin(phi) + t * 0.5,
        );
        const r = 0.009 + (0.033 * (i % 7)) / 7;
        matrix.scale.set(r, r * 1.53, r);
        matrix.rotation.z = phi + t;
        matrix.updateMatrix();
        effect.spray.setMatrixAt(i, matrix.matrix);
      }
      effect.spray.instanceMatrix.needsUpdate = true;
    },
  };
}
