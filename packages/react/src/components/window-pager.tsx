"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/nav-icons";
import { useControllable } from "../lib/use-controllable";

export interface WindowPagerProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  pageCount: number;
  /** Controlled current page, 1-based. */
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** How many numbers are visible at once. */
  windowSize?: number;
}

const CELL = 44;

/** A sliding window of page numbers. A thumb springs behind the current page and the window follows it. */
const WindowPager = React.forwardRef<HTMLElement, WindowPagerProps>(({ pageCount, page, defaultPage = 1, onPageChange, windowSize = 5, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [p, setP] = useControllable(page, defaultPage, onPageChange);
  const size = Math.min(windowSize, pageCount);
  const start = Math.min(Math.max(p - Math.floor(size / 2), 1), Math.max(pageCount - size + 1, 1));
  const go = (n: number) => setP(Math.min(Math.max(n, 1), pageCount));
  const arrow = "inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-[color,background-color,transform] duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";
  return (
    <nav ref={ref} aria-label="Pagination" className={cn("flex items-center gap-1", className)} {...props}>
      <button type="button" aria-label="Previous page" disabled={p <= 1} onClick={() => go(p - 1)} className={arrow}><ChevronLeftIcon className="h-4 w-4" /></button>
      <div className="relative flex" style={{ width: size * CELL }}>
        <motion.span aria-hidden className="absolute left-0 top-0 h-11 w-11 rounded-full bg-primary" initial={false} animate={{ x: (p - start) * CELL }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }} />
        {Array.from({ length: size }, (_, k) => start + k).map((n) => (
          <button key={n} type="button" aria-label={`Page ${n}`} aria-current={n === p ? "page" : undefined} onClick={() => go(n)} className={cn("relative h-11 w-11 rounded-full text-sm font-medium tabular-nums transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", n === p ? "text-primary-foreground" : "text-foreground [@media(hover:hover)]:hover:bg-muted")}>
            {n}
          </button>
        ))}
      </div>
      <button type="button" aria-label="Next page" disabled={p >= pageCount} onClick={() => go(p + 1)} className={arrow}><ChevronRightIcon className="h-4 w-4" /></button>
    </nav>
  );
});
WindowPager.displayName = "WindowPager";

export { WindowPager };
