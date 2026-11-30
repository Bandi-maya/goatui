"use client";

import * as React from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const pad2 = (n: number) => String(n).padStart(2, "0");

export interface ParallaxTrackItem {
  title: string;
  caption?: string;
  image?: React.ReactNode;
}

function PxSlide({ item, i, w, x }: { item: ParallaxTrackItem; i: number; w: number; x: MotionValue<number> }) {
  const art = useTransform(x, (v) => (v + i * w) * -0.45);
  const txt = useTransform(x, (v) => (v + i * w) * 0.3);
  const fade = useTransform(x, (v) => 1 - clamp(Math.abs(v + i * w) / (w * 0.7), 0, 1));
  return (
    <div className="relative h-56 flex-none overflow-hidden" style={{ width: w }}>
      <motion.div className="absolute inset-[-15%] bg-secondary [&>*]:h-full [&>*]:w-full [&>*]:object-cover" style={{ x: art }} aria-hidden="true">
        {item.image}
      </motion.div>
      <motion.div className="absolute bottom-4 left-4 flex flex-col" style={{ x: txt, opacity: fade }}>
        <span className="text-xs tabular-nums text-muted-foreground">{pad2(i + 1)}</span>
        <b className="text-lg font-bold text-foreground">{item.title}</b>
        {item.caption && <em className="text-sm not-italic text-muted-foreground">{item.caption}</em>}
      </motion.div>
    </div>
  );
}

export interface ParallaxTrackProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: readonly ParallaxTrackItem[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  "aria-label": string;
}

/** Drag the track: art, type and slide travel at different speeds; snaps to the nearest slide. */
const ParallaxTrack = React.forwardRef<HTMLDivElement, ParallaxTrackProps>(
  ({ items, index, defaultIndex = 0, onIndexChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const box = React.useRef<HTMLDivElement>(null);
    const [w, setW] = React.useState(360);
    const [inner, setInner] = React.useState(defaultIndex);
    const idx = clamp(index ?? inner, 0, items.length - 1);
    const x = useMotionValue(0);
    const N = items.length;
    React.useLayoutEffect(() => {
      const el = box.current;
      if (!el) return;
      const fit = () => setW(el.clientWidth);
      fit();
      const ro = new ResizeObserver(fit);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);
    React.useEffect(() => {
      x.set(-idx * w);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [w]);
    const go = (n: number) => {
      const t = clamp(n, 0, N - 1);
      if (index === undefined) setInner(t);
      if (t !== idx) onIndexChange?.(t);
      if (reduce) x.set(-t * w);
      else animate(x, -t * w, { type: "spring", stiffness: 260, damping: 30 });
    };
    return (
      <div ref={ref} className={cn("w-full max-w-lg", className)} {...props}>
        <div
          ref={box}
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label={ariaLabel}
          className="overflow-hidden rounded-xl border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              go(idx + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              go(idx - 1);
            } else if (e.key === "Home") {
              e.preventDefault();
              go(0);
            } else if (e.key === "End") {
              e.preventDefault();
              go(N - 1);
            }
          }}
        >
          <motion.div
            className="flex cursor-grab active:cursor-grabbing"
            style={{ x, width: w * N }}
            drag="x"
            dragConstraints={{ left: -(N - 1) * w, right: 0 }}
            dragElastic={0.14}
            dragMomentum={false}
            onDragEnd={(_, info) => go(clamp(Math.round((-x.get() - info.velocity.x * 0.18) / w), 0, N - 1))}
          >
            {items.map((s, i) => (
              <PxSlide key={s.title} item={s} i={i} w={w} x={x} />
            ))}
          </motion.div>
        </div>
        <div className="mt-2 flex items-center gap-3">
          <div className="flex gap-1.5" role="tablist" aria-label="Slides">
            {items.map((s, i) => (
              <button key={s.title} type="button" role="tab" aria-selected={i === idx} aria-label={s.title} onClick={() => go(i)} className="inline-flex h-11 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <motion.i className="block h-1.5 rounded-full bg-primary" initial={false} animate={{ width: i === idx ? 32 : 12, opacity: i === idx ? 1 : 0.35 }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32, mass: 0.8 }} />
              </button>
            ))}
          </div>
          <span className="ml-auto text-xs tabular-nums text-muted-foreground">
            {pad2(idx + 1)} / {pad2(N)}
          </span>
        </div>
      </div>
    );
  }
);
ParallaxTrack.displayName = "ParallaxTrack";

export { ParallaxTrack };
