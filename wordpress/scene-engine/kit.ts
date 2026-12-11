// Shared 3D kit: procedural materials (stone, timber, textile, metal) and furniture primitives.
// Every texture is drawn at runtime from seeded noise, so the scenes ship no image or model
// files and carry no third-party asset licence. Stone names describe a look, not a quarry.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

/** Small seeded random generator, so a texture looks the same on every visit. */
export function rng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export const lowPower =
  typeof window !== "undefined" &&
  (window.matchMedia("(max-width: 767px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4);
const TEX = lowPower ? 512 : 1024;

function canvasTexture(draw: (ctx: CanvasRenderingContext2D, size: number) => void, repeat = 1) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = TEX;
  const ctx = canvas.getContext("2d")!;
  draw(ctx, TEX);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat, repeat);
  texture.anisotropy = 4;
  return texture;
}

export type Vein = [color: string, alpha: number, width: number];
export interface StoneSpec {
  base: string;
  cloud: string;
  veins: Vein[];
  /** Mirror the slab about its centre, like a bookmatched pair. */
  bookmatch?: boolean;
  travertine?: boolean;
}

/** Marble or travertine slab drawn with soft clouds and wandering veins. */
export function stoneTexture(spec: StoneSpec, seed: number, repeat = 1) {
  return canvasTexture((ctx, size) => {
    const rand = rng(seed);
    const width = spec.bookmatch ? size / 2 : size;
    ctx.fillStyle = spec.base;
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 26; i++) {
      const x = rand() * width;
      const y = rand() * size;
      const r = size * (0.08 + rand() * 0.25);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, spec.cloud);
      g.addColorStop(1, "transparent");
      ctx.globalAlpha = 0.12 + rand() * 0.18;
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, size);
    }
    if (spec.travertine) {
      // Horizontal bedding bands and small open pores.
      for (let y = 0; y < size; y += 3 + rand() * 9) {
        ctx.globalAlpha = 0.05 + rand() * 0.12;
        ctx.fillStyle = rand() > 0.5 ? spec.cloud : spec.veins[0][0];
        ctx.fillRect(0, y, width, 1 + rand() * 3);
      }
      ctx.fillStyle = spec.veins[0][0];
      for (let i = 0; i < 900; i++) {
        ctx.globalAlpha = 0.15 + rand() * 0.25;
        ctx.beginPath();
        ctx.ellipse(rand() * width, rand() * size, 1 + rand() * 4, 0.6 + rand(), 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Each vein is one wandering path drawn twice: a wide soft halo, then a crisp core.
      // A mostly diagonal drift with small turns reads as stone rather than handwriting.
      const scale = size / 1024;
      const drift = rand() * Math.PI;
      for (const [color, alpha, lineWidth] of spec.veins) {
        for (let v = 0; v < 5; v++) {
          const path: [number, number][] = [];
          let x = rand() * width;
          let y = -20;
          let angle = Math.PI / 2 + Math.cos(drift) * 0.5 + (rand() - 0.5) * 0.4;
          while (y < size + 20 && x > -60 && x < width + 60) {
            angle += (rand() - 0.5) * 0.22;
            angle = Math.min(Math.PI * 0.85, Math.max(Math.PI * 0.15, angle));
            x += Math.cos(angle) * 18 * scale;
            y += Math.sin(angle) * 18 * scale;
            path.push([x, y]);
          }
          const strength = alpha * (0.45 + rand() * 0.55);
          const w = lineWidth * scale * (0.6 + rand() * 0.9);
          for (const [width_, a, blur] of [
            [w * 7, strength * 0.12, w * 6],
            [w, strength, w * 1.5],
          ] as const) {
            ctx.strokeStyle = color;
            ctx.globalAlpha = a;
            ctx.lineWidth = width_;
            ctx.lineJoin = ctx.lineCap = "round";
            ctx.shadowColor = color;
            ctx.shadowBlur = blur;
            ctx.beginPath();
            path.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
            ctx.stroke();
          }
          // Hairline branches that split off and fade.
          for (let b = 0; b < 3; b++) {
            let [bx, by] = path[Math.floor(rand() * path.length)] ?? [0, 0];
            let bAngle = angle + (rand() > 0.5 ? 1 : -1) * (0.5 + rand() * 0.6);
            ctx.globalAlpha = strength * 0.45;
            ctx.lineWidth = Math.max(0.6, w * 0.35);
            ctx.shadowBlur = 0;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            for (let i = 0; i < 14; i++) {
              bAngle += (rand() - 0.5) * 0.4;
              bx += Math.cos(bAngle) * 12 * scale;
              by += Math.sin(bAngle) * 12 * scale;
              ctx.lineTo(bx, by);
            }
            ctx.stroke();
          }
        }
      }
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;
    if (spec.bookmatch) {
      ctx.save();
      ctx.translate(size, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(ctx.canvas, 0, 0, width, size, 0, 0, width, size);
      ctx.restore();
    }
  }, repeat);
}

/** Timber with long grain lines; `tone` sets the stain. */
export function timberTexture(base: string, grain: string, seed: number, repeat = 1) {
  return canvasTexture((ctx, size) => {
    const rand = rng(seed);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = grain;
    for (let i = 0; i < 160; i++) {
      const y0 = rand() * size;
      const amp = 2 + rand() * 10;
      const freq = 0.004 + rand() * 0.01;
      ctx.globalAlpha = 0.08 + rand() * 0.22;
      ctx.lineWidth = 0.5 + rand() * 2.2;
      ctx.beginPath();
      for (let x = 0; x <= size; x += 8) {
        const y = y0 + Math.sin(x * freq + i) * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }, repeat);
}

/** Fine looped-yarn texture used as a bump map for bouclé and other textiles. */
let textileBump: THREE.Texture | null = null;
export function textileTexture() {
  if (textileBump) return textileBump;
  textileBump = canvasTexture((ctx, size) => {
    const rand = rng(7);
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < size * 6; i++) {
      ctx.globalAlpha = 0.25 + rand() * 0.4;
      ctx.fillStyle = rand() > 0.5 ? "#ffffff" : "#000000";
      ctx.beginPath();
      ctx.arc(rand() * size, rand() * size, 1 + rand() * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }, 6);
  textileBump.colorSpace = THREE.NoColorSpace;
  return textileBump;
}

export const mat = {
  standard(
    color: string,
    roughness = 0.8,
    metalness = 0,
    extra: THREE.MeshStandardMaterialParameters = {},
  ) {
    return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  },
  textile(color: string) {
    return new THREE.MeshStandardMaterial({
      color,
      roughness: 1,
      bumpMap: textileTexture(),
      bumpScale: 0.6,
    });
  },
  metal(color: string, roughness = 0.3) {
    return new THREE.MeshStandardMaterial({ color, roughness, metalness: 1 });
  },
  glow(color: string, intensity = 2) {
    return new THREE.MeshStandardMaterial({
      color: "#000000",
      emissive: color,
      emissiveIntensity: intensity,
    });
  },
  overlay(color: string, opacity = 0.35) {
    return new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
  },
};

const geometryCache = new Map<string, THREE.BufferGeometry>();
function rounded(w: number, h: number, d: number, r: number) {
  const key = `${w}|${h}|${d}|${r}`;
  let geo = geometryCache.get(key);
  if (!geo) {
    geo = new RoundedBoxGeometry(w, h, d, lowPower ? 2 : 4, Math.min(r, w / 2, h / 2, d / 2));
    geometryCache.set(key, geo);
  }
  return geo;
}

export function box(
  w: number,
  h: number,
  d: number,
  material: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
  radius = 0,
): THREE.Mesh {
  const geo = radius > 0 ? rounded(w, h, d, radius) : new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(x, y, z);
  return mesh;
}

export function cylinder(
  radius: number,
  height: number,
  material: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
  radiusTop = radius,
  segments = 48,
): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop, radius, height, segments),
    material,
  );
  mesh.position.set(x, y, z);
  return mesh;
}

export function group(...children: THREE.Object3D[]) {
  const g = new THREE.Group();
  if (children.length) g.add(...children);
  return g;
}

/** Room shell open towards +z: floor, back and side walls, ceiling. */
export function room(
  w: number,
  d: number,
  h: number,
  materials: { floor: THREE.Material; wall: THREE.Material; ceiling?: THREE.Material },
) {
  const g = group(
    box(w, 0.1, d, materials.floor, 0, -0.05, 0),
    box(w, h, 0.1, materials.wall, 0, h / 2, -d / 2),
    box(0.1, h, d, materials.wall, -w / 2, h / 2, 0),
    box(0.1, h, d, materials.wall, w / 2, h / 2, 0),
  );
  if (materials.ceiling) g.add(box(w, 0.1, d, materials.ceiling, 0, h + 0.05, 0));
  return g;
}

/** Three-seat sofa; origin at the floor under the seat centre. */
export function sofa(width: number, fabric: THREE.Material, legs?: THREE.Material) {
  const g = group(
    box(width, 0.36, 0.95, fabric, 0, 0.26, 0, 0.08),
    box(width, 0.5, 0.24, fabric, 0, 0.62, -0.36, 0.1),
    box(0.22, 0.56, 0.95, fabric, -width / 2 + 0.11, 0.36, 0, 0.1),
    box(0.22, 0.56, 0.95, fabric, width / 2 - 0.11, 0.36, 0, 0.1),
  );
  const seatW = (width - 0.44) / 3;
  for (let i = 0; i < 3; i++) {
    g.add(
      box(seatW - 0.02, 0.14, 0.7, fabric, -width / 2 + 0.22 + seatW * (i + 0.5), 0.5, 0.08, 0.06),
    );
  }
  if (legs) g.add(box(width - 0.2, 0.08, 0.8, legs, 0, 0.04, 0));
  return g;
}

/** Rounded lounge chair (the bouclé armchair of the Living Gallery). */
export function armchair(fabric: THREE.Material) {
  return group(
    box(0.86, 0.4, 0.82, fabric, 0, 0.2, 0, 0.18),
    box(0.86, 0.5, 0.26, fabric, 0, 0.6, -0.3, 0.13),
    box(0.2, 0.36, 0.7, fabric, -0.36, 0.48, 0.02, 0.1),
    box(0.2, 0.36, 0.7, fabric, 0.36, 0.48, 0.02, 0.1),
  );
}

export function diningChair(fabric: THREE.Material, frame: THREE.Material) {
  return group(
    box(0.46, 0.08, 0.46, fabric, 0, 0.46, 0, 0.03),
    box(0.46, 0.46, 0.05, frame, 0, 0.72, -0.21, 0.02),
    ...[
      [-0.2, -0.2],
      [0.2, -0.2],
      [-0.2, 0.2],
      [0.2, 0.2],
    ].map(([x, z]) => box(0.035, 0.44, 0.035, frame, x, 0.22, z)),
  );
}

export function table(
  w: number,
  d: number,
  h: number,
  top: THREE.Material,
  base: THREE.Material,
  round = false,
) {
  if (round) {
    return group(cylinder(w / 2, 0.04, top, 0, h, 0), cylinder(0.08, h, base, 0, h / 2, 0, 0.06));
  }
  return group(
    box(w, 0.04, d, top, 0, h, 0, 0.01),
    box(0.06, h, d * 0.7, base, -w / 2 + 0.25, h / 2, 0),
    box(0.06, h, d * 0.7, base, w / 2 - 0.25, h / 2, 0),
  );
}

export function cabinet(
  w: number,
  h: number,
  d: number,
  body: THREE.Material,
  top?: THREE.Material,
  handle?: THREE.Material,
) {
  const g = group(box(w, h, d, body, 0, h / 2 + 0.08, 0, 0.01));
  if (top) g.add(box(w + 0.03, 0.035, d + 0.03, top, 0, h + 0.1, 0, 0.005));
  if (handle) {
    const doors = Math.max(1, Math.round(w / 0.55));
    for (let i = 0; i < doors; i++) {
      const x = -w / 2 + (w / doors) * (i + 0.5);
      g.add(box(0.012, 0.012, 0.18, handle, x, h * 0.75, d / 2 + 0.01));
      g.children[g.children.length - 1].rotation.y = Math.PI / 2;
    }
  }
  return g;
}

export function bed(w: number, linen: THREE.Material, frame: THREE.Material) {
  return group(
    box(w + 0.1, 0.3, 2.15, frame, 0, 0.15, 0, 0.03),
    box(w, 0.25, 2.0, linen, 0, 0.42, 0.04, 0.08),
    box(w + 0.1, 1.1, 0.1, frame, 0, 0.55, -1.07, 0.04),
    box(w * 0.42, 0.16, 0.45, linen, -w * 0.25, 0.62, -0.75, 0.07),
    box(w * 0.42, 0.16, 0.45, linen, w * 0.25, 0.62, -0.75, 0.07),
  );
}

export function plant(pot: THREE.Material, leaf: THREE.Material, height = 1.2) {
  const g = group(cylinder(0.22, 0.42, pot, 0, 0.21, 0, 0.26));
  const rand = rng(Math.round(height * 100));
  const ball = new THREE.IcosahedronGeometry(0.26, 1);
  for (let i = 0; i < 7; i++) {
    const m = new THREE.Mesh(ball, leaf);
    m.position.set((rand() - 0.5) * 0.5, 0.5 + rand() * (height - 0.4), (rand() - 0.5) * 0.5);
    m.scale.setScalar(0.6 + rand() * 0.7);
    g.add(m);
  }
  return g;
}

export function floorLamp(metal: THREE.Material, shade: THREE.Material) {
  return group(
    cylinder(0.16, 0.02, metal, 0, 0.01, 0),
    cylinder(0.012, 1.5, metal, 0, 0.76, 0),
    cylinder(0.2, 0.28, shade, 0, 1.55, 0, 0.14),
  );
}

/** Pendant: cord plus a glowing disc. */
export function pendant(y: number, glow: THREE.Material, metal: THREE.Material, length = 0.9) {
  return group(
    cylinder(0.006, length, metal, 0, y - length / 2, 0, 0.006, 6),
    cylinder(0.18, 0.05, glow, 0, y - length, 0),
  );
}

/** Flat coloured zone drawn on the floor (planning overlays). */
export function zone(w: number, d: number, color: string, x = 0, z = 0, opacity = 0.3) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat.overlay(color, opacity));
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, 0.012, z);
  return mesh;
}

/** Glowing route along the floor through the given (x, z) points. */
export function route(points: [number, number][], color: string, y = 0.03, radius = 0.035) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, y, z)));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, radius, 6), mat.glow(color, 1.6));
  return mesh;
}

/** Clearance ring on the floor around a piece of furniture. */
export function ring(radius: number, color: string, x = 0, z = 0) {
  const mesh = new THREE.Mesh(
    new THREE.RingGeometry(radius - 0.025, radius, 64),
    mat.overlay(color, 0.85),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, 0.02, z);
  return mesh;
}

/** Thin dimension line with end ticks, drawn at height y between two points. */
export function dimension(a: THREE.Vector3, b: THREE.Vector3, color: string) {
  const material = mat.glow(color, 1.4);
  const len = a.distanceTo(b);
  const line = box(len, 0.012, 0.012, material);
  line.position.copy(a).add(b).multiplyScalar(0.5);
  line.lookAt(b);
  line.rotateY(Math.PI / 2);
  const tickA = box(0.012, 0.12, 0.012, material, a.x, a.y, a.z);
  const tickB = box(0.012, 0.12, 0.012, material, b.x, b.y, b.z);
  return group(line, tickA, tickB);
}

/** Wireframe copy of an object, for "drawing" states. */
export function wireframeOf(object: THREE.Object3D, color: string) {
  const g = new THREE.Group();
  const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.85 });
  object.updateMatrixWorld(true);
  object.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      const lines = new THREE.LineSegments(new THREE.EdgesGeometry(child.geometry, 25), material);
      lines.applyMatrix4(child.matrixWorld);
      g.add(lines);
    }
  });
  return g;
}

/** Spotlight cone, visible as a soft translucent volume. */
export function lightCone(x: number, z: number, top: number, radius: number, color: string) {
  const cone = new THREE.Mesh(
    new THREE.ConeGeometry(radius, top, 40, 1, true),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    }),
  );
  cone.position.set(x, top / 2, z);
  return cone;
}

/** Releases GPU memory for everything below `root`. */
export function disposeTree(root: THREE.Object3D) {
  const seen = new Set<unknown>();
  root.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.geometry && !seen.has(mesh.geometry)) {
      seen.add(mesh.geometry);
      mesh.geometry.dispose();
    }
    const materials = Array.isArray(mesh.material)
      ? mesh.material
      : mesh.material
        ? [mesh.material]
        : [];
    for (const m of materials) {
      if (seen.has(m)) continue;
      seen.add(m);
      for (const value of Object.values(m)) {
        if (value instanceof THREE.Texture && !seen.has(value)) {
          seen.add(value);
          value.dispose();
        }
      }
      m.dispose();
    }
  });
  geometryCache.clear();
  textileBump = null;
}
