"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon, XSmallIcon } from "../lib/select-shared";

export interface ChallengeTestResultRowProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  status?: "pass" | "fail";
  expected?: string;
  actual?: string;
  duration?: string;
}

/** Code challenge test result row: pass or fail with expected vs actual on failure. */
export const ChallengeTestResultRow = React.forwardRef<HTMLDivElement, ChallengeTestResultRowProps>(function ChallengeTestResultRow(
  { className, name = "handles an empty array", status = "pass", expected = "[0]", actual = "[]", duration = "3ms", ...props }, ref
) {
  const fail = status === "fail";
  return (
    <div
      ref={ref}
      className={cn("w-full border-b border-border py-2 last:border-0", className)}
      {...props}
    >
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            "flex size-5 shrink-0 items-center justify-center rounded-full",
            fail ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success"
          )}
          aria-hidden="true"
        >
          {fail ? <XSmallIcon size={9} /> : <TickIcon size={10} />}
        </span>
        <p className="min-w-0 flex-1 break-words font-mono text-xs text-foreground">{name}</p>
        <span className={cn("shrink-0 text-xs font-medium", fail ? "text-destructive" : "text-success")}>{fail ? "Fail" : "Pass"}</span>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{duration}</span>
      </div>
      {fail && (
        <div className="ml-7 mt-1.5 rounded-md border border-destructive/30 bg-destructive/5 px-2.5 py-1.5 font-mono text-xs">
          <p className="break-words text-muted-foreground">expected <span className="text-success">{expected}</span></p>
          <p className="break-words text-muted-foreground">received <span className="text-destructive">{actual}</span></p>
        </div>
      )}
      <span className="sr-only">{fail ? `Test failed: ${name}` : `Test passed: ${name}`}</span>
    </div>
  );
});
