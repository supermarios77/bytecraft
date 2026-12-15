import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { column, COLS, landing, ROWS, settle, type Brick } from "../../lib/bricks";
import { tone, unlock } from "../../lib/tone";
import { box, paint } from "./models";

const HALF_FOV = Math.tan(THREE.MathUtils.degToRad(14));
const TALL = 1.16; // one row
const COLORS = ["#35e0d0", "#f5f8ff", "#b9a4ff"];
const START: Brick[] = [
  { id: 1, x: 2, y: 0, w: 4, color: COLORS[0] },
  { id: 2, x: 2, y: 1, w: 3, color: COLORS[1] },
  { id: 3, x: 3, y: 2, w: 2, color: COLORS[2] },
];

const centre = (x: number, y: number, w: number) => new THREE.Vector3(x + w / 2 - COLS / 2, y * TALL + TALL / 2, 0);

type Piece = { group: THREE.Group; fall: number; squash: number };
type Held = { brick: Brick; from: Brick[]; grab: THREE.Vector2; to: THREE.Vector3 };

/** Toy bricks you can drag, drop and pile up. Drag the empty space to turn the whole thing. */
export function createBrickScene(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight("#fff", 2.2);
  key.position.set(-6, 7, 9);
  scene.add(key);
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  const world = new THREE.Group();
  world.position.y = (-ROWS * TALL) / 2;
  const turned = new THREE.Group();
  turned.add(world);
  scene.add(turned);

  const stud = new THREE.CylinderGeometry(0.3, 0.3, 0.24, 32);
  const studs = (parent: THREE.Object3D, material: THREE.Material, width: number, y: number) => {
    for (let x = -width / 2 + 0.5; x < width / 2; x++) {
      const mesh = new THREE.Mesh(stud, material);
      mesh.position.set(x, y, 0);
      parent.add(mesh);
    }
  };
  const plate = paint("#1c1580", { roughness: 0.35 });
  box(world, COLS + 0.3, 0.4, 1.6, 0.1, plate, 0, -0.2, 0);
  studs(world, plate, COLS, 0.1);
  // Where the held brick will land.
  const ghost = new THREE.Mesh(new THREE.BoxGeometry(1, TALL, 1.3), new THREE.MeshBasicMaterial({ color: "#f5f8ff", transparent: true, opacity: 0.18, depthWrite: false }));
  ghost.visible = false;
  world.add(ghost);

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let bricks = START.map((b) => ({ ...b }));
  const pieces = new Map<number, Piece>();
  let held: Held | undefined;
  let spin = -0.4;
  let drag: number | undefined;
  let visible = true;
  let frame = 0;
  let before = 0;

  function piece(brick: Brick) {
    let found = pieces.get(brick.id);
    if (found) return found;
    const group = new THREE.Group();
    const material = paint(brick.color, { roughness: 0.2 });
    box(group, brick.w, TALL, 1.3, 0.12, material);
    studs(group, material, brick.w, 0.7);
    group.position.copy(centre(brick.x, brick.y, brick.w));
    world.add(group);
    pieces.set(brick.id, (found = { group, fall: 0, squash: 0 }));
    return found;
  }

  function forget(id: number) {
    const found = pieces.get(id);
    if (!found) return;
    world.remove(found.group);
    found.group.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      if (child.geometry !== stud) child.geometry.dispose();
      (child.material as THREE.Material).dispose();
    });
    pieces.delete(id);
  }

  function changed(list: Brick[]) {
    bricks = list;
    bricks.forEach(piece);
    for (const id of [...pieces.keys()]) if (id !== held?.brick.id && !bricks.some((b) => b.id === id)) forget(id);
    wake();
  }

  const draw = (now: number) => {
    frame = 0;
    const dt = Math.min((now - before) / 1000, 1 / 30) || 1 / 60;
    before = now;
    let busy = drag !== undefined || !!held;
    if (drag === undefined && !held && Math.abs(spin + 0.4) > 0.002) {
      spin += (-0.4 - spin) * Math.min(dt * 2, 1);
      busy = true;
    }
    turned.rotation.set(0.24, spin, 0);
    const ease = calm ? 1 : Math.min(dt * 18, 1);
    for (const brick of bricks) {
      const p = piece(brick);
      const target = centre(brick.x, brick.y, brick.w);
      const at = p.group.position;
      at.x += (target.x - at.x) * ease;
      if (calm) at.y = target.y;
      else if (at.y > target.y + 0.001 || p.fall < 0) {
        // Gravity, a knock on landing, one small hop, still.
        p.fall -= 60 * dt;
        at.y += p.fall * dt;
        if (at.y <= target.y) {
          at.y = target.y;
          if (p.fall < -5) {
            p.squash = Math.min(-p.fall / 40, 0.3);
            tone(520 + brick.y * 110, 180, 0.07, 0.16); // click
          }
          p.fall = p.fall < -9 ? -p.fall * 0.18 : 0;
          if (p.fall > 0) at.y += 0.002;
        }
        busy = true;
      } else if (p.fall > 0) {
        p.fall -= 60 * dt;
        at.y += p.fall * dt;
        busy = true;
      } else at.y += (target.y - at.y) * ease;
      p.squash *= Math.exp(-dt * 14);
      p.group.scale.set(1 + p.squash * 0.35, 1 - p.squash, 1 + p.squash * 0.2);
      p.group.rotation.z *= 1 - ease;
      if (Math.abs(target.x - at.x) > 0.002 || p.squash > 0.004) busy = true;
    }
    if (held) {
      const { group } = piece(held.brick);
      const lean = (held.to.x - group.position.x) * -0.12;
      group.position.lerp(held.to, ease);
      group.scale.setScalar(1.06);
      group.rotation.z = calm ? 0 : THREE.MathUtils.clamp(lean, -0.25, 0.25); // swings as you carry it
      const x = column(held.to.x + COLS / 2 - held.brick.w / 2, held.brick.w);
      const y = landing(bricks, x, held.brick.w);
      ghost.visible = y < ROWS;
      ghost.position.copy(centre(x, y, held.brick.w));
      ghost.scale.x = held.brick.w;
    } else ghost.visible = false;
    renderer.render(scene, camera);
    if (visible && busy) wake();
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  const ray = new THREE.Raycaster();
  function aim(event: PointerEvent) {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((event.clientX - r.left) / r.width) * 2 - 1, 1 - ((event.clientY - r.top) / r.height) * 2), camera);
    scene.updateMatrixWorld();
  }
  /** Where the pointer is on the face of the wall, however it is turned. */
  function onWall() {
    const local = ray.ray.clone().applyMatrix4(world.matrixWorld.clone().invert());
    return local.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), new THREE.Vector3());
  }

  const press = (event: PointerEvent) => {
    if (held || drag !== undefined) return;
    canvas.setPointerCapture(event.pointerId);
    if (navigator.userActivation?.hasBeenActive) unlock();
    aim(event);
    const hit = ray.intersectObjects([...pieces.values()].map((p) => p.group))[0];
    const at = onWall();
    const brick = hit && bricks.find((b) => pieces.get(b.id)?.group === hit.object.parent);
    if (!brick || !at) {
      drag = event.clientX;
      canvas.style.cursor = "grabbing";
      return wake();
    }
    const position = piece(brick).group.position;
    held = { brick, from: bricks, grab: new THREE.Vector2(at.x - position.x, at.y - position.y), to: position.clone() };
    canvas.style.cursor = "grabbing";
    tone(340, 760, 0.08, 0.09); // picked up
    changed(settle(bricks.filter((b) => b.id !== brick.id)));
  };
  const move = (event: PointerEvent) => {
    aim(event);
    if (held) {
      const at = onWall();
      if (at) {
        const half = held.brick.w / 2;
        held.to.set(
          THREE.MathUtils.clamp(at.x - held.grab.x, -COLS / 2 + half, COLS / 2 - half),
          THREE.MathUtils.clamp(at.y - held.grab.y, TALL / 2, (ROWS + 0.4) * TALL),
          0.35,
        );
      }
      wake();
    } else if (drag !== undefined) {
      spin = THREE.MathUtils.clamp(spin + (event.clientX - drag) * 0.008, -1.2, 1.2);
      drag = event.clientX;
      wake();
    } else canvas.style.cursor = ray.intersectObjects([...pieces.values()].map((p) => p.group)).length ? "grab" : "ew-resize";
  };
  const release = () => {
    unlock(); // a lifted finger is what lets a phone play sound
    drag = undefined;
    canvas.style.cursor = "";
    if (!held) return wake();
    const { brick, from, to } = held;
    held = undefined;
    const x = column(to.x + COLS / 2 - brick.w / 2, brick.w);
    const y = landing(bricks, x, brick.w);
    if (y >= ROWS) return changed(from); // no room up there: back where it was
    changed([...bricks, { ...brick, x, y }]);
    if (y === ROWS - 1) [784, 988, 1175, 1568].forEach((n, i) => window.setTimeout(() => tone(n, n, 0.18, 0.1), 200 + i * 90)); // topped out
  };
  // Only a finger on a brick holds the page still; a swipe on empty space still scrolls.
  const still = (event: TouchEvent) => {
    if (held) event.preventDefault();
  };
  canvas.addEventListener("touchstart", still, { passive: false });
  canvas.addEventListener("pointerdown", press);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);

  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = Math.max((ROWS + 1.6) * TALL, (COLS + 1.4) / camera.aspect) / (2 * HALF_FOV);
    camera.updateProjectionMatrix();
    wake();
  });
  resize.observe(canvas);
  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  watch.observe(canvas);
  changed(bricks);

  return {
    reset() {
      held = undefined;
      for (const id of [...pieces.keys()]) forget(id);
      changed(START.map((b) => ({ ...b })));
    },
    dispose() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      canvas.removeEventListener("touchstart", still);
      canvas.removeEventListener("pointerdown", press);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", release);
      canvas.removeEventListener("pointercancel", release);
      scene.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        child.geometry.dispose();
        (child.material as THREE.Material).dispose();
      });
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
