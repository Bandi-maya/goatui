"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LevelCrestProps extends React.HTMLAttributes<HTMLDivElement> {
  level: number;
  /** Name of the level, such as "Explorer". */
  title?: string;
  /** Progress to the next level from 0 to 1. */
  progress?: number;
  size?: "sm" | "md" | "lg";
}

const SZ = { sm: 56, md: 80, lg: 112 };

/** A shield-shaped level badge with the number and a progress arc around it. Shape and number carry the meaning, so it works in one colour. */
const LevelCrest = React.forwardRef<HTMLDivElement, LevelCrestProps>(({ level, title, progress, size = "md", className, ...props }, ref) => {
  const s = SZ[size], R = 46, C = 2 * Math.PI * R;
  return (
    <div ref={ref} role="img" aria-label={`Level ${level}${title ? `, ${title}` : ""}${progress != null ? `, ${Math.round(progress * 100)} percent to next` : ""}`} className={cn("inline-flex flex-col items-center gap-1", className)} {...props}>
      <div className="relative" style={{ width: s, height: s }}>
        <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 -rotate-90"><circle cx="50" cy="50" r={R} fill="none" strokeWidth="5" className="stroke-muted" />{progress != null && <circle cx="50" cy="50" r={R} fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-primary" strokeDasharray={C} strokeDashoffset={C * (1 - Math.min(Math.max(progress, 0), 1))} />}</svg>
        <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 text-foreground"><path d="M50 18l24 8v20c0 16-10 26-24 32C36 72 26 62 26 46V26z" fill="currentColor" /></svg>
        <span aria-hidden className="absolute inset-0 flex flex-col items-center justify-center pb-1 text-background"><span className="text-[9px] uppercase leading-none" style={{ fontSize: s / 9 }}>Lv</span><span className="font-semibold leading-none tabular-nums" style={{ fontSize: s / 3.2 }}>{level}</span></span>
      </div>
      {title && <span aria-hidden className="text-xs font-medium text-foreground">{title}</span>}
    </div>
  );
});
LevelCrest.displayName = "LevelCrest";

export { LevelCrest };
