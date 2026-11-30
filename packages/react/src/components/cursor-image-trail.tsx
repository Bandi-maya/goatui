"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SPRING, type CarouselSlide } from "./carousel-shared";

interface TrailItem {
  key: number;
  x: number;
  y: number;
  src: string;
}

export interface CursorImageTrailProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos cycled into the trail. */
  slides: readonly CarouselSlide[];
  /** Min pointer distance in px between spawns. */
  distance?: number;
  /** Ms a print stays before fading. */
  lifetime?: number;
  /** Center message; empty string hides it. */
  message?: string;
  /** Helper line under the region; empty string hides it. */
  hint?: string;
}

/** Photos chase the cursor across a region and fade away. */
const CursorImageTrail = React.forwardRef<HTMLElement, CursorImageTrailProps>(
  (
    {
      slides,
      distance = 85,
      lifetime = 850,
      message,
      hint = "A trail of prints appears under the pointer and fades away.",
      className,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [trail, setTrail] = React.useState<TrailItem[]>([]);
    const last = React.useRef({ x: -9999, y: -9999 });
    const keyRef = React.useRef(0);

    const spawn = (e: React.PointerEvent<HTMLDivElement>) => {
      if (reduce || slides.length === 0) return;
      const r = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const dx = x - last.current.x;
      const dy = y - last.current.y;
      if (dx * dx + dy * dy < distance * distance) return;
      last.current = { x, y };
      const key = keyRef.current++;
      const src = slides[key % slides.length].src;
      setTrail((t) => [...t.slice(-7), { key, x, y, src }]);
      window.setTimeout(() => setTrail((t) => t.filter((i) => i.key !== key)), lifetime);
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Cursor image trail"}
        {...props}
      >
        <div
          onPointerMove={spawn}
          className="relative h-72 touch-pan-y overflow-hidden rounded-md border border-border bg-muted/40"
        >
          <p className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center text-xs text-muted-foreground">
            {message ?? (reduce ? "A calm photo region." : "Move your cursor - photos follow.")}
          </p>
          <AnimatePresence>
            {trail.map((i) => (
              <motion.img
                key={i.key}
                src={i.src}
                alt=""
                draggable={false}
                className="pointer-events-none absolute h-24 w-20 rounded-md border border-border object-cover shadow-md"
                style={{ left: i.x - 40, top: i.y - 48 }}
                initial={{ opacity: 0, scale: 0.55, rotate: -7 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.7, rotate: 5 }}
                transition={{ ...SPRING, mass: 0.7 }}
              />
            ))}
          </AnimatePresence>
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
CursorImageTrail.displayName = "CursorImageTrail";

export { CursorImageTrail };
