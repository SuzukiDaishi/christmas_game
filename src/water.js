import * as THREE from 'three';
import { makeFoamMap, underwaterVolume } from './optics.js';
import { createSheets, IMPACT_COUNT } from './splash.js';
import { makeSpray } from './spray.js';
import { Water } from 'three/addons/objects/Water.js';
import { drawRiverRows, indexRiverRows, ribbon, seeded } from './geometry.js';
import {
  heading,
  waterLevel,
  BRIDGE,
  BRIDGE_WIDTH,
  CASCADES,
  REACHES,
  FALL,
  FALLS,
  SECOND_FALL,
  THIRD_FALL,
  FALL_HALF_WIDTH,
  FALL_HEIGHT,
  SUBMERGED,
  riverCenter,
  riverHalfWidth,
} from './route.js';
import { BEAR_COUNT } from './hunt.js';
import { CPU_COUNT } from './race.js';
import { CROW_COUNT } from './eagle.js';
import { sunDirection } from './scenery.js';

const lipOffset = 0.64;
const closestLip = /* glsl */ `
  float closestLip(float s) {
    ${FALLS.slice(1)
      .map(
        (lip, i) => 'if(s < ' + ((lip + FALLS[i]) * 0.5).toFixed(2) + ') return ' + FALLS[i].toFixed(1) + ';',
      )
      .join('\n')}
    return ${FALLS.at(-1).toFixed(1)};
  }
`;
// Share the crest displacement between the two meshes so they meet
// even when the slow-motion camera looks along the edge of the drop.
const crestWave = /* glsl */ `
  float crestWave(float x, float t) {
    return .031*sin(x*3.4+t*4.7)+.023*sin(x*6.3-t*4.3)+.014*cos(x*9.1+t*8.1);
  }
`;
const noise = /* glsl */ `
float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float flowNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 b = f * f * (3. - 2. * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.,0.)), b.x),
    mix(hash21(i + vec2(0.,1.)), hash21(i + 1.), b.x), b.y);
}
float foamNoise(vec2 p) {
  return .62 * flowNoise(p) + .26 * flowNoise(p * 2.03 + 1.4) + .12 * flowNoise(p * 4.1);
}
`;

function rippleMap() {
  const size = 256;
  const rng = seeded(947);
  const waves = Array.from({ length: 36 }, (_, i) => {
    const frequency = 1 + Math.floor(i / 3);
    return {
      x: Math.round((rng() * 2 - 1) * frequency),
      y: Math.round((rng() * 2 - 1) * frequency),
      strength: 0.09 / (1 + frequency * 0.47),
      phase: rng() * Math.PI * 2,
    };
  });
  const bytes = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      let dx = 0;
      let dy = 0;
      for (const wave of waves) {
        const v = Math.cos((2 * Math.PI * (wave.x * x + wave.y * y)) / size + wave.phase) * wave.strength;
        dx += v * wave.x;
        dy += v * wave.y;
      }
      const i = (x + y * size) * 4;
      bytes[i] = 127.5 + 103 * THREE.MathUtils.clamp(dx, -1, 1);
      bytes[i + 1] = 127.5 + 103 * THREE.MathUtils.clamp(dy, -1, 1);
      bytes[i + 2] = bytes[i + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(bytes, size, size, THREE.RGBAFormat);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function waterMesh(start, end, tributary = false) {
  const geometry = new THREE.PlaneGeometry(1, 1, tributary ? 12 : 132, Math.ceil((end - start) * 5.2));
  const position = geometry.attributes.position;
  const edges = [];
  for (let i = 0; i < position.count; i++) {
    const s = start + (position.getY(i) + 0.5) * (end - start);
    const center = riverCenter(s);
    const width = riverHalfWidth(s);
    const x = tributary
      ? center + width + 0.065 + (position.getX(i) + 0.5) * 160
      : center + position.getX(i) * (width * 2 + 0.13);
    // The bank mask needs the original unit plane, before conversion to metres.
    edges.push(tributary ? 0.6 : Math.abs(position.getX(i) * 2));
    position.setXYZ(i, x, s, 0);
  }
  geometry.setAttribute('bank', new THREE.Float32BufferAttribute(edges, 1));
  geometry.computeBoundingSphere();
  // Include wave displacement, crest movement and splash ripples.
  return indexRiverRows(geometry, tributary ? 13 : 133, 96, 2);
}

// Sample the water disturbed during the past 1.5 seconds. The marks drift
// downstream independently of the salmon, including when it jumps or turns.
const TRACK_SIZE = 48;
const TRACK_STEP = 0.18;
const CPU_SAMPLES = 20;
const CPU_STEP = 0.28;
function wakeTrail(size = TRACK_SIZE, stride = TRACK_STEP) {
  const points = [];
  const track = Array.from({ length: size }, () => new THREE.Vector2());
  let lastPlayer;
  return {
    track,
    update(player, dt) {
      if (lastPlayer !== player) points.length = 0;
      lastPlayer = player;
      const force = THREE.MathUtils.smoothstep(Math.hypot(player.vx, player.speed), 0.5, 7);
      for (const p of points) {
        p.age += dt;
        p.s -= dt * 0.94;
      }
      while (points.length && points[0].age > 1.5) points.shift();
      if (dt > 0 && player.dive < SUBMERGED && !player.airborne && !player.dead && !player.carried && force > 0) {
        const p = points.at(-1);
        if (p && p.s > player.s - 0.035) points.pop();
        // Record the kick in the water so its wake stays behind as the
        // swimmer changes direction. Only part of the wake comes from the fin.
        const tip = player.tail?.tip;
        const sway = tip ? THREE.MathUtils.clamp(tip.x - player.x, -0.23, 0.23) : 0;
        points.push({ x: player.x + sway * 0.34, s: player.s, age: 0, force });
      }
      let j = points.length - 1;
      for (let i = 0; i < size; i++) {
        const s = player.s - i * stride;
        while (j >= 0 && points[j].s > s) j--;
        const a = points[j],
          b = points[j + 1];
        const v = track[i];
        v.set(player.x, 0);
        if (!a || (!b && s - a.s > 0.1)) continue;
        const strength = (p) => p.force * (1 - THREE.MathUtils.smoothstep(p.age, 0.18, 1.5));
        v.set(a.x, strength(a));
        if (b && b.s - a.s < 1.6) {
          const t = (s - a.s) / Math.max(0.001, b.s - a.s);
          v.x += t * (b.x - v.x);
          v.y += t * (strength(b) - v.y);
        }
      }
    },
  };
}

function makeSurface(scene, lowQuality, sheets, foamMap) {
  const trail = wakeTrail();
  const cpuTrails = Array.from({ length: CPU_COUNT }, () => wakeTrail(CPU_SAMPLES, CPU_STEP));
  const mirror = new Water(waterMesh(-27, FALL - 0.12), {
    textureWidth: lowQuality ? 528 : 1024,
    textureHeight: lowQuality ? 300 : 576,
    clipBias: 0.004,
    waterNormals: rippleMap(),
    sunDirection,
    sunColor: 0xffebc9,
    side: THREE.DoubleSide,
    fog: true,
  });
  const material = mirror.material;
  material.transparent = true;
  material.depthWrite = true;
  material.forceSinglePass = true;
  Object.assign(material.uniforms, {
    through: { value: null },
    viewport: { value: new THREE.Vector2() },
    foamMap: { value: foamMap },
    collisions: { value: sheets.impacts },
    fishPosition: { value: new THREE.Vector3() },
    blood: { value: Array.from({ length: CPU_COUNT + 1 }, () => new THREE.Vector3()) },
    birds: { value: Array.from({ length: CROW_COUNT }, () => new THREE.Vector4()) },
    wingspan: { value: 1 },
    bears: { value: Array.from({ length: BEAR_COUNT }, () => new THREE.Vector3()) },
    track: { value: trail.track },
    rivals: { value: cpuTrails.map(() => new THREE.Vector3()) },
    cpuTrack: { value: cpuTrails.flatMap((path) => path.track) },
    streams: { value: CASCADES.map(({ x, s, width }) => new THREE.Vector3(x, -s, width)) },
    deck: { value: BRIDGE },
    halfDeck: { value: BRIDGE_WIDTH / 2 },
  });
  material.vertexShader = /* glsl */ `
    attribute float bank;
    uniform mat4 textureMatrix;
    ${closestLip}
    uniform float time;
    uniform vec4 collisions[${IMPACT_COUNT}];
    varying vec4 mirrorCoord, worldPosition;
    varying float edge;
    #include <fog_pars_vertex>
    ${crestWave}
    void main() {
      vec3 p = position;
      edge = bank;
      float s=p.y;
      float lip = closestLip(s);
      float t=abs(s-lip+2.)*.136;
      float chop = .021 + .045*exp(-t*t);
      p.z+=chop*(sin(s*2.7+time*3.1+p.x*1.37)*.58
        + cos(p.x*2.66-s*3.18-time*3.4)*.48+sin(p.x*4.9+s*5.7+time*5.2)*.32);
      // Long rollers break down into smaller cross-currents below a ledge.
      float rough = exp(-abs(s-lip+1.8)*.32);
      p.z += (.008+.065*rough)*sin(p.x*4.2+cos(p.x*1.2-s)+s*4.6+time*7.2)*cos(s*2.2-p.x*2.+time*2.4);
      float woods=smoothstep(${SECOND_FALL + 3}.0,${SECOND_FALL + 16}.0,s);
      float riffle=smoothstep(.31,.91,sin(s*.42+p.x*.27)+.23*cos(s*1.04-p.x));
      p.z+=woods*(.012+.049*riffle)*sin(s*5.74+time*6.9+p.x*2.)*cos(p.x*2.78-s*1.38-time*2.);
      p.z*=1.-.76*smoothstep(${THIRD_FALL + 8}.0,${THIRD_FALL + 65}.0,s);
      for(int j=0;j<${IMPACT_COUNT};j++){
        vec4 hit=collisions[j];
        if(hit.z<0. || abs(s+hit.y)>5.) continue;
        vec2 q=vec2(p.x,-s)-hit.xy;
        q.y-=hit.z*.73;
        float d=length(q)-.13-hit.z*1.96;
        p.z+=hit.w*.069*sin(13.*d)*exp(-d*d*5.-1.57*hit.z);
      }
      float seam = abs(s-lip-${lipOffset});
      p.z=mix(crestWave(p.x,time),p.z,smoothstep(0.,.94,seam));
      p.z *= sign(modelMatrix[2].y);
      worldPosition=modelMatrix*vec4(p,1.);
      mirrorCoord=textureMatrix*worldPosition;
      vec4 mvPosition=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
    }
  `;
  material.fragmentShader = /* glsl */ `
    uniform sampler2D mirrorSampler, normalSampler, foamMap, through;
    uniform vec2 viewport;
    uniform vec4 collisions[${IMPACT_COUNT}];
    uniform vec3 sunColor, sunDirection, fishPosition;
    uniform vec2 track[${TRACK_SIZE}];
    uniform vec3 rivals[${CPU_COUNT}];
    uniform vec3 blood[${CPU_COUNT + 1}];
    uniform vec4 birds[${CROW_COUNT}];
    uniform float wingspan;
    uniform vec3 bears[${BEAR_COUNT}];
    uniform vec2 cpuTrack[${CPU_COUNT * CPU_SAMPLES}];
    uniform vec3 streams[${CASCADES.length}];
    ${closestLip}
    uniform float time, deck, halfDeck;
    varying vec4 mirrorCoord, worldPosition;
    varying float edge;
    #include <common>
    #include <fog_pars_fragment>
    ${noise}

    // Unpolarized Fresnel response for air / fresh water. The reverse
    // path has a critical angle and reflects the bed outside Snell's window.
    float reflectance(float cosine,float indexRatio) {
      float cosT=sqrt(max(0.,1.-indexRatio*indexRatio*(1.-cosine*cosine)));
      vec2 incident=cosine*vec2(indexRatio,1.);
      vec2 transmitted=cosT*vec2(1.,indexRatio);
      vec2 a=(incident-transmitted)/max(incident+transmitted,vec2(.0001));
      return dot(a,a)*.5;
    }
    vec2 waves(vec2 p) {
      vec2 a = texture2D(normalSampler,p*vec2(.076,.14)+vec2(.013,-.12)*time).xy*2.-1.;
      vec2 b = texture2D(normalSampler,mat2(.185,-.074,.061,.34)*p-vec2(.06,.26)*time+a*.044).xy*2.-1.;
      vec2 c = texture2D(normalSampler,p*vec2(.56,.86)-vec2(-.023,.47)*time+b*.082).xy*2.-1.;
      vec2 d = texture2D(normalSampler,p*vec2(1.9,3.5)-vec2(-.35,.76)*time+c*.16).xy*2.-1.;
      return .60*a+.46*b+.34*c+.24*d;
    }
    void main() {
      vec3 point=worldPosition.xyz;
      vec2 p=point.xz;
      float s=-p.y;
      float travel=p.y-fishPosition.z;
      float side=abs(p.x-fishPosition.x);
      float lip = closestLip(s);
      float fromLip=lip-s;
      float turbulence=exp(-abs(fromLip-1.3)*.23);
      float shallows=smoothstep(.73,1.,edge);
      float bridge=1.-smoothstep(halfDeck-.45,halfDeck+.6,abs(s+8.3*(-sunDirection.z/sunDirection.y)-deck));
      float shade = max(bridge*.76,.31*(1.-smoothstep(halfDeck,halfDeck+7.,abs(s-deck))));
      float woodland=smoothstep(${SECOND_FALL}.0,${SECOND_FALL + 15}.0,s);
      float spring=smoothstep(${THIRD_FALL + 8}.0,${THIRD_FALL + 55}.0,s);
      woodland*=1.-.91*spring;
      float canopy=sin(.29*s+p.x*.51)+.44*sin(p.x*2.4-.74*s)+.31*cos(s*1.63);
      shade=max(shade,woodland*(.09+.59*(1.-smoothstep(-.65,1.16,canopy))));
      float light=1.-shade;
      float k=clamp(travel/${TRACK_STEP},0.,${TRACK_SIZE - 2}.99);
      int i=int(k);
      vec2 path=mix(track[i],track[i+1],fract(k));
      float v=abs(p.x-path.x);
      float fan=.102+max(travel,0.)*.29;
      float fade=path.y*smoothstep(-.38,.18,travel)*(1.-smoothstep(3.,8.,travel));
      float crest=(v-fan)/(.074+.095*abs(travel));
      float wake=fade*(exp(-crest*crest)+.38*(1.-smoothstep(0.,fan,v)));
      float rivalMask=0.;
      float rivalWake=0.;
      for (int lane=0; lane<${CPU_COUNT}; lane++) {
        vec3 offset=point-rivals[lane];
        if (offset.z < -1. || offset.z > 5. || abs(offset.x) > 9.) continue;
        float dist=length(offset.xz*vec2(2.78,1.));
        rivalMask=max(rivalMask,(1.-smoothstep(.25,.96,dist))*(1.-smoothstep(.16,.52,abs(offset.y))));
        float u=clamp(offset.z/${CPU_STEP},0.,${CPU_SAMPLES - 2}.99);
        int sampleIndex=lane*${CPU_SAMPLES}+int(u);
        vec2 trail=mix(cpuTrack[sampleIndex],cpuTrack[sampleIndex+1],fract(u));
        float spread=.105+max(offset.z,0.)*.28;
        float dx=abs(p.x-trail.x);
        float front=(dx-spread)/(.07+.085*abs(offset.z));
        float weight=trail.y*smoothstep(-.4,.18,offset.z)*(1.-smoothstep(1.5,5.,offset.z));
        rivalWake=max(rivalWake,weight*(exp(-front*front)+.3*(1.-smoothstep(0.,spread,dx))));
      }
      float occlusion=0.;
      for(int b=0;b<${BEAR_COUNT};b++){
        float d=length(p-bears[b].xy);
        if (d > 2.8) continue;
        occlusion=max(occlusion,1.-smoothstep(.23,1.27,d));
        float ripple=sin(d*19.-time*10.);
        rivalWake=max(rivalWake,(.32+.27*ripple)*(.52+bears[b].z)*(1.-smoothstep(.47,2.5,d)));
      }
      float rings=0., trapped=0.;
      for(int j=0;j<${IMPACT_COUNT};j++){
        vec4 hit=collisions[j];
        if(hit.z<0. || abs(s+hit.y)>5.) continue;
        vec2 q=p-hit.xy-vec2(0.,hit.z*.73);
        float r=length(q);
        float d=r-.13-hit.z*1.96;
        rings=max(rings,hit.w*exp(-d*d*45.-1.85*hit.z));
        float diameter=.24+.62*hit.z;
        trapped=max(trapped,hit.w*exp(-dot(q,q)/(diameter*diameter)-1.45*hit.z));
      }
      float ownWake=wake;
      wake=max(max(wake,rivalWake*.89),rings*.77+trapped*.62);
      float spray=0.;
      float riffle=0.;
      if(woodland>0.){
        for(int i=0;i<${CASCADES.length};i++){
          vec2 q=p-streams[i].xy;
          q.x*=1.21;
          q.y*=q.y>0.?.59:1.05;
          spray=max(spray,1.-smoothstep(.16,streams[i].z*1.24,length(q)));
        }
        riffle=smoothstep(.31,.91,sin(s*.42+p.x*.27)+.23*cos(s*1.04-p.x));
        turbulence+=spray+.21*woodland+.19*shallows+woodland*riffle*.34;
      }
      vec2 bump=waves(p)*(.72-.43*spring+1.12*turbulence+wake*2.1+shallows*.28);
      bump.x+=ownWake*sign(p.x-path.x)*crest*.31;
      vec3 n=normalize(vec3(bump.x*.88,1.,bump.y));
      vec3 eyeRay=normalize(cameraPosition-point);
      float under=1.-step(point.y+.01,cameraPosition.y);
      float facing=clamp(abs(dot(eyeRay,n)),0.,1.);
      float fresnel=reflectance(facing,mix(.7502,1.333,under));
      vec2 uv=mirrorCoord.xy/mirrorCoord.w;
      vec2 distortion=vec2(n.x*.092,n.z*.126)*(.45+fresnel);
      vec3 reflected=texture2D(mirrorSampler,clamp(uv+distortion,.002,.998)).rgb;
      float waveColor=clamp(dot(n,vec3(-.30,.81,-.36)),.24,.99);
      reflected=mix(reflected,reflected*vec3(.93,.93,.78)+vec3(.024,.032,.016),woodland);
      float pool=smoothstep(deck+22.,${FALL - 12}.0,s);
      float valley=smoothstep(${FALL + 6}.0,${FALL + 51}.0,s)*(1.-smoothstep(${SECOND_FALL - 70}.0,${SECOND_FALL - 10}.0,s));
      vec3 deep=mix(vec3(.007,.073,.072),vec3(.004,.049,.057),pool);
      deep=mix(deep,vec3(.014,.075,.072),valley);
      deep=mix(deep,vec3(.006,.068,.059),woodland);
      deep=mix(deep,vec3(.008,.22,.191),spring);
      vec3 body=mix(deep,vec3(.094,.121,.076),shallows)*(.40+.84*waveColor)*(.28+.72*light);
      float glare=max(0.,dot(reflect(-sunDirection,n),eyeRay));
      vec3 sparkle=(pow(glare,640.)*5.5+pow(glare,86.)*.25)*sunColor*light*light;
      vec3 water=mix(body,reflected*vec3(.48,.69,.80)*(1.-shade*.26),fresnel*.86+.046)+sparkle;
      // Stretch the two scales of aeration along the current. The source
      // stays at the rapid or hull while individual white threads drift away.
      vec2 flow=p-vec2(.043,.97)*time;
      vec2 curl=texture2D(normalSampler,flow*.31+vec2(.05,.13)*time).rg-.5;
      vec2 drift=flow+curl*.18+vec2(bump.y,-bump.x)*.026;
      float breakup=foamNoise(drift*vec2(2.18,1.13));
      float threads=foamNoise(drift*vec2(13.8,6.5)+2.2*curl);
      float lace=texture2D(foamMap,drift*vec2(1.09,.74)).r;
      float grain=texture2D(foamMap,drift.yx*3.27+curl*.17).r;
      float plume=exp(-abs(fromLip-1.27)*.31)*smoothstep(-.21,1.03,fromLip);
      float lipLine=1.-smoothstep(.0,1.36,abs(fromLip+${lipOffset}));
      float surge=plume*(.68+.62*breakup)+lipLine*.68+shallows*(.13+.32*turbulence);
      float whitecaps=smoothstep(.09,.44,abs(bump.y)+.42*breakup-.16);
      surge+=spray*(.87+.7*breakup)+woodland*(shallows*(.04+.31*breakup)+riffle*whitecaps*(.089+.28*breakup));
      float trailFoam=fade*(1.-smoothstep(.03,fan+.14,v));
      // The converging water beyond the tail churns again before fading.
      trailFoam+=fade*smoothstep(.3,.8,travel)*exp(-v*v/(.041+.036*abs(travel)))*.76;
      float source=clamp(max(surge,max(.79*wake+.28*trailFoam,trapped*1.47)),0.,1.25);
      float mixAir=.64*source+.59*(breakup-.47)+.58*(threads-.5)+.36*(lace-.36)+.46*(grain-.35);
      float foam=smoothstep(.20,.72,mixAir)*smoothstep(.008,.22,source);
      float scattered=smoothstep(.67,.91,lace+threads*.27)*smoothstep(.015,.42,source);
      foam=clamp(foam*.86+scattered*.42+.12*source,0.,1.);
      foam*=.69+.31*smoothstep(.19,.52,threads*.48+grain*.74);
      vec3 froth=vec3(.73,.90,.94)*(.29+.35*threads+.54*grain+.74*lace)*(.34+.66*light);
      water=mix(water,froth,foam);
      float opacity=max(mix(.62-shallows*.14,.998,pow(fresnel,.47)),foam*.95);
      opacity=mix(opacity,max(.24+.75*fresnel,foam*.96),spring);
      float zone=length(vec2(side*3.2,travel));
      float bodyMask=(1.-smoothstep(.25,.93,zone))*(1.-smoothstep(.16,.52,abs(fishPosition.y-point.y)));
      float hull=max(bodyMask,rivalMask);
      opacity=mix(opacity,.13+.7*foam,hull);
      if(under>.5){
        vec3 ceiling=reflected*vec3(.41,.64,.72)+vec3(.002,.036,.04);
        vec3 skyWindow=vec3(.34,.81,.84)*(.43+.92*light);
        float scatter=.011+.75*(1.-fresnel)+.16*max(n.z,0.);
        water=mix(ceiling,skyWindow,scatter)+vec3(.02,.063,.068)*light;
        water=mix(water,froth*vec3(.45,.79,.78),foam*.89);
        opacity=mix(.63,.99,max(foam,fresnel));
      }
      for(int j=0; j<${CROW_COUNT}; ++j){
        vec4 eagle=birds[j];
        if(eagle.z<0. || eagle.z>=6.) break;
        vec2 rel=p-eagle.xy+sunDirection.xz*eagle.z*.48;
        float ca=cos(eagle.w),sa=sin(eagle.w);
        vec2 local=(mat2(ca,sa,-sa,ca)*rel+bump*.08)/wingspan;
        float spread=abs(local.x);
        float wing=length(vec2(spread*.78,(local.y+spread*.15)*4.5));
        float torso=length(local*vec2(5.1,1.84));
        float silhouette=min(wing,torso);
        float shade=(1.-smoothstep(.4,1.19+eagle.z*.22,silhouette))*(1.-smoothstep(.3,6.,eagle.z));
        occlusion=max(occlusion,shade);
      }
      water*=1.-occlusion*.64;
      // A turbulent plume spreads out from each impact and drifts downstream.
      for(int j=0; j<${CPU_COUNT + 1}; j++){
        float age=blood[j].z;
        if(age<0. || age>9.) continue;
        vec2 q=p-blood[j].xy-vec2(0.,age*.65);
        float radius=.48+1.92*(1.-exp(-age*2.2))+.17*age;
        q.y/=(1.+.18*age);
        if(dot(q,q)>radius*radius*2.25) continue;
        vec2 eddy=q*1.42+bump*.41;
        float pigment=foamNoise(eddy+foamNoise(eddy*1.27+age*.36)*2.-vec2(.12,.38)*age);
        float ink=(1.-smoothstep(.18,1.08,length(q)/radius+(.51-pigment)*.88))*(1.-smoothstep(2.,9.,age));
        vec3 scarlet=vec3(.095+.36*pigment,.002,.005)*(.44+.64*light)+sparkle*.25+reflected*.043;
        water=mix(water,scarlet,ink*.94);
        opacity=mix(opacity,.95,ink);
      }
      gl_FragColor=vec4(water,opacity);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
      // The pre-water framebuffer is already display encoded. Bend the
      // transmission only after converting the reflection to the same space.
      vec2 screen=gl_FragCoord.xy/viewport;
      vec2 refractOffset=(mat3(viewMatrix)*vec3(n.x,0.,n.z)).xy;
      refractOffset.y+=n.z*.46;
      refractOffset*=vec2(viewport.y/viewport.x,1.)*(.047-.036*hull);
      vec3 bed=texture2D(through,clamp(screen+refractOffset,.001,.999)).rgb;
      gl_FragColor=vec4(mix(bed,gl_FragColor.rgb,opacity),1.);
      if(under>.5)gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(3.6,11.8,length(point-cameraPosition)));
    }
  `;
  const upstream = REACHES.slice(1).map(([start, end], i) => {
    const reach = new THREE.Mesh(
      waterMesh(start + lipOffset, end - (i + 1 < FALLS.length ? 0.12 : 0)),
      material,
    );
    reach.position.y = waterLevel(start);
    return reach;
  });
  const fork = new THREE.Mesh(waterMesh(68, 184, true), material);
  mirror.position.y = fork.position.y = 0.004;
  const passive = [...upstream, fork];
  for (const mesh of passive) mesh.onBeforeRender = drawRiverRows;
  for (const mesh of [mirror, ...passive]) {
    mesh.rotation.x = -Math.PI / 2;
    mesh.renderOrder = mesh === mirror ? 1 : 2;
    scene.add(mesh);
  }
  // Water computes its reflection from its own plane. Swap reaches at a lip
  // to keep the mirror level correct with just one offscreen render per frame.
  function follow(s, pixels, camera) {
    const level = waterLevel(s) || 0.004;
    // Point the planar reflector into the medium occupied by the camera.
    mirror.scale.z = camera.position.y < level ? -1 : 1;
    const { through, viewport } = material.uniforms;
    if (!pixels.equals(viewport.value)) {
      viewport.value.copy(pixels);
      through.value?.dispose();
      through.value = new THREE.FramebufferTexture(pixels.x, pixels.y);
      through.value.minFilter = through.value.magFilter = THREE.LinearFilter;
    }
    if (mirror.position.y === level) return;
    const next = upstream.find((mesh) => mesh.position.y === level);
    [mirror.geometry, next.geometry] = [next.geometry, mirror.geometry];
    [mirror.position.y, next.position.y] = [next.position.y, mirror.position.y];
  }
  const reflect = mirror.onBeforeRender;
  mirror.onBeforeRender = function (...args) {
    drawRiverRows.apply(this, args);
    args[0].copyFramebufferToTexture(material.uniforms.through.value);
    for (const mesh of passive) mesh.visible = false;
    try {
      reflect.apply(this, args);
    } finally {
      for (const mesh of passive) mesh.visible = true;
    }
  };
  return { uniforms: material.uniforms, trail, cpuTrails, follow };
}

function makeWaterfall(scene, clock, lip) {
  const fallCenter = riverCenter(lip);
  const base = waterLevel(lip - 1);
  const geometry = ribbon(32, 133, (t, column) => {
    const u = column / 132;
    const x = (u * 2 - 1) * (FALL_HALF_WIDTH + 0.065) + fallCenter;
    const seam = Math.sin(x * 2.6) * 0.1 + Math.sin(x * 7.0) * 0.054 + Math.sin(x * 0.83) * 0.22;
    return {
      x,
      y: base + FALL_HEIGHT * (1 - t ** 1.65) + seam * Math.sin(t * Math.PI) * 0.47,
      z: -lip - lipOffset + 1.02 * t + 0.73 * t ** 2 + seam * t,
      u,
      v: t,
    };
  });
  const material = new THREE.ShaderMaterial({
    uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), clock },
    fog: true,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      uniform float clock;
      varying vec2 flowUV;
      #include <fog_pars_vertex>
      ${crestWave}
      void main() {
        flowUV = uv;
        vec3 p = position;
        float curl = sin(p.x*12.+uv.y*17.-clock*11.) + .7*sin(p.x*6.4-uv.y*11.+clock*7.);
        p.z += curl*.079*sin(uv.y*3.14);
        p.y += mix(crestWave(p.x,clock),.039*curl,smoothstep(0.,.28,uv.y));
        vec4 mvPosition = modelViewMatrix * vec4(p,1.);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float clock;
      varying vec2 flowUV;
      #include <fog_pars_fragment>
      ${noise}
      void main() {
        vec2 uv = flowUV;
        float ropes = foamNoise(vec2(uv.x*187.,uv.y*3.7-clock*3.6));
        float drops = foamNoise(vec2(uv.x*302.+ropes*1.1,uv.y*25.1-clock*13.9));
        float flow = foamNoise(vec2(uv.x*57.,uv.y*3.1-clock*2.5));
        float opacity = smoothstep(.24,.73, flow*1.13 + uv.y*.29);
        float bubbles = smoothstep(.36,.83,drops*.53+ropes*.47+uv.y*.22+flow*.13);
        float fine=foamNoise(vec2(uv.x*598.+ropes*1.4,uv.y*47.-clock*21.));
        float film=clamp(bubbles*opacity*(.67+.52*fine),0.,1.);
        vec3 hue = mix(vec3(.033,.106,.105),vec3(.67,.82,.82),film)+.13*pow(flow,4.);
        hue=mix(vec3(.09,.21,.21)+vec3(.53,.6,.59)*fine, hue, smoothstep(0.,.27,uv.y));
        float edge = smoothstep(0.,.041,uv.x)*(1.-smoothstep(.959,1.,uv.x));
        float tail = 1.-smoothstep(.84,1.,uv.y)*.62;
        float gaps = mix(.44,1.,smoothstep(.16,.50,flow+ropes*.15+uv.y*.26));
        gl_FragColor = vec4(hue,edge*tail*(.62+bubbles*.38)*gaps);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `,
  });
  const falls = new THREE.Mesh(geometry, material);
  falls.renderOrder = 3;
  scene.add(falls);
}

export function addWater(scene, clock, lowQuality) {
  const volume = underwaterVolume(scene, clock, lowQuality);
  const foamMap = makeFoamMap();
  const sheets = createSheets(scene, clock, foamMap);
  const surface = makeSurface(scene, lowQuality, sheets, foamMap);
  for (const lip of FALLS) makeWaterfall(scene, clock, lip);
  const particles = makeSpray(scene, lowQuality);
  return {
    reflectsScene: true,
    splash(x, y, s, scale, count) {
      particles.splash(x, y, s, scale, count);
      sheets.splash(x, y, s, scale);
    },
    update(time, dt, { player, opponents, racers, bears, eagle }, pixels, camera, submersion) {
      volume(camera, submersion);
      surface.follow(player.s, pixels, camera);
      sheets.update(racers, player, dt);
      const active = eagle.phase !== 'away' && eagle.phase !== 'waiting';
      surface.uniforms.wingspan.value = eagle.kind === 'crow' ? 0.46 : eagle.kind === 'hawk' ? 0.76 : 1;
      surface.uniforms.birds.value.forEach((v, i) => {
        const bird = i ? eagle.wingmen?.[i - 1] : eagle;
        if (active && bird) v.set(bird.x, -bird.s, Math.max(0, bird.y - eagle.base), bird.yaw);
        else v.z = -1;
      });
      racers.forEach((f, i) => surface.uniforms.blood.value[i].set(f.x, -f.s, f.deathAge ?? -1));
      bears.forEach((b, i) => surface.uniforms.bears.value[i].set(b.x, -b.s, b.speed * 0.21));
      surface.uniforms.time.value = time;
      surface.uniforms.fishPosition.value.set(player.x, player.dead ? -10 : player.y, -player.s);
      surface.trail.update(player, dt);
      opponents.forEach((cpu, i) => {
        surface.uniforms.rivals.value[i].set(cpu.x, cpu.dead ? -10 : cpu.y, -cpu.s);
        surface.cpuTrails[i].update(cpu, dt);
      });
      particles.update(time, dt, pixels.y, player, opponents, submersion > 0.45);
    },
  };
}
