// Offline asset build. Keep the original vertex buffers, UVs and skeleton inputs intact.
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const sources = [
  ['salmon', 'salmon fish 3d model', 1024],
  ['silver', 'salmon fish 3d model (1)', 1024],
  ['fillet', 'salmon fillet 3d model', 1024],
  ['bear', '実写のヒグマ3dモデル', 512],
  ['eagle', 'bald eagle 3d model', 512],
  ['raven', 'black raven 3d model', 512],
];

function chunk(type, bytes, pad) {
  const buffer = Buffer.alloc(8 + Math.ceil(bytes.length / 4) * 4, pad);
  buffer.writeUInt32LE(buffer.length - 8);
  buffer.write(type, 4, 4, 'ascii');
  bytes.copy(buffer, 8);
  return buffer;
}

function repack(input, size) {
  const end = 20 + input.readUInt32LE(12);
  const json = JSON.parse(input.subarray(20, end));
  const bin = input.subarray(end + 8);
  const [image] = json.images;
  const view = json.bufferViews[image.bufferView];
  if (json.images.length !== 1 || json.buffers.length !== 1 ||
      json.materials.some(m => (m.alphaMode ?? 'OPAQUE') !== 'OPAQUE') ||
      (view.byteOffset ?? 0) !== 0) throw new Error('Expected one opaque texture at offset zero');

  const { stdout, stderr, status, error } = spawnSync('magick', [
    '-', '-resize', size + 'x' + size, '-colorspace', 'sRGB', '-strip', '-quality', '75', 'jpeg:-',
  ], { input: bin.subarray(0, view.byteLength), windowsHide: true, maxBuffer: 8_000_000 });
  if (error || status !== 0) throw error ?? new Error(stderr.toString());

  const oldEnd = Math.ceil(view.byteLength / 4) * 4;
  const newEnd = Math.ceil(stdout.length / 4) * 4;
  for (const other of json.bufferViews) {
    if (other === view) continue;
    if (!(other.byteOffset >= oldEnd)) throw new Error('Overlapping buffer views');
    other.byteOffset += newEnd - oldEnd;
  }
  image.mimeType = 'image/jpeg';
  view.byteLength = stdout.length;
  json.buffers[0].byteLength += newEnd - oldEnd;
  const data = Buffer.concat([stdout, Buffer.alloc(newEnd - stdout.length), bin.subarray(oldEnd)]);
  const out = Buffer.concat([input.subarray(0, 12), chunk('JSON', Buffer.from(JSON.stringify(json)), 32),
    chunk('BIN\0', data, 0)]);
  out.writeUInt32LE(out.length, 8);
  return out;
}

mkdirSync('models/mobile', { recursive: true });
for (const [key, file, width] of sources) {
  const output = repack(readFileSync('models/' + file + '.glb'), width);
  writeFileSync('models/mobile/lite-' + key + '.glb', output);
  console.log(key, output.length);
}
