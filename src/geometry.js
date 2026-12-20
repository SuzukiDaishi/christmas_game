import * as THREE from 'three';

export function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value ^= value + Math.imul(value ^ (value >>> 7), 61 | value);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function canvasTexture(width, height, paint, options = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext('2d'), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  if (options.color !== false) texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

// Each row runs across the river or bank. The attributes all use world-scale UVs.
export function ribbon(rowCount, columns, vertex, reverse = false) {
  const points = [];
  const uv = [];
  const colors = [];
  const indices = [];
  for (let row = 0; row <= rowCount; row += 1) {
    for (let col = 0; col < columns; col += 1) {
      const { x, y, z, u = x, v = -z, color } = vertex(row / rowCount, col);
      points.push(x, y, z);
      uv.push(u, v);
      if (color) colors.push(color.r, color.g, color.b);
      if (row === rowCount || col === columns - 1) continue;
      const a = row * columns + col;
      const b = a + 1;
      const c = a + columns;
      const d = c + 1;
      if (reverse) indices.push(a, c, b, b, c, d);
      else indices.push(a, b, c, b, d, c);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  if (colors.length) geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const matrix = new THREE.Matrix4();
const rotation = new THREE.Euler();
const quaternion = new THREE.Quaternion();
const position = new THREE.Vector3();
const scale = new THREE.Vector3();

export function batch(parent, geometry, material, specs, { cast = false, receive = false } = {}) {
  const mesh = new THREE.InstancedMesh(geometry, material, specs.length);
  for (const [index, spec] of specs.entries()) {
    position.fromArray(spec.at);
    scale.fromArray(spec.size);
    if (spec.quaternion) quaternion.copy(spec.quaternion);
    else quaternion.setFromEuler(rotation.fromArray(spec.rotation ?? [0, 0, 0]));
    matrix.compose(position, quaternion, scale);
    mesh.setMatrixAt(index, matrix);
    if (spec.color) mesh.setColorAt(index, spec.color);
  }
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  parent.add(mesh);
  return mesh;
}

export function beam(from, to, thickness, depth = thickness) {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const delta = b.clone().sub(a);
  return {
    at: a.lerp(b, 0.5).toArray(),
    size: [thickness, delta.length(), depth],
    quaternion: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize()),
  };
}

export function irregularGeometry(radius, detail, amount) {
  const shape = new THREE.IcosahedronGeometry(radius, detail);
  const points = shape.attributes.position;
  for (let index = 0; index < points.count; index += 1) {
    const x = points.getX(index);
    const y = points.getY(index);
    const z = points.getZ(index);
    const wave = Math.sin(12.83 * x + 4.61 * y - 7.1 * z) * Math.cos(4.5 * x - 9.9 * y + 17.1 * z);
    const k = 1 + amount * wave;
    points.setXYZ(index, x * k, y * k, z * k);
  }
  shape.computeVertexNormals();
  // Blend creases on wet stones without welding the UV seams.
  const normal = shape.attributes.normal;
  const n = new THREE.Vector3();
  const radial = new THREE.Vector3();
  for (let index = 0; index < points.count; index++) {
    radial.fromBufferAttribute(points, index).normalize();
    n.fromBufferAttribute(normal, index).lerp(radial, 0.65).normalize();
    normal.setXYZ(index, n.x, n.y, n.z);
  }
  return shape;
}
