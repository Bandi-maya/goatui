"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VariantOption { id: string; label: string; /** Any CSS colour for the chip. */ swatch: string; unavailable?: boolean }
export interface VariantPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly VariantOption[];
  /** Name of the choice, such as Colour. */
  legend?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Colour swatches as a radio group. The chosen name is written next to the legend, a tick marks the choice and a diagonal strike with the words sold out marks missing ones. */
const VariantPicker = React.forwardRef<HTMLDivElement, VariantPickerProps>(({ options, legend = "Colour", value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? options.find((o) => !o.unavailable)?.id);
  const cur = value ?? inner, sel = options.find((o) => o.id === cur);
  const pick = (id: string) => { setInner(id); onValueChange?.(id); };
  const key = (e: React.KeyboardEvent, k: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0; if (!d) return; e.preventDefault();
    for (let s = 1; s <= options.length; s++) { const o = options[(k + d * s + options.length * s) % options.length]; if (!o.unavailable) { pick(o.id); (e.currentTarget.parentElement?.querySelector(`[data-id="${o.id}"]`) as HTMLElement | null)?.focus(); break; } }
  };
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <p className="mb-2 text-sm text-muted-foreground">{legend}: <span className="font-medium text-foreground">{sel?.label ?? "None chosen"}</span></p>
      <div role="radiogroup" aria-label={legend} className="flex flex-wrap gap-3">
        {options.map((o, k) => {
          const on = o.id === cur;
          return (
            <button key={o.id} data-id={o.id} type="button" role="radio" aria-checked={on} aria-disabled={o.unavailable || undefined} aria-label={o.unavailable ? `${o.label}, sold out` : o.label} tabIndex={on || (!sel && k === 0) ? 0 : -1} onClick={() => !o.unavailable && pick(o.id)} onKeyDown={(e) => key(e, k)} className={cn("relative h-11 w-11 rounded-md border-2 p-1 active:scale-[0.96]", on ? "border-foreground" : "border-border", o.unavailable && "cursor-not-allowed", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
              <span className="relative block h-full w-full overflow-hidden rounded-[4px] border border-border" style={{ background: o.swatch }}>
                {on && <svg viewBox="0 0 20 20" aria-hidden className="absolute inset-0 m-auto h-5 w-5 rounded-full bg-card p-0.5 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M4 10.5l4 4 8-9" /></svg>}
                {o.unavailable && <svg viewBox="0 0 10 10" aria-hidden preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-foreground"><path d="M0 10L10 0" stroke="currentColor" strokeWidth="3" /><g className="text-card"><path d="M0 10L10 0" stroke="currentColor" strokeWidth="1.4" /></g></svg>}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
});
VariantPicker.displayName = "VariantPicker";

export { VariantPicker };
