"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface FlavourFillingChoiceRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title" | "onSelect"> {
  flavour?: string;
  filling?: string;
  extra?: string;
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** Flavour and filling choice row: a sponge flavour paired with a filling, with any extra charge. */
export const FlavourFillingChoiceRow = React.forwardRef<HTMLButtonElement, FlavourFillingChoiceRowProps>(function FlavourFillingChoiceRow(
  { className, flavour = "Vanilla bean sponge", filling = "Raspberry jam and buttercream", extra = "Included", selected = false, onSelectedChange, onClick, ...props }, ref
) {
  const [on, setOn] = React.useState(selected);
  return (
    <button ref={ref} type="button" aria-pressed={on} onClick={(e) => { setOn(!on); onSelectedChange?.(!on); onClick?.(e); }} className={cn("flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-primary bg-primary/10" : "border-border bg-background", FOCUS_RING, className)} {...props}>
      <span className="min-w-0 flex-1">
        <span className="block break-words text-sm font-medium text-foreground">{flavour}</span>
        <span className="block break-words text-xs text-muted-foreground">{filling}</span>
      </span>
      <span className="shrink-0 text-xs font-semibold tabular-nums text-foreground">{extra}</span>
    </button>
  );
});
