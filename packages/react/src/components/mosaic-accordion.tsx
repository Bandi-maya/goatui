"use client";

import * as React from "react";
import { cn, motion, AnimatePresence, SPRING_SOFT, focusRing, useIds, useSingleOpen, useT, type SingleOpenProps } from "../lib/accordion-kit";

export interface MosaicTile {
  value: string;
  title: string;
  description: React.ReactNode;
}

export interface MosaicAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  tiles: readonly MosaicTile[];
}

/** A tile grid. Tapping a tile springs it open into a double-size cell with detail copy. */
const MosaicAccordion = React.forwardRef<HTMLDivElement, MosaicAccordionProps>(
  ({ tiles, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    const t = useT();
    return (
      <div ref={ref} className={cn("grid w-full grid-flow-dense grid-cols-2 gap-2", className)} {...props}>
        {tiles.map((tile) => {
          const open = d.isOpen(tile.value);
          return (
            <motion.button
              key={tile.value}
              layout
              type="button"
              id={ids.h(tile.value)}
              aria-expanded={open}
              aria-controls={ids.p(tile.value)}
              onClick={() => d.toggle(tile.value)}
              transition={t(SPRING_SOFT)}
              className={cn("flex min-h-[88px] flex-col items-start gap-2 rounded-xl border p-3 text-left active:scale-[0.99]", open ? "col-span-2 border-primary bg-primary text-primary-foreground" : "border-border bg-card text-card-foreground", focusRing)}
            >
              <motion.span layout="position" className="text-sm font-semibold">{tile.title}</motion.span>
              <AnimatePresence>
                {open && (
                  <motion.span id={ids.p(tile.value)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={t({ duration: 0.25 })} className="text-xs leading-relaxed opacity-90">
                    {tile.description}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    );
  }
);
MosaicAccordion.displayName = "MosaicAccordion";

export { MosaicAccordion };
