import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const webp = name => readFileSync(new URL('../src/' + name + '.webp', import.meta.url));

for (const [view, width, height, budget] of [
  ['wide', 1280, 720, 5_000_000],
  ['tall', 720, 1280, 3_000_000],
]) {
  test(view + ' lobby film loops every 4.8 seconds and matches its poster', () => {
    const film = webp('asahibashi-' + view);
    assert.ok(film.length <= budget);
    assert.equal(film.toString('ascii', 8, 16), 'WEBPVP8X');
    assert.equal(film.readUIntLE(24, 3) + 1, width);
    assert.equal(film.readUIntLE(27, 3) + 1, height);
    // The WebP RIFF container pads odd-sized chunks with one byte.
    let repeat, frames = 0;
    for (let offset = 12; offset < film.length;) {
      const id = film.toString('ascii', offset, offset + 4);
      const size = film.readUInt32LE(offset + 4);
      const data = offset + 8;
      if (id === 'ANIM') repeat = film.readUInt16LE(data + 4);
      if (id === 'ANMF') {
        assert.equal(film.readUIntLE(data + 12, 3), 60);
        frames++;
      }
      offset = data + size + (size % 2);
    }
    assert.equal(repeat, 0);
    assert.equal(frames, 80);
    const poster = webp('ishikari-still-' + view);
    assert.equal(poster.toString('ascii', 8, 16), 'WEBPVP8 ');
    assert.equal(poster.readUInt16LE(26), width);
    assert.equal(poster.readUInt16LE(28), height);
  });
}
