import * as React from "react";
import { cn } from "../lib/utils";

export interface BranchCommit {
  id: string;
  message: string;
  /** Lane name. Commits with the same branch share a column. */
  branch: string;
  meta?: string;
}

export interface BranchTimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  /** Newest first. */
  commits: readonly BranchCommit[];
  /** Lane order, left to right. Defaults to order of first appearance. */
  branches?: readonly string[];
}

const LANE = 18;

/** Commit-graph timeline. Each branch gets a lane; commits are dots with a message to the right. */
const BranchTimeline = React.forwardRef<HTMLOListElement, BranchTimelineProps>(({ commits, branches, className, ...props }, ref) => {
  const lanes = branches ?? Array.from(new Set(commits.map((c) => c.branch)));
  const w = lanes.length * LANE + 4;
  return (
    <ol ref={ref} className={cn("m-0 list-none p-0 flex flex-col rounded-md border border-border bg-card p-2 font-mono text-xs", className)} {...props}>
      {commits.map((c, i) => {
        const lane = Math.max(lanes.indexOf(c.branch), 0);
        return (
          <li key={c.id} className="flex min-h-9 items-center gap-2">
            <span aria-hidden className="relative h-9 shrink-0" style={{ width: w }}>
              {lanes.map((_, k) => (
                <span key={k} className={cn("absolute w-px bg-border", i === 0 ? "top-1/2 bottom-0" : i === commits.length - 1 ? "top-0 bottom-1/2" : "inset-y-0")} style={{ left: k * LANE + LANE / 2 }} />
              ))}
              <span className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-primary bg-background" style={{ left: lane * LANE + LANE / 2 - 5 }} />
            </span>
            <span className="min-w-0 flex-1 truncate text-foreground">{c.message}</span>
            <span className="shrink-0 rounded-sm bg-muted px-1.5 py-0.5 text-muted-foreground">{c.branch}</span>
            {c.meta && <span className="hidden shrink-0 tabular-nums text-muted-foreground sm:inline">{c.meta}</span>}
          </li>
        );
      })}
    </ol>
  );
});
BranchTimeline.displayName = "BranchTimeline";

export { BranchTimeline };
