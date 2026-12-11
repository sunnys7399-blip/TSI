# Infinity Atelier V8: open issues

| # | Issue | Impact | Next step |
|---|---|---|---|
| 1 | Service scene families not built (`families.ts` placeholder). | Service pages show the poster only. | M4. |
| 2 | WebGL-unavailable and reduced-motion paths not browser-tested. | Fallback behaviour unproven. | Test with WebGL disabled and reduced motion emulated. |
| 3 | Mobile framing of the Atelier view puts the vignette near the right edge. | Material change partly hidden on phones. | Portrait-specific camera targets. |
| 4 | Home Three.js chunk is 571 KB raw (145 KB gzip). | Within budget; Vite warns. | Share one Three.js chunk across scenes in M4. |
| 5 | Enquiry form still opens WhatsApp and stores nothing. | No CRM record. | M5: private inquiry CPT, honeypot, rate limit, consent. |
| 6 | Process page still uses the earlier step wording; home uses the V8 five steps. | Two wordings. | Align when the Process page is rebuilt. |
