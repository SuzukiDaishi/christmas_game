import * as THREE from 'three';
import { waterLevel } from './route.js';

// Split the actual swimmer at two irregular cross-sections. All pieces
// sample the same cut function, so their edges fit together at impact.
function tear(fish, section) {
  const piece = fish.clone();
  piece.visible = true;
  piece.position.set(0, 0, 0);
  piece.rotation.set(0, 0, 0);
  piece.traverse((mesh) => {
    if (!mesh.isMesh) return;
    const mat = mesh.material.clone();
    mesh.material = mat;
    mat.side = THREE.DoubleSide;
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

export function createImpacts(scene) {
  const deaths = new Map();
  const droplet = new THREE.SphereGeometry(1, 5, 4);
  const red = new THREE.MeshStandardMaterial({ color: 0x920906, roughness: 0.28 });
  const matrix = new THREE.Object3D();
  function burst(swimmer, fish) {
    const group = new THREE.Group();
    group.position.set(swimmer.x, waterLevel(swimmer.s), -swimmer.s);
    group.rotation.y = fish.rotation.y;
    const chunks = [-1, 0, 1].map((index) => {
      const part = tear(fish, index + 1);
      const pivot = new THREE.Group();
      part.position.z = -index * 0.405;
      pivot.add(part);
      group.add(pivot);
      return pivot;
    });
    const spray = new THREE.InstancedMesh(droplet, red, 96);
    spray.frustumCulled = false;
    group.add(spray);
    scene.add(group);
    return { group, chunks, spray };
  }
  function remove(effect) {
    scene.remove(effect.group);
    effect.spray.dispose();
    for (const part of effect.chunks)
      part.traverse((mesh) => {
        if (mesh.isMesh) mesh.material.dispose();
      });
  }
  return {
    reset() {
      deaths.forEach(remove);
      deaths.clear();
    },
    update(swimmer, fish, dt) {
      fish.visible = !swimmer.dead;
      if (!swimmer.dead) return;
      if (swimmer.deathAge == null) {
        swimmer.deathAge = 0;
        deaths.set(swimmer, burst(swimmer, fish));
      }
      const t = (swimmer.deathAge += dt);
      const effect = deaths.get(swimmer);
      if (!effect) return;
      if (t > 2.35) {
        remove(effect);
        deaths.delete(swimmer);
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
      effect.spray.visible = t < 1.1;
    },
  };
}
