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
  // These batches are authored in one go. Don't scan the instance matrices
  // for the first time on the frame a new reach comes into view.
  mesh.computeBoundingSphere();
  mesh.matrixAutoUpdate = false;
  parent.add(mesh);
  return mesh;
}

// Partition *after* placement so the random stream, transforms and colours
// stay identical. Each pass can now cull its own set of river sections.
export function riverBatches(parent, geometry, material, specs, options) {
  const cells = new Map();
  for (const spec of specs) {
    const cell = Math.floor(-spec.at[2] / 64);
    if (!cells.has(cell)) cells.set(cell, []);
    cells.get(cell).push(spec);
  }
  // On long vistas, drawing each cell separately costs more CPU time.
  // Pack four adjacent cells upstream-first so a pass can drop the unseen
  // downstream suffix with one instance count, without copying matrices.
  const keys = [...cells.keys()].sort((a, b) => b - a);
  const width = keys.length > 4 ? 4 : 1;
  if (!geometry.boundingBox) geometry.computeBoundingBox();
  const box = new THREE.Box3();
  for (let n = 0; n < keys.length; n += width) {
    const groups = keys.slice(n, n + width).map(key => cells.get(key));
    const mesh = batch(parent, geometry, material, groups.flat(), options);
    if (groups.length === 1) continue;
    const total = mesh.count;
    let end = 0;
    const bounds = groups.map(group => {
      const cellBox = new THREE.Box3();
      for (let i = 0; i < group.length; i++) {
        mesh.getMatrixAt(end++, matrix);
        cellBox.union(box.copy(geometry.boundingBox).applyMatrix4(matrix));
      }
      return { box: cellBox.expandByScalar(1), end };
    });
    function trim(camera) {
      if (!mesh.frustumCulled) return;
      localFrustum(camera, mesh);
      mesh.count = 0;
      for (let i = bounds.length - 1; i >= 0; i--) {
        if (!frustum.intersectsBox(bounds[i].box)) continue;
        mesh.count = bounds[i].end;
        break;
      }
    }
    mesh.onBeforeRender = (renderer, scene, camera) => trim(camera);
    mesh.onBeforeShadow = (renderer, object, camera, shadowCamera) => trim(shadowCamera);
    mesh.onAfterRender = mesh.onAfterShadow = () => {
      if (mesh.frustumCulled) mesh.count = total;
    };
  }
}

// Scenery is fixed in world space. Visibility, shader clocks and texture
// offsets can still change without recomposing every child's transform.
export function freezeScenery(root) {
  root.updateWorldMatrix(true, true);
  root.traverse(object => {
    object.matrixAutoUpdate = false;
    object.matrixWorldAutoUpdate = false;
  });
}

// A ribbon and a PlaneGeometry both index consecutive pairs of rows.
// Keep a single buffer, UVs and normals, including the boundary vertices.
const rowBounds = new WeakMap();
const frustum = new THREE.Frustum();
const projection = new THREE.Matrix4();
function localFrustum(camera, object) {
  projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(object.matrixWorld);
  frustum.setFromProjectionMatrix(projection);
}

export function indexRiverRows(geometry, columns, step, padding = 0) {
  const positions = geometry.attributes.position;
  const rows = positions.count / columns - 1;
  const stride = (columns - 1) * 6;
  const sections = [];
  const vertex = new THREE.Vector3();
  for (let first = 0; first < rows; first += step) {
    const last = Math.min(rows, first + step);
    const box = new THREE.Box3();
    for (let i = first * columns; i < (last + 1) * columns; i++)
      box.expandByPoint(vertex.fromBufferAttribute(positions, i));
    sections.push({ box: box.expandByScalar(padding), start: first * stride, end: last * stride });
  }
  rowBounds.set(geometry, sections);
  return geometry;
}

export function drawRiverRows(renderer, scene, camera, geometry) {
  // Use the actual pass camera (including the oblique reflection), in local
  // coordinates. Keep every row between the first and last intersecting boxes.
  localFrustum(camera, this);
  let first = geometry.index.count, last = 0;
  for (const section of rowBounds.get(geometry)) {
    if (!frustum.intersectsBox(section.box)) continue;
    first = Math.min(first, section.start);
    last = section.end;
  }
  geometry.setDrawRange(first, Math.max(0, last - first));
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
