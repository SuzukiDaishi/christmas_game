import * as THREE from 'three';
import { batch, beam, ribbon, seeded } from './geometry.js';
import { CASCADES, riverCenter, riverHalfWidth, waterLevel, SECOND_FALL, THIRD_FALL } from './route.js';

const noise = /* glsl */ `
  float sampleHash(vec2 uv){
    vec3 p=fract(vec3(uv.xyx)*vec3(.1031,.103,.0973));
    p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float turbulence(vec2 p){
    vec2 q=floor(p);
    vec2 f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(sampleHash(q),sampleHash(q+vec2(1,0)),f.x),
               mix(sampleHash(q+vec2(0,1)),sampleHash(q+vec2(1,1)),f.x),f.y);
  }`;

// Thin sheets of runoff emerge from cracks in the tuff. Their contact
// points are also used by the channel surface and the submerged bubble pool.
export function addCreeks(root, clock) {
  const material = new THREE.ShaderMaterial({
    uniforms: { clock, ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog) },
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    forceSinglePass: true,
    fog: true,
    vertexShader: /* glsl */ `
      #include <fog_pars_vertex>
      varying vec2 st;
      uniform float clock;
      void main(){
        st=uv;
        vec3 p=position;
        float flutter=.063*sin(p.y*4.1+clock*15.+uv.x*14.)+.045*cos(uv.x*51.-clock*10.+uv.y*38.);
        p.x+=flutter;
        p.z+=.045*sin(uv.y*26.-clock*15.+uv.x*7.);
        vec4 mvPosition=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: /* glsl */ `
      #include <fog_pars_fragment>
      varying vec2 st;
      uniform float clock;
      ${noise}
      void main(){
        float t=sqrt(st.y+.012);
        float eddy=turbulence(vec2(st.x*6.,t*7.-clock*3.8));
        float cords=turbulence(vec2(st.x*28.+eddy*1.47,t*16.-clock*8.));
        float flecks=turbulence(vec2(st.x*57.,t*117.-clock*60.));
        float cut=abs(st.x-.5)*2.;
        float veil=smoothstep(.21,.83,cords*.73+eddy*.52+.17*flecks-pow(cut,3.)*.59);
        float white=smoothstep(.25,.95,cords*.7+flecks*.39+st.y*.16);
        vec3 color=mix(vec3(.09,.204,.205),vec3(.82,1.,1.),white)*(.57+.52*eddy);
        gl_FragColor=vec4(color,veil*(.31+.57*white)*(1.-smoothstep(.8,1.,cut)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  });
  for (const { s, x, side, height, width } of CASCADES) {
    for (let layer = 0; layer < 2; layer++) {
      const geom = ribbon(58, 39, (t, c) => {
        const u = c / 38;
        const across = (u - 0.5) * width * (0.47 + 0.83 * t);
        const wisp = 0.085 * Math.sin(u * 13 + t * 9) + 0.041 * Math.cos(u * 28 - t * 13);
        return {
          x: x + side * (5.8 * (1 - t ** 0.48) ** 3 + 0.18 * layer + 0.15 * Math.sin(t * 7) + wisp),
          y: waterLevel(s) + height * (1 - t) - 0.11,
          z: -s + across + 0.2 * Math.sin(6 * t) + layer * 0.17,
          u,
          v: t,
        };
      });
      const fall = new THREE.Mesh(geom, material);
      fall.renderOrder = 3;
      root.add(fall);
    }
  }
}

// Sunlit columns run parallel to the scene's morning sun. Integrate a soft
// radial profile using the angle of incidence at the front of each cylinder.
export function addShafts(root, clock, sun, low) {
  const rng = seeded(2428);
  const layers = new THREE.Group();
  root.add(layers);
  const shafts = [];
  for (let s = SECOND_FALL + 10; s < THIRD_FALL + 108; s += 6 + rng() * 16) {
    const x = riverCenter(s) + (rng() * 2 - 1) * riverHalfWidth(s) * 0.82;
    for (let i = 0; i < (low ? 3 : 6); i++) {
      const p = new THREE.Vector3(x + rng() * 4 - 2, waterLevel(s) - 0.24, -s + 3.6 * rng() - 1.8);
      const tip = p.clone().addScaledVector(sun, 22 + rng() * 13);
      shafts.push(beam(p.toArray(), tip.toArray(), 0.24 + rng() ** 2 * 2.25));
    }
  }
  const light = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { clock, sun: { value: sun } },
    vertexShader: /* glsl */ `
      varying vec3 p,n;
      varying float height;
      void main(){
        vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
        p=world.xyz;
        n=normalize(mat3(instanceMatrix)*normal);
        height=uv.y;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,
    fragmentShader: /* glsl */ `
      uniform float clock;
      uniform vec3 sun;
      varying vec3 p,n;
      varying float height;
      ${noise}
      void main(){
        vec3 ray=normalize(p-cameraPosition);
        vec3 crossView=normalize(ray-dot(ray,sun)*sun);
        float falloff=pow(max(0.,dot(-crossView,normalize(n))),3.4);
        float l=length(p-cameraPosition);
        float distanceFade=smoothstep(1.,7.,l)*(1.-smoothstep(24.,63.,l));
        float soft=smoothstep(0.,.105,height)*(1.-smoothstep(.6,1.,height));
        vec2 uv=p.xz-sun.xz*p.y/sun.y;
        float wind=turbulence(uv*.49+vec2(.1,.04)*clock);
        float scatter=.36+.62*max(0.,dot(ray,sun));
        gl_FragColor=vec4(vec3(.99,.975,.78),falloff*soft*distanceFade*(.033+wind*.175)*scatter);
      }`,
  });
  const rays = batch(layers, new THREE.CylinderGeometry(0.42, 1, 1, 10, 1, true), light, shafts);
  rays.renderOrder = 6;
  const spray = [];
  for (const creek of CASCADES)
    for (let i = 0; i < 14; i++) {
      spray.push({
        at: [
          creek.x + (rng() - 0.5) * 1.44,
          waterLevel(creek.s) + 0.21 + rng() * 0.69,
          -creek.s + 2 * rng() - 1,
        ],
        size: [1.4 + rng() * 2, 1.4 + rng() * 1.7, 1],
      });
    }
  for (let j = 0; j < 45; j++) {
    const s = SECOND_FALL + 11 + j * 7.6;
    spray.push({
      at: [riverCenter(s) + 10 * rng() - 5, waterLevel(s) + 0.76 + rng() * 1.5, -s],
      size: [10 + 19 * rng(), 1.8 + rng() * 3, 1],
    });
  }
  const mist = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { clock },
    vertexShader: /* glsl */ `
      varying vec2 st;
      varying float depth,seed,w;
      uniform float clock;
      void main(){
        vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        seed=float(gl_InstanceID);
        vec2 scale=vec2(instanceMatrix[0].x,instanceMatrix[1].y);
        center.xy+=(position.xy+vec2(.13*cos(seed+.53*clock),.04*sin(clock+seed)))*scale;
        st=uv;depth=-center.z;w=scale.x;
        gl_Position=projectionMatrix*center;
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 st;
      varying float depth,seed,w;
      uniform float clock;
      ${noise}
      void main(){
        vec2 p=(st-.5)*2.;
        vec2 uv=p*vec2(.74,.54)+seed+vec2(-.11,-.18)*clock;
        float dust=turbulence(uv*2.)*.6+.4*turbulence(uv*4.+.13*clock);
        float rim=1.-smoothstep(.02,.98,dot(p,p));
        float fade=smoothstep(1.,w>5.?19.:3.,depth)*(1.-smoothstep(46.,84.,depth));
        gl_FragColor=vec4(.82,.91,.86,rim*fade*dust*(w>5.?.17:.245));
      }`,
  });
  batch(layers, new THREE.PlaneGeometry(), mist, spray).renderOrder = 5;
  return layers;
}
