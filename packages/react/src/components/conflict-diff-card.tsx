"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type ConflictChoice = "mine" | "theirs";

export interface ConflictDiffCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  field: string;
  mine: string;
  theirs: string;
  theirAuthor: string;
  /** Chosen side. Controlled. */
  value?: ConflictChoice | null;
  onResolve: (choice: ConflictChoice) => void;
}

/** Two versions of one field side by side. Choosing one marks it resolved. */
export const ConflictDiffCard = React.forwardRef<HTMLDivElement, ConflictDiffCardProps>(({ field, mine, theirs, theirAuthor, value = null, onResolve, className, label, ...props }, ref) => {
  const side = (id: ConflictChoice, title: string, text: string) => (
    <button type="button" role="radio" aria-checked={value === id} onClick={() => onResolve(id)} className={cn("box-border grid appearance-none content-start gap-1 rounded-lg border bg-background p-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", value === id ? "border-primary" : "border-border hover:bg-muted")}>
      <span className="text-[11px] font-semibold text-muted-foreground">{title}</span><span className="break-words text-sm text-foreground">{text}</span>
    </button>
  );
  return (
    <section ref={ref} aria-label={label ?? `Conflict in ${field}`} className={cn("box-border grid w-full max-w-md gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-center justify-between gap-2"><h3 className="m-0 text-sm font-semibold text-foreground">Conflict in {field}</h3><span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", value ? "bg-success/15 text-success" : "bg-warning/20 text-foreground")}>{value ? "Resolved" : "Needs a choice"}</span></div>
      <div role="radiogroup" aria-label="Keep which version" className="grid grid-cols-2 gap-2">{side("mine", "Your version", mine)}{side("theirs", `${theirAuthor}'s version`, theirs)}</div>
    </section>
  );
});
ConflictDiffCard.displayName = "ConflictDiffCard";
