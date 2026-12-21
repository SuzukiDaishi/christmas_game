import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { makePlayer, advanceFrame, riverCenter, FALLS, waterLevel, FINISH, PICKUP_STOP, PICKUP_BOOST } from '../src/route.js';
import { createRace, advanceRace, createSourceRace, finishStandings, positionInRace } from '../src/race.js';
import { dishes } from '../src/dishes.js';
import { afterAwards, bankDishes, collectNearby, dishGuide, drawDish, loadCollection, placeDishes } from '../src/collection.js';

const sprint = {forward:1,sideways:0,boost:true};
const dive = {...sprint,dive:true};
test('the collection has unique photos, crops, flags, dish names and attributable sources',()=>{
  const credits = JSON.parse(readFileSync('public/dishes/credits.json'));
  assert.ok(dishes.length >= 100);
  for (const key of ['id','name']) assert.equal(new Set(dishes.map(d=>d[key])).size,dishes.length);
  for (const dish of dishes) {
    assert.ok(existsSync('public/dishes/'+dish.id+'.jpg'));
    assert.ok(existsSync('public/dishes/'+dish.country.toLowerCase()+'.png'));
    const {url,license,author,link} = credits[dish.id];
    assert.ok(url.startsWith('https://commons.wikimedia.org/') && license && author);
    assert.ok(link || license === 'Public domain');
    assert.ok(dish.region && dish.description && [0,1,2].includes(dish.tier));
    assert.ok(dish.frame.every(n=>n>=0 && n<=100) && dish.frame.length%2 === 0);
  }
});
test('tier odds are independent of completion; last unseen dish gets half the tier',()=>{
  const known = new Set(dishes.map(d=>d.id));
  const last = dishes.find(d=>d.tier===2);
  known.delete(last.id);
  function draw(...rolls) {return drawDish(dishes,known,()=>rolls.shift()??0)}
  assert.equal(draw(.049,.49),last);
  assert.notEqual(draw(.049,.50),last);
  assert.equal(draw(.05).tier,1);
  assert.equal(draw(.3).tier,0);
  known.add(last.id);
  assert.equal(draw(.01).tier,2);
});
test('dish directions follow the channel around bends and are hidden once collected',()=>{
  const race = createSourceRace();
  placeDishes(race,dishes,new Set(),()=>.5);
  assert.equal(dishGuide(race),null);
  const item = race.pickups[0];
  race.player.s = item.s - 17;
  for (const lane of [-3,0,3]) {
    race.player.x = riverCenter(race.player.s) + lane;
    const guide = dishGuide(race);
    assert.equal(guide.direction,Math.sign(0-lane));
    assert.equal(guide.distance,17);
  }
  Object.assign(race.player,{s:item.s-1,x:item.x});
  collectNearby(race);
  assert.equal(dishGuide(race),null);
});
test('a reload during awards restores only newly banked and previously owned dishes',()=>{
  const [old,first,second] = dishes;
  const known = new Set([old.id]);
  const race = {phase:'finished',bag:[old, first, first, second]};
  let written;
  assert.deepEqual(bankDishes(race,known,ids=>written=ids),[first,second]);
  assert.deepEqual(loadCollection(dishes,()=>JSON.stringify([...written,'unknown'])),known);
  assert.equal(loadCollection(dishes,()=>'{').size,0);
  assert.equal(loadCollection(dishes,()=>{throw new Error('blocked')}).size,0);
});
test('the dinner keeps the full pickup order, including repeats and already catalogued dishes',()=>{
  const [old,fresh] = dishes;
  const bag = [old, fresh, old, fresh, old];
  const race = {phase:'finished', bag};
  const known = new Set([old.id]);
  const added = bankDishes(race,known,()=>{throw Error('no storage')});
  assert.equal(race.storageError,true);
  assert.deepEqual(added,[fresh]);
  assert.equal(afterAwards(bag,added),'unlocks');
  assert.deepEqual(race.bag,[old,fresh,old,fresh,old]);
  assert.equal(afterAwards(bag,bankDishes(race,known)),'dinner');
});
test('an empty bag skips registration and still goes to the player platter',()=>{
  const race = {phase:'finished',bag:[]};
  const added = bankDishes(race,new Set(),()=>assert.fail('nothing to save'));
  assert.deepEqual(added,[]);
  assert.equal(afterAwards(race.bag,added),'dinner');
  assert.deepEqual(race.bag,[]);
});
test('all five courseside items boost once, registration is unique and only for finishers',()=>{
  const r=createRace();
  const known=new Set();
  placeDishes(r,dishes,known,()=>.2);
  assert.equal(r.pickups.length,5);
  for(const item of r.pickups) {
    const n=r.bag.length;
    Object.assign(r.player,{x:item.x,s:item.s,foodBoost:0});
    collectNearby(r);
    assert.equal(r.player.foodStop,PICKUP_STOP);
    assert.equal(r.player.foodBoost,0);
    r.player.foodStop=0;
    collectNearby(r);
    assert.equal(r.player.foodStop,0);
    assert.equal(r.player.foodBoost,0);
    assert.equal(r.bag.length,n+1);
  }
  const saves=[];
  const save=ids=>saves.push(ids);
  for(const phase of ['racing','spawning','dead']) {
    r.phase=phase;
    assert.deepEqual(bankDishes(r,known,save),[]);
    assert.equal(known.size,0);
  }
  r.phase='finished';
  assert.equal(bankDishes(r,known,save).length,1);
  assert.deepEqual(bankDishes(r,known,save),[]);
  assert.deepEqual(saves,[[r.bag[0].id]]);
  const fresh=createRace();
  placeDishes(fresh,dishes,known);
  assert.equal(fresh.bag.length,0);
});

test('pickup freezes the whole race, then releases one splash and the buffered jump',()=>{
  const race=createRace([],null);
  race.phase='racing';
  placeDishes(race,dishes,new Set());
  const p=race.player, item=race.pickups[0];
  Object.assign(p,{s:item.s-1,x:item.x,speed:7});
  let splashes=0;
  const splash=()=>splashes++;
  const first=advanceRace(race,sprint,1/30,splash);
  assert.equal(race.bag.length,1);
  assert.ok(first.elapsed>0 && first.elapsed<1/30);
  assert.equal(first.elapsed,race.time);
  assert.equal(p.foodBoost,0);
  p.jumpBuffer=.12;
  const positions=race.racers.map(f=>f.s);
  const pause=advanceRace(race,sprint,p.foodStop,splash);
  assert.equal(pause.elapsed,0);
  assert.equal(race.time,first.elapsed);
  assert.deepEqual(race.racers.map(f=>f.s),positions);
  assert.equal(p.jumpBuffer,.12);
  assert.equal(p.foodStop,0);
  assert.equal(p.foodBoost,PICKUP_BOOST);
  assert.equal(splashes,1);
  advanceRace(race,sprint,1/60,splash);
  assert.ok(p.airborne);
  assert.equal(race.bag.length,1);
});

for (const fps of [15, 60, 144]) {
  test('pickup time and distance survive partial frames at '+fps+' fps',()=>{
    const race=createRace([],null);
    race.phase='racing';
    placeDishes(race,dishes,new Set());
    const p=race.player, item=race.pickups[0];
    Object.assign(p,{s:item.s,x:item.x,speed:7.69});
    collectNearby(race);
    let splashes=0;
    for(let i=0;i<fps;i++) advanceRace(race,sprint,1/fps,()=>splashes++);
    assert.ok(Math.abs(race.time-(1-PICKUP_STOP))<1e-8);
    assert.ok(Math.abs(p.s-item.s-7.69*race.time-1.792)<1e-6);
    assert.equal(splashes,1);
    assert.equal(p.foodBoost,0);
    assert.equal(p.foodStop,0);
    assert.equal(race.bag.length,1);
  });
}

for(const fps of [15,60,120]){
  test('three short dive jumps recover about five metres at '+fps+' fps',()=>{
    const p=makePlayer(), other=makePlayer();
    const step=controls=>{advanceFrame(p,controls,1/fps);advanceFrame(other,sprint,1/fps)};
    for(let i=0;i<fps*2;i++)step(sprint);
    for(let k=0;k<3;k++){
      for(let i=0;i<Math.round(.25*fps);i++)step(dive);
      p.jumpBuffer=.12;
      step(dive);
      assert.ok(Math.abs(p.burst-(.5-1/fps))<1e-6);
      while(p.airborne)step(sprint);
      assert.equal(p.burst,0);
    }
    assert.ok(Math.abs(p.s-other.s-5)<.3,p.s-other.s);
  });
}
test('normal jump never boosts; each waterfall defers the full burst until a successful splash',()=>{
  const regular=makePlayer();
  regular.jumpBuffer=.12;
  advanceFrame(regular,sprint,.1);
  assert.equal(regular.burst,0);
  for (const lip of FALLS) for(const speed of [0,5.7]) {
    const p=Object.assign(makePlayer(),{s:lip-4,x:riverCenter(lip),dive:1,speed,jumpBuffer:.12,y:waterLevel(lip-4)-.86});
    for(let i=0;i<1200;i++){
      assert.equal(p.burst,0);
      advanceFrame(p,dive,1/120);
      if(!p.airborne)break;
    }
    assert.equal(p.s>=lip,!!speed);
    assert.ok(speed ? p.burst>.49 : p.burst===0);
  }
});
test('all remaining opponents settle behind a winner, with no fabricated times for DNFs',()=>{
  const r=createSourceRace();
  r.opponents[0].dead=true;
  r.opponents[1].dead=true;
  r.opponents[2].dead=true;
  r.player.s=FINISH-10;
  for(let i=0;i<200&&r.phase!=='finished';i++)advanceRace(r,sprint,.1);
  const time=r.time;
  const rows=finishStandings(r);
  assert.equal(rows[0],r.player);
  assert.ok(rows[1].finishTime>time);
  assert.ok(rows.slice(2).every(f=>f.dead&&f.finishTime==null));
  assert.equal(positionInRace(r),1);
  assert.equal(r.time,time);
  assert.deepEqual(finishStandings(r),rows);
});
