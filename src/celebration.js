import * as THREE from 'three';
import { FINISH, riverCenter, waterLevel } from './route.js';
import { MAX_PICKUPS } from './collection.js';
import { drawDish, tint } from './museum.js';

function texture(size, paint) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  paint(c.getContext('2d'), c, map);
  return map;
}

function sprite(map, color, glow = false) {
  const material = new THREE.SpriteMaterial({
    map, color, transparent: true, depthWrite: false, toneMapped: false,
    blending: glow ? THREE.AdditiveBlending : THREE.NormalBlending,
  });
  return new THREE.Sprite(material);
}

export function createCelebration(scene, lite) {
  const center = riverCenter(FINISH);
  const level = waterLevel(FINISH);
  const glow = texture(128, ctx => {
    const grad = ctx.createRadialGradient(64,64,0,64,64,64);
    grad.addColorStop(0,'#fff');
    grad.addColorStop(.28,'rgba(255,255,255,.54)');
    grad.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0,0,128,128);
  });
  const finish = new THREE.Group();
  finish.position.set(center,level,-FINISH);
  scene.add(finish);
  const shafts = [];
  for (let i=-3;i<=3;i++) {
    const light = sprite(glow,0xffd587,true);
    light.position.set(i*1.25,1.6,-1.9);
    light.scale.set(1.2,7.4,1);
    finish.add(light);
    shafts.push(light);
    const glint = sprite(glow,0xffd796,true);
    glint.position.set(i*1.24,.1,-1.3);
    glint.scale.set(3,.52,1);
    glint.material.opacity = .6;
    finish.add(glint);
  }
  const coords = new Float32Array(260*3);
  const sparks = new THREE.BufferGeometry();
  const points = new THREE.BufferAttribute(coords,3);
  sparks.setAttribute('position',points);
  const stars = new THREE.Points(sparks, new THREE.PointsMaterial({
    map:glow,size:.095,color:0xffde8c,blending:THREE.AdditiveBlending,transparent:true,
    depthWrite:false,toneMapped:false,
  }));
  stars.frustumCulled=false;
  finish.add(stars);
  const loot = new THREE.Group();
  scene.add(loot);
  const hoop = new THREE.TorusGeometry(.82,.032,6,48);
  const size = lite ? 192 : 384;
  for (let i = 0; i < MAX_PICKUPS; i++) {
    const group = new THREE.Group();
    const aura = sprite(glow, 0xffffff, true);
    aura.scale.setScalar(3.1);
    const picture = sprite(texture(size, () => {}), 0xffffff);
    picture.renderOrder = 6;
    picture.scale.setScalar(1.46);
    const beam = sprite(glow, 0xffffff, true);
    const ring = new THREE.Mesh(hoop, new THREE.MeshBasicMaterial({ toneMapped: false }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = .15;
    group.add(beam, ring, aura, picture);
    loot.add(group);
  }

  let generation = 0;
  function reset(pickups, renderer) {
    const current = ++generation;
    for (const group of loot.children) group.visible = false;
    return Promise.all(pickups.map(async (item, i) => {
      const group = loot.children[i];
      const [beam, ring, aura, picture] = group.children;
      group.position.set(item.x, waterLevel(item.s), -item.s);
      const color = tint[item.dish.tier];
      for (const mesh of [beam, ring, aura]) mesh.material.color.set(color);
      const height = [1.9, 3.4, 6.8][item.dish.tier];
      beam.scale.set(.65, height, 1);
      beam.position.y = height * .32;
      const map = picture.material.map;
      if (picture.userData.dish === item.dish.id) {
        picture.visible = true;
        return;
      }
      picture.visible = false;
      // A slow photo from an earlier race must never overwrite this slot.
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = size;
      try {
        await drawDish(canvas, item.dish);
        if (generation !== current) return;
        map.image = canvas;
        map.needsUpdate = true;
        if (!renderer.getContext().isContextLost()) renderer.initTexture(map);
        picture.userData.dish = item.dish.id;
        picture.visible = true;
      } catch (error) {
        console.warn('料理写真を読み込めませんでした', error);
      }
    }));
  }

  const podium = new THREE.Group();
  finish.add(podium);
  const heights = [1.04,.68,.44];
  const offsets = [0,-1.75,1.75];
  const steps = heights.map((height,i)=>{
    const step = new THREE.Group();
    step.position.x = offsets[i];
    const color = [0xffc557,0xc4dbea,0xe68955][i];
    const body = new THREE.Mesh(new THREE.CylinderGeometry(.81,.85,height+.26,48),
      new THREE.MeshStandardMaterial({color,metalness:.32,roughness:.35,emissive:color,emissiveIntensity:.12}));
    body.position.y=(height-.26)/2;
    const lip = new THREE.Mesh(new THREE.TorusGeometry(.8,.025,8,52),
      new THREE.MeshBasicMaterial({color:0xffebc2}));
    lip.position.y=height;
    lip.rotation.x=Math.PI/2;
    const label = sprite(texture(128,ctx=>{
      ctx.fillStyle='#162531';
      ctx.textAlign='center';
      ctx.font='italic 900 110px Arial';
      ctx.fillText(String(i+1),64,101);
    }),0xffffff);
    label.position.set(0,height-.22,.87);
    label.scale.setScalar(.46);
    step.add(body,lip,label);
    podium.add(step);
    return step;
  });
  function update(race,time,complete) {
    finish.visible=race.player.s>FINISH-65;
    podium.visible=complete;
    loot.visible=!complete;
    loot.children.forEach((group,i)=>{
      const item=race.pickups[i];
      if (!item) return;
      const distance=item.s-race.player.s;
      group.visible=!item.taken && distance>-2 && distance<48;
      if (!group.visible) return;
      const [beam,ring,aura,picture]=group.children;
      aura.position.y=picture.position.y=.94+.1*Math.sin(time*3+i);
      aura.material.opacity=.55+.15*Math.sin(time*4);
      beam.material.opacity=.65;
      ring.scale.setScalar(.97+.08*Math.cos(4*time));
    });
    if (!finish.visible) return;
    shafts.forEach((light,i)=>{
      light.material.opacity=(.19+.1*Math.sin(time*1.8+i))*(race.player.spawn && !complete ? .34 : 1);
    });
    for (let i=0;i<points.count;i++) {
      const phase=i*2.39996;
      const height=(i*.181+time*(.06+.013*(i%7)))%1;
      points.setXYZ(i,Math.sin(phase)*4+.26*Math.sin(time+phase),.05+height*3.8,Math.cos(phase*1.7)*4.4);
    }
    points.needsUpdate=true;
  }

  // A single draw call for three timed volleys. Use the shot clock rather
  // than integrating particles, so a dropped frame never delays a downbeat.
  const bursts = [1.2,4.4,6];
  const perBurst=128;
  const foil = new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),
    new THREE.MeshBasicMaterial({side:THREE.DoubleSide,toneMapped:false}), bursts.length*perBurst);
  foil.frustumCulled = false;
  foil.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const colors = [0xffdf78,0xffb328,0xfff5c4,0xff8d38,0xfffffa,0x87e2d7];
  for (let i=0;i<foil.count;i++) foil.setColorAt(i,new THREE.Color(colors[(i*7+(i>>2))%colors.length]));
  const piece = new THREE.Object3D();
  podium.add(foil);
  function scatter(elapsed) {
    let count=0;
    for (let i=0;i<bursts.length*perBurst;i++) {
      const volley=Math.floor(i/perBurst);
      const t=elapsed-bursts[volley]-(i%17)*.024;
      if (t<0 || t>3.02) continue;
      const angle=i*2.399963;
      const side=i%2 ? 1 : -1;
      const flight=1-Math.exp(-2*t);
      const y=.42+(3.8+1.6*Math.cos(angle))*flight-1.77*t;
      if (y<.06) continue;
      const lane = volley===1 ? .83 : 2.6;
      piece.position.set(side*(lane-flight*(1.33+2.17*Math.sin(angle)))+.15*Math.sin(t*6+angle),
        y,Math.sin(angle*3.72)*flight*1.64-.32);
      piece.rotation.set(angle+t*5.4,t*8.1+angle*3,angle+t*2.8);
      piece.scale.set(.042,.108+.031*Math.cos(angle),1);
      piece.updateMatrix();
      foil.setMatrixAt(count++,piece.matrix);
    }
    foil.count=count;
    foil.instanceMatrix.needsUpdate=true;
  }

  // The light sits behind the fish. The label moves with its actual podium
  // step, including when the player's silver or bronze is out on a wing.
  const sun = sprite(texture(512,ctx=>{
    const g=ctx.createRadialGradient(0,0,0,0,0,256);
    g.addColorStop(0,'#fffce8');
    g.addColorStop(.27,'#ffbf50ab');
    g.addColorStop(1,'#ffbc3200');
    ctx.translate(256,256);
    ctx.fillStyle=g;
    ctx.globalAlpha=.52;
    ctx.fillRect(-256,-256,512,512);
    ctx.globalAlpha=1;
    for (let i=0;i<32;i++) {
      ctx.rotate(Math.PI/16);
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.lineTo(-7,256);
      ctx.lineTo(i%2 ? 9 : 19,256);
      ctx.fill();
    }
  }),0xffffff,true);
  const badge = sprite(texture(256,ctx=>{
    ctx.translate(128,128);
    ctx.fillStyle='#fff3bb';
    ctx.shadowColor='#482100';
    ctx.shadowBlur=8;
    ctx.shadowOffsetY=3;
    ctx.font='italic 900 59px Arial';
    ctx.textAlign='center';
    ctx.strokeStyle='#482100ba';
    ctx.lineWidth=6;
    ctx.strokeText('YOU',0,12);
    ctx.fillText('YOU',0,12);
    ctx.beginPath();
    ctx.moveTo(-14,28);ctx.lineTo(14,28);ctx.lineTo(0,44);
    ctx.fill();
    for (const dir of [-1,1]) {
      ctx.save();
      ctx.scale(dir,1);
      for (let i=0;i<6;i++) {
        ctx.beginPath();
        ctx.ellipse(77+34*Math.sin(.36*i),35-i*14,6,13,.96-i*.32,0,Math.PI*2);
        ctx.fill();
      }
      ctx.restore();
    }
  }),0xffffff);
  badge.scale.setScalar(1.12);
  badge.renderOrder=8;
  badge.material.depthTest=false;
  podium.add(sun,badge);

  function awards(camera,elapsed,winners,place,still) {
    const portrait=camera.aspect<=1;
    const won=place>=0;
    const smooth=(a,b)=>THREE.MathUtils.smoothstep(elapsed,a,b);
    const zoom=still ? 0 : won ? smooth(1.2,3.3)*(1-smooth(4.5,6)) : .32*(1-smooth(.4,6.75));
    const fov=portrait ? 53 : 42;
    const distance=Math.max(5.4, (portrait ? 3.1 : 4.92)/(camera.aspect*Math.tan(fov*Math.PI/360)));
    const z=distance*(1-.3*zoom);
    const shift=portrait ? 0 : z*Math.tan(fov*Math.PI/360)*camera.aspect*.366;
    const aim=center-shift+(won ? offsets[place]*zoom : 0);
    camera.fov=fov;
    camera.updateProjectionMatrix();
    const sway=still ? 0 : Math.sin(elapsed*.94)*.36;
    camera.position.set(aim+sway,level+1.72+z*.093,-FINISH+z);
    camera.lookAt(aim,level+1.20+(portrait?-z*.161:0)+zoom*.28,-FINISH);
    foil.visible=won && !still;
    if (foil.visible) scatter(elapsed);
    sun.visible=badge.visible=won;
    if (won) {
      const pulse=still ? 0 : Math.max(...bursts.map(beat=>elapsed<beat ? 0 : Math.exp(-4*(elapsed-beat))));
      sun.material.rotation=still ? 0 : elapsed*.23;
      sun.material.opacity=still ? .6 : .22+.41*smooth(.65,1.2)+.37*pulse;
      sun.scale.setScalar(4.1+pulse*1.7);
      sun.position.set(offsets[place],heights[place]+.38,-.52);
      badge.material.opacity=still ? 1 : smooth(.94,1.2);
    }
    steps.forEach((step,i)=>{
      const fish=winners[i];
      step.visible=!!fish;
      if (!fish) return;
      const mine=i===place;
      const at=mine ? 1.2 : .48+i*.18;
      const lift=won && !still ? smooth(at-.45,at) : 1;
      step.position.y=(lift-1)*heights[i]*.88;
      step.children[0].material.emissiveIntensity=mine ? .34 : won ? .12 : .035;
      fish.visible=true;
      const arc=mine && !still ? Math.sin(Math.PI*THREE.MathUtils.clamp((elapsed-1.06)/.7,0,1)) : 0;
      const height=heights[i]+step.position.y+.36+(still ? 0 : .065*Math.sin(elapsed*3+i))+arc*.37;
      fish.position.set(center+offsets[i],level+height,-FINISH);
      if (mine) badge.position.set(offsets[i],height+.62,.05);
      fish.rotation.set(.05+.21*arc, (i===2?1:-1)*(1.32+.15*Math.sin(elapsed*1.5+i)),
        (fish.userData.previewRoll||0)+.07*Math.cos(elapsed*3+i),'YXZ');
    });
  }
  return {reset,update,awards};
}

