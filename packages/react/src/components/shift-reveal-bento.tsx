"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BENTO_TILE, BENTO_SPRING, BentoArrowRightIcon, BentoFlashIcon, BentoMoonIcon, BentoShieldIcon, BentoRocketIcon } from "./bento-shared";

export interface ShiftRevealTile {
  icon?: React.ReactNode;
  title: string;
  blurb: string;
  /** Detail shown when the face shifts away. */
  detail: string;
  cta?: string;
}

export interface ShiftRevealBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  tiles?: ShiftRevealTile[];
  hint?: React.ReactNode;
}

const DEFAULT_TILES: ShiftRevealTile[] = [
  { icon: <BentoFlashIcon size={17} />, title: "Motion engine", blurb: "Hand-tuned springs", detail: "Every gesture runs on damped spring physics, never linear-feeling tweens.", cta: "See the curves" },
  { icon: <BentoMoonIcon size={17} />, title: "Token theming", blurb: "Light and dark", detail: "Colours come from CSS variables, so one skin covers the whole grid.", cta: "Read tokens" },
  { icon: <BentoShieldIcon size={17} />, title: "Audit ready", blurb: "ARIA + keyboard", detail: "Roles, focus rings and roving tabindex ship in every component.", cta: "View checklist" },
  { icon: <BentoRocketIcon size={17} />, title: "Ship fast", blurb: "Copy, paste, done", detail: "Self-contained TSX that respects your theme the moment it lands.", cta: "Get the files" },
];

function ShiftTile({ tile }: { tile: ShiftRevealTile }) {
  const reduce = useReducedMotion();
  const [on, setOn] = React.useState(false);
  return (
    <button
      type="button"
      onMouseEnter={() => setOn(true)}
      onMouseLeave={() => setOn(false)}
      onFocus={() => setOn(true)}
      onBlur={() => setOn(false)}
      className={cn("relative h-44 overflow-hidden text-left sm:h-48", BENTO_TILE)}
    >
      <span className="absolute inset-0 flex flex-col justify-between bg-muted p-4">
        <span className="text-[11px] leading-snug text-muted-foreground sm:text-xs">{tile.detail}</span>
        {tile.cta && (
          <span className="flex items-center gap-1 text-xs font-bold text-primary">
            {tile.cta}
            <BentoArrowRightIcon size={13} />
          </span>
        )}
      </span>
      <motion.span
        className="absolute inset-0 flex flex-col justify-between bg-card p-4"
        initial={false}
        animate={on ? (reduce ? { opacity: 0 } : { y: "-100%" }) : { opacity: 1, y: 0 }}
        transition={reduce ? { duration: 0.15 } : BENTO_SPRING}
      >
        {tile.icon && (
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-muted text-primary">{tile.icon}</span>
        )}
        <span>
          <span className="block text-sm font-bold text-foreground">{tile.title}</span>
          <span className="mt-0.5 block text-[11px] text-muted-foreground">{tile.blurb}</span>
        </span>
      </motion.span>
    </button>
  );
}

/** Shift-reveal bento: hover or focus slides the front face up to reveal a detail. */
const ShiftRevealBento = React.forwardRef<HTMLElement, ShiftRevealBentoProps>(
  ({ tiles = DEFAULT_TILES, hint = "Hover or focus a tile and its face shifts away to show the detail beneath.", className, ...props }, ref) => (
    <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Shift reveal bento" {...props}>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        {tiles.map((t) => (
          <ShiftTile key={t.title} tile={t} />
        ))}
      </div>
      {hint != null && <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p>}
    </section>
  )
);
ShiftRevealBento.displayName = "ShiftRevealBento";

export { ShiftRevealBento };
