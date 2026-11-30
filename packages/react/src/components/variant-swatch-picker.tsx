"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface VariantSwatch { id: string; label: string; /** CSS color for the swatch dot. */ color: string; /** Units left. 0 means sold out. */ stock: number }
export interface VariantSwatchPickerProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  variants: VariantSwatch[];
  value: string | null;
  onValueChange: (id: string) => void;
  /** Show "Only N left" at or below this stock. Default 5. */
  lowStockAt?: number;
}

/** Color swatches with stock state. Sold out swatches are disabled and struck through. */
export const VariantSwatchPicker = React.forwardRef<HTMLDivElement, VariantSwatchPickerProps>(({ variants, value, onValueChange, lowStockAt = 5, className, label, ...props }, ref) => {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const sel = variants.find((v) => v.id === value);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    for (let s = 1; s <= variants.length; s++) {
      const j = (i + d * s + variants.length * s) % variants.length;
      if (variants[j].stock > 0) { onValueChange(variants[j].id); refs.current[j]?.focus(); return; }
    }
  };
  const firstOn = variants.findIndex((v) => v.stock > 0);
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-md gap-2", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2 text-xs"><span className="font-semibold text-foreground">Color{sel ? `: ${sel.label}` : ""}</span>{sel && sel.stock > 0 && sel.stock <= lowStockAt && <span className="font-medium text-warning">Only {sel.stock} left</span>}</div>
      <div role="radiogroup" aria-label={label ?? "Color"} className="flex flex-wrap gap-2.5">
        {variants.map((v, i) => {
          const on = v.id === value;
          const out = v.stock <= 0;
          return (
            <button key={v.id} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={on} aria-label={out ? `${v.label}, sold out` : v.label} disabled={out} tabIndex={on || (value === null && i === firstOn) ? 0 : -1} onClick={() => onValueChange(v.id)} onKeyDown={(e) => onKey(e, i)} className={cn("relative box-border h-9 w-9 appearance-none rounded-full border-2 bg-transparent p-0.5 transition-transform active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:active:scale-100", on ? "border-primary" : "border-border")}>
              <span className="relative block h-full w-full overflow-hidden rounded-full border border-border" style={{ backgroundColor: v.color }}>{out && <span aria-hidden className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-foreground" />}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
});
VariantSwatchPicker.displayName = "VariantSwatchPicker";
