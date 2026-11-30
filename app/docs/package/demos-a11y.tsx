"use client";

import * as React from "react";
import type { ReactElement } from "react";
import { ContrastRatioBadge, FocusRingWrapper, FocusTrapRegion, HeadingOutline, HighContrastPreviewRow, KeyboardShortcutsBody, LabeledIconButton, LiveRegionAnnouncer, MotionPreferenceProvider, MotionPreferenceSwitch, RovingFocusGroup, RovingItem, SkipLinks, TabOrderOutline, useAnnounce, useMotionPreference } from "@goatui/react";

const Frame = ({ children }: { children: React.ReactNode }) => <div className="max-w-md space-y-3 rounded-xl border border-border bg-background p-5 text-sm">{children}</div>;
const btn = "inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-4 font-medium focus-visible:outline-2 focus-visible:outline-ring";

function Skip() { return <Frame><SkipLinks links={[{ href: "#demo-main", label: "Skip to demo content" }]} /><p className="text-muted-foreground">Press Tab here to reveal the link.</p><div id="demo-main" className="rounded-lg bg-muted p-3">Target content</div></Frame>; }
function Trap() {
  const [on, set] = React.useState(false);
  return <Frame><button className={btn} onClick={() => set(true)}>Open trap</button>{on && <FocusTrapRegion onEscape={() => set(false)} className="space-y-2 rounded-lg border border-border bg-card p-3"><p>Tab stays inside. Escape leaves.</p><button className={btn}>One</button><button className={btn} onClick={() => set(false)}>Close</button></FocusTrapRegion>}</Frame>;
}
function Roving() { return <Frame><RovingFocusGroup role="toolbar" aria-label="Format" className="flex gap-1">{["Bold", "Italic", "Link"].map((l) => <RovingItem key={l} className={btn}>{l}</RovingItem>)}</RovingFocusGroup><p className="text-muted-foreground">One Tab stop. Use arrow keys, Home and End.</p></Frame>; }
function Say() { const a = useAnnounce(); return <div className="flex gap-2"><button className={btn} onClick={() => a("Saved")}>Polite</button><button className={btn} onClick={() => a("Upload failed", "assertive")}>Assertive</button></div>; }
function Live() { return <Frame><LiveRegionAnnouncer><Say /></LiveRegionAnnouncer><p className="text-muted-foreground">Messages are spoken by a screen reader. Nothing is shown.</p></Frame>; }
function Ring() { return <Frame><FocusRingWrapper radius="lg"><input type="checkbox" id="a11y-ring" className="peer sr-only" /><label htmlFor="a11y-ring" className="flex min-h-11 flex-1 items-center rounded-lg border border-border px-3">Tab to me</label></FocusRingWrapper></Frame>; }
function Status() { const m = useMotionPreference(); return <p className="text-muted-foreground">Mode {m.mode}, reduced {String(m.reduced)}</p>; }
function Motion() { return <Frame><MotionPreferenceProvider applyToDocument={false}><MotionPreferenceSwitch /><Status /></MotionPreferenceProvider></Frame>; }
function HC() { return <Frame><HighContrastPreviewRow><div className="space-y-2"><p>Sample card</p><span className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-primary-foreground">Save</span></div></HighContrastPreviewRow></Frame>; }
function Keys() { return <Frame><KeyboardShortcutsBody searchable groups={[{ title: "General", shortcuts: [{ keys: ["Mod", "K"], label: "Open search" }, { keys: ["Esc"], label: "Close" }] }, { title: "Lists", shortcuts: [{ keys: ["Shift", "Down"], label: "Select next" }] }]} /></Frame>; }
function Tabs() { const [on, set] = React.useState(false); return <Frame><button className={btn} onClick={() => set(!on)}>{on ? "Hide" : "Show"} tab order</button><div className="flex gap-2"><button className={btn}>A</button><button className={btn}>B</button><input aria-label="Name" className="min-h-11 rounded-lg border border-border px-2" /></div><TabOrderOutline active={on} force /></Frame>; }
function Icon() { return <Frame><div className="flex gap-2"><LabeledIconButton label="Delete" icon={<span>{"\u2715"}</span>} /><LabeledIconButton label="Bold" pressed icon={<b>B</b>} side="bottom" /></div><p className="text-muted-foreground">Hover or Tab to see the label. Escape hides it.</p></Frame>; }
function Contrast() { return <Frame><div className="flex flex-wrap gap-2"><ContrastRatioBadge foreground="#000000" background="#ffffff" /><ContrastRatioBadge foreground="#8a8a8a" background="#ffffff" /><ContrastRatioBadge foreground="#8a8a8a" background="#ffffff" large /></div></Frame>; }
function Outline() { return <Frame><HeadingOutline /></Frame>; }

export const A11Y_DEMOS: Record<string, () => ReactElement> = {
  "skip-links": Skip, "focus-trap-region": Trap, "roving-focus-group": Roving, "live-region-announcer": Live, "focus-ring-wrapper": Ring, "motion-preference": Motion, "high-contrast-preview-row": HC, "keyboard-shortcuts-body": Keys, "tab-order-outline": Tabs, "labeled-icon-button": Icon, "contrast-ratio-badge": Contrast, "heading-outline": Outline,
};
