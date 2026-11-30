"use client";

import * as React from "react";
import type { ReactElement } from "react";
import {
  GlassAccordion, GlassAudioRow, GlassCompareSlider, GlassCopyField, GlassDropdownMenu, GlassDropzone, GlassFileList, GlassFilterBar,
  GlassImageCard, GlassLogoCloud, GlassProfileCard, GlassRating, GlassSegmentedControl, GlassStatDelta, GlassSwatchPicker, GlassTeamGrid,
  GlassTimeline, GlassTooltip,
} from "@goatui/react";

// Neutral black stage so the lens has something to refract.
const Stage = ({ children }: { children: React.ReactNode }) => <div className="max-w-md rounded-2xl bg-black p-4 text-white">{children}</div>;
const Pill = ({ children }: { children: React.ReactNode }) => <button type="button" className="min-h-11 rounded-full border border-white/30 bg-white/10 px-4 text-sm text-white">{children}</button>;

export const GLASS_MORE_DEMOS: Record<string, () => ReactElement> = {
  "glass-segmented-control": () => (
    <Stage><GlassSegmentedControl label="Range" defaultValue="week" segments={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }, { value: "month", label: "Month" }, { value: "year", label: "Year" }]} /></Stage>
  ),
  "glass-tooltip": () => (
    <Stage><div className="pt-14"><GlassTooltip content="Rendered live on a canvas. Every parameter is tunable."><Pill>About glass</Pill></GlassTooltip></div></Stage>
  ),
  "glass-accordion": () => (
    <Stage>
      <GlassAccordion defaultValue={["a"]} items={[
        { id: "a", title: "Does it follow the site theme?", content: "Yes. Colours come from the token variables." },
        { id: "b", title: "Can I drop it into any page?", content: "Each component is one TSX file." },
        { id: "c", title: "What about reduced motion?", content: "Motion is short and respects the setting." },
      ]} />
    </Stage>
  ),
  "glass-dropdown-menu": () => (
    <Stage><div className="min-h-44"><GlassDropdownMenu label="Options" items={[{ id: "dup", label: "Duplicate" }, { id: "share", label: "Share link", shortcut: "Cmd S" }, { id: "arch", label: "Archive", disabled: true }, { id: "del", label: "Move to trash", danger: true }]} /></div></Stage>
  ),
  "glass-filter-bar": () => (
    <Stage><GlassFilterBar label="Filters" allValue="all" options={[{ value: "all", label: "All" }, { value: "glass", label: "Glass" }, { value: "buttons", label: "Buttons" }, { value: "forms", label: "Forms" }, { value: "charts", label: "Charts" }]} /></Stage>
  ),
  "glass-rating": () => <Stage><GlassRating defaultValue={3} /></Stage>,
  "glass-dropzone": () => <Stage><GlassDropzone accept="image/*,.pdf" maxSize={16 * 1024 * 1024} hint="PNG, JPG or PDF, up to 16 MB" /></Stage>,
  "glass-file-list": () => (
    <Stage><GlassFileList defaultSelectedId="1" files={[{ id: "1", name: "GlassButton.tsx", size: "4.1 KB" }, { id: "2", name: "GlassModal.tsx", size: "6.8 KB" }, { id: "3", name: "tokens.css", size: "2.2 KB" }]} /></Stage>
  ),
  "glass-swatch-picker": () => (
    <Stage><GlassSwatchPicker swatches={[{ id: "ocean", label: "Ocean blue", color: "#38bdf8" }, { id: "slate", label: "Slate", color: "#94a3b8" }, { id: "sand", label: "Warm sand", color: "#d6c7a1" }, { id: "ink", label: "Ink", color: "#111111" }]} /></Stage>
  ),
  "glass-copy-field": () => <Stage><GlassCopyField value="npx goatui add glass-card" /></Stage>,
  "glass-image-card": () => <Stage><GlassImageCard alt="Abstract artwork" title="Aurora study 04" subtitle="Canvas render, 800 x 600" onLikedChange={() => {}} /></Stage>,
  "glass-audio-row": () => <Stage><GlassAudioRow title="Recipe walkthrough.mp3" duration="2:41" /></Stage>,
  "glass-compare-slider": () => <Stage><GlassCompareSlider before="Flat" after="Glass" label="Compare flat and glass" /></Stage>,
  "glass-stat-delta": () => (
    <Stage><div className="flex flex-wrap gap-3"><GlassStatDelta label="Components" value="104" delta="+9 this week" /><GlassStatDelta label="Bundle size" value="41 kB" delta="-2 kB" trend="down" /></div></Stage>
  ),
  "glass-team-grid": () => (
    <Stage><GlassTeamGrid members={[{ name: "Ananya Rao", role: "Design lead" }, { name: "Vikram Shah", role: "Engineering" }, { name: "Meera Iyer", role: "Motion" }, { name: "Kiran Patel", role: "Docs" }]} /></Stage>
  ),
  "glass-logo-cloud": () => <Stage><GlassLogoCloud label="Trusted by teams at" logos={[{ name: "Northwind" }, { name: "Helios" }, { name: "Framecast" }, { name: "Orbital" }, { name: "Lumen Co" }]} /></Stage>,
  "glass-timeline": () => (
    <Stage><GlassTimeline events={[{ id: "1", title: "Pushed 3 new glass components", time: "Today, 4:12 PM" }, { id: "2", title: "Leather Black theme published", time: "Yesterday" }, { id: "3", title: "Catalog passed 600 items", time: "Nov 24" }]} /></Stage>
  ),
  "glass-profile-card": () => (
    <Stage><GlassProfileCard name="Bandi Maya" bio="Builds GOAT UI" stats={[{ label: "Components", value: "86" }, { label: "Themes", value: "18" }, { label: "Followers", value: "1.2k" }]} onFollowingChange={() => {}} /></Stage>
  ),
};
