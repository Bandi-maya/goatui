"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ResolutionStage = "drafting" | "legal-review" | "ready-to-vote" | "adopted";

export interface ResolutionDraftStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  reference?: string;
  title?: string;
  stage?: ResolutionStage;
  owner?: string;
}

const STAGES: { key: ResolutionStage; label: string }[] = [
  { key: "drafting", label: "Drafting" },
  { key: "legal-review", label: "Legal review" },
  { key: "ready-to-vote", label: "Ready to vote" },
  { key: "adopted", label: "Adopted" },
];

/** Resolution draft status row: a resolution's reference, title, owner and drafting stage. */
export const ResolutionDraftStatusRow = React.forwardRef<HTMLDivElement, ResolutionDraftStatusRowProps>(function ResolutionDraftStatusRow(
  { className, reference = "R-2026-14", title = "Adopt revised whistleblower policy", stage = "legal-review", owner = "drafted by S. Bhatt", ...props }, ref
) {
  const idx = STAGES.findIndex((s) => s.key === stage);
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground"><span className="mr-1.5 font-mono text-xs font-normal tabular-nums text-muted-foreground">{reference}</span>{title}</p>
        <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", stage === "adopted" ? "bg-success/10 text-success" : "bg-primary/10 text-primary")}>{STAGES[idx]?.label}</span>
      </div>
      <div className="mt-1.5 flex gap-1" role="progressbar" aria-valuenow={idx + 1} aria-valuemin={1} aria-valuemax={STAGES.length} aria-label={`${title}: ${STAGES[idx]?.label}`}>
        {STAGES.map((s, i) => (
          <div key={s.key} className={cn("h-1 flex-1 rounded-full", i <= idx ? (stage === "adopted" ? "bg-success" : "bg-primary") : "bg-muted")} />
        ))}
      </div>
      <p className="mt-1 break-words text-xs text-muted-foreground">{owner}</p>
    </div>
  );
});
