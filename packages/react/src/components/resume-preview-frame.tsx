"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ResumePreviewFrameProps {
  /** URL of the document, shown in an iframe. Leave out to show `children`. */
  src?: string;
  title: string;
  /** Page count, for the toolbar text. */
  pages?: number;
  children?: React.ReactNode;
  downloadHref?: string;
  className?: string;
}

/** Frame for a candidate's resume with zoom controls (50 to 200 percent) and an optional download link. Content scales with CSS zoom, so text stays selectable. */
function ResumePreviewFrame({ src, title, pages, children, downloadHref, className }: ResumePreviewFrameProps) {
  const [zoom, setZoom] = React.useState(100);
  const step = (d: number) => setZoom((z) => Math.min(200, Math.max(50, z + d)));
  const btn = "min-h-11 min-w-11 rounded-lg border border-border text-sm text-foreground transition-transform hover:bg-muted active:scale-95 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <figure className={cn("w-full overflow-hidden rounded-2xl border border-border bg-card text-card-foreground", className)}>
      <div role="toolbar" aria-label={`${title} controls`} className="flex items-center gap-2 border-b border-border p-2">
        <figcaption className="flex-1 truncate px-1 text-sm font-medium text-foreground">{title}{pages ? <span className="font-normal text-muted-foreground">, {pages} page{pages === 1 ? "" : "s"}</span> : null}</figcaption>
        <button type="button" className={btn} aria-label="Zoom out" disabled={zoom <= 50} onClick={() => step(-25)}>&minus;</button>
        <output aria-live="polite" className="w-12 text-center text-sm tabular-nums text-foreground">{zoom}%</output>
        <button type="button" className={btn} aria-label="Zoom in" disabled={zoom >= 200} onClick={() => step(25)}>+</button>
        {downloadHref && <a href={downloadHref} download className={cn(btn, "inline-flex items-center px-3")}>Download</a>}
      </div>
      <div className="max-h-96 overflow-auto bg-muted p-3">
        <div style={{ zoom: zoom / 100 }} className="mx-auto min-h-64 max-w-xl rounded-lg bg-background p-4 text-foreground shadow-sm">
          {src ? <iframe src={src} title={title} className="h-80 w-full border-0" /> : children}
        </div>
      </div>
    </figure>
  );
}

export { ResumePreviewFrame };
