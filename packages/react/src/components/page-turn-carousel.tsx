"use client";

import * as React from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

export interface PageTurnPage {
  title: string;
  note: string;
}

export interface PageTurnCarouselProps extends React.ComponentPropsWithoutRef<"section"> {
  title?: string;
  pages?: PageTurnPage[];
}

const P = "hsl(var(--primary))";
const F = "hsl(var(--foreground))";
const M = "hsl(var(--muted))";

function PageArt({ kind }: { kind: number }) {
  const k = ((kind % 4) + 4) % 4;
  return (
    <svg viewBox="0 0 400 300" className="block h-full w-full" aria-hidden="true">
      <rect width="400" height="300" fill={M} fillOpacity="0.5" />
      {k === 0 && (
        <g>
          <circle cx="200" cy="150" r="34" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.4" strokeWidth="2.5" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={200 + 52 * Math.cos((i * Math.PI) / 3)} y1={150 + 52 * Math.sin((i * Math.PI) / 3)} x2={200 + 68 * Math.cos((i * Math.PI) / 3)} y2={150 + 68 * Math.sin((i * Math.PI) / 3)} stroke={F} strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
          ))}
          <path d="M60 236 L340 236" stroke={F} strokeOpacity="0.3" strokeWidth="2.5" />
          <path d="M90 236 L120 200 L150 236 M170 236 L205 194 L240 236 M260 236 L290 206 L320 236" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
        </g>
      )}
      {k === 1 && (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={86 + i * 84} y="120" width="64" height="70" rx="6" fill={P} fillOpacity={0.25 + i * 0.1} stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
              <path d={`M${82 + i * 84} 120 L${154 + i * 84} 120 L${146 + i * 84} 96 L${90 + i * 84} 96 Z`} fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
            </g>
          ))}
          <path d="M60 210 L340 210" stroke={F} strokeOpacity="0.3" strokeWidth="2.5" strokeDasharray="10 8" />
        </g>
      )}
      {k === 2 && (
        <g>
          <ellipse cx="200" cy="110" rx="70" ry="26" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
          <ellipse cx="150" cy="100" rx="34" ry="18" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${140 + i * 30} 152 q3 12 -4 17 q-5 -6 4 -17`} fill={F} fillOpacity="0.45" />
          ))}
          <path d="M80 230 Q200 246 320 230" fill="none" stroke={F} strokeOpacity="0.3" strokeWidth="2.5" />
        </g>
      )}
      {k === 3 && (
        <g>
          <path d="M232 84 a44 44 0 1 0 0 92 a34 34 0 1 1 0 -92 Z" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.4" strokeWidth="2.5" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={80 + i * 64} y="170" width="40" height="52" rx="4" fill={P} fillOpacity={i % 2 ? 0.45 : 0.25} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
          ))}
          <path d="M60 222 L340 222" stroke={F} strokeOpacity="0.3" strokeWidth="2.5" />
        </g>
      )}
    </svg>
  );
}

function ArrowLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m15 6-6 6 6 6" />
    </svg>
  );
}
function ArrowRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

/** Drag-scrubbed page turn: the pointer owns the angle, a spring finishes or cancels. */
const PageTurnCarousel = React.forwardRef<HTMLElement, PageTurnCarouselProps>(
  (
    {
      title = "A zine about the layout",
      pages = [
        { title: "Morning", note: "The layout wakes up" },
        { title: "Market", note: "Three stalls, one queue" },
        { title: "Rain", note: "Everyone under the awning" },
        { title: "Night", note: "Last lights out" },
      ],
      className,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [page, setPage] = React.useState(0);
    const angle = useMotionValue(0);
    const busy = React.useRef(false);
    const boxRef = React.useRef<HTMLDivElement>(null);
    const dragStart = React.useRef<number | null>(null);

    const shade = useTransform(angle, [-180, 0], [0.4, 0]);
    const backShade = useTransform(angle, [-180, -90], [0, 0.25]);

    const goTo = (next: number) => {
      if (busy.current || next < 0 || next >= pages.length || next === page) return;
      if (reduce) {
        setPage(next);
        return;
      }
      busy.current = true;
      if (next > page) {
        animate(angle, -180, { type: "spring", stiffness: 220, damping: 28 }).then(() => {
          setPage(next);
          angle.set(0);
          busy.current = false;
        });
      } else {
        setPage(next);
        angle.set(-180);
        animate(angle, 0, { type: "spring", stiffness: 220, damping: 28 }).then(() => {
          busy.current = false;
        });
      }
    };

    const turn = pages[page];
    const next = pages[Math.min(page + 1, pages.length - 1)];

    return (
      <section ref={ref} className={cn("mx-auto w-full max-w-xl select-none", className)} aria-label="Page turn carousel" {...props}>
        <div className="mb-3 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">{title}</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              Page {page + 1} of {pages.length} - drag the right edge to turn
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => goTo(page - 1)}
              disabled={page === 0}
              aria-label="Turn back a page"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm disabled:opacity-40"
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              onClick={() => goTo(page + 1)}
              disabled={page === pages.length - 1}
              aria-label="Turn to the next page"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm disabled:opacity-40"
            >
              <ArrowRight />
            </button>
          </div>
        </div>

        <div ref={boxRef} className="relative aspect-[4/3] overflow-hidden rounded-md border border-border bg-card shadow-sm" style={{ perspective: 1400 }}>
          <div className="absolute inset-0">
            <PageArt kind={reduce ? page : Math.min(page + 1, pages.length - 1)} />
            <div className="absolute inset-x-0 bottom-0 bg-foreground/55 px-4 py-2.5 text-background">
              <p className="text-xs font-bold">{(reduce ? turn : next).title}</p>
              <p className="text-[10px] opacity-80">{(reduce ? turn : next).note}</p>
            </div>
          </div>

          {!reduce && (
            <motion.div
              key={page}
              className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
              style={{ rotateY: angle, transformOrigin: "left center", transformStyle: "preserve-3d", zIndex: 10 }}
              onPointerDown={(e) => {
                if (busy.current) return;
                dragStart.current = e.clientX;
                (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (dragStart.current === null || busy.current) return;
                const w = boxRef.current?.clientWidth ?? 360;
                const p = Math.min(1, Math.max(0, (dragStart.current - e.clientX) / (w * 0.85)));
                angle.set(-180 * p);
              }}
              onPointerUp={(e) => {
                if (dragStart.current === null) return;
                const w = boxRef.current?.clientWidth ?? 360;
                const p = Math.min(1, Math.max(0, (dragStart.current - e.clientX) / (w * 0.85)));
                dragStart.current = null;
                if (p > 0.35 && page < pages.length - 1) {
                  busy.current = true;
                  animate(angle, -180, { type: "spring", stiffness: 260, damping: 30 }).then(() => {
                    setPage(page + 1);
                    angle.set(0);
                    busy.current = false;
                  });
                } else {
                  animate(angle, 0, { type: "spring", stiffness: 320, damping: 30 });
                }
              }}
              onPointerCancel={() => {
                dragStart.current = null;
                animate(angle, 0, { type: "spring", stiffness: 320, damping: 30 });
              }}
            >
              <div className="absolute inset-0 overflow-hidden rounded-md bg-card" style={{ backfaceVisibility: "hidden" }}>
                <PageArt kind={page} />
                <div className="absolute inset-x-0 bottom-0 bg-foreground/55 px-4 py-2.5 text-background">
                  <p className="text-xs font-bold">{turn.title}</p>
                  <p className="text-[10px] opacity-80">{turn.note}</p>
                </div>
                <motion.div className="pointer-events-none absolute inset-0 bg-foreground" style={{ opacity: shade }} />
              </div>
              <div className="absolute inset-0 rounded-md border border-border bg-card" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                <div className="flex h-full items-center justify-center p-8">
                  <div className="w-full space-y-2.5 opacity-60">
                    {[0.9, 0.75, 0.85, 0.6].map((w, i) => (
                      <div key={i} className="h-1.5 rounded-full bg-muted-foreground/30" style={{ width: `${w * 100}%` }} />
                    ))}
                  </div>
                </div>
                <motion.div className="pointer-events-none absolute inset-0 bg-foreground" style={{ opacity: backShade }} />
              </div>
            </motion.div>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex gap-1.5">
            {pages.map((_, i) => (
              <span key={i} className={cn("h-1.5 rounded-full transition-all", i === page ? "w-5 bg-primary" : "w-1.5 bg-border")} />
            ))}
          </div>
          <p className="text-[10px] text-muted-foreground">{reduce ? "Buttons turn the page" : "Drag the page edge, or use the buttons"}</p>
        </div>
      </section>
    );
  }
);
PageTurnCarousel.displayName = "PageTurnCarousel";

export { PageTurnCarousel };
