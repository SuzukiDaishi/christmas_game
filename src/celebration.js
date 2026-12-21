import * as THREE from 'three';
import { FINISH, riverCenter, waterLevel } from './route.js';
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

export function createCelebration(scene) {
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
  function reset(pickups) {
    loot.traverse(obj=>{
      if (!obj.material) return;
      if (obj.material.map !== glow) obj.material.map?.dispose();
      obj.material.dispose();
      if (obj.isMesh) obj.geometry.dispose();
    });
    loot.clear();
    for (const item of pickups) {
      const group = new THREE.Group();
      group.position.set(item.x,waterLevel(item.s),-item.s);
      const color = tint[item.dish.tier];
      const aura = sprite(glow,color,true);
      aura.scale.setScalar(3.1);
      const photo = texture(384,(_,canvas,map)=>{
        drawDish(canvas,item.dish).then(()=>{ map.needsUpdate=true; }).catch(console.error);
      });
      const picture = sprite(photo,0xffffff);
      picture.renderOrder = 6;
      picture.scale.setScalar(1.46);
      const beam = sprite(glow,color,true);
      const height = [1.9,3.4,6.8][item.dish.tier];
      beam.scale.set(.65,height,1);
      beam.position.y = height*.32;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(.82,.032,6,48),
        new THREE.MeshBasicMaterial({color,toneMapped:false}));
      ring.rotation.x = Math.PI/2;
      ring.position.y = .15;
      group.add(beam,ring,aura,picture);
      loot.add(group);
    }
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

  function awards(camera,elapsed,winners) {
    const portrait=camera.aspect<1;
    const zoom=THREE.MathUtils.smoothstep(elapsed,1.4,3.3)*(1-THREE.MathUtils.smoothstep(elapsed,4.4,6.0));
    const fov=portrait ? 53 : 42;
    const distance=Math.max(5.4, (portrait ? 3.05 : 4.1)/(camera.aspect*Math.tan(fov*Math.PI/360)));
    const z=distance*(1-.32*zoom);
    const shift=portrait ? 0 : z*Math.tan(fov*Math.PI/360)*camera.aspect*.33;
    camera.fov=fov;
    camera.updateProjectionMatrix();
    camera.position.set(center+Math.sin(elapsed*.92)*.3,level+1.6+z*.106,-FINISH+z);
    camera.lookAt(center-shift,level+1.06+(portrait?-z*.177:.1)+zoom*.39,-FINISH);
    steps.forEach((step,i)=>{
      const fish=winners[i];
      step.visible=!!fish;
      if (!fish) return;
      fish.visible=true;
      fish.position.set(center+offsets[i],level+heights[i]+.36+.065*Math.sin(elapsed*3+i),-FINISH);
      fish.rotation.set(.05, (i===2?1:-1)*(1.32+.15*Math.sin(elapsed*1.5+i)),
        (fish.userData.previewRoll||0)+.07*Math.cos(elapsed*3+i),'YXZ');
    });
  }
  return {reset,update,awards};
}

