"use client";

import * as React from "react";
import {
  animate,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "../lib/utils";
import { clamp, type CarouselSlide } from "./carousel-shared";

function OrbitPhoto({
  slide,
  i,
  n,
  rot,
  radius,
}: {
  slide: CarouselSlide;
  i: number;
  n: number;
  rot: MotionValue<number>;
  radius: number;
}) {
  const base = (360 / n) * i;
  const counter = useTransform(rot, (v) => -v - base);
  return (
    <div className="absolute left-1/2 top-1/2" style={{ transform: `rotate(${base}deg) translateY(-${radius}px)` }}>
      <motion.div
        style={{ rotate: counter }}
        className="-ml-8 -mt-8 h-16 w-16 overflow-hidden rounded-md border border-border bg-card shadow-md sm:-ml-9 sm:-mt-9 sm:h-[72px] sm:w-[72px]"
      >
        <img src={slide.src} alt={slide.alt} className="h-full w-full object-cover" draggable={false} />
      </motion.div>
    </div>
  );
}

export interface RadialOrbitGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos orbiting the hub. */
  slides: readonly CarouselSlide[];
  /** Orbit radius in px. */
  radius?: number;
  /** Degrees per second of idle spin. */
  spinSpeed?: number;
  /** Hub lines, e.g. { title: "6 shots", subtitle: "orbit" }. */
  hub?: { title: string; subtitle?: string };
  /** Helper line under the ring; empty string hides it. */
  hint?: string;
}

/** Photos circle a hub and stay upright; grab the ring and fling it. */
const RadialOrbitGallery = React.forwardRef<HTMLElement, RadialOrbitGalleryProps>(
  ({ slides, radius = 94, spinSpeed = 4, hub, hint = "Photos circle the hub and stay upright. Grab the ring and fling it.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const rot = useMotionValue(0);
    const boxRef = React.useRef<HTMLDivElement>(null);
    const grab = React.useRef<{ a: number; va: number; t: number } | null>(null);
    const n = slides.length;

    useAnimationFrame((_, delta) => {
      if (!reduce && !grab.current && n > 0) rot.set(rot.get() + (delta / 1000) * spinSpeed);
    });

    const angleAt = (e: React.PointerEvent) => {
      const el = boxRef.current;
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-md select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Radial orbit gallery"}
        {...props}
      >
        <div
          ref={boxRef}
          className="relative mx-auto h-72 w-72 cursor-grab touch-none overflow-hidden rounded-full border border-border bg-card shadow-sm active:cursor-grabbing sm:h-80 sm:w-80"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            grab.current = { a: angleAt(e), va: 0, t: e.timeStamp };
          }}
          onPointerMove={(e) => {
            if (!grab.current) return;
            const a = angleAt(e);
            let d = a - grab.current.a;
            if (d > 180) d -= 360;
            if (d < -180) d += 360;
            const dt = Math.max(e.timeStamp - grab.current.t, 1);
            grab.current.va = (d / dt) * 1000;
            grab.current.a = a;
            grab.current.t = e.timeStamp;
            rot.set(rot.get() + d);
          }}
          onPointerUp={() => {
            if (!grab.current) return;
            const fling = clamp(grab.current.va * 0.28, -140, 140);
            grab.current = null;
            if (!reduce && Math.abs(fling) > 4) {
              animate(rot, rot.get() + fling, { duration: 0.9, ease: "circOut" });
            }
          }}
        >
          <motion.div className="absolute inset-0" style={{ rotate: rot }}>
            {slides.map((p, i) => (
              <OrbitPhoto key={i} slide={p} i={i} n={n} rot={rot} radius={radius} />
            ))}
          </motion.div>
          <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-border bg-muted text-center shadow-sm">
            <span className="text-xs font-black text-foreground">{hub?.title ?? `${n} shots`}</span>
            <span className="text-[9px] uppercase tracking-widest text-muted-foreground">{hub?.subtitle ?? "orbit"}</span>
          </div>
        </div>
        {hint ? <p className="mt-3 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
RadialOrbitGallery.displayName = "RadialOrbitGallery";

export { RadialOrbitGallery };
