"use client";

import * as React from "react";
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export interface MomentumShelfItem {
  title: string;
  price?: string;
  image?: React.ReactNode;
}

export interface MomentumShelfProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: readonly MomentumShelfItem[];
  /** Controlled set of selected item indices. */
  selected?: readonly number[];
  defaultSelected?: readonly number[];
  onSelectedChange?: (selected: number[]) => void;
  "aria-label": string;
}

/** A free-drag shelf with elastic ends; the cards skew with your velocity. */
const MomentumShelf = React.forwardRef<HTMLDivElement, MomentumShelfProps>(
  ({ items, selected, defaultSelected = [], onSelectedChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const box = React.useRef<HTMLDivElement>(null);
    const track = React.useRef<HTMLDivElement>(null);
    const [lim, setLim] = React.useState(0);
    const [innerSel, setInnerSel] = React.useState<number[]>([...defaultSelected]);
    const sel = selected ? [...selected] : innerSel;
    const x = useMotionValue(0);
    const v = useVelocity(x);
    const skewRaw = useTransform(v, [-2400, 0, 2400], [10, 0, -10]);
    const skew = useSpring(skewRaw, { stiffness: 260, damping: 26 });
    React.useLayoutEffect(() => {
      const fit = () => setLim(Math.max(0, (track.current?.scrollWidth ?? 0) - (box.current?.clientWidth ?? 0)));
      fit();
      const ro = new ResizeObserver(fit);
      if (box.current) ro.observe(box.current);
      return () => ro.disconnect();
    }, [items.length]);
    const toggleItem = (i: number) => {
      const next = sel.includes(i) ? sel.filter((q) => q !== i) : [...sel, i];
      if (selected === undefined) setInnerSel(next);
      onSelectedChange?.(next);
    };
    const move = (d: number) => {
      const t = clamp(x.get() - d * 160, -lim, 0);
      if (reduce) x.set(t);
      else animate(x, t, { type: "spring", stiffness: 240, damping: 26 });
    };
    return (
      <div ref={ref} className={cn("w-full max-w-lg rounded-xl border border-border bg-card p-4", className)} {...props}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{ariaLabel}</span>
          <output className="text-xs tabular-nums text-muted-foreground">Selected · {sel.length}</output>
        </div>
        <div
          ref={box}
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label={ariaLabel}
          className="overflow-hidden rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              move(1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              move(-1);
            }
          }}
        >
          <motion.div
            ref={track}
            className="flex w-max cursor-grab gap-3 active:cursor-grabbing"
            style={{ x }}
            drag="x"
            dragConstraints={{ left: -lim, right: 0 }}
            dragElastic={0.32}
            dragTransition={{ power: 0.32, timeConstant: 260, bounceStiffness: 340, bounceDamping: 30 }}
          >
            {items.map((it, i) => {
              const on = sel.includes(i);
              return (
                <motion.article
                  key={it.title}
                  className="flex w-36 flex-none flex-col gap-2 rounded-lg border border-border bg-background p-2"
                  style={{ skewX: reduce ? 0 : skew }}
                >
                  <span className="block h-24 overflow-hidden rounded-md bg-secondary [&>*]:h-full [&>*]:w-full [&>*]:object-cover" aria-hidden="true">
                    {it.image}
                  </span>
                  <b className="text-sm font-semibold text-foreground">{it.title}</b>
                  <div className="flex items-center justify-between">
                    {it.price && <span className="text-sm tabular-nums text-muted-foreground">{it.price}</span>}
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-label={`${on ? "Remove" : "Add"} ${it.title}`}
                      onClick={() => toggleItem(i)}
                      className={cn(
                        "ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full border text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        on ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:bg-accent"
                      )}
                    >
                      {on ? (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                      ) : (
                        <span aria-hidden="true">+</span>
                      )}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    );
  }
);
MomentumShelf.displayName = "MomentumShelf";

export { MomentumShelf };
