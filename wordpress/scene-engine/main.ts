// Entry loaded on pages with a 3D scene. It holds no Three.js code: it decides whether and
// when to load the shared runtime (a separate chunk), and keeps the poster when it should not.
//   - No WebGL                      → poster stays, with a short note.
//   - Reduced motion or Save-Data,
//     or the visitor turned 3D off  → poster plus a "Show the 3D view" button (opt-in).
//   - Otherwise                     → loads when the scene comes near the viewport.
type Unmount = () => void;

const STORE = "tsi-3d";
const hosts = Array.from(document.querySelectorAll<HTMLElement>("[data-tsi-scene]"));
const unmounts = new Map<HTMLElement, Unmount>();

function webgl() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function preference(): "on" | "off" | null {
  try {
    const value = localStorage.getItem(STORE);
    return value === "on" || value === "off" ? value : null;
  } catch {
    return null;
  }
}
function remember(value: "on" | "off") {
  try {
    localStorage.setItem(STORE, value);
  } catch {
    /* storage unavailable: the choice lasts for this page only */
  }
}

function ui(host: HTMLElement) {
  return {
    toggle: host.querySelector<HTMLButtonElement>("[data-tsi-scene-toggle]"),
    status: host.querySelector<HTMLElement>("[data-tsi-scene-status]"),
  };
}

function setState(host: HTMLElement, state: string, message = "") {
  host.dataset.state = state;
  const { toggle, status } = ui(host);
  if (status) status.textContent = message;
  if (!toggle) return;
  toggle.hidden = state === "unsupported" || state === "loading";
  toggle.textContent = state === "ready" ? "Turn off 3D view" : "Show the 3D view";
}

async function load(host: HTMLElement) {
  if (unmounts.has(host) || host.dataset.state === "loading") return;
  setState(host, "loading", "Loading the 3D view…");
  try {
    const runtime = await import("./runtime");
    const unmount = runtime.mount(host, () =>
      setState(host, "lost", "The 3D view stopped. The still image is shown instead."),
    );
    unmounts.set(host, unmount);
    setState(host, "ready");
  } catch (error) {
    console.error("[TSI] 3D view could not start", error);
    setState(host, "error", "The 3D view could not start. The still image is shown instead.");
  }
}

function unload(host: HTMLElement) {
  unmounts.get(host)?.();
  unmounts.delete(host);
  setState(host, "optin");
}

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const saveData =
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      void load(entry.target as HTMLElement);
    }
  },
  { rootMargin: "300px 0px" },
);

for (const host of hosts) {
  const { toggle } = ui(host);
  if (!webgl()) {
    setState(
      host,
      "unsupported",
      "3D is not available in this browser; the still image shows the concept.",
    );
    continue;
  }
  toggle?.addEventListener("click", () => {
    if (unmounts.has(host)) {
      remember("off");
      unload(host);
    } else {
      remember("on");
      void load(host);
    }
  });
  const choice = preference();
  if (choice === "off" || (choice !== "on" && (motionQuery.matches || saveData))) {
    setState(host, "optin");
  } else {
    setState(host, "waiting");
    observer.observe(host);
  }
}
