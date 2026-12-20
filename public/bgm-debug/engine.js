(() => {
  const lab = globalThis.BgmLab;
  const { sections } = lab;
  const lead = 0.012;
  const beat = i => 60 / sections[i].bpm;
  const modulo = (n,m) => (n % m + m) % m;

  // grid = quarter notes. A jump with a known landing takes priority.
  function destination(now, epoch, bpm, grid, air) {
    if (air != null) return now + Math.max(lead, air);
    if (!grid) return now + lead;
    const period = grid * 60 / bpm;
    return epoch + Math.ceil((now + lead - epoch) / period) * period;
  }

  function hold(param, time) {
    if (param.cancelAndHoldAtTime) param.cancelAndHoldAtTime(time);
    else {
      const value = param.value;
      param.cancelScheduledValues(time);
      param.setValueAtTime(value,time);
    }
  }
  function fade(param, now, to, duration=0.012) {
    hold(param,now);
    param.linearRampToValueAtTime(to,now+duration);
  }
  function voice(ctx, buffer, output, when, offset=0, loop=false) {
    const node = ctx.createBufferSource(), gain = ctx.createGain();
    node.buffer = buffer;
    node.loop = loop;
    node.connect(gain).connect(output);
    node.onended = () => { node.disconnect(); gain.disconnect(); };
    node.start(when,offset);
    const level = gain.gain;
    level.setValueAtTime(0,when);
    level.linearRampToValueAtTime(1,when+0.006);
    return {
      node, level, when,
      release(time, duration=0.012) {
        if (time < when) { node.stop(time); return; }
        fade(level,time,0,duration);
        node.stop(time+duration+0.002);
      }
    };
  }

  class Player {
    constructor(ctx, bank, log) {
      this.ctx = ctx;
      this.bank = bank;
      this.log = log;
      this.master = ctx.createGain();
      this.master.connect(ctx.destination);
      this.master.gain.value = 0.45;
      this.dive = false;
      this.impulse = ctx.createBuffer(2, ctx.sampleRate*3, ctx.sampleRate);
      for (let ch=0;ch<2;ch++) {
        const a = this.impulse.getChannelData(ch);
        for (let i=0;i<a.length;i++) a[i] = (Math.random()*2-1) * (1-i/a.length)**2.7;
      }
    }
    get now() { return this.ctx.currentTime; }
    makeBus() {
      const ctx=this.ctx;
      this.input = ctx.createBiquadFilter();
      this.input.type='lowpass';
      this.input.Q.value = -2;
      this.input.frequency.value = this.dive ? 900 : 18000;
      const reverb=ctx.createConvolver(), lowcut=ctx.createBiquadFilter();
      reverb.buffer=this.impulse;
      lowcut.type='highpass';
      lowcut.frequency.value=170;
      this.wet=ctx.createGain();
      this.wet.gain.value=0;
      this.bus=ctx.createGain();
      this.input.connect(this.bus).connect(this.master);
      this.input.connect(lowcut).connect(reverb).connect(this.wet).connect(this.bus);
    }
    underwater(value) {
      this.dive = value;
      if (this.input) {
        const freq = this.input.frequency;
        hold(freq,this.now);
        freq.exponentialRampToValueAtTime(value?900:18000,this.now+0.16);
      }
    }
    playLoop(i, when, offset=0) {
      const section=sections[i], buffer=this.bank[section.id];
      offset=modulo(offset,buffer.duration);
      const sound = voice(this.ctx,buffer,this.input,when,offset,true);
      return {i, sound, start:when, epoch:when-offset, length:buffer.duration, loop:0};
    }
    start(i, offset=0, timed=false) {
      this.stop();
      this.makeBus();
      this.current=this.playLoop(i,this.now+lead,offset);
      this.log('再生', sections[i].title+(offset?'　途中から':''));
      if (timed) this.change(6,{sequence:true, bridge:false});
    }
    cancel() {
      const p=this.pending;
      if (!p) return;
      const now=this.now;
      for (const item of p.extras) item.release(now);
      p.next?.sound.release(now);
      fade(this.current.sound.level,now,1);
      this.pending=null;
      this.log('取消', p.label);
    }
    stop() {
      const now=this.now;
      this.cancel();
      this.current?.sound.release(now);
      this.outro?.release(now);
      this.outro=null;
      if (this.bus) {
        const old=this.bus;
        fade(old.gain,now,0);
        // Discard a previous reverb tail even on immediate retry.
        setTimeout(()=>old.disconnect(),100);
        this.bus=this.input=null;
      }
      this.current=null;
      this.tail=null;
    }
    death() {
      this.update();
      if (!this.current) return;
      this.cancel();
      const now=this.now;
      fade(this.wet.gain,now,1.15,0.022);
      this.current.sound.release(now,0.08);
      this.current=null;
      this.tail={kind:'死亡リバーブ',until:now+3.08};
      this.log('死亡','原音 80 ms → 残響 3 秒');
    }
    change(i, {grid=0.25, bridge=true, air=null, sequence=false}={}) {
      this.update();
      const c=this.current;
      if (!c) return;
      this.cancel();
      if(i===c.i) return;
      const now=this.now, target=sections[i], from=sections[c.i];
      const time=sequence ? c.start+6.4 : destination(now,c.epoch,from.bpm,grid,air);
      const label=from.id+' → '+(target?.id || '結び');
      const extras=[];
      let next=null;
      if (target) {
        const keepPhase=(c.i===2 && i===3)||(c.i===3 && i===2);
        const offset=keepPhase ? time-c.epoch : 0;
        next=this.playLoop(i,time,offset);
      } else {
        const end=voice(this.ctx,this.bank.end,this.input,time);
        extras.push(end);
        if (sequence) {
          for (const t of [2.55,3.45,4.35]) {
            extras.push(voice(this.ctx,this.bank.egg,this.input,c.start+t));
          }
        }
      }
      const linked = bridge && target;
      const g=c.sound.level;
      if (linked) {
        const key = i===c.i+1 ? from.id+'-'+target.id : '';
        const clip = this.bank[key] || this.bank['to-'+target.id];
        const cue = voice(this.ctx,clip,this.input,now+0.003);
        const end = Math.min(time+0.085, cue.when+clip.duration);
        const release = Math.min(0.075,(end-cue.when)*0.45);
        cue.level.setValueAtTime(1,end-release);
        cue.level.linearRampToValueAtTime(0,end);
        cue.node.stop(end);
        extras.push(cue);
        // Keep the outgoing bed audible if an uploaded fill cannot span the wait.
        const duck = Math.min(0.6, Math.max(0, (time-end)*1.5));
        fade(g,now,duck,Math.min(0.04,time-now+0.005));
        if (duck) {
          g.setValueAtTime(duck,Math.max(now+0.04,time-0.03));
          g.linearRampToValueAtTime(0,time+0.006);
        }
      } else {
        const cut=Math.max(now,time-0.012);
        g.setValueAtTime(1,cut);
        g.linearRampToValueAtTime(0,time+0.006);
      }
      this.pending={time, now, next, label, extras, sequence};
      const ms=Math.round((time-(sequence?c.start:now))*1000);
      this.log('予約',label+'　'+ms+' ms'+(linked?'・差分あり':sequence?'・産卵':'・直接'));
    }
    // Audio starts and fades are all scheduled above. Frames publish state and
    // release already-muted voices; a late frame never delays a downbeat.
    update() {
      const now=this.now, p=this.pending;
      if (p && now>=p.time) {
        this.current.sound.node.stop(Math.max(now,p.time+0.007));
        this.current=p.next;
        this.pending=null;
        if (!p.next) {
          this.outro=p.extras[0];
          this.tail={kind:'産卵完了',until:p.time+this.bank.end.duration};
        }
        this.log('切替',p.label+'　@ '+p.time.toFixed(3)+' s');
      }
      if (this.tail && now>=this.tail.until) {
        this.log('終了',this.tail.kind);
        this.stop();
      }
      const c=this.current;
      if (!c) return;
      const elapsed=Math.max(now,c.start)-c.epoch;
      const loop=Math.floor(elapsed/c.length);
      if (loop!==c.loop) {
        c.loop=loop;
        this.log('反復',sections[c.i].id+'　'+(loop+1)+' 周目');
      }
      const pos=modulo(elapsed,c.length);
      return {pos,loop,beat:pos/beat(c.i)};
    }
  }
  Object.assign(lab,{Player,destination});
})();
