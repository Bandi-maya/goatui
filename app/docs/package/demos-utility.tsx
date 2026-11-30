"use client";

import * as React from "react";
import type { ReactElement } from "react";
import { ArrowTooltip, FormattedNumber, HighlightText, Kbd, LabeledDivider, LoadingSpinner, Portal, RelativeTime, ResizablePanels, ScrollArea, SkeletonText, TruncateText, VisuallyHidden } from "@goatui/react";

const Frame = ({ children }: { children: React.ReactNode }) => <div className="max-w-md rounded-xl border border-border bg-background p-5">{children}</div>;
const btn = "inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-4 text-sm font-medium";
const LONG = "Tokens turn a pile of one-off decisions into a vocabulary. Name them by purpose, alias instead of copying, and every theme becomes a small set of overrides. The same names carry through code, docs and design files, which is where most of the saved time comes from.";

function HighlightDemo() {
  const [q, setQ] = React.useState("token");
  return (
    <Frame>
      <label className="mb-2 block text-sm">Search<input value={q} onChange={(e) => setQ(e.target.value)} className="ml-2 min-h-11 rounded-lg border border-border bg-background px-3" /></label>
      <p className="text-sm"><HighlightText text="Design tokens name values. Tokens beat magic numbers." query={q} /></p>
    </Frame>
  );
}

function PortalDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <Frame>
      <button type="button" className={btn} onClick={() => setOpen((v) => !v)}>{open ? "Hide" : "Show"} toast</button>
      {open && <Portal><div role="status" className="fixed bottom-4 right-4 z-50 rounded-lg bg-foreground px-4 py-3 text-sm text-background">Rendered in document.body</div></Portal>}
    </Frame>
  );
}

export const UTILITY_DEMOS: Record<string, () => ReactElement> = {
  kbd: () => <Frame><p className="text-sm">Open the palette with <Kbd keys={["Ctrl", "K"]} />, close with <Kbd>Esc</Kbd>.</p></Frame>,
  "labeled-divider": () => <Frame><LabeledDivider label="or continue with" /></Frame>,
  "skeleton-text": () => <Frame><SkeletonText lines={4} showTitle /></Frame>,
  "loading-spinner": () => (
    <Frame>
      <div className="flex items-center gap-6">
        {(["ring", "dots", "bars", "pulse"] as const).map((v) => <LoadingSpinner key={v} variant={v} label={`Loading ${v}`} />)}
      </div>
    </Frame>
  ),
  "arrow-tooltip": () => (
    <Frame>
      <div className="flex flex-wrap items-center justify-center gap-6 py-10">
        <ArrowTooltip content="Top, pointer"><button type="button" className={btn}>Top</button></ArrowTooltip>
        <ArrowTooltip content="Bottom, rounded" side="bottom" arrow="rounded"><button type="button" className={btn}>Bottom</button></ArrowTooltip>
        <ArrowTooltip content="Right, no arrow" side="right" arrow="none"><button type="button" className={btn}>Right</button></ArrowTooltip>
      </div>
    </Frame>
  ),
  "visually-hidden": () => (
    <Frame>
      <button type="button" className={btn}>
        <span aria-hidden="true">x</span>
        <VisuallyHidden>Close dialog</VisuallyHidden>
      </button>
    </Frame>
  ),
  "scroll-area": () => (
    <Frame>
      <ScrollArea label="Changelog" maxHeight={120} className="border border-border p-3">
        {Array.from({ length: 12 }, (_, i) => <p key={i} className="py-1 text-sm">Release 1.{i}: fixes and polish</p>)}
      </ScrollArea>
    </Frame>
  ),
  "resizable-panels": () => (
    <Frame>
      <ResizablePanels className="h-40 rounded-lg border border-border" defaultSize={35} first={<p className="p-3 text-sm">Sidebar</p>} second={<p className="p-3 text-sm">Content. Drag the line, or focus it and use the arrow keys.</p>} />
    </Frame>
  ),
  portal: () => <PortalDemo />,
  "truncate-text": () => <Frame><TruncateText lines={2} className="text-sm">{LONG}</TruncateText></Frame>,
  "highlight-text": () => <HighlightDemo />,
  "relative-time": () => {
    const base = Date.parse("2026-03-05T12:00:00Z");
    return <Frame><ul className="space-y-1 text-sm">{[-45e3, -3 * 3600e3, -86400e3, 2 * 86400e3].map((d) => <li key={d}><RelativeTime value={base + d} now={base} locale="en" /></li>)}</ul></Frame>;
  },
  "formatted-number": () => (
    <Frame>
      <ul className="space-y-1 text-sm">
        <li><FormattedNumber value={1234567.891} locale="en-US" maximumFractionDigits={1} /></li>
        <li><FormattedNumber value={1234.5} format="currency" currency="EUR" locale="en-US" /></li>
        <li><FormattedNumber value={0.256} format="percent" locale="en-US" /></li>
        <li><FormattedNumber value={1500000} format="compact" locale="en-US" /></li>
      </ul>
    </Frame>
  ),
};
