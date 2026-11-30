"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ExerciseTileProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  /** Muscle groups worked. */
  muscles: readonly string[];
  equipment?: string;
  /** Prescription such as "3 x 10". */
  plan?: string;
  level?: "Beginner" | "Intermediate" | "Advanced";
  /** Numbered steps, shown when expanded. */
  steps?: readonly string[];
  onAdd?: () => void;
}

/** Exercise summary with muscle tags, equipment, plan and level. Steps fold open. An Add button appears when onAdd is set. */
const ExerciseTile = React.forwardRef<HTMLDivElement, ExerciseTileProps>(({ name, muscles, equipment, plan, level, steps, onAdd, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-start gap-2"><div className="min-w-0 flex-1"><h3 className="text-sm font-semibold text-foreground">{name}</h3><p className="text-xs text-muted-foreground">{[equipment, level].filter(Boolean).join(" · ")}</p></div>{plan && <span className="rounded-md border border-border px-2 py-0.5 text-xs tabular-nums text-foreground">{plan}</span>}</div>
      <ul className="mt-2 flex flex-wrap gap-1">{muscles.map((m) => <li key={m} className="rounded-md bg-muted px-2 py-0.5 text-xs text-foreground">{m}</li>)}</ul>
      <div className="mt-3 flex gap-2">
        {steps && steps.length > 0 && <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="h-9 rounded-md border border-border px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{open ? "Hide steps" : "How to"}</button>}
        {onAdd && <button type="button" onClick={onAdd} className="h-9 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Add to workout</button>}
      </div>
      {open && steps && <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-foreground">{steps.map((s, i) => <li key={i}>{s}</li>)}</ol>}
    </div>
  );
});
ExerciseTile.displayName = "ExerciseTile";

export { ExerciseTile };
