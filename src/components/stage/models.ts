// Stand-in 3D objects, one per project. Swap for real designs when they exist.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export type Model = "lens" | "beads" | "pocket" | "hourglass" | "eye" | "funnel" | "people" | "knot" | "plane";

// Seeded, so the textures look the same on every visit.
let seed = 7;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function texture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext("2d")!);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export const paint = (color: string, extra: THREE.MeshPhysicalMaterialParameters = {}) =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12, ...extra });
const clear = (color: string, opacity: number) => paint(color, { transparent: true, opacity, roughness: 0.12, depthWrite: false });

function add(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}
export const box = (p: THREE.Object3D, w: number, h: number, d: number, r: number, m: THREE.Material, x = 0, y = 0, z = 0) =>
  add(p, new RoundedBoxGeometry(w, h, d, 6, r), m, x, y, z);
const disc = (p: THREE.Object3D, r: number, d: number, m: THREE.Material, x: number, y: number, z: number) => {
  const mesh = add(p, new THREE.CylinderGeometry(r, r, d, 48), m, x, y, z);
  mesh.rotation.x = Math.PI / 2;
  return mesh;
};

// 33 beads with a marker after every 11th, a long leader bead and a tassel.
function beads() {
  const g = new THREE.Group();
  const amber = paint("#35e0d0", { roughness: 0.08, emissive: "#04424a" });
  const silver = paint("#e9ecef", { metalness: 1, roughness: 0.25 });
  const thread = paint("#dbe8f5", { roughness: 0.8, clearcoat: 0 });
  const R = 2.3;
  const slots = 37; // 33 beads, 2 markers, and room for the leader at the bottom
  const at = (i: number) => -Math.PI / 2 + (i / slots) * Math.PI * 2;
  add(g, new THREE.TorusGeometry(R, 0.025, 8, 160), thread);
  let bead = 0;
  for (let i = 1; i < slots && bead < 33; i++) {
    const [x, y] = [Math.cos(at(i)) * R, Math.sin(at(i)) * R];
    if (i === 12 || i === 24) disc(g, 0.2, 0.09, silver, x, y, 0).rotation.set(0, 0, at(i));
    else {
      add(g, new THREE.SphereGeometry(0.2, 40, 28), amber, x, y, 0);
      bead++;
    }
  }
  add(g, new THREE.CapsuleGeometry(0.19, 0.55, 12, 32), amber, 0, -R - 0.25, 0);
  add(g, new THREE.SphereGeometry(0.16, 32, 20), silver, 0, -R - 0.85, 0);
  for (let i = 0; i < 46; i++) {
    const a = random() * Math.PI * 2;
    const s = Math.sqrt(random()) * 0.3;
    const from = new THREE.Vector3(0, -R - 0.95, 0);
    const to = new THREE.Vector3(Math.cos(a) * s, -R - 2.1 - random() * 0.15, Math.sin(a) * s);
    const curve = new THREE.QuadraticBezierCurve3(from, new THREE.Vector3(to.x * 0.4, -R - 1.35, to.z * 0.4), to);
    add(g, new THREE.TubeGeometry(curve, 12, 0.018, 6), thread);
  }
  g.rotation.set(-0.5, 0.35, 0.12);
  return g;
}

// A magnifying glass over a stack of search results, looking for first place.
function lens() {
  const g = new THREE.Group();
  const metal = paint("#eef0f6", { metalness: 1, roughness: 0.14 });
  const brass = paint("#9fb4d8", { metalness: 1, roughness: 0.22 });
  const grip = paint("#140c33", { roughness: 0.35 });
  const result = (place: number) =>
    paint("#ffffff", {
      roughness: 0.45,
      clearcoat: 0.4,
      map: texture(900, 220, (c) => {
        const top = place === 1;
        c.fillStyle = top ? "#8ee9ff" : "#f7f5ff";
        c.fillRect(0, 0, 900, 220);
        c.fillStyle = "#1b1040";
        c.font = "900 120px sans-serif";
        c.fillText(String(place), 48, 154);
        c.fillRect(180, 58, 420 - place * 30, 34);
        c.fillStyle = top ? "#0d4a58" : "#a9a3c4";
        c.fillRect(180, 120, 640, 18);
        c.fillRect(180, 156, 520, 18);
      }),
    });
  [1, 2, 3, 4].forEach((place, i) => {
    const sheet = box(g, 4.3, 1.05, 0.14, 0.07, result(place), -0.45 + i * 0.16, 1.7 - i * 1.22, -0.7 - i * 0.22);
    sheet.rotation.z = (i % 2 ? -1 : 1) * 0.025;
  });

  const glass = new THREE.Group();
  add(glass, new THREE.TorusGeometry(1.5, 0.17, 32, 140), metal);
  add(glass, new THREE.TorusGeometry(1.33, 0.05, 16, 140), brass, 0, 0, 0.08);
  disc(glass, 1.4, 0.1, clear("#dbe6ff", 0.16), 0, 0, 0).renderOrder = 2;
  // Ferrule, neck and handle along one line, down and to the right.
  const along = (mesh: THREE.Mesh, distance: number) => {
    mesh.position.set(distance * Math.SQRT1_2, -distance * Math.SQRT1_2, 0);
    mesh.rotation.z = Math.PI / 4;
  };
  along(add(glass, new THREE.CylinderGeometry(0.22, 0.22, 0.36, 40), brass), 1.82);
  along(add(glass, new THREE.CylinderGeometry(0.15, 0.15, 0.3, 32), metal), 2.12);
  along(add(glass, new THREE.CapsuleGeometry(0.27, 1.45, 12, 40), grip), 3.2);
  for (const d of [2.45, 2.62]) along(add(glass, new THREE.CylinderGeometry(0.285, 0.285, 0.07, 40), brass), d);
  glass.position.set(0.55, 0.35, 0.65);
  g.add(glass);
  g.rotation.set(-0.1, -0.38, 0.04);
  return g;
}

// Woven denim, drawn once and tiled.
function denim() {
  const t = texture(512, 512, (c) => {
    c.fillStyle = "#21417f";
    c.fillRect(0, 0, 512, 512);
    c.lineWidth = 3;
    for (let x = -512; x < 512; x += 8) {
      c.strokeStyle = random() > 0.5 ? "#2e559c" : "#35609f";
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x + 512, 512);
      c.stroke();
    }
    for (let i = 0; i < 9000; i++) {
      c.fillStyle = random() > 0.5 ? "rgba(255,255,255,.14)" : "rgba(5,15,40,.25)";
      c.fillRect(random() * 512, random() * 512, 2, 2 + random() * 6);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(0.33, 0.33); // an extruded shape maps one texture per unit
  return t;
}

// Saved pages tucked into a jeans pocket.
function pocket() {
  const g = new THREE.Group();
  const page = (tone: string) =>
    paint("#ffffff", {
      roughness: 0.7,
      clearcoat: 0.1,
      map: texture(512, 700, (c) => {
        c.fillStyle = "#f7f9fd";
        c.fillRect(0, 0, 512, 700);
        c.fillStyle = "#dde3ee";
        c.fillRect(0, 0, 512, 70);
        c.fillStyle = "#f7f9fd";
        c.fillRect(110, 18, 290, 36);
        c.fillStyle = tone;
        c.fillRect(40, 100, 432, 180);
        c.fillStyle = "#141b30";
        c.fillRect(40, 312, 380, 34);
        c.fillRect(40, 360, 270, 34);
        c.fillStyle = "#8b93a8";
        for (let y = 428; y < 670; y += 30) c.fillRect(40, y, 270 + random() * 160, 11);
      }),
    });
  [
    ["#7c6cff", -0.8, 0.85, -0.09, 0.22],
    ["#14c38e", 0.8, 1.05, -0.05, -0.17],
    ["#2bb8ff", 0, 1.4, -0.01, 0.03],
  ].forEach(([tone, x, y, z, turn]) => {
    box(g, 2.3, 3.2, 0.05, 0.02, page(tone as string), x as number, y as number, z as number).rotation.z = turn as number;
  });

  const outline = new THREE.Shape()
    .moveTo(-2, 0.6)
    .quadraticCurveTo(0, 0.35, 2, 0.6)
    .lineTo(1.9, -1.6)
    .lineTo(0, -2.75)
    .lineTo(-1.9, -1.6)
    .closePath();
  const cloth = denim();
  const fabric = new THREE.MeshStandardMaterial({ map: cloth, bumpMap: cloth, bumpScale: 1.5, roughness: 0.92, envMapIntensity: 0.55 });
  const panel = new THREE.ExtrudeGeometry(outline, { depth: 0.06, curveSegments: 32, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 });
  add(g, panel, fabric, 0, 0, 0.05); // front
  add(g, panel, fabric, 0, 0, -0.22); // back: the pages sit between the two
  // The sides and bottom that join them. Open at the top, where the pages go in.
  const gusset = new THREE.Shape(
    [[2, 0.6], [1.9, -1.6], [0, -2.75], [-1.9, -1.6], [-2, 0.6], [-1.8, 0.6], [-1.72, -1.5], [0, -2.54], [1.72, -1.5], [1.8, 0.6]].map(([x, y]) => new THREE.Vector2(x, y)),
  );
  add(g, new THREE.ExtrudeGeometry(gusset, { depth: 0.17, bevelSize: 0.03, bevelThickness: 0.02, bevelSegments: 2 }), fabric, 0, 0, -0.14);

  // Two rows of orange topstitching that follow the edge, and a rivet in each top corner.
  const thread = paint("#cfe0ff", { roughness: 0.6, clearcoat: 0 });
  // Front, back, and the side seam (which skips the open top).
  for (const [inset, z] of [[0.91, 0.16], [0.83, 0.16], [0.91, -0.27], [1.025, -0.055]]) {
    const points = outline.getSpacedPoints(120).map((p) => new THREE.Vector3(p.x * inset, (p.y + 0.8) * inset - 0.8, z));
    points.forEach((from, i) => {
      const to = points[(i + 1) % points.length];
      if (inset > 1 && Math.max(from.y, to.y) > 0.4) return;
      const dash = add(g, new THREE.CapsuleGeometry(0.022, from.distanceTo(to) * 0.55, 4, 8), thread);
      dash.position.lerpVectors(from, to, 0.5);
      dash.rotation.z = Math.atan2(to.y - from.y, to.x - from.x) - Math.PI / 2;
    });
  }
  const copper = paint("#c8d4e8", { metalness: 1, roughness: 0.3 });
  for (const x of [-1.66, 1.66]) disc(g, 0.13, 0.08, copper, x, 0.3, 0.15);
  g.rotation.set(-0.16, -0.36, 0.07);
  return g;
}

// An hourglass, most of the hours already spent.
function hourglass() {
  const g = new THREE.Group();
  const brass = paint("#e9ecef", { metalness: 1, roughness: 0.2 });
  const sand = paint("#8ff5c4", { roughness: 0.7, clearcoat: 0.1 });
  const lathe = (points: number[][]) => new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), 64);
  add(g, lathe([[1.3, -2.4], [1.45, -1.7], [1.05, -0.9], [0.16, -0.12], [0.16, 0.12], [1.05, 0.9], [1.45, 1.7], [1.3, 2.4]]), clear("#e8fff5", 0.22)).renderOrder = 2;
  add(g, lathe([[0, -2.38], [1.26, -2.38], [1.36, -1.75], [0.95, -1.45], [0, -0.85]]), sand);
  add(g, lathe([[0, 0.14], [0.14, 0.16], [0.82, 0.74], [0, 0.6]]), sand);
  add(g, new THREE.CylinderGeometry(0.035, 0.035, 0.95, 12), sand, 0, -0.38, 0);
  for (const y of [-2.62, 2.62]) add(g, new THREE.CylinderGeometry(1.85, 1.85, 0.36, 64), brass, 0, y, 0);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5;
    add(g, new THREE.CylinderGeometry(0.1, 0.1, 5, 24), brass, Math.cos(a) * 1.65, 0, Math.sin(a) * 1.65);
  }
  g.rotation.set(0.12, 0.2, -0.2);
  return g;
}

// One large eye, struggling to stay on task.
function eye() {
  const g = new THREE.Group();
  const lid = paint("#d9a6f2", { roughness: 0.35 });
  add(g, new THREE.SphereGeometry(2.2, 64, 48), paint("#ffffff", { roughness: 0.15 }));
  const cap = (angle: number, radius: number, m: THREE.Material) => {
    const mesh = add(g, new THREE.SphereGeometry(radius, 64, 24, 0, Math.PI * 2, 0, angle), m);
    mesh.rotation.x = Math.PI / 2; // face the front
    return mesh;
  };
  cap(0.52, 2.22, paint("#35e0d0", { roughness: 0.1 }));
  cap(0.25, 2.24, paint("#0a0620", { roughness: 0.05 }));
  add(g, new THREE.SphereGeometry(0.17, 24, 16), paint("#ffffff", { emissive: "#ffffff" }), 0.34, 0.34, 2.22);
  // Heavy lid on top, lighter one below.
  add(g, new THREE.SphereGeometry(2.34, 64, 32, 0, Math.PI * 2, 0, 1.25), lid).rotation.x = 0.12;
  add(g, new THREE.SphereGeometry(2.34, 64, 32, 0, Math.PI * 2, Math.PI - 0.95, 0.95), lid).rotation.x = -0.12;
  g.rotation.set(0.05, -0.3, -0.08);
  return g;
}

// Whole pages go in the top; one short line comes out.
function funnel() {
  const g = new THREE.Group();
  const metal = paint("#dfe3ea", { metalness: 1, roughness: 0.28, side: THREE.DoubleSide });
  const paper = paint("#ffffff", { roughness: 0.7, clearcoat: 0.1 });
  const ink = paint("#525a6e", { roughness: 0.6 });
  const points = [[0.28, -1.9], [0.28, -0.9], [2.1, 0.9], [2.2, 1.05]].map(([x, y]) => new THREE.Vector2(x, y));
  add(g, new THREE.LatheGeometry(points, 64), metal);
  const sheet = (x: number, y: number, turn: number, w: number, h: number, lines: number) => {
    const page = new THREE.Group();
    box(page, w, h, 0.07, 0.03, paper);
    for (let i = 0; i < lines; i++) box(page, w * (i % 3 === 2 ? 0.5 : 0.74), 0.09, 0.03, 0.01, ink, 0, h / 2 - 0.3 - i * 0.27, 0.05);
    page.position.set(x, y, 0);
    page.rotation.z = turn;
    g.add(page);
  };
  sheet(-0.9, 1.7, 0.45, 1.5, 2, 6);
  sheet(0.95, 1.95, -0.35, 1.5, 2, 6);
  sheet(0.05, 2.55, 0.08, 1.5, 2, 6);
  sheet(0.1, -2.75, -0.18, 1.4, 0.55, 1);
  g.rotation.set(0.22, -0.3, 0.05);
  return g;
}

// Something half built: three blocks down, the next on its way.

// The people it is for: three of them, the middle one stepping forward.
function people() {
  const g = new THREE.Group();
  const eyes = paint("#0a0620", { roughness: 0.1 });
  ([
    ["#35e0d0", -1.75, -0.2, -0.6, 0.9, 0.14],
    ["#b9a4ff", 1.75, -0.35, -0.6, 0.82, -0.14],
    ["#f5f8ff", 0, 0, 0.5, 1.1, 0],
  ] as const).forEach(([tone, x, y, z, size, lean]) => {
    const person = new THREE.Group();
    const m = paint(tone, { roughness: 0.22 });
    add(person, new THREE.CapsuleGeometry(0.85, 1, 16, 48), m, 0, -0.9, 0);
    add(person, new THREE.SphereGeometry(0.72, 48, 32), m, 0, 1.25, 0);
    for (const side of [-0.24, 0.24]) add(person, new THREE.SphereGeometry(0.09, 16, 12), eyes, side, 1.34, 0.67);
    person.position.set(x, y, z);
    person.scale.setScalar(size);
    person.rotation.z = lean;
    g.add(person);
  });
  g.rotation.set(0.08, -0.25, 0);
  return g;
}

// Stuck: one thick cord, thoroughly tied up, with both ends hanging out.
function knot() {
  const g = new THREE.Group();
  const cord = paint("#35e0d0", { roughness: 0.18 });
  add(g, new THREE.TorusKnotGeometry(1.55, 0.36, 320, 32, 3, 5), cord);
  const cap = paint("#f5f8ff", { roughness: 0.2 });
  for (const side of [-1, 1]) {
    const curve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 1.6, -0.3 * side, 0),
      new THREE.Vector3(side * 3, -0.6 * side, 0.4),
      new THREE.Vector3(side * 2.4, -2 * side, 0.6),
      new THREE.Vector3(side * 3.3, -2.2 * side, 0.3),
    );
    add(g, new THREE.TubeGeometry(curve, 48, 0.3, 24), cord);
    add(g, new THREE.SphereGeometry(0.38, 32, 24), cap, side * 3.3, -2.2 * side, 0.3);
  }
  g.rotation.set(-0.35, 0.3, 0.2);
  return g;
}

// A paper plane leaving, with a dotted trail behind it.
function plane() {
  const g = new THREE.Group();
  const nose = [3, 0.4, 0];
  const left = [-2, 0.75, 2.4];
  const right = [-2, 0.75, -2.4];
  const spine = [-1.6, 0.35, 0];
  const keel = [-1.7, -1.1, 0];
  const panel = (points: number[][], tone: string) => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(points.flat(), 3));
    geometry.computeVertexNormals();
    add(g, geometry, paint(tone, { roughness: 0.55, clearcoat: 0.2, side: THREE.DoubleSide, flatShading: true }));
  };
  panel([nose, left, spine], "#f5f8ff");
  panel([nose, spine, right], "#dbe4ff");
  panel([nose, spine, keel], "#a9b8f5");
  const dot = paint("#35e0d0", { roughness: 0.2 });
  const trail = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-2.4, 0, 0), new THREE.Vector3(-3.6, -1.9, 0), new THREE.Vector3(-1.2, -2.1, 0));
  trail.getPoints(7).forEach((p, i) => add(g, new THREE.SphereGeometry(0.16 - i * 0.012, 20, 14), dot, p.x, p.y, p.z));
  g.rotation.set(0.85, -0.55, 0.35);
  return g;
}

const BUILD = { beads, lens, pocket, hourglass, eye, funnel, people, knot, plane };

/** The object, centred and scaled to a height of 6 units. */
export function buildModel(model: Model) {
  seed = 7;
  const object = BUILD[model]();
  const holder = new THREE.Group();
  holder.add(object);
  holder.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(object);
  // The pocket and funnel are solid, so they are drawn smaller to leave the name readable behind it.
  const scale = ({ pocket: 5, lens: 3.8, funnel: 4.8, people: 4.4, knot: 4.6, plane: 3 }[model as string] ?? 6) / bounds.getSize(new THREE.Vector3()).y;
  object.scale.setScalar(scale);
  object.position.copy(bounds.getCenter(new THREE.Vector3()).multiplyScalar(-scale));
  return holder;
}
