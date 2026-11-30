"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus, selectionLens, useActiveRect } from "./glass-surface";

export interface GlassPaginationProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  /** Number of pages. */
  total: number;
  /** Current page, 1-based. */
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
}

/** Pagination on a glass strip. A selection lens slides to the current page. */
export function GlassPagination({ total, page, defaultPage = 1, onPageChange, className, ...props }: GlassPaginationProps) {
  const [cur, setCur] = useControllable(page, defaultPage, onPageChange);
  const rowRef = React.useRef<HTMLElement>(null);
  const ind = useActiveRect(rowRef, "[aria-current='page']", cur);
  const extra = React.useMemo(() => selectionLens(ind), [ind]);
  const btn = cn("grid min-h-11 min-w-11 place-items-center rounded-full text-sm disabled:opacity-40", glassFocus);
  return (
    <GlassSurface radius={26} material="strip" extraDraw={extra} className={cn("inline-block", className)}>
      <nav ref={rowRef} aria-label="Pagination" className="flex items-center gap-0.5 p-1" {...props}>
        <button type="button" className={btn} aria-label="Previous page" disabled={cur <= 1} onClick={() => setCur(Math.max(1, cur - 1))}>
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-3"><path d="M7.5 2.5 4 6l3.5 3.5" /></svg>
        </button>
        {Array.from({ length: Math.max(0, total) }, (_, i) => i + 1).map((n) => (
          <button key={n} type="button" className={cn(btn, n === cur && "font-semibold")} aria-current={n === cur ? "page" : undefined} aria-label={"Page " + n} onClick={() => setCur(n)}>
            {n}
          </button>
        ))}
        <button type="button" className={btn} aria-label="Next page" disabled={cur >= total} onClick={() => setCur(Math.min(total, cur + 1))}>
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-3"><path d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
        </button>
      </nav>
    </GlassSurface>
  );
}
