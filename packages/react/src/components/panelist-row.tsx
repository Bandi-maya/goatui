"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PanelistRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  name: string;
  role: string;
  /** What this person will likely focus on. */
  focus: string;
  /** Something you have in common, optional. */
  common?: string;
  researched?: boolean;
  defaultResearched?: boolean;
  onResearchedChange?: (researched: boolean) => void;
}

/** An interviewer panel row. An initial square, the name and role, their likely focus, a common ground note, and a Researched checkbox that adds a tick and the word Researched. */
const PanelistRow = React.forwardRef<HTMLDivElement, PanelistRowProps>(({ name, role, focus, common, researched, defaultResearched = false, onResearchedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultResearched), on = researched ?? inner;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-start gap-3 border-b border-border py-2", className)} {...props}>
      <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-lg font-semibold text-foreground">{name.slice(0, 1)}</span>
      <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-foreground">{name}<span className="ml-2 text-xs font-normal text-muted-foreground">{role}</span></p><p className="text-xs text-foreground">Likely focus: {focus}</p>{common && <p className="text-xs text-muted-foreground">In common: {common}</p>}</div>
      <label className="flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 text-xs font-semibold text-foreground"><input type="checkbox" checked={on} onChange={(e) => { setInner(e.target.checked); onResearchedChange?.(e.target.checked); }} aria-label={`${name} researched`} className="h-5 w-5 rounded-md border-2 border-foreground accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />{on ? "Researched" : "To research"}</label>
    </div>
  );
});
PanelistRow.displayName = "PanelistRow";

export { PanelistRow };
