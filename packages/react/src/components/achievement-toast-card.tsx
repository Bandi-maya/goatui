"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XSmallIcon } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface AchievementToastCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  game?: string;
  rarity?: "common" | "rare" | "epic" | "legendary";
  xp?: number;
  onDismiss?: () => void;
}

const RARITY_TONE = {
  common: "text-muted-foreground",
  rare: "text-info",
  epic: "text-primary",
  legendary: "text-warning",
} as const;

/** Achievement unlock toast card: rarity, XP and dismiss. */
export const AchievementToastCard = React.forwardRef<HTMLDivElement, AchievementToastCardProps>(function AchievementToastCard(
  { className, title = "Headhunter", game = "Valorant", rarity = "epic", xp = 250, onDismiss, ...props }, ref
) {
  return (
    <div ref={ref} role="status" className={cn("flex w-full max-w-sm items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-sm", className)} {...props}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="size-5 fill-primary"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" /></svg>
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Achievement unlocked</p>
        <p className="break-words text-sm font-semibold text-foreground">{title}</p>
        <p className="break-words text-xs text-muted-foreground">{game} &middot; <span className={cn("font-medium capitalize", RARITY_TONE[rarity])}>{rarity}</span> &middot; +{xp} XP</p>
      </div>
      <button type="button" aria-label="Dismiss achievement" onClick={onDismiss} className={cn("flex size-7 shrink-0 items-center justify-center rounded-md bg-background text-muted-foreground hover:bg-muted hover:text-foreground", FOCUS_RING)}>
        <XSmallIcon size={12} />
      </button>
    </div>
  );
});
