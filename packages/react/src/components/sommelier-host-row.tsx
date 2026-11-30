"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SommelierHostRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name?: string;
  bio?: string;
  hosting?: boolean;
}

/** Sommelier host row: the host for the evening with a short bio and whether they are on tonight. */
export const SommelierHostRow = React.forwardRef<HTMLDivElement, SommelierHostRowProps>(function SommelierHostRow(
  { className, name = "Rohan Iyer", bio = "Hosts the Thursday regional tasting", hosting = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{name}</p>
        <p className="break-words text-xs text-muted-foreground">{bio}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", hosting ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{hosting ? "Hosting" : "Off tonight"}</span>
    </div>
  );
});
