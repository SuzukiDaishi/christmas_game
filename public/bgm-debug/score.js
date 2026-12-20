/* Offline audition score. All times are in beats until the sample renderer. */
(() => {
  const sections = [
    ['A', '旭橋', 'Fusion × DnB', 160, 8, '#70e1c1'],
    ['B', '上川盆地', 'Liquid DnB', 160, 8, '#a7db90'],
    ['C1', '層雲峡', '2-Step', 144, 8, '#77c8ff'],
    ['C2', '原生林', 'Dubstep', 144, 8, '#bdabff'],
    ['H', '滝の上', 'Interlude', 144, 2, '#f4bf88'],
    ['D', '産卵', 'Electronica', 144, 8, '#ff9b9c'],
  ].map(([id, title, genre, bpm, bars, color]) => ({id, title, genre, bpm, bars, color}));
  const rate = 24000;
  const tau = 2 * Math.PI;
  const {sin, exp, min, tanh} = Math;
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  const motif = [73, 76, 78, 81];
  const minor = [[57,61,64,68], [54,57,61,64], [57,61,66,71], [56,61,64,66]];
  const major = [[57,61,64,66], [54,57,61,64], [54,57,59,62], [56,59,61,64]];
  const roots = [30,26,33,28];

  // Write releases across sample zero so sustained voices also join on a wrap.
  function render(duration, loop, compose) {
    const samples = new Float32Array(Math.round(rate * duration));
    let seed = 729;
    const noise = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 2147483648 - 1);
    function note(kind, start, pitch, length, volume) {
      const offset = Math.round(start * rate);
      const count = Math.round(length * rate);
      const w = tau * hz(pitch);
      const attack = kind === 'pad' ? 0.12 : kind === 'bass' ? 0.009 : 0.002;
      const release = min(length * 0.44, kind === 'pad' ? 0.37 : 0.065);
      let last = 0;
      for (let i = 0; i < count; i++) {
        const k = offset + i;
        if (!loop && k >= samples.length) break;
        const t = i / rate, p = w*t, u = i/count;
        let v;
        switch(kind) {
          case 'kick':
            v = sin(tau * (47*t + 2.2*(1-exp(-54*t)))) * exp(-13*t) + noise()*exp(-580*t)*0.26;
            break;
          case 'snare':
            v = (sin(1140*t + 2*(1-exp(-150*t))) * 0.66 + noise()) * exp(-19*t);
            break;
          case 'hat': {
            const n = noise();
            v = (n-last)*0.64*exp(-5*u);
            last = n;
            break;
          }
          case 'sub': v = sin(p) + 0.12*sin(2*p); break;
          case 'bass': v = (sin(p + 1.9*exp(-13*t)*sin(p)) + 0.26*sin(2*p)) * exp(-1.7*t); break;
          case 'growl': {
            const mouth = 0.5 + 0.5*sin(6.28*u - 1.3);
            v = tanh(2.3*sin(2*p + (1+4*mouth)*sin(3*p) + 0.68*sin(7*p))) * (0.48+0.52*mouth);
            break;
          }
          case 'pad': v = (sin(p) + sin(p*1.003) + 0.33*sin(p*2))*0.5; break;
          case 'bell': v = (sin(p) + 0.37*sin(p*2.008) + 0.19*sin(p*4.04)*exp(-9*t))*exp(-3.8*t); break;
          case 'lead': v = (sin(p + 0.4*sin(2*p)) + 0.25*sin(2.004*p))*exp(-2.3*t); break;
          default: v = sin(p + 1.5*exp(-12*t)*sin(p)) * exp(-4.2*t);
        }
        samples[k % samples.length] += volume * v * min(1, t/attack, (length-t)/release);
      }
    }
    compose(note);
    for (let i=0; i<samples.length; i++) {
      const edge = loop ? 1 : min(1, (samples.length-i)/(rate*0.05));
      samples[i] = edge * tanh(samples[i]*1.24) * 0.83;
    }
    return samples;
  }

  function score({id, bpm, bars}) {
    const beat = 60 / bpm;
    return render(bars*4*beat, true, note => {
      for (let bar=0; bar<bars; bar++) {
        const i = bar % 4, odd = bar % 2;
        const play = (kind, b, pitch, len, amp) => note(kind, (bar*4+b)*beat, pitch, len*beat, amp);
        const chord = (kind, b, pitches, len, amp) => pitches.forEach(p => play(kind,b,p,len,amp));
        const drum = (kind, positions, amp, len) => positions.forEach(b => play(kind,b,0,len,amp));
        if (id === 'H') {
          chord('pad', 0, [40,59,64,66,73], 4.85, 0.083);
          [0,0.75,1.5].forEach((b,k) => play('keys',b,motif[k]-12+12*odd,2.4,0.17));
          continue;
        }
        const deep = id === 'C2', soft = id === 'B', garage = id === 'C1', bright = id === 'D';
        const kicks = bright ? [0,2] : deep ? [0,odd?2.75:3.5] : garage ? [0,odd?1.75:2.5] : [0,2.5,...(odd?[3.75]:[])];
        drum('kick', kicks, bright?0.26:soft?0.41:0.7, 0.71);
        if (!bright) drum('snare',deep?[2]:[1,3],soft?0.29:deep?0.61:0.43,0.48);
        if (soft || id==='A') drum('snare', odd?[1.75,2.25]:[0.75,3.5],0.077,0.24);
        for (let s=0; s<16; s++) {
          if ((bright || deep || soft) && s%2) continue;
          play('hat',s/4+(garage && s%2 ? 0.042:0),0,s%4===2?0.32:0.15,
            (s%4===2 ? 0.18 : s%2 ? 0.06 : 0.11)*(bright?0.46:soft?0.64:1));
        }
        if (bright) {
          chord('pad',0,major[i],4.8,0.058);
          play('bass',0,[45,38,35,40][i],2.8,0.24);
          const line = [motif,[81,78,76,73],[74,78,81,83],[80,76,73,71]][i];
          [0,0.75,1.5,2.5].forEach((b,k) => {
            play('keys',b,line[k],1.8,0.19);
            if(k===3 || bar>=4) play('bell',b,line[k]+12,1.4,0.075);
            play('keys',k+0.5,major[i][k],1.4,0.105);
          });
        } else if (garage || deep) {
          // Shared upper voice; these two sections can switch in place.
          [0,0.75,1.5].forEach((b,k) => play('keys',b,motif[k],0.53,0.12));
          chord('keys',2.5,minor[i],0.85,0.07);
          if (garage) {
            [0,1.25,2.75,3.5].forEach((b,k) => play('bass',b,roots[i]+(k%2?12:0),[1,0.8,0.65,0.46][k],0.36));
            play('snare', 3.79,0,0.17,0.07);
          } else {
            play('sub',0,30,1.87,0.31);
            play('sub',2.5,30,1.35,0.31);
            const hits = i===3 ? [0,0.75,1.5,3,3+1/3,3+2/3] : [0,0.75,1.5,2.5,3.25];
            hits.forEach((b,k) => play('growl',b,[37,40,42,30,37,42][k], i===3&&k>=3 ? 0.29:k===2?0.43:0.68,0.26));
          }
        } else if (soft) {
          chord('pad',0,minor[i],4.8,0.069);
          play('sub',0,roots[i],2.34,0.31);
          play('bass',2.5,roots[i]+12,1.45,0.18);
          [0,1.5,3].forEach((b,k) => play('bell',b,odd?motif[3-k]:motif[k],2.9,0.133));
        } else {
          [0,0.75,1.5,2.5,3.25].forEach((b,k) => play('bass',b,roots[i]+[0,12,0,7,12][k],0.64,0.28));
          [0.5,1.75,3.5].forEach(b => chord('keys',b,minor[i],0.58,0.065));
          const line = [motif,[81,80,78,76],[73,76,81,83],[80,78,76,71]][i];
          [0,0.75,1.5,2.75].forEach((b,k) => {
            play('lead',b,line[k],k===2?1.03:0.61,0.167);
            play('bell',b+0.75,line[k],0.88,0.041);
          });
        }
      }
    });
  }

  function cue(id) {
    if (id === 'end') return render(8*60/144,false,note => {
      [52,57,59,62].forEach(n => note('pad',0,n,1.7,0.085));
      [45,57,61,64,66].forEach(n => note('pad',1.6,n,1.7,0.096));
      motif.forEach((n,i) => note('bell',i*5/12,n,1.84,0.25));
    });
    return render(2.55,false,note => {
      const type = {B:'bell',C1:'keys',C2:'growl',H:'keys',D:'bell',egg:'bell'}[id] || 'bell';
      note(type,0,id==='C2'?30:id==='egg'?93:78,id==='egg'?0.44:1.3,0.22);
      if (id==='egg') return;
      note('pad',0,66,2.5,0.105);
      note(type,0.135,id==='C2'?42:81,1.55,0.14);
      note('bell',0.36,85,1.8,0.07);
    });
  }
  globalThis.BgmLab = {sections, rate, score, cue};
})();
