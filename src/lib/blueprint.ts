/** Browser-safe viewer options shared by the controls and the lazy scene. */
export type BlueprintLayout = "open" | "zoned";
export type BlueprintFinish = "natural" | "botanical" | "mineral";
export type BlueprintView = "perspective" | "plan";
export type BlueprintCamera = {
  view: BlueprintView;
  zoom: number;
  rotation: number;
  reset: number;
};
export const blueprintFinishes: { id: BlueprintFinish; label: string; swatch: string }[] = [
  { id: "natural", label: "Natural · warm timber", swatch: "bg-taupe" },
  { id: "botanical", label: "Botanical · sage & stone", swatch: "bg-forest" },
  { id: "mineral", label: "Mineral · ivory & plum", swatch: "bg-plum" },
];
export function blueprintZoom(current: number, step: number): number {
  return Math.max(-2, Math.min(3, current + step));
}
