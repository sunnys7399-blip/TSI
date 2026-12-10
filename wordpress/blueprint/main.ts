// Entry WordPress loads as blueprint.js?ver=…; the app (and React) lives in hashed chunks that
// every chunk imports by the same URL, so the version query cannot load React twice. Vite's
// small preload helper stays here, so the browser may evaluate this file a second time without
// the query; that run is harmless because mount() skips hosts that already have a shadow root.
void import("./mount").then((m) => m.mountAll());
