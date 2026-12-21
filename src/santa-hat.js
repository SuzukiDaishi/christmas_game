import {
  BufferGeometry, CatmullRomCurve3, Float32BufferAttribute, Group, LatheGeometry,
  Mesh, MeshStandardMaterial, SphereGeometry, Vector2, Vector3,
} from 'three';

// A missing record is locked. Winning and equipping are separate actions.
export function hatPreference(kind, storage = () => localStorage) {
  const key = 'ishikari.santaHat.v1.' + kind;
  let state;
  try { state = storage().getItem(key); } catch { /* Session only. */ }
  function save(value) {
    state = value;
    try { storage().setItem(key, value); } catch { /* Still usable until reload. */ }
  }
  return {
    get unlocked() { return state === 'on' || state === 'off'; },
    get enabled() { return state === 'on'; },
    award(player, standings) {
      if (this.unlocked || player.finishTime == null || standings[0] !== player) return false;
      save('off');
      return true;
    },
    toggle() {
      if (this.unlocked) save(this.enabled ? 'off' : 'on');
    },
  };
}

// Sweep the narrowing red cap back over the head and curl the tip down.
// Measurements are fractions of the length of a salmon.
function capGeometry() {
  const curve = new CatmullRomCurve3([
    new Vector3(0,.01,0), new Vector3(0,.077,.018), new Vector3(.003,.133,.068),
    new Vector3(.008,.139,.124), new Vector3(.014,.082,.165),
  ]);
  const rows = 24, sides = 32;
  const vertices = [], triangles = [];
  const up = new Vector3(), side = new Vector3(), point = new Vector3();
  for (let i = 0; i <= rows; i++) {
    const t = i / rows;
    const center = curve.getPoint(t);
    const axis = curve.getTangent(t);
    up.crossVectors(side.set(1,0,0), axis).normalize();
    side.crossVectors(axis, up);
    for (let j = 0; j < sides; j++) {
      const angle = 2 * Math.PI * j / sides;
      const fold = .045 * Math.cos(7 * angle + t * 3) + .025 * Math.sin(4 * angle - t * 4);
      const radius = (.082 * (1 - t) ** 1.4 + .008) * (1 + fold);
      point.copy(center).addScaledVector(side, radius * Math.cos(angle))
        .addScaledVector(up, radius * Math.sin(angle));
      vertices.push(point.x, point.y, point.z);
      if (!i) continue;
      const a = (i - 1) * sides + j, b = (i - 1) * sides + (j + 1) % sides;
      triangles.push(a, a + sides, b, b, a + sides, b + sides);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  geometry.setIndex(triangles);
  geometry.computeVertexNormals();
  return geometry;
}

export function createSantaHat() {
  const hat = new Group();
  hat.name = 'santa-hat';
  const velvet = new MeshStandardMaterial({color:0xd50923, roughness:.93});
  const fur = new MeshStandardMaterial({color:0xfff9ef, roughness:1});
  const profile = [[0,-.015],[.077,-.015],[.092,-.012],[.098,-.004],
    [.098,.015],[.093,.024],[.084,.027],[.065,.021],[0,.018]];
  const cuff = new LatheGeometry(profile.map(([r,y]) => new Vector2(r,y)), 36);
  const pom = new Mesh(new SphereGeometry(.034, 18, 14), fur);
  pom.position.set(.014,.082,.165);
  hat.add(new Mesh(capGeometry(), velvet), new Mesh(cuff, fur), pom);
  return hat;
}

export function fitHat(hat, kind, racing) {
  // The fillet rolls onto its side for selection, awards and dinner.
  if (kind === 'fillet') {
    if (racing) {
      hat.position.set(-.025,.164,0);
      hat.rotation.set(0,0,0);
    } else {
      hat.position.set(.105,-.03,0);
      hat.rotation.set(0,0,-1.78);
    }
  } else {
    hat.position.set(0,kind === 'silver' ? .082 : .052,0);
    hat.rotation.set(-.23,0,0);
  }
}
