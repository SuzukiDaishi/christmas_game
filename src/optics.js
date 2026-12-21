import * as THREE from 'three';
import { seeded, canvasTexture } from './geometry.js';
import { BRIDGE, BRIDGE_WIDTH, FALLS, SECOND_FALL, THIRD_FALL, FALL_HEIGHT, waterLevel } from './route.js';

// Bake the density of rays bent by a periodic wave field. Folds in the
// projection concentrate light into narrow, branching caustics.
function makeCaustics() {
  const n = 384,
    random = seeded(457);
  const slopeX = new Float32Array(n * n),
    slopeY = new Float32Array(n * n);
  const phase = new Float32Array(n);
  for (let k = 0; k < 23; k++) {
    const angle = random() * Math.PI;
    const freq = 2 + k * 0.4;
    const dx = Math.round(Math.cos(angle) * freq),
      dy = Math.round(Math.sin(angle) * freq);
    const shift = random() * 6.28;
    for (let i = 0; i < n; i++) phase[i] = (Math.cos((i * 2 * Math.PI) / n + shift) * 9) / freq ** 1.55;
    for (let y = 0, i = 0; y < n; y++)
      for (let x = 0; x < n; x++, i++) {
        const value = phase[(x * dx + y * dy + n * 24) % n];
        slopeX[i] += dx * value;
        slopeY[i] += dy * value;
      }
  }
  const light = new Float32Array(n * n);
  for (let i = 0; i < light.length; i++) {
    const x = (i % n) + slopeX[i] + n,
      y = Math.floor(i / n) + slopeY[i] + n;
    const a = Math.floor(x),
      b = Math.floor(y);
    const u = x - a,
      v = y - b;
    light[(a % n) + n * (b % n)] += (1 - u) * (1 - v);
    light[((a + 1) % n) + n * (b % n)] += u * (1 - v);
    light[(a % n) + n * ((b + 1) % n)] += (1 - u) * v;
    light[((a + 1) % n) + n * ((b + 1) % n)] += u * v;
  }
  const pixels = new Uint8Array(n * n * 4);
  for (let i = 0; i < light.length; i++) {
    const flux =
      (light[i] * 4 +
        light[(i + 1) % light.length] +
        light[(i + light.length - 1) % light.length] +
        light[(i + n) % light.length] +
        light[(i + light.length - n) % light.length]) *
      0.125;
    pixels[i * 4] = Math.min(255, flux * 46);
    pixels[i * 4 + 1] = 128 + THREE.MathUtils.clamp(slopeX[i] * 6, -127, 127);
    pixels[i * 4 + 2] = 128 + THREE.MathUtils.clamp(slopeY[i] * 6, -127, 127);
    pixels[i * 4 + 3] = 255;
  }
  const texture = new THREE.DataTexture(pixels, n, n);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

// The mobile river never needs the CPU-baked light field.
const causticMap = { value: null };
export const riverLight = /* glsl */ `
  uniform sampler2D causticMap;
  uniform float riverTime;
  float riverLevel(float s){
    return ${FALL_HEIGHT} * (${FALLS.map((lip) => 'step(' + lip.toFixed(1) + ',s)').join(' + ')});
  }
  float openSky(float s) {
    float light = smoothstep(${BRIDGE_WIDTH / 2 - 1},${BRIDGE_WIDTH / 2 + 2},abs(s+11.4-${BRIDGE}.0));
    float forest=smoothstep(${SECOND_FALL}.0,${SECOND_FALL + 19}.0,s);
    forest *= 1.-smoothstep(${THIRD_FALL + 10}.0,${THIRD_FALL + 46}.0,s);
    return light*mix(1.,.24+.68*smoothstep(-.6,.84,sin(s*.28)+.5*cos(s*.7)),forest);
  }
  float focusLight(vec3 p) {
    vec2 uv = p.xz * mat2(.37,.09,-.07,.32) + vec2(.19,-.14)*p.y;
    vec3 first = texture2D(causticMap,uv + vec2(.027,-.135)*riverTime).rgb;
    vec3 other = texture2D(causticMap,uv.yx*1.54 - vec2(.125,.043)*riverTime + first.gb*.08).rgb;
    return texture2D(causticMap,uv+vec2(.027,-.135)*riverTime + .14*other.gb).r + .53*other.r;
  }
`;

// Share the same moving sunlight between instanced stones, terrain and fish.
export function lightBelowSurface(shader, clock) {
  causticMap.value ??= makeCaustics();
  shader.uniforms.causticMap = causticMap;
  shader.uniforms.riverTime = clock;
  shader.vertexShader =
    'varying vec3 riverPoint;\n' +
    shader.vertexShader.replace(
      '#include <project_vertex>',
      `
    #include <project_vertex>
    vec4 riverPos = vec4(transformed,1.);
    #ifdef USE_INSTANCING
      riverPos = instanceMatrix * riverPos;
    #endif
    riverPoint = (modelMatrix * riverPos).xyz;
  `,
    );
  shader.fragmentShader =
    riverLight +
    '\nvarying vec3 riverPoint;\n' +
    shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
    float depthBelow = riverLevel(-riverPoint.z)-riverPoint.y;
    if (depthBelow>0.) {
      float day = openSky(-riverPoint.z);
      float focus = focusLight(riverPoint);
      float beam = day*(.54*focus + 2.35*focus*focus);
      vec3 waterFilter = exp(-vec3(.42,.089,.11)*depthBelow);
      vec3 lit = outgoingLight*(vec3(.67,.91,.96) + vec3(1.17,1.09,.79)*beam)*waterFilter;
      lit += vec3(.007,.041,.04)*(1.-exp(-depthBelow*1.45));
      outgoingLight=mix(outgoingLight,lit,smoothstep(.0,.135,depthBelow));
    }
    #include <opaque_fragment>
  `,
    );
}

// Tiled populations of small hollow bubbles and powdery white microfoam.
// The gray interior lets the underlying water and shadows show through.
export function makeFoamMap() {
  const random = seeded(221);
  return canvasTexture(
    512,
    512,
    (ctx) => {
      ctx.fillStyle = '#595959';
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 5900; i++) {
        const x = random() * 512,
          y = random() * 512;
        const r = 0.49 + random() ** 3.7 * (i < 1800 ? 12 : 4.3);
        const k = 0.34 + 0.61 * random();
        for (const u of [x, x + (x < 256 ? 512 : -512)])
          for (const v of [y, y + (y < 256 ? 512 : -512)]) {
            if (u + r + 1 < 0 || u - r - 1 > 512 || v + r + 1 < 0 || v - r - 1 > 512) continue;
            ctx.beginPath();
            ctx.arc(u, v, r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(18,18,18,' + k * 0.86 + ')';
            ctx.fill();
            ctx.lineWidth = Math.max(0.8, r * 0.28);
            ctx.strokeStyle = 'rgba(248,248,248,' + k + ')';
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(u, v, r * 0.71, 3.62, 5.48);
            ctx.strokeStyle = 'rgba(255,255,255,.79)';
            ctx.stroke();
          }
      }
    },
    { color: false },
  );
}

// Integrate a short volume of sunlit water in front of the camera. The
// integration stops at the surface or bed, with less light under the bridge.
export function underwaterVolume(scene, clock, lowQuality) {
  causticMap.value ??= makeCaustics();
  const wet = { value: 0 },
    height = { value: 0 };
  const uniforms = { wet, height, riverTime: clock, causticMap };
  const shafts = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
      varying vec3 direction;
      void main(){
        vec2 ray=position.xy/vec2(projectionMatrix[0].x,projectionMatrix[1].y);
        direction=vec3(ray,-1.)*mat3(viewMatrix);
        gl_Position=vec4(position.xy,0.,1.);
      }`,
      fragmentShader: /* glsl */ `
      ${riverLight}
      uniform float wet,height;
      varying vec3 direction;
      void main(){
        vec3 ray=normalize(direction);
        float depth=height-cameraPosition.y;
        float range=min(6.,ray.y>0.?depth/max(.001,ray.y):(1.78-depth)/max(.001,-ray.y));
        float sum=0.;
        const int N=${lowQuality ? 5 : 9};
        for(int j=0;j<N;j++){
          float d=(float(j)+.5)*range/float(N);
          vec3 p=cameraPosition+ray*d;
          vec2 pupil=p.xz+vec2(.51,-.54)*(height-p.y);
          vec2 uv=pupil*.156-vec2(.004,.087)*riverTime;
          vec2 beam=texture2D(causticMap,uv,-.6).gb-.5;
          float l=smoothstep(-.19,.46,beam.x+.46*beam.y);
          sum+=l*l*openSky(-p.z)*exp(-.24*d);
        }
        float grazing=pow(max(0.,dot(ray,normalize(vec3(.51,.78,-.54)))),6.);
        vec3 light=vec3(.78,1.,.87)*sum*range/float(N)*(.076+.26*grazing);
        gl_FragColor=vec4(light,wet);
      }`,
    }),
  );
  const rng = seeded(738),
    count = lowQuality ? 780 : 2050;
  const seeds = new Float32Array(count * 3);
  for (let i = 0; i < seeds.length; i++) seeds[i] = rng();
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(seeds, 3));
  const sediment = new THREE.Points(
    geometry,
    new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */ `
      uniform float wet,height,riverTime;
      varying float alpha;
      void main(){
        vec2 offset=position.xz*12.+vec2(.031,.48+position.y*.31)*riverTime;
        vec2 loc=cameraPosition.xz+mod(offset-cameraPosition.xz+6.,12.)-6.;
        vec3 p=vec3(loc.x,height-.09-1.47*position.y+.06*sin(offset.y*4.),loc.y);
        vec4 mv=viewMatrix*vec4(p,1.);
        float dist=length(mv.xyz);
        alpha=(1.-smoothstep(2.,5.98,dist))*wet*(.17+.41*position.z)*smoothstep(.1,.36,dist);
        gl_PointSize=clamp((2.24+6.*pow(position.x,5.))/dist,1.,14.);
        gl_Position=projectionMatrix*mv;
      }`,
      fragmentShader: /* glsl */ `
      varying float alpha;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(.77,.87,.73,alpha*(1.-smoothstep(.12,.5,d)));
      }`,
    }),
  );
  // The camera-local volume belongs only to the main view. The planar
  // reflection uses layer 0 and must not integrate this light a second time.
  const volumeLayer = 1;
  for (const mesh of [shafts, sediment]) {
    mesh.layers.set(volumeLayer);
    mesh.frustumCulled = false;
    mesh.renderOrder = 8;
    scene.add(mesh);
  }
  return (camera, submersion) => {
    camera.layers.enable(volumeLayer);
    height.value = waterLevel(-camera.position.z);
    wet.value = submersion;
    shafts.visible = sediment.visible = submersion > 0.01 && camera.position.y < height.value;
  };
}
