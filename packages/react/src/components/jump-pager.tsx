"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/nav-icons";
import { useControllable } from "../lib/use-controllable";

export interface JumpPagerProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  pageCount: number;
  /** Controlled current page, 1-based. */
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
}

/** Previous and next chevrons around a number field. Type a page and press Enter to jump; out-of-range values are clamped. */
const JumpPager = React.forwardRef<HTMLElement, JumpPagerProps>(({ pageCount, page, defaultPage = 1, onPageChange, className, ...props }, ref) => {
  const [p, setP] = useControllable(page, defaultPage, onPageChange);
  const [draft, setDraft] = React.useState<string | null>(null);
  const go = (n: number) => setP(Math.min(Math.max(Math.round(n) || 1, 1), pageCount));
  const commit = () => { if (draft !== null && draft !== "") go(Number(draft)); setDraft(null); };
  const btn = "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-[color,background-color,transform] duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";
  return (
    <nav ref={ref} aria-label="Pagination" className={cn("inline-flex max-w-full items-center gap-2", className)} {...props}>
      <button type="button" aria-label="Previous page" disabled={p <= 1} onClick={() => go(p - 1)} className={btn}><ChevronLeftIcon className="h-4 w-4" /></button>
      <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        <span className="sr-only">Page number</span>
        <input inputMode="numeric" aria-label="Page number" value={draft ?? String(p)} onFocus={(e) => e.currentTarget.select()} onChange={(e) => setDraft(e.target.value.replace(/\D/g, ""))} onBlur={commit} onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") setDraft(null); }} className="h-11 w-16 rounded-full border border-border bg-card text-center text-sm font-medium tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <span className="tabular-nums">of {pageCount}</span>
      </label>
      <button type="button" aria-label="Next page" disabled={p >= pageCount} onClick={() => go(p + 1)} className={btn}><ChevronRightIcon className="h-4 w-4" /></button>
    </nav>
  );
});
JumpPager.displayName = "JumpPager";

export { JumpPager };
