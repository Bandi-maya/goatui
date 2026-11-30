"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BENTO_TILE, BENTO_SPRING, bentoImg } from "./bento-shared";

export type BentoMosaicCell =
  | { kind: "photo"; src?: string; seed?: string; title: string; tag: string; c: number; r: number }
  | { kind: "note"; title: string; text: string; c: number; r: number }
  | { kind: "route"; title: string; stops: string[]; c: number; r: number };

export interface BentoMosaicGridProps extends React.ComponentPropsWithoutRef<"section"> {
  /** Cells; each declares its own column/row span (c, r). */
  cells?: BentoMosaicCell[];
}

const DEFAULT_CELLS: BentoMosaicCell[] = [
  { kind: "photo", seed: "goat-coast", title: "North coast", tag: "Day 1", c: 2, r: 2 },
  { kind: "photo", seed: "goat-valley", title: "Green valley", tag: "Day 2", c: 1, r: 1 },
  { kind: "note", title: "Field note", text: "Fog lifted by nine. The ridge path is all switchbacks after the bridge, and the summit cairn is easy to miss in cloud.", c: 1, r: 2 },
  { kind: "photo", seed: "goat-peak", title: "Snow peak", tag: "Day 3", c: 1, r: 1 },
  { kind: "route", title: "Route", stops: ["Harbor gate", "Ridge path", "Summit cairn", "Old bothy"], c: 1, r: 2 },
  { kind: "photo", seed: "goat-forest", title: "Pine forest", tag: "Day 4", c: 2, r: 1 },
];

/** Mosaic bento: photos, a field note and a route list, each cell spanning by data. */
const BentoMosaicGrid = React.forwardRef<HTMLElement, BentoMosaicGridProps>(
  ({ cells = DEFAULT_CELLS, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    return (
      <section ref={ref} className={cn("w-full max-w-2xl select-none", className)} aria-label="Travel journal mosaic" {...props}>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" style={{ gridAutoRows: "clamp(5.25rem, 18vw, 7rem)", gridAutoFlow: "dense" }}>
          {cells.map((cell, i) => {
            const span = { gridColumn: `span ${cell.c} / span ${cell.c}`, gridRow: `span ${cell.r} / span ${cell.r}` };
            const reveal = reduce
              ? {}
              : {
                  initial: { opacity: 0, y: 14 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, margin: "-8% 0px" },
                  transition: { ...BENTO_SPRING, delay: i * 0.05 },
                };
            if (cell.kind === "photo") {
              return (
                <motion.figure key={cell.title} style={span} {...reveal} className={cn(BENTO_TILE, "relative m-0 overflow-hidden")}>
                  <img src={cell.src ?? bentoImg(cell.seed ?? cell.title, 560, 560)} alt={cell.title} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 px-2.5 pb-2 pt-6 bg-black/30">
                    <span className="min-w-0 truncate text-[11px] font-semibold text-white">{cell.title}</span>
                    <span className="shrink-0 text-[9px] uppercase tracking-wide text-white/70">{cell.tag}</span>
                  </figcaption>
                </motion.figure>
              );
            }
            if (cell.kind === "note") {
              return (
                <motion.div key={cell.title} style={span} {...reveal} className={cn(BENTO_TILE, "flex min-h-0 flex-col p-3")}>
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{cell.title}</span>
                  <p className="mt-1.5 line-clamp-4 text-[11px] leading-snug text-foreground">{cell.text}</p>
                </motion.div>
              );
            }
            return (
              <motion.div key={cell.title} style={span} {...reveal} className={cn(BENTO_TILE, "flex min-h-0 flex-col p-3")}>
                <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{cell.title}</span>
                <ol className="mt-1.5 space-y-1">
                  {cell.stops.map((s, j) => (
                    <li key={s} className="flex items-center gap-1.5 text-[11px] text-foreground">
                      <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[8px] font-bold tabular-nums text-primary">{j + 1}</span>
                      <span className="min-w-0 truncate">{s}</span>
                    </li>
                  ))}
                </ol>
              </motion.div>
            );
          })}
        </div>
      </section>
    );
  }
);
BentoMosaicGrid.displayName = "BentoMosaicGrid";

export { BentoMosaicGrid };
