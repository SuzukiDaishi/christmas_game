(() => {
  const $ = id => document.getElementById(id);
  const {sections}=BgmLab;
  const icons = [
    'M1 19h30M1 12h30M5 22V7m22 15V7M2 12Q16 -6 30 12M10 12V6m12 6V6m-6 6V4M3 16h26',
    'M1 18Q12 7 31 19M1 10Q15 12 24 22M4 22q9-7 21-9M17 11a6 6 0 1 1 12-2M1 6l4-2 4 2',
    'M1 20 6 5l7-2-3 13m21 4L27 3l-6 3 2 10M16 9l-3 8m5-5 1 5M7 22q2-4 9-3t9 3',
    'M16 1 9 12h3l-5 6h18l-5-6h3ZM16 18v4M8 8l-6 9h4m18-9 6 9h-4M5 22h22',
    'M1 5h9q3 0 3 5v7M22 4q-4 0-4 5v6m4-11h8M8 9v9m15-9v9M1 20q4-3 8 0t8 0 8 0 6 0',
    'M16 13a6 6 0 1 0-.01 0M9 22a5 5 0 1 0-.01 0M23 22a5 5 0 1 0-.01 0M14 6h1M7 16h1m13 0h1'
  ];
  const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
  const buttons=sections.map((s,i)=>{
    const b=document.createElement('button');
    b.style.setProperty('--tone',s.color);
    b.innerHTML=`<span class="ident">${s.id}<svg viewBox="0 0 32 24"><path d="${icons[i]}"/></svg></span>
      <strong>${s.title}</strong><em>${s.genre}</em>`;
    b.title=(i+1)+' キー　'+s.bpm+' BPM';
    $('sections').append(b);
    return b;
  });

  // Draw a deterministic mountain skyline and river directly at display resolution.
  function fit(canvas) {
    const ratio=Math.min(devicePixelRatio,2);
    const w=canvas.clientWidth,h=canvas.clientHeight;
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
    const ctx=canvas.getContext('2d');
    ctx.scale(ratio,ratio);
    return {ctx,w,h};
  }
  function scenery(index) {
    const {ctx:g,w,h}=fit($('scenery'));
    const tint=sections[index].color;
    let seed=1234+index*721;
    const rand=()=> (seed=seed*16807%2147483647)/2147483647;
    const sky=g.createLinearGradient(0,0,0,h*.56);
    sky.addColorStop(0,'#162d44');
    sky.addColorStop(.8,tint);
    sky.addColorStop(1,'#ffe7bc');
    g.fillStyle=sky;g.fillRect(0,0,w,h);
    const sun=w*.59;
    const glow=g.createRadialGradient(sun,62,18,sun,62,123);
    glow.addColorStop(0,'#fff2c850');glow.addColorStop(1,'#ffe1af00');
    g.fillStyle=glow;g.fillRect(0,0,w,h);
    g.fillStyle='#ffe3b3';g.beginPath();g.arc(sun,62,26,0,Math.PI*2);g.fill();
    g.fillStyle='#f9ead338';
    for(let k=0;k<24;k++)g.fillRect(rand()*w,rand()*66+19,rand()*65+16,rand()*2.4);
    for(let layer=0;layer<4;layer++){
      const colors=['#477985','#2f606d','#1c4455','#102e3c'];
      g.fillStyle=colors[layer];
      g.beginPath();g.moveTo(0,h);
      const step=22-layer*4;
      for(let x=0;x<w+step;x+=step){
        const y=33+layer*19 + Math.max(0,1-Math.abs(x-sun)/(w*.21))*(67-layer*15)
          + Math.sin(x*.022+layer*5+index)*9 + rand()*16;
        g.lineTo(x,y);
        if(layer>1) {
          for(let a=0;a<step;a+=3){
            const size=rand()*10+2;
            g.lineTo(x+a+1.5,y-size);g.lineTo(x+a+3,y+2);
          }
        }
      }
      g.lineTo(w,h);g.fill();
    }
    const water=g.createLinearGradient(0,110,0,h);
    water.addColorStop(0,tint);water.addColorStop(1,'#092139');
    g.fillStyle=water;
    g.beginPath();g.moveTo(sun-48,110);g.lineTo(sun+50,110);
    g.bezierCurveTo(sun-100,130,w*1.08,137,w*.77,h);
    g.lineTo(w*.08,h);g.bezierCurveTo(w*.75,135,sun-180,129,sun-48,110);g.fill();
    g.save();g.clip();g.fillStyle='#dfffea99';
    for(let i=0;i<200;i++)g.fillRect(sun+(rand()-.5)*320,110+rand()*92,rand()*27,1);
    g.restore();
    if(index===0){
      g.strokeStyle='#102532';g.lineWidth=3;
      g.beginPath();g.moveTo(sun-182,99);g.lineTo(sun+204,99);g.stroke();
      for(let i=-1;i<=1;i++){
        const x=sun+i*126;
        g.lineWidth=2.5;g.beginPath();g.moveTo(x-63,100);
        g.quadraticCurveTo(x,45,x+63,100);g.stroke();
        g.fillStyle='#102532';g.fillRect(x-66,98,6,20);
        for(let j=-55;j<=55;j+=10)g.fillRect(x+j,99,1,-27*(1-(j/63)**2));
      }
    }
    g.strokeStyle='#102637';g.lineWidth=1.2;
    for(const [x,y] of [[-98,29],[-79,24],[-65,32]]){
      g.beginPath();g.moveTo(sun+x-5,y-2);g.lineTo(sun+x,y+1);g.lineTo(sun+x+5,y-2);g.stroke();
    }
  }

  let wave, marker, count, active;
  function setWave(index,buffer) {
    active=index;
    scenery(index);
    wave=fit($('peaks'));
    const {w}=wave;
    const samples=buffer.getChannelData(0);
    const peaks=[];
    for(let x=0;x<w;x+=4){
      let peak=0;
      for(let k=Math.floor(x/w*samples.length);k<(x+4)/w*samples.length && k<samples.length;k++) {
        peak=Math.max(peak,Math.abs(samples[k]));
      }
      peaks.push(peak);
    }
    wave.peaks=peaks;
    count=Math.round(buffer.duration*sections[index].bpm/240);
    marker=-1;
  }
  function paint(ratio) {
    if(!wave)return;
    const {ctx:g,w,h,peaks}=wave;
    const head=Math.round(ratio*w);
    if(head===marker)return;
    marker=head;
    g.clearRect(0,0,w,h);
    g.fillStyle='#b0d4e836';
    for(let b=0;b<count;b++) {
      const x=b*w/count;
      g.fillRect(x,0,1,h);
      g.fillRect(x,0,5,1);
    }
    g.fillStyle=sections[active].color;
    const scale=(h-8)/Math.max(0.3,...peaks);
    peaks.forEach((a,i)=>{
      const size=Math.max(a*scale,2);
      g.globalAlpha=i*4<head?1:.52;
      g.fillRect(i*4,h/2-size/2,2.6,size);
    });
    g.globalAlpha=1;g.fillStyle='white';g.fillRect(head,0,2,h);
  }
  Object.assign(BgmLab,{icon,buttons,setWave,paint});
})();
