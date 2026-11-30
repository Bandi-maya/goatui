"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PdfToolbarProps {
  pageCount: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** Zoom in percent. */
  zoom?: number;
  defaultZoom?: number;
  onZoomChange?: (zoom: number) => void;
  minZoom?: number;
  maxZoom?: number;
  onDownload?: () => void;
  onPrint?: () => void;
  className?: string;
}

const btn = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-3 text-sm font-medium text-foreground transition-[transform,background-color] hover:bg-muted active:scale-95 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Document viewer toolbar: page stepper with typed page jump, zoom in and out in 25% steps, Download and Print. */
function PdfToolbar({ pageCount, page, defaultPage = 1, onPageChange, zoom, defaultZoom = 100, onZoomChange, minZoom = 25, maxZoom = 400, onDownload, onPrint, className }: PdfToolbarProps) {
  const [p, setP] = React.useState(defaultPage);
  const [z, setZ] = React.useState(defaultZoom);
  const cur = page ?? p, zm = zoom ?? z;
  const [text, setText] = React.useState(String(cur));
  React.useEffect(() => setText(String(cur)), [cur]);
  const goto = (n: number) => { const c = Math.max(1, Math.min(pageCount, Math.round(n) || 1)); if (page === undefined) setP(c); onPageChange?.(c); setText(String(c)); };
  const zoomTo = (n: number) => { const c = Math.max(minZoom, Math.min(maxZoom, n)); if (zoom === undefined) setZ(c); onZoomChange?.(c); };
  return (
    <div role="toolbar" aria-label="Document viewer" className={cn("flex flex-wrap items-center gap-1 rounded-2xl border border-border bg-card p-1 text-card-foreground", className)}>
      <button type="button" className={btn} aria-label="Previous page" disabled={cur <= 1} onClick={() => goto(cur - 1)}>&#8249;</button>
      <label className="flex items-center gap-1 text-sm"><span className="sr-only">Page</span>
        <input inputMode="numeric" aria-label="Page number" value={text} onChange={(e) => setText(e.target.value.replace(/\D/g, ""))} onBlur={() => goto(Number(text))} onKeyDown={(e) => { if (e.key === "Enter") goto(Number(text)); }} className="min-h-11 w-12 rounded-lg border border-input bg-background text-center tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <span className="text-muted-foreground">of {pageCount}</span>
      </label>
      <button type="button" className={btn} aria-label="Next page" disabled={cur >= pageCount} onClick={() => goto(cur + 1)}>&#8250;</button>
      <span aria-hidden="true" className="mx-1 h-6 w-px bg-border" />
      <button type="button" className={btn} aria-label="Zoom out" disabled={zm <= minZoom} onClick={() => zoomTo(zm - 25)}>&minus;</button>
      <output aria-live="polite" aria-label="Zoom level" className="w-14 text-center text-sm tabular-nums">{zm}%</output>
      <button type="button" className={btn} aria-label="Zoom in" disabled={zm >= maxZoom} onClick={() => zoomTo(zm + 25)}>+</button>
      <button type="button" className={btn} onClick={() => zoomTo(100)}>Reset</button>
      <span className="ml-auto flex gap-1">
        <button type="button" className={btn} onClick={() => onDownload?.()}>Download</button>
        <button type="button" className={btn} onClick={() => (onPrint ? onPrint() : window.print?.())}>Print</button>
      </span>
    </div>
  );
}

export { PdfToolbar };
