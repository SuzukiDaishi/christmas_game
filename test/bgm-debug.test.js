import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../public/bgm-debug/score.js';
import '../public/bgm-debug/engine.js';
import { FIRST_ROE, LAST_ROE, SPAWN_DURATION } from '../src/race.js';

const { sections, rate, score, Player, destination } = globalThis.BgmLab;
const near = (a,b) => assert.ok(Math.abs(a-b)<1e-8, a+' != '+b);

test('all section buffers contain sound, span whole bars and join without an amplitude step', () => {
  for (const s of sections) {
    const pcm = score(s);
    assert.equal(pcm.length, Math.round(rate * 240 * s.bars / s.bpm), s.id);
    assert.ok(pcm.some(x => Math.abs(x)>0.1), s.id);
    assert.ok(pcm.every(x => Number.isFinite(x) && Math.abs(x)<1), s.id);
    assert.ok(Math.abs(pcm.at(-1)-pcm[0])<0.01, s.id);
  }
});

test('each quantization targets the first available boundary, including across a loop', () => {
  for (const bpm of [144,160]) {
    const origin=0.012;
    for (const grid of [0.25,0.5,1,4]) {
      const period=60*grid/bpm;
      for(let n=0;n<140;n++) {
        const now=n*0.111;
        const target=destination(now,origin,bpm,grid);
        assert.ok(target-now>=0.012-1e-9);
        assert.ok(target-now<=period+0.012+1e-9);
        near((target-origin)/period,Math.round((target-origin)/period));
      }
    }
  }
  near(destination(1,0,160,0),1.012);
  near(destination(11.99,0,160,0.25),12.09375);
});

// A manual audio clock records source scheduling independently of UI frame rate.
function setup() {
  const param = () => ({
    setValueAtTime(){}, cancelAndHoldAtTime(){}, linearRampToValueAtTime(){},
    exponentialRampToValueAtTime(){},
  });
  const unit = () => ({
    connect:target=>target, disconnect(){}, gain:param(), frequency:param(), Q:param(),
    start(t,offset){this.when=t; this.offset=offset;}, stop(t){this.stopped=t;},
  });
  const ctx = {
    currentTime:0, sampleRate:100, destination:unit(), createBiquadFilter:unit,
    createGain:unit, createBufferSource:unit, createConvolver:unit,
    createBuffer:()=>({getChannelData:()=>new Float32Array(300)}),
  };
  const bank={end:{duration:3},egg:{duration:0.4}};
  for(const s of sections) {
    bank[s.id]={duration:s.bars*240/s.bpm};
    bank['to-'+s.id]={duration:2.55};
  }
  return {ctx,player:new Player(ctx,bank,()=>{})};
}

test('a bridge never adds latency to a short or long jump',()=>{
  for (const bridge of [false,true]) for (const air of [0.08,0.32,1,2.42]) {
    const {ctx,player}=setup();
    player.start(1);
    ctx.currentTime=11.996;
    player.change(2,{bridge,air,grid:4});
    const incoming=player.pending.next.sound.node;
    near(incoming.when,11.996+air);
    assert.equal(player.pending.extras.length,Number(bridge));
    ctx.currentTime=incoming.when-0.004;
    assert.equal(player.update().loop,1);
    assert.equal(player.current.i,1);
    ctx.currentTime=incoming.when+0.03;
    near(player.update().pos,0.03);
    assert.equal(player.current.i,2);
    assert.equal(incoming.loop,true);
  }
});

test('the shared canyon / forest line continues at the same musical position',()=>{
  const {ctx,player}=setup();
  player.start(2);
  ctx.currentTime=3.1;
  player.change(3);
  near(player.pending.next.sound.node.offset,player.pending.time-player.current.epoch);
});

test('new requests, death, retry and stop retire the previous schedule',()=>{
  const {ctx,player}=setup();
  player.start(0);
  ctx.currentTime=0.25;
  player.change(1,{air:2.42});
  const first=player.pending;
  ctx.currentTime=0.27;
  player.change(3,{air:0.8});
  const second=player.pending;
  assert.ok(first.next.sound.node.stopped<first.time);
  assert.ok(first.extras[0].node.stopped<first.time);
  player.death();
  assert.ok(second.next.sound.node.stopped<second.time);
  player.start(0);
  assert.equal(player.tail,null);
  ctx.currentTime=4;
  player.update();
  assert.equal(player.current.i,0);
  player.change(1,{air:0.32});
  const last=player.pending;
  player.stop();
  assert.ok(last.next.sound.node.stopped<last.time);
  ctx.currentTime=10;
  assert.equal(player.update(),undefined);
  assert.equal(player.pending,null);
});

test('D loops by default, timed spawning matches the game and resolves once',()=>{
  const {ctx,player}=setup();
  player.start(5);
  ctx.currentTime=34;
  assert.equal(player.update().loop,2);
  assert.ok(!player.pending);
  player.start(5,0,true);
  const p=player.pending, t=player.current.start;
  near(p.extras[1].when-t,FIRST_ROE);
  near(p.extras.at(-1).when-t,LAST_ROE);
  near(p.time-t,SPAWN_DURATION);
  ctx.currentTime=p.time;
  player.update();
  assert.equal(player.outro,p.extras[0]);
  assert.equal(player.outro.node.loop,false);
  ctx.currentTime+=4;
  player.update();
  assert.equal(player.current,null);
  assert.equal(player.tail,null);
  assert.equal(player.pending,null);
});
