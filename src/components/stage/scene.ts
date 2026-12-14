import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { buildModel, type Model } from "./models";

const HALF_FOV = Math.tan(THREE.MathUtils.degToRad(14));

function free(object: THREE.Object3D) {
  object.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    child.geometry.dispose();
    for (const material of [child.material].flat()) {
      (material as THREE.MeshPhysicalMaterial).map?.dispose();
      material.dispose();
    }
  });
}

/** One canvas, one object at a time. Draws only while on screen. */
export function createScene(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight("#fff", 2.2);
  key.position.set(-6, 7, 9);
  const rim = new THREE.DirectionalLight("#ffd9c2", 3);
  rim.position.set(8, -2, -4);
  scene.add(key, rim);
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0 };
  let current: THREE.Object3D | undefined;
  let since = 0;
  let visible = true;
  let frame = 0;
  let spin = 0; // turned by dragging
  let speed = 0;
  let drag: number | undefined;

  const draw = (now: number) => {
    frame = 0;
    if (!current) return;
    if (drag === undefined && !calm.matches) {
      // Keep turning after a throw, then settle back to face front.
      spin += speed;
      speed *= 0.94;
      spin += (Math.round(spin / (Math.PI * 2)) * Math.PI * 2 - spin) * 0.012;
    }
    current.rotation.y = spin;
    if (!calm.matches) {
      // Fly in from the right with a full turn, exponential ease-out.
      const t = Math.min((now - since) / 1200, 1);
      const left = t === 1 ? 0 : 2 ** (-10 * t);
      current.rotation.y += -Math.PI * 2 * left + Math.sin(now / 1900) * 0.14 + pointer.x * 0.3;
      current.rotation.x = pointer.y * 0.16;
      current.position.x = 7 * left;
      current.position.y = Math.sin(now / 1300) * 0.1;
      current.scale.setScalar(1 - 0.45 * left);
    }
    renderer.render(scene, camera);
    if (!calm.matches && visible) frame = requestAnimationFrame(draw);
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  const press = (e: PointerEvent) => {
    drag = e.clientX;
    speed = 0;
    canvas.setPointerCapture(e.pointerId);
  };
  const turn = (e: PointerEvent) => {
    if (drag === undefined) return;
    speed = (e.clientX - drag) * 0.009;
    spin += speed;
    drag = e.clientX;
    wake();
  };
  const release = () => {
    drag = undefined;
    wake();
  };
  canvas.addEventListener("pointerdown", press);
  canvas.addEventListener("pointermove", turn);
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);

  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Far enough back that a 6 x 5 object fits both ways.
    camera.position.z = Math.max(6.5, 5 / camera.aspect) / (2 * HALF_FOV);
    camera.updateProjectionMatrix();
    wake();
  });
  resize.observe(canvas);
  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  watch.observe(canvas);
  const move = (e: PointerEvent) => {
    pointer.x = e.clientX / window.innerWidth - 0.5;
    pointer.y = e.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener("pointermove", move);

  return {
    show(model?: Model) {
      if (current) {
        scene.remove(current);
        free(current);
        current = undefined;
      }
      renderer.clear();
      if (!model) return;
      spin = speed = 0;
      current = buildModel(model);
      since = performance.now();
      scene.add(current);
      wake();
    },
    dispose() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      window.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", press);
      canvas.removeEventListener("pointermove", turn);
      canvas.removeEventListener("pointerup", release);
      canvas.removeEventListener("pointercancel", release);
      if (current) free(current);
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
