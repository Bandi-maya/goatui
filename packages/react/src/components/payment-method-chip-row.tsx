"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface PaymentChip { id: string; label: string; /** Short detail such as "ending 4242". */ detail?: string; disabled?: boolean }
export interface PaymentMethodChipRowProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  methods: PaymentChip[];
  value: string | null;
  onValueChange: (id: string) => void;
}

/** Row of payment method chips. One is selected. */
export const PaymentMethodChipRow = React.forwardRef<HTMLDivElement, PaymentMethodChipRowProps>(({ methods, value, onValueChange, className, label, ...props }, ref) => {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    for (let s = 1; s <= methods.length; s++) { const j = (i + d * s + methods.length * s) % methods.length; if (!methods[j].disabled) { onValueChange(methods[j].id); refs.current[j]?.focus(); return; } }
  };
  const first = methods.findIndex((m) => !m.disabled);
  return (
    <div ref={ref} role="radiogroup" aria-label={label ?? "Payment method"} className={cn("box-border flex w-full max-w-md flex-wrap gap-2", className)} {...props}>
      {methods.map((m, i) => {
        const on = m.id === value;
        return <button key={m.id} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={on} disabled={m.disabled} tabIndex={on || (value === null && i === first) ? 0 : -1} onClick={() => onValueChange(m.id)} onKeyDown={(e) => onKey(e, i)} className={cn("box-border flex h-9 appearance-none items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-transform active:scale-95 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", on ? "border-primary bg-primary/10 text-foreground" : "border-border bg-transparent text-foreground hover:bg-muted")}>{m.label}{m.detail && <span className="font-normal tabular-nums text-muted-foreground">{m.detail}</span>}</button>;
      })}
    </div>
  );
});
PaymentMethodChipRow.displayName = "PaymentMethodChipRow";
