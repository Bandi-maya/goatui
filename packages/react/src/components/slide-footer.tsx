"use client";

import * as React from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { IconCheck, IconChevronRight, IconRotateCcw, useMotionOk } from "../lib/sections";
import { cn } from "../lib/utils";

export interface SlideFooterProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onChange"> {
  "aria-label": string;
  heading?: string;
  description?: string;
  slideLabel?: string;
  doneText?: string;
  resetLabel?: string;
  /** Called once the handle reaches the end. */
  onComplete?: () => void;
}

/** Slide-to-subscribe footer: drag the handle across, or use the arrow keys. */
const SlideFooter = React.forwardRef<HTMLElement, SlideFooterProps>(
  (
    {
      className,
      "aria-label": ariaLabel,
      heading,
      description,
      slideLabel = "Slide to subscribe",
      doneText = "You are on the list",
      resetLabel = "Reset",
      onComplete,
      ...props
    },
    ref
  ) => {
    const ok = useMotionOk();
    const track = React.useRef<HTMLDivElement | null>(null);
    const x = useMotionValue(0);
    const [done, setDone] = React.useState(false);
    const [max, setMax] = React.useState(0);
    React.useEffect(() => {
      const el = track.current;
      if (!el) return;
      const measure = () => setMax(Math.max(0, el.clientWidth - 64));
      measure();
      if (typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);
    const fill = useTransform(x, (v) => v + 56);
    const labelOpacity = useTransform(x, [0, Math.max(max, 1) * 0.5], [1, 0]);
    const finish = () => {
      if (done) return;
      setDone(true);
      animate(x, max, ok ? { type: "spring", stiffness: 380, damping: 30 } : { duration: 0 });
      onComplete?.();
    };
    const release = () => {
      if (x.get() > max * 0.85) finish();
      else animate(x, 0, ok ? { type: "spring", stiffness: 380, damping: 30 } : { duration: 0 });
    };
    const reset = () => {
      setDone(false);
      animate(x, 0, ok ? { type: "spring", stiffness: 380, damping: 30 } : { duration: 0 });
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-xl px-4 py-10 text-center sm:px-6">
          {heading && <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{heading}</h2>}
          {description && <p className="mt-2 text-sm text-muted-foreground">{description}</p>}
          <div ref={track} className={cn("relative mt-6 h-16 overflow-hidden rounded-full border border-border bg-card", done && "border-primary")}>
            <motion.i className="absolute inset-y-0 left-0 rounded-full bg-primary/10" style={{ width: fill }} aria-hidden="true" />
            {!done && (
              <motion.span className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-muted-foreground" style={{ opacity: labelOpacity }} aria-hidden="true">
                {slideLabel}
              </motion.span>
            )}
            {done && (
              <span className="absolute inset-0 grid place-items-center gap-1 text-sm font-medium text-foreground" role="status">
                {doneText}
              </span>
            )}
            <motion.button
              type="button"
              className="absolute left-1 top-1 grid h-14 w-14 cursor-grab place-items-center rounded-full bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing"
              style={{ x }}
              drag={done ? false : "x"}
              dragConstraints={{ left: 0, right: max }}
              dragElastic={0}
              dragMomentum={false}
              onDragEnd={release}
              role="slider"
              aria-label={slideLabel}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={done ? 100 : 0}
              onKeyDown={(e) => {
                if (done) return;
                if (e.key === "Enter") {
                  e.preventDefault();
                  finish();
                }
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  const nx = Math.min(max, x.get() + max / 4);
                  if (nx >= max * 0.85) finish();
                  else animate(x, nx, ok ? { type: "spring", stiffness: 620, damping: 34 } : { duration: 0 });
                }
                if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  animate(x, Math.max(0, x.get() - max / 4), ok ? { type: "spring", stiffness: 620, damping: 34 } : { duration: 0 });
                }
              }}
            >
              {done ? <IconCheck size={20} /> : <IconChevronRight size={20} />}
            </motion.button>
          </div>
          {done && (
            <button
              type="button"
              onClick={reset}
              className="mx-auto mt-4 flex min-h-11 items-center gap-1.5 rounded-xl border border-border bg-card px-4 text-sm text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <IconRotateCcw size={14} />
              {resetLabel}
            </button>
          )}
        </div>
      </section>
    );
  }
);
SlideFooter.displayName = "SlideFooter";

export { SlideFooter };
