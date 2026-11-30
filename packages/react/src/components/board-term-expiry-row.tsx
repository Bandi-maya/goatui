"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BoardTermExpiryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  director?: string;
  role?: string;
  termEnds?: string;
  termsServed?: number;
  maxTerms?: number;
}

/** Board term expiry row: when a director's term ends and whether they can stand again. */
export const BoardTermExpiryRow = React.forwardRef<HTMLDivElement, BoardTermExpiryRowProps>(function BoardTermExpiryRow(
  { className, director = "Dr. Anita Menon", role = "Vice chair", termEnds = "term ends 31 Mar 2027", termsServed = 2, maxTerms = 3, ...props }, ref
) {
  const eligible = termsServed < maxTerms;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{director} <span className="font-normal text-muted-foreground">· {role}</span></p>
        <p className="break-words text-xs text-muted-foreground"><span className="tabular-nums">{termsServed} of {maxTerms}</span> terms · {termEnds}</p>
      </div>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", eligible ? "bg-success/10 text-success" : "bg-muted text-muted-foreground")}>{eligible ? "Can stand again" : "Term limit reached"}</span>
    </div>
  );
});
