"use client";

import * as React from "react";
import { GlassPanel, type GlassPanelProps } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassCarouselSlideWorker {
  id: string;
  title: string;
  description?: string;
}

export interface GlassCarouselPropsWorker extends Omit<GlassPanelProps, "children" | "onChange"> {
  slides: readonly GlassCarouselSlideWorker[];
  /** Accessible name for the carousel. */
  label: string;
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
}

/** Slide carousel on a glass lens. Previous and Next wrap around, dots jump, arrow keys work when focused. */
const GlassCarouselWorker = React.forwardRef<HTMLDivElement, GlassCarouselPropsWorker>(({ slides, label, index, defaultIndex = 0, onIndexChange, height, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultIndex);
  const cur = index ?? inner;
  const n = slides.length;
  const go = (i: number) => {
    const next = ((i % n) + n) % n;
    if (index === undefined) setInner(next);
    onIndexChange?.(next);
  };
  const arrow = "flex size-11 items-center justify-center rounded-full transition-transform hover:bg-white/10 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const s = slides[cur];
  return (
    <GlassPanel ref={ref} height={height ?? 220} radius={22} className={cn("max-w-md", className)} {...props}>
      <section
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
          else if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
        }}
        className="w-full rounded-xl text-white outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {s && (
          <div role="group" aria-roledescription="slide" aria-label={`${cur + 1} of ${n}`} aria-live="polite" className="py-3">
            <strong className="text-lg">{s.title}</strong>
            {s.description && <p className="mt-1 text-sm text-white/85">{s.description}</p>}
          </div>
        )}
        <div className="flex items-center justify-between">
          <button type="button" aria-label="Previous slide" onClick={() => go(cur - 1)} className={arrow}>
            <svg viewBox="0 0 10 10" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M6.5 1.5 3 5l3.5 3.5" /></svg>
          </button>
          <div className="flex">
            {slides.map((sl, i) => (
              <button key={sl.id} type="button" aria-label={`Go to slide ${i + 1}: ${sl.title}`} aria-current={i === cur ? "true" : undefined} onClick={() => go(i)} className="flex size-11 items-center justify-center focus-visible:outline-none">
                <span className={cn("block h-2 rounded-full bg-white transition-[width,opacity] duration-200 motion-reduce:transition-none", i === cur ? "w-5" : "w-2 opacity-50")} />
              </button>
            ))}
          </div>
          <button type="button" aria-label="Next slide" onClick={() => go(cur + 1)} className={arrow}>
            <svg viewBox="0 0 10 10" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M3.5 1.5 7 5 3.5 8.5" /></svg>
          </button>
        </div>
      </section>
    </GlassPanel>
  );
});
GlassCarouselWorker.displayName = "GlassCarouselWorker";

export { GlassCarouselWorker };
