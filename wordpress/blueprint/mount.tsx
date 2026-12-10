/**
 * Mounts the React Living Blueprint into every [data-tsi-blueprint] element that the
 * TSI Studio Core plugin renders.
 *
 * The section renders inside a shadow root so the site's Tailwind styles (including its
 * reset) cannot leak into the WordPress page, and theme styles cannot break the section.
 */
import { createRoot } from "react-dom/client";
import { LivingBlueprint } from "@/components/site/LivingBlueprint";
import css from "./blueprint.css?inline";

// Brand tokens the WordPress child theme defines; they override the React defaults so one
// palette drives the theme, the plugin and the 3D scene.
const themeTokens = [
  "ivory",
  "cream",
  "charcoal",
  "charcoal-deep",
  "copper",
  "copper-deep",
  "copper-soft",
  "taupe",
  "forest",
  "beige",
  "line",
];
// BlueprintScene reads these from <html> (tokenColour in BlueprintScene.tsx).
const sceneTokens = ["ivory", "copper", "charcoal", "forest", "beige", "taupe", "plum", "sage"];

function mount(host: HTMLElement) {
  if (host.shadowRoot) return;
  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  // Shadow roots have no :root, so the design tokens are scoped to the host element instead.
  style.textContent = css.replaceAll(":root", ":host");
  shadow.append(style);

  const page = getComputedStyle(document.documentElement);
  for (const name of themeTokens) {
    const value = page.getPropertyValue(`--tsi-color-${name}`).trim();
    if (value) host.style.setProperty(`--${name}`, value);
  }
  const resolved = getComputedStyle(host);
  for (const name of sceneTokens) {
    document.documentElement.style.setProperty(
      `--${name}`,
      resolved.getPropertyValue(`--${name}`).trim(),
    );
  }

  const container = document.createElement("div");
  shadow.append(container);
  createRoot(container).render(<LivingBlueprint />);
}

// Exported and called by main.ts: package.json declares "sideEffects": false, so a bare
// top-level call here would be tree-shaken away.
export function mountAll() {
  document.querySelectorAll<HTMLElement>("[data-tsi-blueprint]").forEach(mount);
}
