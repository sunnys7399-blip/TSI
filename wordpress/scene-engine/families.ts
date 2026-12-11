// Service scene families: added in the next milestone (M4). Until then a service host
// reports failure, so its poster and server-rendered description stay visible.
export function mountService(_host: HTMLElement, _onLost: () => void): () => void {
  throw new Error("Service scenes are not built yet");
}
