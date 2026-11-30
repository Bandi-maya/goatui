"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Achievement { id: string; title: string; description: string; unlocked: boolean; /** Progress 0 to 1 for locked ones. */ progress?: number; /** Short glyph or emoji-free symbol. */ symbol?: React.ReactNode }
export interface AchievementGridProps extends React.HTMLAttributes<HTMLDivElement> {
  achievements: readonly Achievement[];
  onAchievementSelect?: (id: string) => void;
}

/** Badge grid. Unlocked tiles are solid, locked ones are outlined with a progress bar. Pressing a tile shows its description below. */
const AchievementGrid = React.forwardRef<HTMLDivElement, AchievementGridProps>(({ achievements, onAchievementSelect, className, ...props }, ref) => {
  const [sel, setSel] = React.useState<string | null>(null);
  const cur = achievements.find((a) => a.id === sel);
  const n = achievements.filter((a) => a.unlocked).length;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="mb-2 text-xs tabular-nums text-muted-foreground">{n} of {achievements.length} unlocked</p>
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {achievements.map((a) => (
          <li key={a.id}><button type="button" aria-pressed={sel === a.id} onClick={() => { setSel(sel === a.id ? null : a.id); onAchievementSelect?.(a.id); }} className={cn("flex aspect-square w-full flex-col items-center justify-center gap-1 rounded-md border p-1 text-center transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", a.unlocked ? "border-primary bg-primary text-primary-foreground" : "border-dashed border-border bg-card text-muted-foreground", sel === a.id && "ring-2 ring-ring")}>
            <span aria-hidden className="text-xl font-semibold">{a.symbol ?? a.title[0]}</span>
            <span className="line-clamp-2 text-[11px] leading-tight">{a.title}</span>
            <span className="sr-only">{a.unlocked ? "Unlocked" : "Locked"}</span>
            {!a.unlocked && a.progress != null && <span aria-hidden className="h-1 w-3/4 overflow-hidden rounded-full bg-muted"><span className="block h-full bg-foreground" style={{ width: `${a.progress * 100}%` }} /></span>}
          </button></li>
        ))}
      </ul>
      {cur && <p role="status" className="mt-3 rounded-md bg-muted p-2 text-sm text-foreground"><span className="font-medium">{cur.title}.</span> {cur.description}{!cur.unlocked && cur.progress != null ? ` ${Math.round(cur.progress * 100)}% done.` : ""}</p>}
    </div>
  );
});
AchievementGrid.displayName = "AchievementGrid";

export { AchievementGrid };
