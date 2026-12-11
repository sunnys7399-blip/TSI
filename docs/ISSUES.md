# Infinity Atelier V8: open issues

| # | Issue | Impact | Next step |
|---|---|---|---|
| 1 | Service scene families not built (`families.ts` placeholder). | Service pages show the poster only. | M4. |
| 2 | WebGL-unavailable and reduced-motion paths not browser-tested. | Fallback behaviour unproven. | Test with WebGL disabled and reduced motion emulated. |
| 3 | Mobile framing of the Atelier view puts the vignette near the right edge. | Material change partly hidden on phones. | Portrait-specific camera targets. |
| 4 | Home Three.js chunk is 571 KB raw (145 KB gzip). | Within budget; Vite warns. | Share one Three.js chunk across scenes in M4. |
| 5 | Enquiry form still opens WhatsApp and stores nothing. | No CRM record. | M5: private inquiry CPT, honeypot, rate limit, consent. |
| 6 | Process page still uses the earlier step wording; home uses the V8 five steps. | Two wordings. | Align when the Process page is rebuilt. |
| 7 | Service featured images (cards, Open Graph) come from the 8 Lovable concepts and some do not match the service (e.g. Living Room shows a bedroom). The 3D module now uses a family-matched poster (`_tsi_scene_poster`). | Cards can mislead. | Owner picks featured images, or commission per-family concept renders. |
| 8 | Hub intros fall back to the generic services line. | Thin hub copy. | Owner adds each service group's description in WordPress (Services > Service groups). |
| 9 | Service pages not screenshot-tested at mobile widths (browser window could not be resized). | Layout reuses the prose template already checked on other pages. | Include in the M6 viewport matrix. |
