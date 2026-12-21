// River pass for the two pre-rendered title shots. Each wave travels an
// integer number of wavelengths in one cycle of the film.
varying vec2 st;
uniform vec3 eye, sun;
uniform sampler2D land, depth, mirror, fish;
uniform mat4 rays;
uniform float time;

float hash(vec2 p) {
  vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
  q += dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p) {
  vec2 u=fract(p),i=floor(p);
  u=u*u*(3.-2.*u);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
             mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}
vec2 waves(vec2 p) {
  float broad=noise(p*1.1)*2.+noise(p*3.7);
  vec2 s=vec2(0);
  vec2 dir=vec2(.39,.92);
  float k=3.7;
  for(int i=0;i<11;i++){
    float f=float(i);
    float speed=1.+floor(f*.72);
    float a=dot(p,dir)*k + broad*(1.+.34*f) - time*speed*sign(dir.y);
    s += dir*(sin(a)+.13*sin(2.*a))*(.032-.0017*f);
    dir=mat2(.402,-.916,.916,.402)*dir;
    k*=1.405;
  }
  return s;
}

vec3 river(vec3 ray, vec3 bed, float distanceToWater) {
  vec2 p=(eye.xz+ray.xz*distanceToWater)*.18;
  float near=1.-smoothstep(24.,83.,distanceToWater);
  vec2 ripple=waves(p);
  vec3 n=normalize(vec3(ripple.x,1.,ripple.y));
  vec3 spec=reflect(ray,n);
  float ndv=max(0.,dot(-ray,n));
  float fresnel=.014+.90*pow(1.-ndv,5.);
  vec2 offset=vec2(ripple.x,ripple.y)*vec2(.077,.18);
  vec2 uv=st+offset*vec2(.24,.145);
  vec3 ref=textureLod(mirror,vec2(st.x,1.-st.y)+offset*1.5,2.6).rgb;
  float shoal=.32+.46*noise(p*.35)+.22*noise(p*1.5);
  vec3 hue=mix(vec3(.002,.042,.07),vec3(.026,.238,.181),shoal*near);
  vec3 deep=hue*(.36+min(1.5,dot(bed,vec3(.32,.71,.21)))*1.2);
  float caustic=smoothstep(.06,.135,ripple.x+ripple.y);
  deep*=.92+.31*caustic;
  vec4 swimmer=texture2D(fish,uv);
  vec4 shadow=textureLod(fish,st+vec2(.014,.026),4.7);
  deep *= 1.-.34*shadow.a;
  vec3 scales=swimmer.rgb*vec3(.6,.75,.72)+deep*.27;
  scales*=.72+.68*caustic;
  vec3 under=mix(deep,scales,swimmer.a);
  float surface=fresnel*(1.-.73*swimmer.a)+.062*smoothstep(.008,.128,ripple.y-.5*ripple.x);
  vec3 c=mix(under,min(ref,vec3(1.8))*vec3(.85,.94,1.),surface);
  float d=max(0.,dot(spec,sun));
  c+=vec3(1.,.64,.28)*(.046*pow(d,18.)+.27*pow(d,170.)+14.*pow(d,1600.))*(1.-.9*swimmer.a);
  return c;
}

void main(){
  vec4 world=rays*vec4(st*2.-1.,0.,1.);
  vec3 ray=normalize(world.xyz/world.w-eye);
  float z=texture2D(depth,st).r;
  vec4 hit=rays*vec4(st*2.-1.,z*2.-1.,1.);
  vec3 c=texture2D(land,st).rgb;
  if(ray.y<-.0001 && hit.y/hit.w<0.) {
    c=river(ray,c,-eye.y/ray.y);
  }
  float d=max(0.,dot(ray,sun));
  c+=vec3(1.,.51,.22)*(.052*pow(d,9.)+.27*pow(d,70.)+2.8*pow(d,1600.));
  float edge=dot(st-.5,st-.5);
  c*=1.12-.91*edge;
  c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}
