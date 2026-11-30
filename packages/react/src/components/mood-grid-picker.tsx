"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MoodCell { energy: 0 | 1 | 2; calm: 0 | 1 | 2 }

export interface MoodGridPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: MoodCell | null;
  defaultValue?: MoodCell | null;
  onValueChange?: (cell: MoodCell) => void;
}

const NAMES: string[][] = [
  ["Drained and tense", "Tired but steady", "Sleepy and calm"],
  ["Restless", "Okay", "Relaxed"],
  ["Wired", "Energised", "Calm and bright"],
];
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A mood check-in on two axes: energy going up and calm going right. Nine cells, each a button with its mood named in words. The chosen cell is filled and the name is written below. */
const MoodGridPicker = React.forwardRef<HTMLDivElement, MoodGridPickerProps>(({ value, defaultValue = null, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<MoodCell | null>(defaultValue), cur = value === undefined ? inner : value;
  const pick = (energy: 0 | 1 | 2, calm: 0 | 1 | 2) => { setInner({ energy, calm }); onValueChange?.({ energy, calm }); };
  return (
    <div ref={ref} role="group" aria-label="How do you feel" className={cn("w-full max-w-xs rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex gap-2">
        <span aria-hidden className="flex w-4 items-center justify-center text-xs text-muted-foreground [writing-mode:vertical-rl] rotate-180">More energy</span>
        <div className="grid flex-1 grid-cols-3 gap-1.5">
          {[2, 1, 0].map((e) => [0, 1, 2].map((c) => {
            const on = cur?.energy === e && cur?.calm === c;
            return <button key={`${e}${c}`} type="button" aria-pressed={on} aria-label={NAMES[e][c]} onClick={() => pick(e as 0 | 1 | 2, c as 0 | 1 | 2)} className={cn("flex aspect-square items-center justify-center rounded-md border-2 text-[11px] font-semibold leading-tight", on ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:border-foreground", focus)}>{on ? <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</button>;
          }))}
        </div>
      </div>
      <p className="ml-6 mt-1 text-center text-xs text-muted-foreground">More calm</p>
      <p aria-live="polite" className="mt-2 min-h-5 text-center text-sm font-semibold text-foreground">{cur ? NAMES[cur.energy][cur.calm] : "Tap where you are right now"}</p>
    </div>
  );
});
MoodGridPicker.displayName = "MoodGridPicker";

export { MoodGridPicker };
