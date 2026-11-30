"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, useControllable } from "../lib/game-utils";

export interface PassTier {
  level: number;
  reward: string;
  premium?: boolean;
}

export interface SeasonPassTrackProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange" | "defaultValue"> {
  tiers: readonly PassTier[];
  /** The player's current tier level. */
  currentLevel: number;
  /** Whether the premium track is owned. */
  hasPremium?: boolean;
  /** Levels already claimed. */
  claimed?: readonly number[];
  defaultClaimed?: readonly number[];
  onClaimedChange?: (levels: number[]) => void;
}

/** A season pass as a list of tiers. Each tier is Claimed, Ready to claim, Locked or Premium only, in words. */
const SeasonPassTrack = React.forwardRef<HTMLDivElement, SeasonPassTrackProps>(({ tiers, currentLevel, hasPremium = false, claimed, defaultClaimed = [], onClaimedChange, className, ...props }, ref) => {
  const [got, setGot] = useControllable<readonly number[]>(claimed, defaultClaimed, (v) => onClaimedChange?.([...v]));
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[420px]", className)} {...props}>
      <strong className="text-sm">Season pass · level {currentLevel}</strong>
      <ol className="mt-3 space-y-2">
        {tiers.map((t) => {
          const reached = t.level <= currentLevel;
          const blocked = t.premium && !hasPremium;
          const state = got.includes(t.level) ? "Claimed" : !reached ? "Locked" : blocked ? "Premium only" : "Ready to claim";
          return (
            <li key={t.level} aria-current={t.level === currentLevel ? "step" : undefined} className={cn("flex items-center gap-3 rounded-xl border p-2", t.premium ? "border-warning" : "border-border", t.level === currentLevel && "bg-secondary")}>
              <span className="w-8 text-center text-sm font-bold tabular-nums">{t.level}</span>
              <span className="min-w-0 flex-1 text-sm">{t.reward}{t.premium ? <span className="ml-2 text-[11px] font-semibold text-warning">Premium</span> : null}</span>
              {state === "Ready to claim" ? <button type="button" onClick={() => setGot([...got, t.level])} className={cn("min-h-11 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground", focusRing)}>Claim<span className="sr-only"> level {t.level}</span></button> : <span className={cn("text-xs font-semibold", state === "Claimed" ? "text-success" : "text-muted-foreground")}>{state}</span>}
            </li>
          );
        })}
      </ol>
    </div>
  );
});
SeasonPassTrack.displayName = "SeasonPassTrack";

export { SeasonPassTrack };
