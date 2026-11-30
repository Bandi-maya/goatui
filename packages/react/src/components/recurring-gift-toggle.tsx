"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/np-utils";

export type GiftFrequency = "once" | "monthly" | "yearly";

export interface RecurringGiftToggleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "defaultValue"> {
  value?: GiftFrequency;
  defaultValue?: GiftFrequency;
  onValueChange?: (value: GiftFrequency) => void;
}

const OPTIONS: { id: GiftFrequency; label: string; hint: string }[] = [
  { id: "once", label: "One time", hint: "A single gift today." },
  { id: "monthly", label: "Monthly", hint: "Billed every month until you stop." },
  { id: "yearly", label: "Yearly", hint: "Billed once a year until you stop." },
];

/** A segmented one-time, monthly or yearly choice with a hint line. */
const RecurringGiftToggle = React.forwardRef<HTMLDivElement, RecurringGiftToggleProps>(({ value, defaultValue = "once", onValueChange, className, ...props }, ref) => {
  const [v, setV] = useControllable(value, defaultValue, onValueChange);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const cur = OPTIONS.findIndex((o) => o.id === v);
  const move = (to: number) => { const i = (to + OPTIONS.length) % OPTIONS.length; setV(OPTIONS[i].id); refs.current[i]?.focus(); };
  return (
    <div ref={ref} className={cn("w-full max-w-[360px]", className)} {...props}>
      <div role="radiogroup" aria-label="Gift frequency" className="grid grid-cols-3 gap-1 rounded-full bg-secondary p-1">
        {OPTIONS.map((o, i) => (
          <button key={o.id} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={i === cur} tabIndex={i === cur ? 0 : -1} onClick={() => setV(o.id)}
            onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); move(i + 1); } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); move(i - 1); } }}
            className={cn("min-h-11 rounded-full text-sm font-semibold transition-colors motion-reduce:transition-none", i === cur ? "bg-primary text-primary-foreground" : "text-secondary-foreground", focusRing)}>{o.label}</button>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{OPTIONS[Math.max(0, cur)].hint}</p>
    </div>
  );
});
RecurringGiftToggle.displayName = "RecurringGiftToggle";

export { RecurringGiftToggle };
