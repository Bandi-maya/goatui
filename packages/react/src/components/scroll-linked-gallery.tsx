"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "../lib/utils";
import { pad2, type CarouselSlide } from "./carousel-shared";

export interface ScrollLinkedGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos; one is featured per scroll segment. */
  slides: readonly CarouselSlide[];
  /** Tall scroll space driving the feature (vh units). */
  scrollSpanVh?: number;
  /** Helper line under the gallery; empty string hides it. */
  hint?: string;
}

/** Scrolling a tall lane features each photo; a dot rail tracks progress. */
const ScrollLinkedGallery = React.forwardRef<HTMLElement, ScrollLinkedGalleryProps>(
  ({ slides, scrollSpanVh = 160, hint = "Each photo takes its turn as you scroll.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const laneRef = React.useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: laneRef, offset: ["start start", "end end"] });
    const [idx, setIdx] = React.useState(0);
    const n = slides.length;

    React.useEffect(() => {
      if (reduce) return;
      const un = scrollYProgress.on("change", (v) => {
        const i = Math.min(n - 1, Math.floor(v * n + 1e-4));
        setIdx((a) => (i === a ? a : i));
      });
      return un;
    }, [scrollYProgress, n, reduce]);

    const scale = useTransform(scrollYProgress, (v) => {
      const f = v * n;
      const within = f - Math.floor(f);
      return 0.92 + 0.08 * (within < 0.5 ? within * 2 : 1);
    });
    const cur = n > 0 ? slides[Math.min(idx, n - 1)] : undefined;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Scroll-linked gallery"}
        {...props}
      >
        {reduce ? (
          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto no-scrollbar">
            {slides.map((p) => (
              <figure key={p.src} className="m-0 w-4/5 shrink-0 snap-center overflow-hidden rounded-md border border-border bg-card shadow-sm">
                <img src={p.src} alt={p.alt} className="h-48 w-full object-cover sm:h-64" draggable={false} />
                <figcaption className="px-3 py-2 text-xs font-bold text-foreground">{p.title ?? p.alt}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div ref={laneRef} style={{ height: `${scrollSpanVh * Math.max(n, 1)}vh` }}>
            <div className="sticky top-1/2 -translate-y-1/2">
              <div className="flex items-center gap-4">
                <motion.figure
                  style={{ scale }}
                  className="relative m-0 min-w-0 flex-1 overflow-hidden rounded-md border border-border bg-card shadow-md"
                >
                  {cur ? <img src={cur.src} alt={cur.alt} className="aspect-[16/10] w-full object-cover" draggable={false} /> : null}
                  {cur ? (
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between px-3 pb-2.5 pt-8 bg-black/32">
                      <span className="text-sm font-bold text-white">{cur.title ?? cur.alt}</span>
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">
                        {cur.tag ? `${cur.tag} · ` : ""}{pad2(idx + 1)}/{pad2(n)}
                      </span>
                    </figcaption>
                  ) : null}
                </motion.figure>
                <div className="flex flex-col items-center gap-1.5">
                  {slides.map((p, i) => (
                    <span
                      key={i}
                      className={cn(
                        "rounded-full transition-all",
                        i === idx ? "h-5 w-1.5 bg-primary" : "h-1.5 w-1.5 bg-muted-foreground/40"
                      )}
                      aria-hidden
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        {hint ? <p className="mt-3 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
ScrollLinkedGallery.displayName = "ScrollLinkedGallery";

export { ScrollLinkedGallery };
