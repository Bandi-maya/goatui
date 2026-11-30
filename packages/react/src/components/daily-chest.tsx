"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { motion, useReducedMotion } from "framer-motion";

export interface DailyChestProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Progress toward today's goal from 0 to 1. */
  progress: number;
  /** What is inside, shown after opening. */
  reward?: string;
  opened?: boolean;
  onOpen?: () => void;
}

/** A treasure chest that unlocks when the daily goal is done. Locked it says how much is left, ready it can be opened, opened it shows the reward. */
const DailyChest = React.forwardRef<HTMLDivElement, DailyChestProps>(({ progress, reward = "10 stars", opened = false, onOpen, className, ...props }, ref) => {
  const reduce = useReducedMotion(), ready = progress >= 1 && !opened, left = Math.round((1 - Math.min(progress, 1)) * 100);
  return (
    <div ref={ref} className={cn("flex w-48 flex-col items-center gap-2 rounded-md border border-border bg-card p-4 text-center", className)} {...props}>
      <motion.button type="button" disabled={!ready} aria-label={opened ? `Chest opened: ${reward}` : ready ? "Open the chest" : `Chest locked, ${left} percent of the goal to go`} onClick={onOpen} animate={ready && !reduce ? { rotate: [0, -4, 4, -4, 0] } : { rotate: 0 }} transition={{ duration: 0.5, repeat: ready ? Infinity : 0, repeatDelay: 1.5 }} className="relative h-20 w-24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default">
        <svg viewBox="0 0 96 80" aria-hidden className="h-full w-full text-foreground" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"><path d={opened ? "M8 36V22c0-8 10-14 40-14s40 6 40 14v14" : "M8 36V30c0-12 10-20 40-20s40 8 40 20v6"} className="fill-card" /><rect x="8" y="36" width="80" height="38" rx="4" className="fill-muted" /><rect x="40" y="44" width="16" height="14" rx="2" className="fill-card" />{!opened && <path d="M8 36h80" />}</svg>
        {!ready && !opened && <span aria-hidden className="absolute right-0 top-0 rounded-md bg-card p-0.5 text-foreground"><svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="9" width="12" height="8" rx="2" /><path d="M7 9V6.5a3 3 0 0 1 6 0V9" /></svg></span>}
      </motion.button>
      <p className="text-sm font-medium text-foreground">{opened ? `You won ${reward}!` : ready ? "Your chest is ready!" : `${left}% of today's goal to go`}</p>
      {!opened && <div role="progressbar" aria-label="Daily goal" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(Math.min(progress, 1) * 100)} className="h-2 w-full overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary" style={{ width: `${Math.min(progress, 1) * 100}%` }} /></div>}
    </div>
  );
});
DailyChest.displayName = "DailyChest";

export { DailyChest };
