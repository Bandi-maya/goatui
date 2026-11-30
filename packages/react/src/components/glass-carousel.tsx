"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassCarouselSlide { id: string; label: string; content: React.ReactNode }

export interface GlassCarouselProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  slides: readonly GlassCarouselSlide[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Wrap from last to first. Default true. */
  loop?: boolean;
  /** Accessible name of the carousel. */
  label: string;
  /** Slide area height in px. Default 160. */
  height?: number;
}

/** Carousel on a glass frame. Previous and next buttons, dots, and arrow keys. Only the current slide is exposed to assistive tech. */
export function GlassCarousel({ slides, index, defaultIndex = 0, onIndexChange, loop = true, label, height = 160, className, ...props }: GlassCarouselProps) {
  const [i, setI] = useControllable(index, defaultIndex, onIndexChange);
  const n = slides.length;
  const go = (d: number) => {
    const next = i + d;
    if (loop) setI((next + n) % n);
    else setI(Math.max(0, Math.min(n - 1, next)));
  };
  const nav = cn("absolute top-1/2 grid min-h-11 min-w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/40 disabled:opacity-40", glassFocus);
  return (
    <GlassSurface radius={18} className={cn("w-full", className)}>
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}
        className={cn("rounded-[18px] p-2", glassFocus)}
        {...props}
      >
        <div className="relative overflow-hidden rounded-xl" style={{ height }}>
          {slides.map((s, k) => (
            <div key={s.id} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}: ${s.label}`} hidden={k !== i} className="absolute inset-0 grid place-items-center" aria-live={k === i ? "polite" : undefined}>
              {s.content}
            </div>
          ))}
          <button type="button" aria-label="Previous slide" disabled={!loop && i === 0} onClick={() => go(-1)} className={cn(nav, "left-2")}>
            <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-3.5"><path d="M9 3 5 7l4 4" /></svg>
          </button>
          <button type="button" aria-label="Next slide" disabled={!loop && i === n - 1} onClick={() => go(1)} className={cn(nav, "right-2")}>
            <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-3.5"><path d="M5 3l4 4-4 4" /></svg>
          </button>
        </div>
        <div className="flex justify-center">
          {slides.map((s, k) => (
            <button key={s.id} type="button" aria-label={`Go to slide ${k + 1}: ${s.label}`} aria-current={k === i ? "true" : undefined} onClick={() => setI(k)} className={cn("grid min-h-11 min-w-8 place-items-center rounded-full", glassFocus)}>
              <span aria-hidden="true" className={cn("block h-2 rounded-full transition-all motion-reduce:transition-none", k === i ? "w-5 bg-white" : "w-2 bg-white/40")} />
            </button>
          ))}
        </div>
      </div>
    </GlassSurface>
  );
}
