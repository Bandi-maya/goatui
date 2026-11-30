"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { clamp, ZoomIcon, type CarouselSlide } from "./carousel-shared";

export interface LensMagnifierGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos; thumbs swap the subject under the lens. */
  slides: readonly CarouselSlide[];
  /** Background-size of the magnified pane (zoom level). */
  zoom?: string;
  /** Helper line under the gallery; empty string hides it. */
  hint?: string;
}

/** Pointer-tracked inspection lens plus a magnified pane. */
const LensMagnifierGallery = React.forwardRef<HTMLElement, LensMagnifierGalleryProps>(
  ({ slides, zoom = "260%", hint = "A magnified pane tracks the pointer; thumbs swap the subject.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [sel, setSel] = React.useState(0);
    const [lens, setLens] = React.useState<{ x: number; y: number } | null>(null);
    const p = slides.length > 0 ? slides[Math.min(sel, slides.length - 1)] : undefined;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Magnifier gallery"}
        {...props}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <div
            className="relative flex-1 cursor-crosshair overflow-hidden rounded-md border border-border bg-card shadow-sm"
            onPointerMove={(e) => {
              if (reduce) return;
              const r = e.currentTarget.getBoundingClientRect();
              if (r.width === 0 || r.height === 0) return;
              setLens({
                x: clamp((e.clientX - r.left) / r.width, 0, 1),
                y: clamp((e.clientY - r.top) / r.height, 0, 1),
              });
            }}
            onPointerLeave={() => setLens(null)}
          >
            {p ? <img src={p.src} alt={p.alt} className="aspect-[16/11] w-full object-cover" draggable={false} /> : null}
            {lens && !reduce && p ? (
              <>
                <div
                  className="pointer-events-none absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary shadow-lg"
                  style={{ left: `${lens.x * 100}%`, top: `${lens.y * 100}%` }}
                />
                <div
                  className="pointer-events-none absolute right-3 top-3 h-28 w-28 rounded-md border border-border shadow-xl sm:h-36 sm:w-36"
                  style={{
                    backgroundImage: `url(${p.src})`,
                    backgroundSize: zoom,
                    backgroundPosition: `${lens.x * 100}% ${lens.y * 100}%`,
                  }}
                  aria-hidden
                />
              </>
            ) : null}
            {p ? (
              <span className="pointer-events-none absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-md bg-black/55 px-2 py-1 text-[10px] font-semibold text-white">
                <ZoomIcon size={12} />
                {reduce ? (p.title ?? p.alt) : "Hover to inspect"}
              </span>
            ) : null}
          </div>
          <div className="flex gap-2 sm:flex-col">
            {slides.map((q, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={i === sel}
                aria-label={`Show ${q.title ?? q.alt}`}
                onClick={() => setSel(i)}
                className={cn(
                  "overflow-hidden rounded-md border transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  i === sel ? "border-primary ring-2 ring-primary/30" : "border-border opacity-70 hover:opacity-100"
                )}
              >
                <img src={q.src} alt="" className="h-16 w-24 object-cover sm:w-20" draggable={false} />
              </button>
            ))}
          </div>
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
LensMagnifierGallery.displayName = "LensMagnifierGallery";

export { LensMagnifierGallery };
