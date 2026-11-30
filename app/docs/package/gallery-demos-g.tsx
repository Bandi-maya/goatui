"use client";

import * as React from "react";
import { AdjustmentSlidersPanel, AspectRatioPicker, BrushSizePicker, CanvasRuler, CanvasToolbar, ClipScrubber, ColorSwatchPicker, EditHistoryList, FilterStrip, ImageCropFrame, LayersPanel, ZoomControl } from "@goatui/react";

const PHOTO = "data:image/svg+xml;utf8," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='320' height='200'><rect width='320' height='200' fill='#6b6b6b'/><circle cx='110' cy='90' r='50' fill='#f5b301'/><rect x='170' y='60' width='110' height='100' fill='#0891b2'/></svg>");

function AdjustDemo() {
  const [v, setV] = React.useState<Record<string, number>>({ exp: 20 });
  return <div className="max-w-xs"><AdjustmentSlidersPanel values={v} onValueChange={(id, n) => setV((p) => ({ ...p, [id]: n }))} adjustments={[{ id: "exp", label: "Exposure" }, { id: "con", label: "Contrast" }, { id: "sat", label: "Saturation" }, { id: "warm", label: "Warmth" }]} /></div>;
}

function LayersDemo() {
  const [layers, setLayers] = React.useState([{ id: "t", name: "Title text" }, { id: "s", name: "Shadow", visible: false }, { id: "p", name: "Photo", locked: true }]);
  const [sel, setSel] = React.useState("t");
  const patch = (id: string, p: object) => setLayers((ls) => ls.map((l) => (l.id === id ? { ...l, ...p } : l)));
  const move = (id: string, dir: "up" | "down") => setLayers((ls) => { const i = ls.findIndex((l) => l.id === id), j = dir === "up" ? i - 1 : i + 1; if (j < 0 || j >= ls.length) return ls; const c = [...ls]; [c[i], c[j]] = [c[j], c[i]]; return c; });
  return <div className="max-w-xs"><LayersPanel layers={layers} selectedId={sel} onSelect={setSel} onToggleVisible={(id, visible) => patch(id, { visible })} onToggleLocked={(id, locked) => patch(id, { locked })} onMove={move} /></div>;
}

function HistoryDemo() {
  const entries = [{ id: "1", label: "Open photo" }, { id: "2", label: "Crop 1:1", detail: "2 min" }, { id: "3", label: "Brighten", detail: "1 min" }, { id: "4", label: "Apply Mono", detail: "now" }];
  const [cur, setCur] = React.useState("3");
  const i = entries.findIndex((e) => e.id === cur);
  return <div className="max-w-xs"><EditHistoryList entries={entries} currentId={cur} onJump={setCur} onUndo={() => i > 0 && setCur(entries[i - 1].id)} onRedo={() => i < entries.length - 1 && setCur(entries[i + 1].id)} /></div>;
}

function RulerDemo() {
  const [g, setG] = React.useState([200]);
  return <CanvasRuler length={500} guides={g} onAddGuide={(p) => setG((x) => [...x, p])} onRemoveGuide={(p) => setG((x) => x.filter((y) => y !== p))} />;
}

/** Demos keyed by docs slug: Creative tool UI. */
export const GALLERY_DEMOS_G: Record<string, () => React.ReactElement> = {
  "image-crop-frame": () => <div className="max-w-sm"><ImageCropFrame defaultValue={{ x: 15, y: 15, w: 60, h: 60 }}><img src={PHOTO} alt="Sample" className="block w-full" draggable={false} /></ImageCropFrame></div>,
  "aspect-ratio-picker": () => <AspectRatioPicker defaultValue="1:1" />,
  "adjustment-sliders-panel": () => <AdjustDemo />,
  "filter-strip": () => <div className="max-w-md"><FilterStrip previewSrc={PHOTO} filters={[{ id: "none", name: "None" }, { id: "mono", name: "Mono", css: "grayscale(1)" }, { id: "warm", name: "Warm", css: "sepia(0.5) saturate(1.3)" }, { id: "fade", name: "Fade", css: "contrast(0.85) brightness(1.1)" }, { id: "punch", name: "Punch", css: "contrast(1.3) saturate(1.4)" }]} /></div>,
  "layers-panel": () => <LayersDemo />,
  "clip-scrubber": () => <div className="max-w-md"><ClipScrubber duration={92} defaultValue={18} markers={[{ time: 30, label: "Intro end" }, { time: 64, label: "Chorus" }]} /></div>,
  "brush-size-picker": () => <BrushSizePicker defaultValue={8} />,
  "canvas-toolbar": () => <CanvasToolbar defaultValue="brush" tools={[{ id: "move", label: "Move", icon: "↖", shortcut: "V" }, { id: "brush", label: "Brush", icon: "✎", shortcut: "B" }, { id: "erase", label: "Eraser", icon: "⌫", shortcut: "E" }, { id: "text", label: "Text", icon: "T", shortcut: "T" }, { id: "fill", label: "Fill", icon: "▣", disabled: true }]} />,
  "color-swatch-picker": () => <div className="max-w-xs"><ColorSwatchPicker defaultValue="#0a0a0a" /></div>,
  "canvas-ruler": () => <RulerDemo />,
  "zoom-control": () => <ZoomControl defaultValue={100} onFit={() => {}} />,
  "edit-history-list": () => <HistoryDemo />,
};
