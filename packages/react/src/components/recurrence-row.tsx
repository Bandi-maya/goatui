"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export type Repeat = "none" | "weekly" | "biweekly" | "monthly";

export interface RecurrenceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled repeat. */
  value?: Repeat;
  defaultValue?: Repeat;
  onValueChange?: (value: Repeat) => void;
  /** Controlled number of occurrences when repeating. */
  count?: number;
  defaultCount?: number;
  onCountChange?: (count: number) => void;
}

const OPTS: { id: Repeat; label: string }[] = [{ id: "none", label: "Once" }, { id: "weekly", label: "Weekly" }, { id: "biweekly", label: "Every 2 weeks" }, { id: "monthly", label: "Monthly" }];

/** A repeat selector with a stepper for how many times. The stepper appears only when repeating and clamps between 2 and 52. */
const RecurrenceRow = React.forwardRef<HTMLDivElement, RecurrenceRowProps>(({ value, defaultValue = "none", onValueChange, count, defaultCount = 4, onCountChange, className, ...props }, ref) => {
  const [r, setR] = useControllable<Repeat>(value, defaultValue, onValueChange);
  const [n, setN] = useControllable<number>(count, defaultCount, onCountChange);
  const step = (d: number) => setN(Math.min(52, Math.max(2, n + d)));
  const sb = "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-lg active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("flex max-w-full flex-col gap-3", className)} {...props}>
      <div role="radiogroup" aria-label="Repeat" className="flex flex-wrap gap-2">{OPTS.map((o) => <button key={o.id} type="button" role="radio" aria-checked={r === o.id} onClick={() => setR(o.id)} className={cn("inline-flex h-11 items-center rounded-full border px-4 text-sm font-medium active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", r === o.id ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground [@media(hover:hover)]:hover:bg-muted")}>{o.label}</button>)}</div>
      {r !== "none" && <div className="flex items-center gap-2 text-sm text-muted-foreground"><span>Repeat</span>
        <button type="button" aria-label="Fewer times" disabled={n <= 2} onClick={() => step(-1)} className={sb}>-</button><output aria-live="polite" className="min-w-8 text-center font-medium tabular-nums text-foreground">{n}</output><button type="button" aria-label="More times" disabled={n >= 52} onClick={() => step(1)} className={sb}>+</button><span>times</span></div>}
    </div>
  );
});
RecurrenceRow.displayName = "RecurrenceRow";

export { RecurrenceRow };
