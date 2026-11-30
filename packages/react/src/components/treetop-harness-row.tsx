"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The harness rack. */
export interface TreetopHarnessRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const TreetopHarnessRow = React.forwardRef<HTMLDivElement, TreetopHarnessRowProps>(
  function TreetopHarnessRow(
    {
      className,
      options = ["The seat harness","The full-body harness","The kids' combo"],
      initialOption = "The seat harness",
      ...props
    },
    ref
  ) {
    const [option, setOption] = React.useState<string | null>(initialOption);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">The harness rack</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            at the briefing desk
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The harness rack stands by the briefing desk; the team picks the day's default fit before the first group.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={option === o}
              onClick={() => setOption(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                option === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {option !== null
            ? option + ": " + (({ "The seat harness":"the standard fit; most grown-ups wear this one.","The full-body harness":"for the nervous and the skinny; nothing slips.","The kids' combo":"chest and seat together; fitted to every under-ten." } as Record<string, string>)[option] ?? "")
            : "Pick today's default harness; the first briefing is at nine."}
        </p>
      </div>
    );
  }
);

export default TreetopHarnessRow;
