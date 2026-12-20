import * as THREE from 'three';
import { heading, SUBMERGED, waterLevel } from './route.js';
import { CPU_COUNT } from './race.js';

export const IMPACT_COUNT = 8;
const SWIMMERS = CPU_COUNT + 1;

// A pressure sheet rolls away from each shoulder. At splashdown the same
// material stretches around an expanding crown until it breaks into drops.
function sheetMesh(scene, uniforms, crown) {
  const shape = new THREE.PlaneGeometry(1, 1, crown ? 256 : 160, 12);
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.index = shape.index;
  geometry.attributes = shape.attributes;
  geometry.instanceCount = crown ? IMPACT_COUNT : SWIMMERS * 2;
  const material = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    forceSinglePass: true,
    defines: { CROWN: Number(crown) },
    vertexShader: /* glsl */ `
      uniform float clock;
      uniform vec4 fish[${SWIMMERS}], impacts[${IMPACT_COUNT}];
      uniform float speed[${SWIMMERS}], level[${IMPACT_COUNT}];
      varying vec3 patchUV, worldPoint;
      varying float top;
      void main(){
        int i=gl_InstanceID;
        float u=uv.x, v=uv.y;
        top=v;
        float phase=clock*9.4+float(i)*1.76;
        float force;
        vec3 p;
        #if CROWN
          vec4 hit=impacts[i];
          float age=hit.z;
          if(age<0.||age>.62){gl_Position=vec4(2.,2.,2.,1.);return;}
          float theta=u*6.283185;
          float spike=sin(theta*12.+phase*.19)*.21 + sin(theta*21.-phase*.12)*.14 + .11*sin(theta*39.);
          float r=.095+age*1.55+v*(.055+.14*sin(age*5.)+spike*.11);
          float h=max(0.,age*(2.77-4.91*age))*hit.w;
          p=vec3(hit.x+r*cos(theta),level[i]-.038+v*h*(.82+spike),hit.y+age*.73+r*sin(theta)*1.23);
          force=(1.-smoothstep(.26,.55,age))*smoothstep(.0,.052,age);
          patchUV=vec3(u*5.,v-age*.8,force);
        #else
          int lane=i/2;
          vec4 f=fish[lane];
          if(speed[lane]<.05){gl_Position=vec4(2.,2.,2.,1.);return;}
          float side=mod(float(i),2.)*2.-1.;
          float aft=mix(-.46,.99,u);
          float wave=.22*sin(26.*u-phase)+.18*sin(49.*u-phase*1.9)+.092*sin(86.*u-phase*1.6);
          force=speed[lane]*smoothstep(.0,.25,u)*(1.-smoothstep(.51,1.,u));
          float lift=(.069+.023*sin(u*9.-phase*.55)+wave*.062)*force;
          float reach=.062+u*.23+force*(.119*v+.026*v*v+.022*wave);
          vec2 across=vec2(cos(f.w),sin(f.w));
          vec2 at=f.xz+across*side*reach+vec2(-across.y,across.x)*aft;
          p=vec3(at.x,f.y-.032+v*(lift+.036)+.008*sin(13.*u-phase)*force,at.y);
          patchUV=vec3(1.67*u-clock*2.49+float(i),v*.16-clock*.43,force);
        #endif
        worldPoint=p;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D foamMap;
      varying vec3 patchUV,worldPoint;
      varying float top;
      void main(){
        vec3 n=normalize(cross(dFdx(worldPoint),dFdy(worldPoint)));
        vec3 view=normalize(cameraPosition-worldPoint);
        float rim=pow(1.-abs(dot(n,view)),2.);
        float beads=texture2D(foamMap,patchUV.xy).r;
        float fine=texture2D(foamMap,patchUV.yx*2.31).r;
        float density=.72*beads+.54*fine;
        float tear=texture2D(foamMap,patchUV.xy*vec2(.47,.64)).r;
        float coverage=smoothstep(.22,.72,density+.6*tear-.47*top*top);
        coverage*=1.-smoothstep(.68,1.,top);
        coverage*=smoothstep(.0,.3,top);
        float glint=pow(max(0.,dot(reflect(-normalize(vec3(.66,.5,-.69)),n),view)),38.);
        vec3 col=mix(vec3(.024,.131,.155),vec3(.81,.93,.98),.03+.84*density);
        gl_FragColor=vec4(col+vec3(.34*rim+2.*glint),patchUV.z*coverage*(.68+.27*rim));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  scene.add(mesh);
}

export function createSheets(scene, clock, foamMap) {
  const impacts = Array.from({ length: IMPACT_COUNT }, () => new THREE.Vector4(0, 0, -1, 0));
  const level = new Float32Array(IMPACT_COUNT);
  const fish = Array.from({ length: SWIMMERS }, () => new THREE.Vector4());
  const speed = new Float32Array(SWIMMERS);
  const uniforms = {
    clock,
    foamMap: { value: foamMap },
    impacts: { value: impacts },
    level: { value: level },
    fish: { value: fish },
    speed: { value: speed },
  };
  sheetMesh(scene, uniforms, false);
  sheetMesh(scene, uniforms, true);
  let cursor = 0,
    previous;
  return {
    impacts,
    splash(x, y, s, strength = 1) {
      if (strength < 0.52) return;
      impacts[cursor].set(x, -s, 0, strength);
      level[cursor] = y;
      cursor = (cursor + 1) % IMPACT_COUNT;
    },
    update(racers, player, dt) {
      for (const hit of impacts) {
        if (previous !== player || hit.z > 2.2) hit.z = -1;
        if (hit.z >= 0) hit.z += dt;
      }
      previous = player;
      racers.forEach((f, i) => {
        const yaw = heading(f.s) + Math.atan2(f.vx, Math.max(2, f.speed));
        fish[i].set(f.x, waterLevel(f.s), -f.s, yaw);
        speed[i] =
          f.dead || f.dive >= SUBMERGED || f.airborne || f.carried || Math.abs(player.s - f.s) > 21
            ? 0
            : THREE.MathUtils.smoothstep(f.speed, 1.2, 7) * (f === player ? 1 : 0.82);
      });
    },
  };
}
