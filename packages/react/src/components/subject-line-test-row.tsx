"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Two subject lines, one winner, then it goes to everyone. */
export interface SubjectLineTestRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPick"> {
  subjectA?: string;
  subjectB?: string;
  openA?: number;
  openB?: number;
  onPick?: (winner: string) => void;
}

export const SubjectLineTestRow = React.forwardRef<HTMLDivElement, SubjectLineTestRowProps>(
  function SubjectLineTestRow(
    {
      className,
      subjectA = "Your weekend read",
      subjectB = "Three links, one idea",
      openA = 44,
      openB = 51,
      onPick,
      ...props
    },
    ref
  ) {
    const [sent, setSent] = React.useState(false);
    const winner = openB >= openA ? "B" : "A";
    const winnerSubject = winner === "B" ? subjectB : subjectA;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Subject line test</p>
        <div className="mt-2 space-y-1.5">
          <div className="flex items-center justify-between rounded-md bg-muted px-2 py-1.5 text-xs">
            <span className="text-foreground">A: {subjectA}</span>
            <span className="tabular-nums text-muted-foreground">{openA}%</span>
          </div>
          <div className="flex items-center justify-between rounded-md bg-muted px-2 py-1.5 text-xs">
            <span className="text-foreground">B: {subjectB}</span>
            <span className="tabular-nums text-muted-foreground">{openB}%</span>
          </div>
        </div>
        {!sent && (
          <button
            type="button"
            onClick={() => {
              setSent(true);
              onPick?.(winnerSubject);
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Send the winner
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {sent
            ? `Winner sent to everyone else: "${winnerSubject}".`
            : "Tested on 20% of the list. The winner takes the rest."}
        </p>
      </div>
    );
  }
);

export default SubjectLineTestRow;
