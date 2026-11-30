"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PageThumbnail {
  id: string;
  /** Short caption such as the page number or a heading. */
  label: string;
  /** Optional image URL. Without one a blank page is drawn. */
  src?: string;
}

export interface PageThumbnailStripProps {
  pages: readonly PageThumbnail[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Layout direction. Default horizontal. */
  orientation?: "horizontal" | "vertical";
  className?: string;
}

/** Strip of page thumbnails. One is current; arrow keys, Home and End move and select. */
function PageThumbnailStrip({ pages, value, defaultValue, onValueChange, orientation = "horizontal", className }: PageThumbnailStripProps) {
  const [inner, setInner] = React.useState(defaultValue ?? pages[0]?.id);
  const cur = value ?? inner;
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const pick = (i: number) => {
    const n = Math.max(0, Math.min(pages.length - 1, i));
    if (value === undefined) setInner(pages[n].id);
    onValueChange?.(pages[n].id);
    refs.current[n]?.focus();
  };
  const next = orientation === "horizontal" ? "ArrowRight" : "ArrowDown", prev = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
  return (
    <div role="listbox" aria-label="Pages" aria-orientation={orientation} className={cn("flex gap-2 overflow-auto p-1", orientation === "vertical" && "flex-col", className)}>
      {pages.map((pg, i) => (
        <button
          key={pg.id}
          ref={(el) => { refs.current[i] = el; }}
          type="button"
          role="option"
          aria-selected={pg.id === cur}
          aria-label={`Page ${i + 1}: ${pg.label}`}
          tabIndex={pg.id === cur ? 0 : -1}
          onClick={() => pick(i)}
          onKeyDown={(e) => {
            if (e.key === next) { e.preventDefault(); pick(i + 1); }
            else if (e.key === prev) { e.preventDefault(); pick(i - 1); }
            else if (e.key === "Home") { e.preventDefault(); pick(0); }
            else if (e.key === "End") { e.preventDefault(); pick(pages.length - 1); }
          }}
          className={cn("shrink-0 rounded-lg p-1 text-center transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", pg.id === cur ? "ring-2 ring-primary" : "hover:bg-muted")}
        >
          <span className="block h-24 w-[4.25rem] overflow-hidden rounded border border-border bg-card">{pg.src && <img src={pg.src} alt="" className="size-full object-cover" />}</span>
          <span className="mt-1 block text-xs tabular-nums text-foreground">{i + 1}</span>
        </button>
      ))}
    </div>
  );
}

export { PageThumbnailStrip };
