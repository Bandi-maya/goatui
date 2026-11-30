"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DiagnosisCause { id: string; cause: string; /** 0 to 100. */ likelihood: number; fix: string }

export interface PlantDiagnosisCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  plant: string;
  /** What you see, for example Yellow lower leaves. */
  symptom: string;
  causes: readonly DiagnosisCause[];
  onSelect?: (id: string) => void;
}

const word = (n: number) => (n >= 60 ? "Likely" : n >= 30 ? "Possible" : "Unlikely");

/** A diagnosis for a sick plant. The symptom on top, then causes sorted by likelihood with a word and a percent, and the first cause open with its fix. Choosing another cause opens its fix. */
const PlantDiagnosisCard = React.forwardRef<HTMLDivElement, PlantDiagnosisCardProps>(({ plant, symptom, causes, onSelect, className, ...props }, ref) => {
  const sorted = [...causes].sort((a, b) => b.likelihood - a.likelihood), [open, setOpen] = React.useState(sorted[0]?.id), uid = React.useId();
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{plant}</p>
      <p className="mt-0.5 text-base font-semibold text-foreground">{symptom}</p>
      <ul className="mt-2 flex flex-col gap-1.5">
        {sorted.map((c) => {
          const on = open === c.id;
          return (
            <li key={c.id} className={cn("rounded-md border-2", on ? "border-foreground" : "border-border")}>
              <button type="button" aria-expanded={on} aria-controls={`${uid}-${c.id}`} onClick={() => { setOpen(c.id); onSelect?.(c.id); }} className="flex min-h-11 w-full items-center gap-2 rounded-md px-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                <span className="min-w-0 flex-1 text-sm font-semibold text-foreground">{c.cause}</span>
                <span className="shrink-0 text-xs tabular-nums text-foreground">{word(c.likelihood)} {c.likelihood}%</span>
              </button>
              {on && <p id={`${uid}-${c.id}`} className="border-t border-border px-2 py-2 text-sm text-foreground"><span className="font-semibold">Try: </span>{c.fix}</p>}
            </li>
          );
        })}
      </ul>
    </div>
  );
});
PlantDiagnosisCard.displayName = "PlantDiagnosisCard";

export { PlantDiagnosisCard };
