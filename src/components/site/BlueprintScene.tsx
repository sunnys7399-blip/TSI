import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Color, CanvasTexture, SRGBColorSpace, type Group, type MeshStandardMaterial } from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { ConceptImage } from "./Elements";
import type { BlueprintCamera, BlueprintFinish, BlueprintLayout } from "@/lib/blueprint";

type Palette = {
  ivory: Color;
  copper: Color;
  charcoal: Color;
  forest: Color;
  beige: Color;
  taupe: Color;
  plum: Color;
  sage: Color;
};
// Read scene colours from the same design tokens used throughout the site.
function tokenColour(name: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new Color();
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
  ctx.fillRect(0, 0, 1, 1);
  const pixels = ctx.getImageData(0, 0, 1, 1).data;
  return new Color().setRGB(
    (pixels[0] ?? 0) / 255,
    (pixels[1] ?? 0) / 255,
    (pixels[2] ?? 0) / 255,
    SRGBColorSpace,
  );
}
function Controls({ settings }: { settings: BlueprintCamera }) {
  const { camera, gl, invalidate, size } = useThree();
  const controlsRef = useRef<OrbitControls | null>(null);
  const previousZoom = useRef(settings.zoom);
  const previousRotation = useRef(settings.rotation);
  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement);
    controlsRef.current = controls;
    controls.target.set(0, 0.6, 0);
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.minDistance = 8;
    controls.maxDistance = 23;
    controls.minPolarAngle = 0.01;
    controls.maxPolarAngle = Math.PI / 2.5;
    controls.addEventListener("change", () => invalidate());
    controls.update();
    return () => {
      controlsRef.current = null;
      controls.dispose();
    };
  }, [camera, gl, invalidate]);
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const framing = size.width < size.height * 1.2 ? 1.3 : 1;
    if (settings.view === "plan") camera.position.set(0, 17 * framing, 0.01);
    else camera.position.set(8 * framing, 8 * framing, 9 * framing);
    previousZoom.current = settings.zoom;
    previousRotation.current = settings.rotation;
    controls.update();
    invalidate();
  }, [settings.view, settings.reset, camera, invalidate, size.width, size.height]);
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    camera.position
      .sub(controls.target)
      .multiplyScalar(Math.exp(-(settings.zoom - previousZoom.current) * 0.16))
      .add(controls.target);
    previousZoom.current = settings.zoom;
    controls.update();
    invalidate();
  }, [settings.zoom, camera, invalidate]);
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    camera.position
      .sub(controls.target)
      .applyAxisAngle(camera.up, ((settings.rotation - previousRotation.current) * Math.PI) / 8)
      .add(controls.target);
    previousRotation.current = settings.rotation;
    controls.update();
    invalidate();
  }, [settings.rotation, camera, invalidate]);
  return null;
}
function Room({
  stage,
  palette,
  ready,
  layout,
  finish,
  settings,
}: {
  stage: number;
  palette: Palette;
  ready: () => void;
  layout: BlueprintLayout;
  finish: BlueprintFinish;
  settings: BlueprintCamera;
}) {
  const group = useRef<Group>(null);
  const announced = useRef(false);
  const floorMaterial = useRef<MeshStandardMaterial>(null);
  const wallMaterials = useRef<(MeshStandardMaterial | null)[]>([]);
  const detail = useRef<Group>(null);
  const { invalidate } = useThree();
  const reducedMotion = useRef(false);
  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);
  const floor =
    finish === "natural" ? palette.taupe : finish === "botanical" ? palette.beige : palette.ivory;
  const accent =
    finish === "natural" ? palette.copper : finish === "botanical" ? palette.sage : palette.plum;
  const textures = useMemo(() => {
    function makeTexture(kind: "wood" | "stone" | "plaster") {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 256;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = `#${(kind === "plaster" ? palette.ivory : kind === "stone" ? palette.beige : palette.taupe).getHexString()}`;
        ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = `#${palette.charcoal.getHexString()}`;
        for (let i = 0; i < 2200; i++) {
          ctx.globalAlpha = kind === "plaster" ? 0.035 : 0.07;
          ctx.fillRect(
            (i * 73) % 256,
            (i * 137) % 256,
            kind === "wood" ? 1 : 2,
            kind === "wood" ? 12 + (i % 26) : 1,
          );
        }
        ctx.strokeStyle = `#${palette.charcoal.getHexString()}`;
        ctx.globalAlpha = 0.13;
        if (kind === "wood")
          for (let x = 0; x < 256; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, 256);
            ctx.stroke();
          }
      }
      const t = new CanvasTexture(canvas);
      t.colorSpace = SRGBColorSpace;
      return t;
    }
    return {
      wood: makeTexture("wood"),
      stone: makeTexture("stone"),
      plaster: makeTexture("plaster"),
    };
  }, [palette]);
  useEffect(
    () => () => Object.values(textures).forEach((texture) => texture.dispose()),
    [textures],
  );
  useFrame((_, delta) => {
    if (!announced.current) {
      announced.current = true;
      ready();
    }
    if (!group.current) return;
    const target = stage === 0 ? 0.025 : 1;
    const next = reducedMotion.current
      ? target
      : group.current.scale.y +
        (target - group.current.scale.y) * (1 - Math.exp(-8 * Math.min(delta, 0.05)));
    group.current.scale.y = Math.abs(next - target) < 0.005 ? target : next;
    let moving = group.current.scale.y !== target;
    const blend = reducedMotion.current ? 1 : 1 - Math.exp(-8 * Math.min(delta, 0.05));
    const floorTarget = stage >= 2 ? floor : palette.charcoal;
    if (floorMaterial.current) {
      floorMaterial.current.color.lerp(floorTarget, blend);
      if (!floorMaterial.current.color.equals(floorTarget)) {
        if (
          Math.abs(floorMaterial.current.color.r - floorTarget.r) +
            Math.abs(floorMaterial.current.color.g - floorTarget.g) +
            Math.abs(floorMaterial.current.color.b - floorTarget.b) <
          0.002
        )
          floorMaterial.current.color.copy(floorTarget);
        else moving = true;
      }
    }
    for (const wall of wallMaterials.current)
      if (wall) wall.color.lerp(stage === 0 ? palette.copper : palette.ivory, blend);
    if (detail.current) {
      const detailTarget = stage === 3 ? 1 : 0.001;
      detail.current.scale.y += (detailTarget - detail.current.scale.y) * blend;
      if (Math.abs(detail.current.scale.y - detailTarget) < 0.005)
        detail.current.scale.y = detailTarget;
      else moving = true;
    }
    if (moving) invalidate();
  });
  useEffect(() => {
    invalidate();
  }, [stage, layout, finish, invalidate]);
  const textured = stage >= 2;
  const floorMap = finish === "natural" ? textures.wood : textures.stone;
  return (
    <>
      <ambientLight intensity={1.4} />
      <directionalLight position={[5, 10, 4]} intensity={3} color={palette.ivory} />
      <directionalLight position={[-5, 4, -4]} intensity={1.2} color={palette.copper} />
      <mesh position={[0, -0.07, 0]}>
        <boxGeometry args={[7.6, 0.12, 5.6]} />
        <meshStandardMaterial
          ref={floorMaterial}
          map={textured ? floorMap : null}
          roughness={0.8}
        />
      </mesh>
      <gridHelper
        args={[7.6, 38, palette.copper, palette.taupe]}
        position={[0, 0.002, 0]}
        visible={stage === 0}
      />
      <group ref={group}>
        {(
          [
            { pos: [-3.5, 1.25, 0], size: [0.16, 2.5, 5] },
            { pos: [0, 1.25, -2.5], size: [7, 2.5, 0.16] },
            { pos: [1.3, 1.25, -1.1], size: [0.12, 2.5, 2.7] },
            { pos: [2.4, 1.25, 0.2], size: [2.3, 2.5, 0.12] },
          ] as { pos: [number, number, number]; size: [number, number, number] }[]
        )
          .filter((_, index) => layout === "zoned" || index < 2)
          .map((wall, i) => (
            <mesh key={i} position={wall.pos}>
              <boxGeometry args={wall.size} />
              <meshStandardMaterial
                ref={(mat) => {
                  wallMaterials.current[i] = mat;
                }}
                wireframe={stage === 0}
                roughness={0.92}
                map={textured ? textures.plaster : null}
              />
            </mesh>
          ))}
        {/* Abstract layout volumes, not photorealistic model substitutes. */}
        <mesh position={layout === "open" ? [-0.5, 0.32, -1.25] : [-1.3, 0.32, -1.25]}>
          <boxGeometry args={[2.7, 0.64, 0.9]} />
          <meshStandardMaterial
            color={palette.ivory}
            map={textured ? textures.plaster : null}
            roughness={0.95}
            wireframe={stage < 2}
          />
        </mesh>
        <mesh position={layout === "open" ? [-0.5, 0.2, 0.1] : [-1.3, 0.2, 0.1]}>
          <cylinderGeometry args={[0.7, 0.7, 0.4, 40]} />
          <meshStandardMaterial
            color={palette.beige}
            map={textured ? textures.stone : null}
            wireframe={stage < 2}
            roughness={0.65}
          />
        </mesh>
        <mesh position={[-2.4, 0.4, 1.25]}>
          <boxGeometry args={[0.9, 0.8, 0.9]} />
          <meshStandardMaterial color={textured ? accent : palette.forest} wireframe={stage < 2} />
        </mesh>
        <mesh position={layout === "open" ? [2.35, 0.28, 0.4] : [2.35, 0.28, -1.3]}>
          <boxGeometry args={[1.5, 0.56, 1.9]} />
          <meshStandardMaterial color={textured ? accent : palette.ivory} wireframe={stage < 2} />
        </mesh>
        <group ref={detail} scale={[1, 0.001, 1]}>
          {/* Layered abstract finish volumes remain in the same architectural study. */}
          <mesh position={layout === "open" ? [-0.5, 0.04, 0.1] : [-1.3, 0.04, 0.1]}>
            <boxGeometry args={[3.5, 0.05, 2.5]} />
            <meshStandardMaterial color={palette.beige} map={textures.plaster} roughness={1} />
          </mesh>
          <mesh position={layout === "open" ? [-0.5, 0.82, -1.55] : [-1.3, 0.82, -1.55]}>
            <boxGeometry args={[2.7, 0.5, 0.22]} />
            <meshStandardMaterial color={accent} map={textures.plaster} roughness={1} />
          </mesh>
          <mesh position={[-1.3, 1.55, -2.39]}>
            <boxGeometry args={[1.7, 0.9, 0.05]} />
            <meshStandardMaterial color={palette.taupe} map={textures.wood} roughness={0.6} />
          </mesh>
          <mesh position={[-1.3, 1.55, -2.35]}>
            <boxGeometry args={[1.5, 0.7, 0.05]} />
            <meshStandardMaterial color={accent} map={textures.plaster} roughness={0.9} />
          </mesh>
        </group>
      </group>
      <Controls settings={settings} />
    </>
  );
}
export default function BlueprintScene({
  stage,
  layout,
  finish,
  settings,
}: {
  stage: number;
  layout: BlueprintLayout;
  finish: BlueprintFinish;
  settings: BlueprintCamera;
}) {
  const [palette, setPalette] = useState<Palette | null>(null);
  const [isReady, setReady] = useState(false);
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => {
    const probe = document.createElement("canvas");
    const context = probe.getContext("webgl2") ?? probe.getContext("webgl");
    setSupported(Boolean(context));
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  }, []);
  useEffect(() => {
    setPalette({
      ivory: tokenColour("ivory"),
      copper: tokenColour("copper"),
      charcoal: tokenColour("charcoal"),
      forest: tokenColour("forest"),
      beige: tokenColour("beige"),
      taupe: tokenColour("taupe"),
      plum: tokenColour("plum"),
      sage: tokenColour("sage"),
    });
  }, []);
  if (supported === false) return <ConceptImage image="hero" className="h-full w-full" />;
  if (!palette || supported === null) return <div className="h-full" />;
  return (
    <div
      className="h-full w-full"
      data-scene-ready={isReady ? "true" : undefined}
      data-layout={layout}
      data-finish={finish}
      data-view={settings.view}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
        camera={{ position: [8, 8, 9], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
        fallback={<ConceptImage image="hero" className="h-full w-full" />}
      >
        <Room
          stage={stage}
          palette={palette}
          ready={() => setReady(true)}
          layout={layout}
          finish={finish}
          settings={settings}
        />
      </Canvas>
    </div>
  );
}
