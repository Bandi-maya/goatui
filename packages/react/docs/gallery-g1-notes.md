# Gallery batches G1 to G7 (Backgrounds, Effects, Heroes): shared-file edits

New code lives in new files. These are the only edits to files other workers may also touch. All are already applied in the attached patch; listed so the integrator can re-apply them mechanically.

1. `packages/react/src/index.ts`: block appended at the END, starting with the comment `// Gallery families (Backgrounds, Effects, Heroes), batch G1` (23 export lines plus `export { type GoatTone }`), then blocks `// Gallery families, batch G2` (7 exports) and `batch G3` (17 exports) `batch G4` (11 exports) and `batch G5` (8 exports).
2. `packages/react/src/styles/index.css`: one line added right after `@import "./tokens.css";`:
   `@import "./gallery.css";`
   (gallery.css is new and holds the keyframes: goat-drift, goat-beam, goat-twinkle, goat-wave, goat-sonar, goat-caret and a reduced-motion rule. It also defines a few extra keyframes that other gallery families may reuse.)
3. `app/docs/package/components-data.ts`: first line `import { GALLERY_DOCS } from "./gallery-docs";` and `  ...GALLERY_DOCS,` as the last entry of `COMPONENT_DOCS` (before `];`).
4. `app/docs/package/component-demo.tsx`: second line `import { GALLERY_DEMOS } from "./gallery-demos";` and `  ...GALLERY_DEMOS,` as the last entry of `DEMOS`.

New files: `src/lib/gallery-utils.ts` (seeded random, tone helper), `src/styles/gallery.css` (adds goat-ripple-dot), `src/lib/pricing-types.ts`, `app/docs/package/gallery-docs.ts`, `app/docs/package/gallery-demos.tsx`, 93 component files, 9 test files, plus src/lib/use-canvas-loop.ts (canvas helper).
