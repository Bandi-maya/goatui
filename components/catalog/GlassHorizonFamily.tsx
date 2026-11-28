"use client";

import React from "react";
import { GlassSwitch, GlassSlider, GlassSegmentedControl } from "./horizonx/glass-controls";
import { GlassCheckbox, GlassRadio, GlassBadge, GlassChip, GlassProgressBar } from "./horizonx/glass-controls2";
import { GlassTooltip, GlassPopover } from "./horizonx/glass-overlays";
import { GlassDropdownMenu, GlassToast } from "./horizonx/glass-menus";
import { GlassTextInput, GlassTextarea, GlassSelect } from "./horizonx/glass-fields";

/* Canvas liquid glass controls (TSX). Each control paints its own glass; ink and layout live in GlassHorizonFamily.css. */

function Wrap({ children }: { children: React.ReactNode }) {
  return <div className="ghx-wrap">{children}</div>;
}

export function GlassSwitchDemo() {
  return <Wrap><GlassSwitch /><GlassSwitch defaultChecked /></Wrap>;
}
export function GlassSliderDemo() {
  return <Wrap><GlassSlider defaultValue={40} /></Wrap>;
}
export function GlassSegmentedDemo() {
  return <Wrap><GlassSegmentedControl options={["Day", "Week", "Month"]} defaultValue="Week" /></Wrap>;
}
export function GlassTooltipDemo() {
  return <Wrap><GlassTooltip label="Shutter speed"><span className="ghx-link" tabIndex={0}>Hover or focus me</span></GlassTooltip></Wrap>;
}
export function GlassPopoverDemo() {
  return <Wrap><GlassPopover buttonLabel="Details" title="Session" lines={["24 photos", "Edited 12", "Exported 4"]} /></Wrap>;
}
export function GlassMenuDemo() {
  return <Wrap><GlassDropdownMenu buttonLabel="Export" items={["JPEG", "PNG", "TIFF", "Original"]} /></Wrap>;
}
export function GlassToastDemo() {
  const [show, setShow] = React.useState(false);
  return (
    <Wrap>
      <button type="button" className="ghx-btn" onClick={() => setShow(true)}>Show toast</button>
      <GlassToast message="Photo exported" actionLabel="Undo" show={show} onDismiss={() => setShow(false)} />
    </Wrap>
  );
}
export function GlassCheckboxDemo() {
  const [a, setA] = React.useState(true);
  const [b, setB] = React.useState(false);
  return <Wrap><GlassCheckbox label="Auto enhance" checked={a} onChange={setA} /><GlassCheckbox label="RAW + JPEG" checked={b} onChange={setB} /></Wrap>;
}
export function GlassRadioDemo() {
  const [v, setV] = React.useState("jpeg");
  return <Wrap>{["jpeg", "png", "tiff"].map((o) => <GlassRadio key={o} label={o.toUpperCase()} checked={v === o} onSelect={() => setV(o)} />)}</Wrap>;
}
export function GlassBadgeDemo() {
  return <Wrap><GlassBadge text="3 new" /><GlassBadge text="PRO" tone="neutral" /></Wrap>;
}
export function GlassChipDemo() {
  const [sel, setSel] = React.useState<string[]>(["People"]);
  return <Wrap>{["People", "Nature", "Urban"].map((c) => <GlassChip key={c} label={c} active={sel.includes(c)} onChange={(on) => setSel(on ? [...sel, c] : sel.filter((x) => x !== c))} />)}</Wrap>;
}
export function GlassProgressDemo() {
  const [v, setV] = React.useState(40);
  React.useEffect(() => { const iv = setInterval(() => setV((x) => (x >= 96 ? 24 : x + 8)), 1600); return () => clearInterval(iv); }, []);
  return <Wrap><GlassProgressBar value={v} /></Wrap>;
}
export function GlassTextInputDemo() {
  return <Wrap><GlassTextInput placeholder="Type here" /></Wrap>;
}
export function GlassTextareaDemo() {
  return <Wrap><GlassTextarea placeholder="Write a note" rows={3} /></Wrap>;
}
export function GlassSelectDemo() {
  return <Wrap><GlassSelect options={["Original", "Large", "Medium", "Small"]} defaultValue="Original" /></Wrap>;
}
