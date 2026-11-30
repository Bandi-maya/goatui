"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconButton, focusRing, useControllable } from "../lib/media-utils";

export interface PdfViewerToolbarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  pageCount: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** Zoom as a percentage. */
  zoom?: number;
  defaultZoom?: number;
  onZoomChange?: (zoom: number) => void;
  minZoom?: number;
  maxZoom?: number;
  zoomStep?: number;
  onDownload?: () => void;
  onPrint?: () => void;
}

/** Toolbar for a document viewer: page jump, zoom, download and print. */
const PdfViewerToolbar = React.forwardRef<HTMLDivElement, PdfViewerToolbarProps>(
  ({ title, pageCount, page, defaultPage = 1, onPageChange, zoom, defaultZoom = 100, onZoomChange, minZoom = 50, maxZoom = 300, zoomStep = 25, onDownload, onPrint, className, ...props }, ref) => {
    const [pg, setPg] = useControllable(page, defaultPage, onPageChange);
    const [z, setZ] = useControllable(zoom, defaultZoom, onZoomChange);
    const [draft, setDraft] = React.useState<string | null>(null);
    const clampPage = (n: number) => Math.min(pageCount, Math.max(1, n));
    const commit = () => {
      if (draft !== null) {
        const n = parseInt(draft, 10);
        if (!Number.isNaN(n)) setPg(clampPage(n));
      }
      setDraft(null);
    };
    return (
      <div ref={ref} role="toolbar" aria-label={title ? `${title} viewer` : "Document viewer"} className={cn("flex w-full max-w-[560px] flex-wrap items-center gap-1 rounded-xl border border-border bg-card px-2 py-1 text-card-foreground shadow-sm", className)} {...props}>
        {title ? <strong className="mr-2 max-w-[160px] truncate pl-1 text-sm">{title}</strong> : null}
        <IconButton icon="up" label="Previous page" disabled={pg <= 1} onClick={() => setPg(clampPage(pg - 1))} />
        <label className="flex items-center gap-1 text-sm">
          <span className="sr-only">Page</span>
          <input
            inputMode="numeric"
            value={draft ?? String(pg)}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => e.key === "Enter" && commit()}
            className={cn("h-11 w-12 rounded-lg border border-border bg-background text-center tabular-nums", focusRing)}
          />
          <span className="text-muted-foreground">/ {pageCount}</span>
        </label>
        <IconButton icon="down" label="Next page" disabled={pg >= pageCount} onClick={() => setPg(clampPage(pg + 1))} />
        <span className="flex-1" />
        <IconButton icon="minus" label="Zoom out" disabled={z <= minZoom} onClick={() => setZ(Math.max(minZoom, z - zoomStep))} />
        <output aria-live="polite" className="w-12 text-center text-xs tabular-nums">{z}%</output>
        <IconButton icon="plus" label="Zoom in" disabled={z >= maxZoom} onClick={() => setZ(Math.min(maxZoom, z + zoomStep))} />
        {onDownload ? <IconButton icon="download" label="Download" onClick={onDownload} /> : null}
        {onPrint ? <IconButton icon="print" label="Print" onClick={onPrint} /> : null}
      </div>
    );
  }
);
PdfViewerToolbar.displayName = "PdfViewerToolbar";

export { PdfViewerToolbar };
