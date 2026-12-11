// Homepage gallery: one architectural space seen across chapters I–III.
//   I   Grand Arrival   – double-height foyer, bookmatched stone wall, brass inlays, cove light.
//   II  Living Gallery  – the camera passes the portal into the salon; two hotspots.
//   III Bespoke Atelier – close view of a stone and timber vignette; material suites and tones.
// Scroll position maps to the camera (smoothed); under reduced motion the camera cuts
// between the three chapter views instead. All words live in the page HTML, not the canvas.
import * as THREE from "three";
import * as K from "./kit";
import { SuiteMaterials, type SuiteKey } from "./suites";
import { Stage, reducedMotion, token } from "./stage";

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// Camera views: position and look-at target.
const VIEWS = {
  arrival: [v(-1.2, 1.75, 12.8), v(-0.4, 3.0, 0)],
  approach: [v(0.2, 1.7, 4.2), v(-0.6, 1.3, -6)],
  salon: [v(3.9, 2.3, -0.5), v(-1.6, 0.35, -7.4)],
  atelier: [v(1.2, 1.4, -5.0), v(5.4, 1.2, -8.1)],
} as const;

const TONES: Record<string, string> = {
  black: "#18161c",
  plum: "#3b1527",
  wine: "#5c2140",
  mist: "#c9cad3",
  white: "#e9e6e2",
};

function buildSpace(sm: SuiteMaterials) {
  const plaster = K.mat.standard("#2a1622", 0.92);
  const ceiling = K.mat.standard("#120d12", 1);
  const salonWall = K.mat.standard(TONES.plum, 0.9);
  const cove = K.mat.glow(token("--tsi-brass", "#b88b6c"), 2.4);
  const boucle = K.mat.textile("#ece5df");
  const sofaFabric = K.mat.textile("#3a2a33");
  const rug = K.mat.textile(token("--tsi-wine", "#752a4f"));
  const leaf = K.mat.standard("#34402f", 0.9);
  const shade = K.mat.standard("#f2e7d8", 0.9, 0, { emissive: "#ffd9b0", emissiveIntensity: 0.6 });
  const windowGlow = K.mat.standard("#000000", 1, 0, {
    emissive: "#e8c8d4",
    emissiveIntensity: 0.55,
  });
  const sheer = new THREE.MeshStandardMaterial({
    color: "#f4ede8",
    transparent: true,
    opacity: 0.35,
    roughness: 1,
  });
  const space = new THREE.Group();

  // Foyer: x -4.5..4.5, z 0..9, double height.
  const foyer = K.group(
    K.box(9, 0.1, 9, sm.floor, 0, -0.05, 4.5),
    K.box(0.1, 7, 9, plaster, -4.55, 3.5, 4.5),
    K.box(0.1, 7, 9, plaster, 4.55, 3.5, 4.5),
    K.box(9, 0.1, 9, ceiling, 0, 7.05, 4.5),
    // Back wall with a portal into the salon (3.4 m wide, 4.2 m high).
    K.box(2.8, 7, 0.3, plaster, -3.1, 3.5, 0),
    K.box(2.8, 7, 0.3, plaster, 3.1, 3.5, 0),
    K.box(3.4, 2.8, 0.3, plaster, 0, 5.6, 0),
    K.box(0.04, 4.2, 0.34, sm.metal, -1.72, 2.1, 0),
    K.box(0.04, 4.2, 0.34, sm.metal, 1.72, 2.1, 0),
    K.box(3.48, 0.04, 0.34, sm.metal, 0, 4.22, 0),
    // Cove light along both long walls.
    K.box(0.06, 0.05, 8.6, cove, -4.45, 6.75, 4.5),
    K.box(0.06, 0.05, 8.6, cove, 4.45, 6.75, 4.5),
  );
  // Bookmatched stone feature wall (right, beside the hero text) with slim brass joints.
  const feature = K.box(0.08, 5.8, 6.2, sm.feature, 4.45, 3.2, 4.6);
  foyer.add(feature);
  for (const z of [1.5, 4.6, 7.7]) foyer.add(K.box(0.03, 5.8, 0.025, sm.metal, 4.4, 3.2, z));
  foyer.add(K.box(0.03, 0.025, 6.2, sm.metal, 4.4, 0.3, 4.6));
  // Console with stone top and a sculptural sphere on the left wall.
  const console_ = K.cabinet(2.2, 0.78, 0.45, sm.timber, sm.stone, sm.metal);
  console_.position.set(-4.2, 0, 4.8);
  console_.rotation.y = Math.PI / 2;
  foyer.add(console_);
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.22, 48, 32), sm.metal);
  sphere.position.set(-4.2, 1.17, 4.4);
  foyer.add(sphere, K.cylinder(0.32, 0.03, sm.metal, 0, 6.98, 5.6, 0.32));
  foyer.add(K.pendant(7, shade, sm.metal, 2.4).translateZ(5.6));
  space.add(foyer);

  // Salon: x -5.5..5.5, z -10..0, height 4.2.
  const salon = K.group(
    K.box(11, 0.1, 10, sm.timberFloor, 0, -0.05, -5),
    K.box(0.1, 4.2, 10, salonWall, -5.55, 2.1, -5),
    K.box(0.1, 4.2, 10, salonWall, 5.55, 2.1, -5),
    K.box(11, 0.1, 10, ceiling, 0, 4.25, -5),
    K.box(11, 4.2, 0.1, salonWall, 0, 2.1, -10.05),
    K.box(5.6, 2.9, 0.04, windowGlow, -0.6, 1.75, -9.98),
    K.box(5.8, 0.06, 0.12, sm.metal, -0.6, 3.22, -9.94),
    K.box(1.8, 3.2, 0.02, sheer, -3.1, 1.75, -9.8),
    K.box(1.2, 3.2, 0.02, sheer, 2.3, 1.75, -9.8),
  );
  const rugMesh = K.box(3.8, 0.012, 2.8, rug, -0.6, 0.006, -6.3);
  salon.add(rugMesh);
  const sofa = K.sofa(2.7, sofaFabric, sm.metal);
  sofa.position.set(-1.1, 0, -7.6);
  const chair = K.armchair(boucle);
  chair.position.set(1.35, 0, -5.4);
  chair.rotation.y = -0.85;
  const plinth = K.cylinder(0.58, 0.36, sm.stone, -0.85, 0.18, -5.9);
  const lamp = K.floorLamp(sm.metal, shade);
  lamp.position.set(-2.9, 0, -7.9);
  const fern = K.plant(K.mat.standard("#2d2428", 0.7), leaf, 1.3);
  fern.position.set(4.6, 0, -9.2);
  salon.add(
    sofa,
    chair,
    plinth,
    lamp,
    fern,
    K.pendant(4.2, shade, sm.metal, 1.1).translateX(-0.85).translateZ(-5.9),
  );

  // Atelier vignette on the right wall: credenza, stone panel, objects, picture light.
  const credenza = K.cabinet(2.6, 0.72, 0.5, sm.timber, sm.stone, sm.metal);
  credenza.position.set(5.2, 0, -7.2);
  credenza.rotation.y = -Math.PI / 2;
  const panel = K.box(0.05, 1.7, 2.8, sm.feature, 5.47, 1.95, -7.2);
  const vase = K.cylinder(0.1, 0.42, sm.metal, 5.25, 1.07, -6.5, 0.05);
  const bowl = K.cylinder(0.2, 0.08, sm.stone, 5.2, 0.9, -7.5, 0.24);
  const books = K.group(
    K.box(0.32, 0.05, 0.24, K.mat.standard("#e8e2dc", 0.9), 5.2, 0.885, -8.0),
    K.box(0.3, 0.05, 0.22, K.mat.standard(TONES.plum, 0.9), 5.2, 0.935, -8.0),
  );
  const pictureLight = K.box(0.06, 0.04, 1.4, cove, 5.4, 2.95, -7.2);
  salon.add(credenza, panel, vase, bowl, books, pictureLight);
  space.add(salon);

  return {
    space,
    salonWall,
    anchors: { seating: v(1.35, 0.55, -5.4), stone: v(-0.85, 0.5, -5.9) },
  };
}

function lights(stage: Stage, sm: SuiteMaterials) {
  const hemi = new THREE.HemisphereLight("#d9c9d6", "#1a1016", 0.35);
  const key = new THREE.DirectionalLight("#ffe8d4", 1.6);
  key.position.set(-2, 5, -12);
  key.target.position.set(0, 0, -4);
  const featureWash = new THREE.SpotLight("#ffe8d4", 60, 14, 0.6, 0.6, 1.6);
  featureWash.position.set(1.5, 6.6, 4.6);
  featureWash.target.position.set(4.4, 2.8, 4.6);
  const foyerWarm = new THREE.PointLight("#ffd7b0", 14, 12, 1.8);
  foyerWarm.position.set(0, 5.2, 5.8);
  const salonWarm = new THREE.PointLight("#ffd7b0", 6, 7, 1.8);
  salonWarm.position.set(-0.8, 2.6, -5.9);
  const atelierSpot = new THREE.SpotLight("#ffe8d4", 18, 6, 0.7, 0.7, 1.4);
  atelierSpot.position.set(3.6, 3.6, -7.2);
  atelierSpot.target.position.set(5.4, 1.3, -7.2);
  stage.scene.add(
    hemi,
    key,
    key.target,
    featureWash,
    featureWash.target,
    foyerWarm,
    salonWarm,
    atelierSpot,
    atelierSpot.target,
  );
  sm.lights.push(key, featureWash, atelierSpot);
}

/** Scroll positions (relative to the gallery) where each chapter is centred on screen. */
function chapterCentres(gallery: HTMLElement) {
  const chapters = Array.from(gallery.querySelectorAll<HTMLElement>(".tsi-chapter"));
  const top = gallery.getBoundingClientRect().top + window.scrollY;
  return chapters.map((c) => {
    const box = c.getBoundingClientRect();
    return {
      centre: box.top + window.scrollY - top + box.height / 2 - window.innerHeight / 2,
      height: box.height,
    };
  });
}

export function mountHome(host: HTMLElement, onLost: () => void) {
  const gallery = host.closest<HTMLElement>(".tsi-gallery") ?? host;
  const canvasParent = host.querySelector<HTMLElement>(".tsi-scene__canvas") ?? host;
  const stage = new Stage(host, canvasParent, 44);
  stage.onLost = onLost;
  stage.scene.background = new THREE.Color("#0d0a0f");
  stage.scene.fog = new THREE.Fog("#0d0a0f", 16, 34);
  const sm = new SuiteMaterials();
  const { space, salonWall, anchors } = buildSpace(sm);
  stage.scene.add(space);
  lights(stage, sm);
  sm.apply("calacatta");

  // Camera path from the foyer into the salon, then to the atelier vignette.
  const pathA = new THREE.CatmullRomCurve3([VIEWS.arrival[0], VIEWS.approach[0], VIEWS.salon[0]]);
  const lookA = new THREE.CatmullRomCurve3([VIEWS.arrival[1], VIEWS.approach[1], VIEWS.salon[1]]);
  const desiredPos = VIEWS.arrival[0].clone();
  const desiredTarget = VIEWS.arrival[1].clone();
  stage.camera.position.copy(desiredPos);
  stage.target.copy(desiredTarget);
  let focus: [THREE.Vector3, THREE.Vector3] | null = null;
  const pointer = new THREE.Vector2();
  let centres = chapterCentres(gallery);

  function viewFor(scroll: number) {
    const [c0, c1, c2] = centres;
    if (!c0 || !c1 || !c2) return VIEWS.arrival;
    if (reducedMotion()) {
      // Cut to the view of whichever chapter is nearest the centre of the screen.
      const nearest = centres.reduce(
        (best, c, i) =>
          Math.abs(c.centre - scroll) < Math.abs(centres[best].centre - scroll) ? i : best,
        0,
      );
      return [VIEWS.arrival, VIEWS.salon, VIEWS.atelier][nearest] as unknown as [
        THREE.Vector3,
        THREE.Vector3,
      ];
    }
    const hold1 = c1.height * 0.18;
    const hold2 = c2.height * 0.18;
    if (scroll <= c0.centre) return VIEWS.arrival;
    if (scroll < c1.centre - hold1) {
      const t = THREE.MathUtils.smoothstep(scroll, c0.centre, c1.centre - hold1);
      return [pathA.getPoint(t), lookA.getPoint(t)];
    }
    if (scroll <= c1.centre + hold1) return VIEWS.salon;
    if (scroll < c2.centre - hold2) {
      const t = THREE.MathUtils.smoothstep(scroll, c1.centre + hold1, c2.centre - hold2);
      return [
        VIEWS.salon[0].clone().lerp(VIEWS.atelier[0], t),
        VIEWS.salon[1].clone().lerp(VIEWS.atelier[1], t),
      ];
    }
    return VIEWS.atelier;
  }

  // Hotspot rings follow their objects on screen; they appear in the salon view.
  const marks = host.querySelector<HTMLElement>(".tsi-scene__marks");
  const notes = Array.from(gallery.querySelectorAll<HTMLElement>(".tsi-hotspot"));
  const rings = (["seating", "stone"] as const).map((key, i) => {
    const ring = document.createElement("button");
    ring.type = "button";
    ring.className = "tsi-ring";
    ring.tabIndex = -1; // keyboard users use the note's own button, so focus is not duplicated
    ring.setAttribute("aria-hidden", "true");
    ring.addEventListener("click", () =>
      notes[i]?.querySelector<HTMLButtonElement>(".tsi-hotspot__show")?.click(),
    );
    marks?.appendChild(ring);
    return { ring, anchor: anchors[key] };
  });
  function placeRings() {
    const nearSalon = stage.camera.position.distanceTo(VIEWS.salon[0]) < 1.6 || focus !== null;
    for (const { ring, anchor } of rings) {
      const p = stage.project(anchor);
      ring.classList.toggle("is-visible", !!p && nearSalon);
      if (p) ring.style.transform = `translate(${p.x}px, ${p.y}px)`;
    }
  }

  // Each hotspot note gets a "Show in the room" button that frames its object.
  notes.forEach((note, i) => {
    const key = i === 0 ? "seating" : "stone";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tsi-hotspot__show";
    button.textContent = "Show in the room";
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      const on = button.getAttribute("aria-pressed") !== "true";
      notes.forEach((n) =>
        n.querySelector(".tsi-hotspot__show")?.setAttribute("aria-pressed", "false"),
      );
      button.setAttribute("aria-pressed", String(on));
      const anchor = anchors[key];
      // Look slightly past the object so it sits to the right of the reading column.
      const offset = v(key === "seating" ? 0.9 : 1.4, 0.7, 1.6);
      const right = v(offset.z, 0, -offset.x).normalize();
      focus = on
        ? [anchor.clone().add(offset), anchor.clone().addScaledVector(right, -0.75)]
        : null;
      settle();
    });
    note.appendChild(button);
  });

  let settling = false;
  function settle() {
    const [pos, target] =
      focus ?? viewFor(window.scrollY - (gallery.getBoundingClientRect().top + window.scrollY));
    desiredPos.copy(pos);
    desiredTarget.copy(target);
    if (reducedMotion()) {
      stage.camera.position.copy(desiredPos);
      stage.target.copy(desiredTarget);
      placeRings();
      stage.invalidate();
      return;
    }
    if (settling) return;
    settling = true;
    stage.animate((dt) => {
      const k = 1 - Math.exp(-dt * 3.2);
      const sway = pointer.clone().multiplyScalar(0.18);
      stage.camera.position.lerp(desiredPos.clone().add(v(sway.x, sway.y * 0.5, 0)), k);
      stage.target.lerp(desiredTarget, k);
      placeRings();
      const done =
        stage.camera.position.distanceTo(desiredPos.clone().add(v(sway.x, sway.y * 0.5, 0))) <
          0.002 && stage.target.distanceTo(desiredTarget) < 0.002;
      if (done) settling = false;
      return !done;
    });
  }

  const onScroll = () => {
    if (focus && Math.abs(window.scrollY - focusScroll) > 120) {
      focus = null;
      notes.forEach((n) =>
        n.querySelector(".tsi-hotspot__show")?.setAttribute("aria-pressed", "false"),
      );
    }
    settle();
  };
  let focusScroll = 0;
  gallery.addEventListener("click", () => (focusScroll = window.scrollY), true);
  const onResize = () => {
    centres = chapterCentres(gallery);
    settle();
  };
  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || reducedMotion()) return;
    pointer.set(
      (event.clientX / window.innerWidth - 0.5) * 2,
      -(event.clientY / window.innerHeight - 0.5) * 2,
    );
    settle();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("pointermove", onPointer, { passive: true });

  // Material suites (real texture, roughness, metal and light changes) and room tones.
  const suiteButtons = Array.from(gallery.querySelectorAll<HTMLButtonElement>("[data-tsi-suite]"));
  const suiteNotes = Array.from(gallery.querySelectorAll<HTMLElement>("[data-tsi-suite-note]"));
  const live = gallery.querySelector<HTMLElement>("[data-tsi-suite-status]");
  suiteButtons.forEach((button) =>
    button.addEventListener("click", () => {
      const key = button.dataset.tsiSuite as SuiteKey;
      suiteButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      suiteNotes.forEach((n) => (n.hidden = n.dataset.tsiSuiteNote !== key));
      if (live) live.textContent = `${button.textContent?.trim()} applied to the room.`;
      void sm.apply(key, stage);
    }),
  );
  const toneButtons = Array.from(gallery.querySelectorAll<HTMLButtonElement>("[data-tsi-tone]"));
  toneButtons.forEach((button) =>
    button.addEventListener("click", () => {
      const tone = button.dataset.tsiTone ?? "plum";
      toneButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      gallery.dataset.tone = tone;
      const from = salonWall.color.clone();
      const to = new THREE.Color(TONES[tone] ?? TONES.plum);
      void stage.tween(0.8, (t) => salonWall.color.lerpColors(from, to, t));
    }),
  );

  host.dataset.state = "ready";
  settle();

  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onPointer);
    rings.forEach(({ ring }) => ring.remove());
    notes.forEach((n) => n.querySelector(".tsi-hotspot__show")?.remove());
    stage.dispose();
  };
}
