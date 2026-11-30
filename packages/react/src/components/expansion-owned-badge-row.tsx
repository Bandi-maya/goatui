"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ExpansionOwnedBadgeRowProps extends Base {
  expansion: string;
  /** The base game it needs. */
  baseGame: string;
  owned: boolean;
}

/** Expansion row. Says Owned or Not owned. */
export const ExpansionOwnedBadgeRow = React.forwardRef<HTMLDivElement, ExpansionOwnedBadgeRowProps>(({ expansion, baseGame, owned, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? expansion}</p>
      <p className="m-0 break-words text-xs text-muted-foreground">Needs {baseGame}</p>
    </div>
    <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", owned ? "bg-success/15" : "bg-muted")}>{owned ? "Owned" : "Not owned"}</span>
  </div>
));
ExpansionOwnedBadgeRow.displayName = "ExpansionOwnedBadgeRow";
