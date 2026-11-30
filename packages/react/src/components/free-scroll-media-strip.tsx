"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { noScrollBar, type CarouselSlide } from "./carousel-shared";

export interface FreeScrollMediaStripProps extends React.HTMLAttributes<HTMLElement> {
  /** Media cards in the strip. */
  slides: readonly CarouselSlide[];
  /** Card widths cycled across the strip. */
  widths?: readonly number[];
  /** Helper line under the strip; empty string hides it. */
  hint?: string;
}

/** Native-momentum strip with drag-to-scroll and no snapping. */
const FreeScrollMediaStrip = React.forwardRef<HTMLElement, FreeScrollMediaStripProps>(
  ({ slides, widths = [210, 150, 190, 165, 235, 175], hint = "Free scroll, no snapping - drag it or use a trackpad.", className, ...props }, ref) => {
    const innerRef = React.useRef<HTMLDivElement>(null);
    const dragState = React.useRef<{ x: number; left: number } | null>(null);

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Free scroll media strip"}
        {...props}
      >
        <div
          ref={innerRef}
          onPointerDown={(e) => {
            dragState.current = { x: e.clientX, left: innerRef.current?.scrollLeft ?? 0 };
            (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (dragState.current && innerRef.current) {
              innerRef.current.scrollLeft = dragState.current.left - (e.clientX - dragState.current.x);
            }
          }}
          onPointerUp={() => {
            dragState.current = null;
          }}
          onPointerCancel={() => {
            dragState.current = null;
          }}
          className={cn(
            "flex cursor-grab gap-3 overflow-x-auto px-1 py-1 active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]",
            noScrollBar
          )}
        >
          {slides.map((s, i) => (
            <figure
              key={i}
              className="shrink-0 overflow-hidden rounded-md border border-border bg-card shadow-sm"
              style={{ width: widths[i % widths.length] }}
            >
              <img src={s.src} alt="" className="h-32 w-full object-cover" draggable={false} />
              <figcaption className="flex items-center justify-between px-3 py-2">
                <span className="text-xs font-semibold text-foreground">{s.title ?? s.alt}</span>
                {s.tag ? <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{s.tag}</span> : null}
              </figcaption>
            </figure>
          ))}
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
FreeScrollMediaStrip.displayName = "FreeScrollMediaStrip";

export { FreeScrollMediaStrip };
