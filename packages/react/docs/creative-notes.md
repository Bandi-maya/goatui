# Creative tool UI: wiring notes

New files only. `src/creative.ts` is a local barrel for tests; per the parent, append exports at the END of `src/index.ts` instead.

## 1. src/index.ts (append at END)
```ts
export * from "./creative";
```
Names: ImageCropFrame, AspectRatioPicker, DEFAULT_ASPECT_RATIOS, AdjustmentSlidersPanel, FilterStrip, LayersPanel, ClipScrubber, BrushSizePicker, CanvasToolbar, ColorSwatchPicker, DEFAULT_SWATCHES, CanvasRuler, ZoomControl, ZOOM_STEPS, EditHistoryList, moveRect, resizeRect, formatTimecode, plus types (CropRect, AspectRatioOption, Adjustment, FilterOption, Layer, ClipMarker, CanvasTool, Swatch, HistoryEntry).
Collision check was against my own tree only (Editor, Media, Theming, Forms not visible to me). Names carry creative-specific words (Crop, Clip, Canvas, Edit) to dodge generic ones. Likeliest clashes: `Layer`, `Swatch`, `Adjustment`, `FilterOption`, `HistoryEntry` types and helpers `moveRect`, `resizeRect`, `formatTimecode`. Rename any of these at export time with `as`.

## 2. app/docs/package/components-data.ts
`import { GALLERY_DOCS_G } from "./gallery-docs-g";` and before the marker `  ...GALLERY_DOCS_G,`

## 3. app/docs/package/component-demo.tsx
`import { GALLERY_DEMOS_G } from "./gallery-demos-g";` and `  ...GALLERY_DEMOS_G,`

## 4. app/docs/package/component-families.ts
Add `"Creative tools",` to FAMILY_ORDER (before "Other"). Add to SLUG_FAMILY:
```ts
  // Creative tools
  "image-crop-frame": "Creative tools", "aspect-ratio-picker": "Creative tools", "adjustment-sliders-panel": "Creative tools", "filter-strip": "Creative tools",
  "layers-panel": "Creative tools", "clip-scrubber": "Creative tools", "brush-size-picker": "Creative tools", "canvas-toolbar": "Creative tools",
  "color-swatch-picker": "Creative tools", "canvas-ruler": "Creative tools", "zoom-control": "Creative tools", "edit-history-list": "Creative tools",
```

## 5. README.md
Add the line (and bump the count by 12):
`- **Creative tools**: AdjustmentSlidersPanel, AspectRatioPicker, BrushSizePicker, CanvasRuler, CanvasToolbar, ClipScrubber, ColorSwatchPicker, EditHistoryList, FilterStrip, ImageCropFrame, LayersPanel, ZoomControl`

## 6. Notes
- ColorSwatchPicker swatches are data, so they use hex values and an inline background (the only inline colours in the package). The default palette has no purple, violet or magenta, and both blacks are neutral (Jet black #0a0a0a, Leather black #1c1b1a).
- Bandi's no-purple rule was given for swatches. Component chrome uses theme tokens, so a purple theme would still tint it. Check the tokens.
- ImageCropFrame resizes from the bottom-right corner only. Four-corner and edge handles are not built.
- Keyboard: radio groups use arrow keys that select; CanvasToolbar arrows move focus only.
- Pointer drag is not covered by jsdom tests (no layout). Keyboard paths and the math are tested.
