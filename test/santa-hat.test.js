import test from 'node:test';
import assert from 'node:assert/strict';
import { BoxGeometry, Group, Mesh, Vector3 } from 'three';
import { createSpine } from '../src/body-motion.js';
import { finishStandings } from '../src/race.js';
import { createSantaHat, fitHat, hatPreference } from '../src/santa-hat.js';

function browserSave() {
  const data = new Map();
  return () => ({getItem:key => data.get(key), setItem:(key,value) => data.set(key,value)});
}

test('only a player who finishes first earns the switch, initially off', () => {
  const storage = browserSave();
  const pref = hatPreference('autumn', storage);
  const player = {}, cpu = {finishTime:80};
  const race = {phase:'finished', opponents:[cpu], racers:[cpu,player]};
  pref.toggle();
  assert.equal(pref.enabled, false);
  assert.equal(pref.award(player, [player]), false);
  for (const time of [90, 80]) {
    player.finishTime = time;
    assert.equal(pref.award(player, finishStandings(race)), false);
  }
  assert.equal(pref.unlocked, false);
  player.finishTime = 79;
  assert.equal(pref.award(player, finishStandings(race)), true);
  const next = hatPreference('autumn', storage);
  assert.ok(next.unlocked && !next.enabled);
});

test('each salmon keeps its own setting after reload and subsequent wins', () => {
  const storage = browserSave();
  const player = {finishTime:84};
  for (const kind of ['autumn','silver','fillet']) {
    const pref = hatPreference(kind,storage);
    assert.equal(pref.unlocked,false);
    pref.award(player,[player]);
    pref.toggle();
    assert.equal(pref.award(player,[player]),false);
    assert.equal(hatPreference(kind,storage).enabled,true);
  }
  hatPreference('silver',storage).toggle();
  assert.equal(hatPreference('silver',storage).enabled,false);
  assert.equal(hatPreference('silver',storage).unlocked,true);
  assert.equal(hatPreference('autumn',storage).enabled,true);
  assert.equal(hatPreference('fillet',storage).enabled,true);
});

test('invalid or disabled storage cannot unlock a hat and does not prevent a session win', () => {
  for (const storage of [() => {throw Error('blocked')}, () => ({getItem:()=>'broken'})]) {
    const pref = hatPreference('silver',storage);
    assert.equal(pref.unlocked,false);
    const player = {finishTime:88};
    pref.award(player,[player]);
    pref.toggle();
    assert.equal(pref.enabled,true);
  }
});

test('the hat follows the same head position as the swimming shader through a jump', () => {
  const hat = createSantaHat();
  for (const kind of ['autumn','silver','fillet']) {
    const fish = new Group();
    fish.userData.fillet = kind === 'fillet';
    fish.add(new Mesh(new BoxGeometry(.4,.45,2)));
    const spine = createSpine(fish);
    const shader = {uniforms:{}, vertexShader:''};
    spine.bind(shader);
    const head = spine.headMount();
    head.add(hat);
    fitHat(hat, kind, true);
    for (const t of [.1,.25,.5]) {
      spine.bend(t*6,.12,t,true,{turn:.4,arch:.25,roll:.7});
      const center = shader.uniforms.spineCenter.value[4];
      assert.ok(head.getWorldPosition(new Vector3()).distanceTo(center) < 1e-6);
      assert.ok(hat.getWorldPosition(new Vector3()).distanceTo(center) > .08);
    }
    fitHat(hat,kind,false);
    assert.ok(fish.clone().getObjectByName('santa-hat'));
    hat.removeFromParent();
    assert.equal(fish.getObjectByName('santa-hat'), undefined);
  }
});
