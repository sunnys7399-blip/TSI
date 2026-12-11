# Infinity Atelier V8: decisions

1. **Vanilla Three.js for the shared engine, not React Three Fiber.** One small module loader
   (`scene.js`) decides when to fetch a single Three.js chunk; scenes are plain functions. No
   React runtime or hydration on WordPress pages. The existing R3F Living Blueprint is kept and
   moved to the Process page.
2. **Native scroll, no GSAP or Lenis.** The camera follows `window.scrollY` with exponential
   smoothing. No scroll hijacking, no extra dependency or licence question.
3. **Procedural materials, no model or texture files.** Stone, timber and textile are drawn on
   canvases from seeded noise. Nothing to license, nothing large to download. Stone names
   describe a look only, never sourcing.
4. **Demand rendering.** Frames are drawn only while the camera or a material is changing and
   the canvas is on screen. DPR is capped at 2 (1.5 on small or low-core devices).
5. **Poster first.** Every scene host prints a real image and the text lives in the page.
   No WebGL keeps the poster. Reduced motion or Save-Data shows the poster with an opt-in
   "Show the 3D view" button; the choice is remembered.
6. **Theme slug kept as `tsi-hello-child`.** Renaming it would deactivate the live theme. The
   package name in the V8 pack (`tsi-studio-child-theme.zip`) is noted, not applied.
7. **Indexing.** The site stays `noindex` until owner approval. Services get an `index_state`
   meta when the V8 content is imported (M3).
8. **Colour tokens are approximations.** Kept as CSS variables; the 3D scene reads the same
   variables, so a palette change follows through.
9. **Public repository.** Only the V8 service files and the scene/service/brand data are
   committed. Internal planning documents from the pack stay out of the repository.
10. **Homepage built from blocks.** Every heading, paragraph and button is an ordinary block;
    shortcodes only render the scene, the material controls and lists from post types.
