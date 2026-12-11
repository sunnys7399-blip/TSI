// One shared stage per mounted scene: renderer, environment light, camera, demand-driven
// render loop (frames are drawn only while something changes and the canvas is on screen),
// resize handling, WebGL context loss and full disposal.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { disposeTree, lowPower } from "./kit";

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Reads a CSS colour token from the page, so 3D colours follow the design system. */
export function token(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type Updater = (dt: number, time: number) => boolean | void;

export class Stage {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  readonly target = new THREE.Vector3();
  readonly host: HTMLElement;
  private updaters = new Set<Updater>();
  private dirty = true;
  private visible = true;
  private running = false;
  private last = 0;
  private observers: { disconnect(): void }[] = [];
  onLost?: () => void;

  constructor(host: HTMLElement, canvasParent: HTMLElement, fov = 42) {
    this.host = host;
    this.renderer = new THREE.WebGLRenderer({
      antialias: !lowPower,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    const canvas = this.renderer.domElement;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", host.dataset.label || "Interactive 3D concept");
    canvasParent.appendChild(canvas);

    this.camera = new THREE.PerspectiveCamera(fov, 1, 0.05, 80);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const environment = new RoomEnvironment();
    this.scene.environment = pmrem.fromScene(environment, 0.04).texture;
    this.scene.environmentIntensity = 0.35;
    environment.dispose();
    pmrem.dispose();

    canvas.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
      this.stop();
      this.onLost?.();
    });

    const resize = new ResizeObserver(() => this.resize());
    resize.observe(canvasParent);
    const io = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      if (this.visible) this.invalidate();
    });
    io.observe(canvasParent);
    this.observers.push(resize, io);
    this.resize();
  }

  resize() {
    const parent = this.renderer.domElement.parentElement;
    if (!parent) return;
    const { clientWidth: w, clientHeight: h } = parent;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.invalidate();
  }

  /** Request one frame. */
  invalidate() {
    this.dirty = true;
    this.start();
  }

  /** Runs every frame until it returns false. */
  animate(fn: Updater) {
    this.updaters.add(fn);
    this.start();
    return () => this.updaters.delete(fn);
  }

  /** Eases a value from its current state to the target; instant under reduced motion. */
  tween(duration: number, apply: (t: number) => void) {
    if (reducedMotion() || duration <= 0) {
      apply(1);
      this.invalidate();
      return Promise.resolve();
    }
    return new Promise<void>((resolve) => {
      let elapsed = 0;
      this.animate((dt) => {
        elapsed += dt;
        const t = Math.min(1, elapsed / duration);
        apply(easeInOut(t));
        if (t >= 1) resolve();
        return t < 1;
      });
    });
  }

  /** Moves the camera (position and look-at target) smoothly. */
  flyTo(position: THREE.Vector3, target: THREE.Vector3, duration = 1.4) {
    const fromP = this.camera.position.clone();
    const fromT = this.target.clone();
    return this.tween(duration, (t) => {
      this.camera.position.lerpVectors(fromP, position, t);
      this.target.lerpVectors(fromT, target, t);
    });
  }

  /** Screen position (CSS pixels inside the canvas) of a world point; null when behind. */
  project(point: THREE.Vector3) {
    this.camera.lookAt(this.target);
    this.camera.updateMatrixWorld();
    const v = point.clone().project(this.camera);
    if (v.z > 1) return null;
    const canvas = this.renderer.domElement;
    return { x: ((v.x + 1) / 2) * canvas.clientWidth, y: ((1 - v.y) / 2) * canvas.clientHeight };
  }

  private start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    this.renderer.setAnimationLoop((now) => this.frame(now));
  }

  stop() {
    this.running = false;
    this.renderer.setAnimationLoop(null);
  }

  private frame(now: number) {
    const dt = Math.min(0.1, (now - this.last) / 1000);
    this.last = now;
    let active = false;
    for (const fn of this.updaters) {
      if (fn(dt, now / 1000) === false) this.updaters.delete(fn);
      else active = true;
    }
    if ((active || this.dirty) && this.visible) {
      this.camera.lookAt(this.target);
      this.renderer.render(this.scene, this.camera);
      this.dirty = false;
    }
    if (!active && !this.dirty) this.stop();
  }

  dispose() {
    this.stop();
    this.observers.forEach((o) => o.disconnect());
    disposeTree(this.scene);
    this.scene.environment?.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
