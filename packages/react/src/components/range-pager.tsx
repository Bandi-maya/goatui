"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/nav-icons";
import { useControllable } from "../lib/use-controllable";

export interface RangePagerProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  /** Total number of items. */
  total: number;
  /** Items per page. */
  pageSize?: number;
  /** Controlled current page, 1-based. */
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** Noun shown after the total, such as "results". */
  noun?: string;
}

/** A range summary ("41 to 50 of 230 results") in one rounded capsule with a chevron at each end. Built for tables and feeds. */
const RangePager = React.forwardRef<HTMLElement, RangePagerProps>(({ total, pageSize = 10, page, defaultPage = 1, onPageChange, noun = "results", className, ...props }, ref) => {
  const [p, setP] = useControllable(page, defaultPage, onPageChange);
  const pages = Math.max(Math.ceil(total / pageSize), 1);
  const from = total === 0 ? 0 : (p - 1) * pageSize + 1;
  const to = Math.min(p * pageSize, total);
  const btn = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground transition-[color,background-color,transform] duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";
  return (
    <nav ref={ref} aria-label="Pagination" className={cn("inline-flex max-w-full items-center gap-1 rounded-full border border-border bg-card p-1", className)} {...props}>
      <button type="button" aria-label="Previous page" disabled={p <= 1} onClick={() => setP(p - 1)} className={btn}><ChevronLeftIcon className="h-4 w-4" /></button>
      <p aria-live="polite" className="min-w-0 truncate px-2 text-sm tabular-nums text-muted-foreground"><span className="font-medium text-foreground">{from} to {to}</span> of {total} {noun}</p>
      <button type="button" aria-label="Next page" disabled={p >= pages} onClick={() => setP(p + 1)} className={btn}><ChevronRightIcon className="h-4 w-4" /></button>
    </nav>
  );
});
RangePager.displayName = "RangePager";

export { RangePager };
