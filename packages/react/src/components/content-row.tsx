"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconChevronLeft, IconChevronRight } from "../lib/sections";

export interface ContentItem {
  id: string;
  title: string;
  /** Meta line, e.g. "2026 · Series". */
  meta?: string;
  /** Poster art slot. */
  poster?: React.ReactNode;
}

export interface ContentRowCarouselProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSelect"> {
  "aria-label": string;
  title: string;
  items: ContentItem[];
  onSelect?: (id: string) => void;
}

/** Content row carousel: titled horizontal scroller with chevron controls. */
const ContentRowCarousel = React.forwardRef<HTMLElement, ContentRowCarouselProps>(
  ({ className, "aria-label": ariaLabel, title, items, onSelect, ...props }, ref) => {
    const scroller = React.useRef<HTMLUListElement>(null);
    const [edge, setEdge] = React.useState({ left: true, right: false });
    const update = () => {
      const el = scroller.current;
      if (!el) return;
      setEdge({
        left: el.scrollLeft <= 0,
        right: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
      });
    };
    React.useEffect(update, [items.length]);
    const nudge = (dir: 1 | -1) => {
      const el = scroller.current;
      if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
    };
    const arrowCls = (disabled: boolean) =>
      cn(
        "inline-flex size-11 items-center justify-center rounded-full border border-border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        disabled ? "cursor-not-allowed text-muted-foreground/40" : "text-foreground hover:bg-muted"
      );
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold tracking-tight text-foreground">{title}</h2>
            <div className="flex gap-1.5">
              <button type="button" aria-label={`Scroll ${title} left`} disabled={edge.left} onClick={() => nudge(-1)} className={arrowCls(edge.left)}>
                <IconChevronLeft size={18} />
              </button>
              <button type="button" aria-label={`Scroll ${title} right`} disabled={edge.right} onClick={() => nudge(1)} className={arrowCls(edge.right)}>
                <IconChevronRight size={18} />
              </button>
            </div>
          </div>
          <ul ref={scroller} onScroll={update} aria-label={`${title} titles`} className="mt-3 flex snap-x gap-3 overflow-x-auto pb-1">
            {items.map((it) => (
              <li key={it.id} className="w-32 shrink-0 snap-start sm:w-36">
                <button
                  type="button"
                  onClick={() => onSelect?.(it.id)}
                  className="block w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex aspect-[2/3] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-muted text-xs text-muted-foreground">
                    {it.poster ?? it.title.slice(0, 1)}
                  </span>
                  <span className="mt-1.5 block truncate text-sm font-medium text-foreground">{it.title}</span>
                  {it.meta && <span className="block truncate text-xs text-muted-foreground">{it.meta}</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }
);
ContentRowCarousel.displayName = "ContentRowCarousel";

export { ContentRowCarousel };
