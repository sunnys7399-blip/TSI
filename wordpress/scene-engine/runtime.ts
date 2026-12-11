// Shared 3D runtime: picks the scene for a host element. The homepage gallery and the
// service families are separate chunks, so each page downloads only its own scene code.
export function mount(host: HTMLElement, onLost: () => void): () => void {
  let unmount: (() => void) | null = null;
  let cancelled = false;
  const ready =
    host.dataset.tsiScene === "home"
      ? import("./home").then((m) => m.mountHome(host, onLost))
      : import("./families").then((m) => m.mountService(host, onLost));
  ready.then((fn) => {
    if (cancelled) fn();
    else unmount = fn;
  }, onLost);
  return () => {
    cancelled = true;
    unmount?.();
  };
}
