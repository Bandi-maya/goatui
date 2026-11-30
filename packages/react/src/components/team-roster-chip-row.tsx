"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TeamRosterChipRowProps extends Base {
  /** Team member names. */
  names: string[];
  /** Names shown before "+N more". Default 4. */
  max?: number;
}

/** Team roster as a wrapping row of name chips. */
export const TeamRosterChipRow = React.forwardRef<HTMLDivElement, TeamRosterChipRowProps>(({ names, max = 4, className, label, ...props }, ref) => {
  const shown = names.slice(0, max);
  const extra = names.length - shown.length;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg", className)} {...props}>
      {label && <p className="m-0 mb-1.5 text-xs font-semibold text-muted-foreground">{label}</p>}
      <ul aria-label={label ?? "Team"} className="m-0 flex list-none flex-wrap gap-1.5 p-0">
        {shown.map((n) => <li key={n} className="inline-flex h-7 max-w-full items-center rounded-full border border-border bg-card px-2.5 text-xs font-semibold text-foreground"><span className="truncate">{n}</span></li>)}
        {extra > 0 && <li className="inline-flex h-7 items-center rounded-full bg-muted px-2.5 text-xs font-semibold tabular-nums text-foreground">+{extra} more</li>}
      </ul>
    </div>
  );
});
TeamRosterChipRow.displayName = "TeamRosterChipRow";
