import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ConceptImage, SectionHeading } from "./Elements";
import { RotateCcw, RotateCw, ZoomIn, ZoomOut, View, Grid2X2, Undo2 } from "lucide-react";
import {
  blueprintFinishes,
  blueprintZoom,
  type BlueprintLayout,
  type BlueprintFinish,
  type BlueprintCamera,
} from "@/lib/blueprint";

const BlueprintScene = lazy(() => import("./BlueprintScene"));
const stages = ["Blueprint", "Structure", "Materials", "Finished Space"];
export function LivingBlueprint() {
  const [stage, setStage] = useState(0);
  const [visible, setVisible] = useState(false);
  const [layout, setLayout] = useState<BlueprintLayout>("zoned");
  const [finish, setFinish] = useState<BlueprintFinish>("natural");
  const [settings, setSettings] = useState<BlueprintCamera>({
    view: "perspective",
    zoom: 0,
    rotation: 0,
    reset: 0,
  });
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      id="living-blueprint"
      ref={ref}
      className="bg-charcoal-deep text-ivory section-y overflow-hidden"
    >
      <div className="container-site">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading dark eyebrow="FROM IDEA TO REALITY">
            See the Possibilities
            <br />
            Take Shape.
          </SectionHeading>
          <p className="text-ivory/65 text-sm max-w-sm">
            A line becomes a wall. A layout becomes a room. Thoughtful decisions bring a space to
            life.
          </p>
        </div>
        <div className="border-y border-line-dark mt-10 py-4 flex flex-wrap justify-between gap-4 items-center">
          <div className="flex flex-wrap gap-2 items-center" role="group" aria-label="Room layout">
            <span className="text-xs text-ivory/55 mr-2">Layout</span>
            {(["open", "zoned"] as const).map((option) => (
              <Button
                key={option}
                variant="scene"
                disabled={stage === 3}
                aria-pressed={layout === option}
                onClick={() => setLayout(option)}
                className="text-xs"
              >
                {option === "open" ? "Open Plan" : "Zoned Plan"}
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Camera controls">
            <Button
              variant="scene"
              size="icon"
              disabled={stage === 3}
              aria-label="Perspective view"
              title="Perspective view"
              aria-pressed={settings.view === "perspective"}
              onClick={() => setSettings((s) => ({ ...s, view: "perspective" }))}
            >
              <View />
            </Button>
            <Button
              variant="scene"
              size="icon"
              disabled={stage === 3}
              aria-label="Top view"
              title="Top view"
              aria-pressed={settings.view === "plan"}
              onClick={() => setSettings((s) => ({ ...s, view: "plan" }))}
            >
              <Grid2X2 />
            </Button>
            <Button
              variant="scene"
              size="icon"
              disabled={stage === 3}
              aria-label="Rotate left"
              title="Rotate left"
              onClick={() => setSettings((s) => ({ ...s, rotation: s.rotation - 1 }))}
            >
              <RotateCcw />
            </Button>
            <Button
              variant="scene"
              size="icon"
              disabled={stage === 3}
              aria-label="Rotate right"
              title="Rotate right"
              onClick={() => setSettings((s) => ({ ...s, rotation: s.rotation + 1 }))}
            >
              <RotateCw />
            </Button>
            <Button
              variant="scene"
              size="icon"
              disabled={stage === 3 || settings.zoom <= -2}
              aria-label="Zoom out"
              title="Zoom out"
              onClick={() => setSettings((s) => ({ ...s, zoom: blueprintZoom(s.zoom, -1) }))}
            >
              <ZoomOut />
            </Button>
            <Button
              variant="scene"
              size="icon"
              disabled={stage === 3 || settings.zoom >= 3}
              aria-label="Zoom in"
              title="Zoom in"
              onClick={() => setSettings((s) => ({ ...s, zoom: blueprintZoom(s.zoom, 1) }))}
            >
              <ZoomIn />
            </Button>
            <Button
              variant="scene"
              size="icon"
              disabled={stage === 3}
              aria-label="Reset view"
              title="Reset view"
              onClick={() =>
                setSettings((s) => ({
                  view: "perspective",
                  zoom: 0,
                  rotation: 0,
                  reset: s.reset + 1,
                }))
              }
            >
              <Undo2 />
            </Button>
          </div>
        </div>
        <div
          className="relative h-[360px] sm:h-[460px] lg:h-[520px] overflow-hidden"
          aria-label="The Living Blueprint architectural study"
        >
          {stage === 3 ? (
            <ConceptImage image="hero" className="h-full w-full" />
          ) : visible ? (
            <Suspense
              fallback={
                <div className="h-full flex items-center justify-center text-ivory/60 text-sm">
                  Preparing the blueprint…
                </div>
              }
            >
              <BlueprintScene stage={stage} layout={layout} finish={finish} settings={settings} />
            </Suspense>
          ) : (
            <div className="h-full" />
          )}
          <div className="absolute top-5 left-0 pointer-events-none">
            <p className="eyebrow text-copper-soft text-[10px]">THE LIVING BLUEPRINT</p>
            <p className="font-display text-2xl mt-2">{stages[stage]}</p>
          </div>
        </div>
        {stage === 2 && (
          <div
            className="flex flex-wrap gap-4 items-center pb-5"
            role="group"
            aria-label="Material palette"
          >
            <span className="text-xs text-ivory/55">Palette</span>
            {blueprintFinishes.map((option) => (
              <Button
                key={option.id}
                variant="scene"
                aria-label={option.label}
                title={option.label}
                aria-pressed={finish === option.id}
                onClick={() => setFinish(option.id)}
                className="h-10 px-3 text-xs"
              >
                <span
                  className={`size-5 shrink-0 rounded-full border border-ivory/30 ${option.swatch}`}
                />
                {option.label.split(" · ")[0]}
              </Button>
            ))}
          </div>
        )}
        <div className="border-t border-line-dark pt-6 flex flex-wrap justify-between gap-6 items-center">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Design stages">
            {stages.map((label, i) => (
              <Button
                key={label}
                variant="scene"
                aria-pressed={stage === i}
                onClick={() => setStage(i)}
                className="text-xs h-10 px-4"
              >
                <span className="opacity-55 mr-1">0{i + 1}</span>
                {label}
              </Button>
            ))}
          </div>
          <p className="text-xs text-ivory/50">
            {stage === 3 ? "Conceptual Design Study" : "Architectural concept · 3D study"}
          </p>
        </div>
      </div>
    </section>
  );
}
