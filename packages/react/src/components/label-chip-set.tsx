"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type LabelTone = "neutral" | "primary" | "success" | "warning" | "destructive";
export interface MailLabel { id: string; name: string; tone?: LabelTone }
export interface LabelChipSetProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  labels: MailLabel[];
  /** Chips shown before +N. Default 3. */
  maxVisible?: number;
}

const TONE: Record<LabelTone, string> = { neutral: "bg-muted text-foreground", primary: "bg-primary/15 text-primary", success: "bg-success/15 text-success", warning: "bg-warning/15 text-warning", destructive: "bg-destructive/15 text-destructive" };

/** Label chips with a +N overflow. Every chip carries its name, color is extra. */
export const LabelChipSet = React.forwardRef<HTMLUListElement, LabelChipSetProps>(({ labels, maxVisible = 3, className, label, ...props }, ref) => {
  const shown = labels.slice(0, maxVisible); const rest = labels.length - shown.length;
  return (
    <ul ref={ref} aria-label={label ?? "Labels"} className={cn("m-0 flex list-none flex-wrap gap-1 p-0", className)} {...(props as React.HTMLAttributes<HTMLUListElement>)}>
      {shown.map((l) => <li key={l.id} className={cn("rounded-md px-1.5 py-0.5 text-[11px] font-semibold", TONE[l.tone ?? "neutral"])}>{l.name}</li>)}
      {rest > 0 && <li title={labels.slice(maxVisible).map((l) => l.name).join(", ")} className="rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-muted-foreground">+{rest}</li>}
    </ul>
  );
});
LabelChipSet.displayName = "LabelChipSet";
