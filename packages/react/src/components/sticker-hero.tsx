"use client";
import * as React from "react";
import { motion } from "framer-motion";
import { Hero, type HeroProps } from "./hero";
import { cn } from "../lib/utils";

export interface StickerItem {
  id: string;
  label: string;
  /** Position in percent of the hero box. */
  x: number;
  y: number;
  /** Tilt in degrees. */
  rotate?: number;
}

export interface StickerHeroProps extends HeroProps {
  stickers: StickerItem[];
  resetLabel?: string;
}

/** Hero with draggable stickers around the copy. Reset puts them back. */
const StickerHero = React.forwardRef<HTMLElement, StickerHeroProps>(({ stickers, resetLabel = "Reset stickers", actions, ...props }, ref) => {
  const [round, setRound] = React.useState(0);
  return (
    <Hero
      ref={ref}
      background={
        <div key={round} className="absolute inset-0">
          {stickers.map((s) => (
            <motion.span
              key={s.id}
              data-sticker
              drag
              dragMomentum
              whileDrag={{ scale: 1.08, cursor: "grabbing" }}
              className="absolute cursor-grab select-none rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium text-card-foreground shadow-md"
              style={{ left: `${s.x}%`, top: `${s.y}%`, rotate: s.rotate ?? 0 }}
            >
              {s.label}
            </motion.span>
          ))}
        </div>
      }
      actions={
        <>
          {actions}
          <button
            type="button"
            onClick={() => setRound((n) => n + 1)}
            className={cn("rounded-md border border-input px-3 py-2 text-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}
          >
            {resetLabel}
          </button>
        </>
      }
      {...props}
    />
  );
});
StickerHero.displayName = "StickerHero";
export { StickerHero };
