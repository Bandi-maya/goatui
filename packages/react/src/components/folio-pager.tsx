"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/nav-icons";
import { useControllable } from "../lib/use-controllable";

export interface FolioPagerProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  pageCount: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
}

/** Large folio number that flips like a page over a hairline, with chevron buttons either side. */
const FolioPager = React.forwardRef<HTMLElement, FolioPagerProps>(({ pageCount, page, defaultPage = 1, onPageChange, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [p, setP] = useControllable(page, defaultPage, onPageChange);
  const dir = React.useRef(1);
  const go = (n: number) => {
    const next = Math.min(Math.max(n, 1), pageCount);
    dir.current = next >= p ? 1 : -1;
    setP(next);
  };
  const btn = "inline-flex h-11 w-11 items-center justify-center rounded-md text-foreground transition-[color,background-color,transform] duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <nav ref={ref} aria-label="Pagination" className={cn("flex items-center gap-3", className)} {...props}>
      <button type="button" aria-label="Previous page" disabled={p <= 1} onClick={() => go(p - 1)} className={btn}><ChevronLeftIcon className="h-5 w-5" /></button>
      <div className="flex flex-col items-center" aria-live="polite" aria-atomic>
        <div className="relative h-10 w-14 overflow-hidden text-center [perspective:300px]">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              key={p}
              className="absolute inset-0 text-3xl font-semibold leading-10 tabular-nums text-foreground"
              initial={reduce ? false : { rotateX: dir.current * -80, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { rotateX: dir.current * 80, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.22, ease: [0.32, 0.72, 0, 1] }}
            >
              {pad(p)}
            </motion.span>
          </AnimatePresence>
        </div>
        <span aria-hidden className="mt-1 h-px w-14 bg-border" />
        <span className="mt-1 text-xs tabular-nums text-muted-foreground">of {pad(pageCount)}</span>
      </div>
      <button type="button" aria-label="Next page" disabled={p >= pageCount} onClick={() => go(p + 1)} className={btn}><ChevronRightIcon className="h-5 w-5" /></button>
    </nav>
  );
});
FolioPager.displayName = "FolioPager";

export { FolioPager };
