"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface InscriptionTextRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  value?: string;
  maxLength?: number;
  onChange?: (value: string) => void;
}

/** Inscription text row: the words piped on the cake, with a character count against the limit. */
export const InscriptionTextRow = React.forwardRef<HTMLDivElement, InscriptionTextRowProps>(function InscriptionTextRow(
  { className, value = "Happy 40th Meera", maxLength = 30, onChange, ...props }, ref
) {
  const [text, setText] = React.useState(value);
  const left = maxLength - text.length;
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <label className="block text-sm font-medium text-foreground">
        Inscription
        <input type="text" value={text} maxLength={maxLength} onChange={(e) => { setText(e.target.value); onChange?.(e.target.value); }} className={cn("mt-1 w-full rounded-md border border-border bg-background px-3 py-1.5 text-sm text-foreground", FOCUS_RING)} />
      </label>
      <p className={cn("mt-1 text-xs tabular-nums", left <= 0 ? "font-medium text-destructive" : left <= 5 ? "text-warning" : "text-muted-foreground")}>{left <= 0 ? "Limit reached" : `${left} characters left`} · {text.length} of {maxLength}</p>
    </div>
  );
});
