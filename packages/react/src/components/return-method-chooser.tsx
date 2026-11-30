"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";


/* Roving radio helper: arrow keys move the choice and focus. */
function useRadioKeys<T extends string>(ids: T[], value: T | null, onChange: (v: T) => void, disabled: (id: T) => boolean = () => false) {
  const refs = React.useRef<(HTMLElement | null)[]>([]);
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    for (let step = 1; step <= ids.length; step++) {
      const j = (i + d * step + ids.length * step) % ids.length;
      if (!disabled(ids[j])) { onChange(ids[j]); refs.current[j]?.focus(); return; }
    }
  };
  const tab = (i: number) => (value === ids[i] || (value === null && ids.findIndex((x) => !disabled(x)) === i) ? 0 : -1);
  return { refs, onKeyDown, tab };
}
export interface ReturnMethodOption { id: string; label: string; description?: string; /** Fee in currency units. 0 shows Free. */ fee: number; disabled?: boolean }

export interface ReturnMethodChooserProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  methods: ReturnMethodOption[];
  value: string | null;
  onValueChange: (id: string) => void;
  currency?: string;
  locale?: string;
  /** Note under the list, for example about when fees are waived. */
  feeNote?: string;
}

/** Return method choice such as drop off or pickup, each with a fee or Free. */
export const ReturnMethodChooser = React.forwardRef<HTMLDivElement, ReturnMethodChooserProps>(({ methods, value, onValueChange, currency = "USD", locale = "en-US", feeNote, className, label, ...props }, ref) => {
  const money = new Intl.NumberFormat(locale, { style: "currency", currency });
  const k = useRadioKeys(methods.map((m) => m.id), value, onValueChange, (id) => !!methods.find((m) => m.id === id)?.disabled);
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-md gap-2", className)} {...props}>
      <div role="radiogroup" aria-label={label ?? "Return method"} className="grid gap-2">
        {methods.map((m, i) => {
          const on = m.id === value;
          return (
            <button key={m.id} ref={(el) => { k.refs.current[i] = el; }} type="button" role="radio" aria-checked={on} disabled={m.disabled} tabIndex={k.tab(i)} onClick={() => onValueChange(m.id)} onKeyDown={(e) => k.onKeyDown(e, i)} className={cn("box-border flex w-full appearance-none items-center justify-between gap-3 rounded-xl border bg-card px-3 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50", on ? "border-primary" : "border-border hover:bg-muted")}>
              <span className="grid gap-0.5"><span className="text-sm font-semibold text-foreground">{m.label}</span>{m.description && <span className="text-xs text-muted-foreground">{m.description}</span>}</span>
              <span className={cn("shrink-0 text-sm font-semibold tabular-nums", m.fee === 0 ? "text-success" : "text-foreground")}>{m.fee === 0 ? "Free" : money.format(m.fee)}</span>
            </button>
          );
        })}
      </div>
      {feeNote && <p className="m-0 text-xs text-muted-foreground">{feeNote}</p>}
    </div>
  );
});
ReturnMethodChooser.displayName = "ReturnMethodChooser";
