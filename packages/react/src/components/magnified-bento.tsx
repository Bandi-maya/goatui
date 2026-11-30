"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoSpark, BentoTargetIcon } from "./bento-shared";

export interface MagnifiedBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  /** Chip labels on the scrolling wall. */
  chips?: string[];
  title?: string;
  text?: string;
  icon?: React.ReactNode;
  points?: number[];
  /** Lens zoom factor. Default 1.8. */
  zoom?: number;
  /** Lens radius in px. Default 44. */
  radius?: number;
  hint?: React.ReactNode;
}

const DEFAULT_CHIPS = ["Galleries", "Carousels", "Marquees", "Bento grids", "Drawers", "Toasts", "Avatars", "Calendars", "Lightboxes", "Decks", "Masonry", "Tickers"];

/** Magnified bento: drag a lens over a slowly scrolling chip wall to read it zoomed. */
const MagnifiedBento = React.forwardRef<HTMLElement, MagnifiedBentoProps>(
  (
    {
      chips = DEFAULT_CHIPS,
      title = "Every block, up close",
      text = "The catalogue never sits still. Drag the lens across the wall to read every family without leaving the tile.",
      icon = <BentoTargetIcon size={16} />,
      points = [3, 5, 4, 7, 6, 9, 8, 12],
      zoom: Z = 1.8,
      radius: R = 44,
      hint = "drag the lens",
      className,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    const panelRef = React.useRef<HTMLDivElement>(null);
    const lx = useMotionValue(60);
    const ly = useMotionValue(48);
    const ix = useTransform(lx, (v) => -(v * Z) + R);
    const iy = useTransform(ly, (v) => -(v * Z) + R);
    const wall = (key: string) => (
      <div key={key} className={cn("grid w-[300px] grid-cols-2 gap-2 p-3", !reduce && "animate-[bf-chipwall-scroll_18s_linear_infinite]")}>
        {[...chips, ...chips].map((s, i) => (
          <span key={i} className="whitespace-nowrap rounded-md border border-border bg-muted px-2.5 py-1.5 text-center text-[11px] font-medium text-muted-foreground">
            {s}
          </span>
        ))}
      </div>
    );
    return (
      <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Magnified bento" {...props}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className={cn(BENTO_TILE, "flex flex-col justify-center gap-2 p-5")}>
            {icon && <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">{icon}</span>}
            <h3 className="text-sm font-bold text-foreground">{title}</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">{text}</p>
            <BentoSpark points={points} className="mt-1 h-8 w-full text-primary" />
          </div>
          <div ref={panelRef} className={cn(BENTO_TILE, "relative h-56 overflow-hidden")}>
            {wall("base")}
            <motion.div
              className="absolute left-0 top-0 z-10 cursor-grab overflow-hidden rounded-full border-2 border-primary/40 bg-card/70 shadow-lg backdrop-blur-[2px] active:cursor-grabbing"
              style={{ width: R * 2, height: R * 2, x: lx, y: ly }}
              drag
              dragConstraints={panelRef}
              dragElastic={0}
              dragMomentum={false}
              aria-hidden
            >
              <motion.div style={{ x: ix, y: iy, scale: Z, transformOrigin: "0 0", width: "max-content" }}>{wall("zoom")}</motion.div>
            </motion.div>
            {hint != null && (
              <span className="pointer-events-none absolute bottom-2 right-2 z-20 rounded-md bg-background/80 px-2 py-0.5 text-[9px] text-muted-foreground">
                {hint}
              </span>
            )}
          </div>
        </div>
      </section>
    );
  }
);
MagnifiedBento.displayName = "MagnifiedBento";

export { MagnifiedBento };
