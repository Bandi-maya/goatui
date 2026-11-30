"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CircleBtn, ChevronLeftIcon, ChevronRightIcon, MoveIcon, noScrollBar } from "./carousel-shared";

export interface PanoramaViewerProps extends React.HTMLAttributes<HTMLElement> {
  /** The wide shot to pan. */
  image: { src: string; alt: string };
  /** Rendered width of the panning image in px. */
  imageWidth?: number;
  /** Hint between the chevrons; empty string hides it. */
  hint?: string;
}

/** Drag to pan a wide shot; chevrons nudge it. */
const PanoramaViewer = React.forwardRef<HTMLElement, PanoramaViewerProps>(
  ({ image, imageWidth = 880, hint = "Drag to pan", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const box = React.useRef<HTMLDivElement>(null);
    const dragState = React.useRef({ down: false, startX: 0, startScroll: 0 });

    const nudge = (d: number) => {
      const el = box.current;
      if (!el) return;
      if (typeof el.scrollBy === "function") el.scrollBy({ left: d * 180, behavior: reduce ? "auto" : "smooth" });
      else el.scrollLeft += d * 180;
    };

    return (
      <section
        ref={ref}
        className={cn("flex w-full max-w-xl select-none flex-col items-center gap-3", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Panorama viewer"}
        {...props}
      >
        <div
          ref={box}
          className={cn(
            "h-56 w-full cursor-grab overflow-x-auto rounded-md border border-border bg-muted active:cursor-grabbing",
            noScrollBar
          )}
          onPointerDown={(e) => {
            const el = box.current;
            if (!el) return;
            dragState.current = { down: true, startX: e.clientX, startScroll: el.scrollLeft };
            el.setPointerCapture?.(e.pointerId);
          }}
          onPointerMove={(e) => {
            const el = box.current;
            if (!el || !dragState.current.down) return;
            el.scrollLeft = dragState.current.startScroll - (e.clientX - dragState.current.startX);
          }}
          onPointerUp={() => {
            dragState.current.down = false;
          }}
          onPointerCancel={() => {
            dragState.current.down = false;
          }}
        >
          <img
            src={image.src}
            alt={image.alt}
            className="h-full max-w-none object-cover"
            style={{ width: imageWidth }}
            draggable={false}
          />
        </div>
        <div className="flex items-center gap-3">
          <CircleBtn onClick={() => nudge(-1)} label="Pan left" className="h-8 w-8">
            <ChevronLeftIcon size={15} strokeWidth={2} />
          </CircleBtn>
          {hint ? (
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MoveIcon size={13} />
              {hint}
            </span>
          ) : null}
          <CircleBtn onClick={() => nudge(1)} label="Pan right" className="h-8 w-8">
            <ChevronRightIcon size={15} strokeWidth={2} />
          </CircleBtn>
        </div>
      </section>
    );
  }
);
PanoramaViewer.displayName = "PanoramaViewer";

export { PanoramaViewer };
