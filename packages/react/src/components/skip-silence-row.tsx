"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkipSilenceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  checked?: boolean;
  defaultChecked?: boolean;
  /** Minutes saved on this episode. */
  savedMinutes?: number;
  /** Total saved across all episodes, in minutes. */
  totalSavedMinutes?: number;
  onCheckedChange?: (checked: boolean) => void;
}

const hm = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h ${Math.round(m % 60)} min` : `${Math.round(m)} min`);

/** A settings row with a switch for skipping silence. When on it says how much time it has saved in this episode and overall. The switch has an on mark and an off mark, not only a colour. */
const SkipSilenceRow = React.forwardRef<HTMLDivElement, SkipSilenceRowProps>(({ checked, defaultChecked = false, savedMinutes = 0, totalSavedMinutes, onCheckedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultChecked), on = checked ?? inner, id = React.useId();
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border border-border bg-card px-3 py-2", className)} {...props}>
      <div className="min-w-0 flex-1"><p id={id} className="text-sm font-semibold text-foreground">Skip silence</p><p className="text-xs text-muted-foreground">{on ? `Saved ${hm(savedMinutes)} in this episode${totalSavedMinutes !== undefined ? `, ${hm(totalSavedMinutes)} in total` : ""}` : "Trims pauses in speech so episodes run shorter."}</p></div>
      <button type="button" role="switch" aria-checked={on} aria-labelledby={id} onClick={() => { setInner(!on); onCheckedChange?.(!on); }} className={cn("relative h-8 w-14 shrink-0 rounded-md border-2 border-foreground", on ? "bg-foreground" : "bg-card", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
        <span aria-hidden className={cn("absolute top-0.5 flex h-5 w-6 items-center justify-center rounded-[4px] transition-all duration-200 motion-reduce:transition-none", on ? "left-7 bg-background text-foreground" : "left-0.5 bg-foreground text-background")}><svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3">{on ? <path d="M4 10.5l4 4 8-9" /> : <path d="M5 10h10" />}</svg></span>
      </button>
    </div>
  );
});
SkipSilenceRow.displayName = "SkipSilenceRow";

export { SkipSilenceRow };
