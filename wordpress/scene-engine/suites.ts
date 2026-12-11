// The three material suites of the Bespoke Atelier. Switching a suite swaps real textures,
// colours, roughness and metalness on the scene's shared materials and retints the lights.
// Names describe a visual direction only, not sourcing, provenance or availability.
import * as THREE from "three";
import { stoneTexture, timberTexture, type StoneSpec } from "./kit";
import type { Stage } from "./stage";

export type SuiteKey = "calacatta" | "noir" | "travertine";

interface Suite {
  stone: StoneSpec;
  timber: [base: string, grain: string];
  metal: { color: string; roughness: number };
  light: string;
}

export const SUITES: Record<SuiteKey, Suite> = {
  calacatta: {
    stone: {
      base: "#f1ece9",
      cloud: "#d8ced3",
      veins: [
        ["#74385a", 0.6, 3.2],
        ["#a3889a", 0.4, 1.2],
      ],
    },
    timber: ["#cbb398", "#8c6f52"],
    metal: { color: "#d8c29d", roughness: 0.24 },
    light: "#ffe8d4",
  },
  noir: {
    stone: {
      base: "#141217",
      cloud: "#2a2530",
      veins: [
        ["#efe9ec", 0.75, 1.8],
        ["#8a8390", 0.35, 0.9],
      ],
    },
    timber: ["#4b3b31", "#1f150d"],
    metal: { color: "#5e4838", roughness: 0.38 },
    light: "#f1e6ff",
  },
  travertine: {
    stone: { base: "#d9c7ad", cloud: "#efe3d0", veins: [["#a98b67", 1, 1]], travertine: true },
    timber: ["#7c5b41", "#3d2a1b"],
    metal: { color: "#8b6441", roughness: 0.46 },
    light: "#ffd6ab",
  },
};

/** Materials that a suite controls; scenes build their meshes with these. */
export class SuiteMaterials {
  readonly stone = new THREE.MeshStandardMaterial({ roughness: 0.22, metalness: 0 });
  readonly feature = new THREE.MeshStandardMaterial({ roughness: 0.18, metalness: 0 });
  readonly floor = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0 });
  readonly timber = new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0 });
  readonly timberFloor = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0 });
  readonly metal = new THREE.MeshStandardMaterial({ metalness: 1, roughness: 0.3 });
  readonly lights: THREE.Light[] = [];
  current: SuiteKey | null = null;
  private cache = new Map<string, THREE.Texture>();

  private texture(key: string, make: () => THREE.Texture) {
    let t = this.cache.get(key);
    if (!t) {
      t = make();
      this.cache.set(key, t);
    }
    return t;
  }

  apply(key: SuiteKey, stage?: Stage) {
    const suite = SUITES[key];
    const travertine = !!suite.stone.travertine;
    this.stone.map = this.texture(`${key}-stone`, () => stoneTexture(suite.stone, 11, 1));
    this.feature.map = this.texture(`${key}-feature`, () =>
      stoneTexture({ ...suite.stone, bookmatch: !travertine }, 23, 1),
    );
    this.floor.map = this.texture(`${key}-floor`, () => stoneTexture(suite.stone, 37, 3));
    this.timber.map = this.texture(`${key}-timber`, () => timberTexture(...suite.timber, 5, 1));
    this.timberFloor.map = this.texture(`${key}-timber-floor`, () =>
      timberTexture(...suite.timber, 9, 4),
    );
    for (const m of [this.stone, this.feature, this.floor]) {
      m.roughness = travertine ? 0.62 : key === "noir" ? 0.12 : 0.2;
      m.needsUpdate = true;
    }
    this.timber.needsUpdate = this.timberFloor.needsUpdate = true;

    const fromMetal = this.metal.color.clone();
    const toMetal = new THREE.Color(suite.metal.color);
    const fromRough = this.metal.roughness;
    const fromLights = this.lights.map((l) => l.color.clone());
    const toLight = new THREE.Color(suite.light);
    const first = this.current === null;
    this.current = key;
    const blend = (t: number) => {
      this.metal.color.lerpColors(fromMetal, toMetal, t);
      this.metal.roughness = fromRough + (suite.metal.roughness - fromRough) * t;
      this.lights.forEach((l, i) => l.color.lerpColors(fromLights[i], toLight, t));
    };
    if (first || !stage) blend(1);
    else return stage.tween(0.9, blend);
    stage?.invalidate();
    return Promise.resolve();
  }
}
