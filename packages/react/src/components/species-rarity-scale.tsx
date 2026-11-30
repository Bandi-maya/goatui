"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SpeciesRarityScaleProps extends Base {
  /** 1 (common) to 5 (very rare). */
  level: 1 | 2 | 3 | 4 | 5;
}

const RARITY = ["Common", "Fairly common", "Uncommon", "Rare", "Very rare"];

/** Five step rarity scale for a species, with the level in words. */
export const SpeciesRarityScale = React.forwardRef<HTMLDivElement, SpeciesRarityScaleProps>(({ level, className, label, ...props }, ref) => (
  <div ref={ref} role="img" aria-label={`${label ?? "Rarity"}: ${RARITY[level - 1]}, ${level} of 5`} className={cn("box-border w-full max-w-sm rounded-xl border border-border bg-card p-3", className)} {...props}>
    <div className="flex items-baseline justify-between"><span className="text-sm font-semibold text-foreground">{label ?? "Rarity"}</span><span className="text-xs font-semibold text-foreground">{RARITY[level - 1]}</span></div>
    <div className="mt-2 flex gap-1" aria-hidden>{[1, 2, 3, 4, 5].map((i) => <span key={i} className={cn("h-2 flex-1 rounded-full", i <= level ? "bg-primary" : "bg-muted")} />)}</div>
  </div>
));
SpeciesRarityScale.displayName = "SpeciesRarityScale";
