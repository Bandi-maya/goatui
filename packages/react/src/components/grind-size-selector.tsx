"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface GrindSize { id: string; label: string; /** Short use hint, for example "Espresso". */ hint?: string }
export interface GrindSizeSelectorProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** Sizes from finest to coarsest. A default five step scale is used when omitted. */
  sizes?: GrindSize[];
  value: string;
  onValueChange: (id: string) => void;
}

const DEFAULT_SIZES: GrindSize[] = [
  { id: "extra-fine", label: "Extra fine", hint: "Turkish" },
  { id: "fine", label: "Fine", hint: "Espresso" },
  { id: "medium", label: "Medium", hint: "Pour over" },
  { id: "coarse", label: "Coarse", hint: "French press" },
  { id: "extra-coarse", label: "Extra coarse", hint: "Cold brew" },
];

/** Grind size picker. Arrow keys move and select. The dot size also grows with the grind. */
export const GrindSizeSelector = React.forwardRef<HTMLDivElement, GrindSizeSelectorProps>(({ sizes = DEFAULT_SIZES, value, onValueChange, className, label, ...props }, ref) => {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const j = (i + d + sizes.length) % sizes.length;
    onValueChange(sizes[j].id); refs.current[j]?.focus();
  };
  const active = sizes.find((s) => s.id === value);
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-md gap-2", className)} {...props}>
      <div role="radiogroup" aria-label={label ?? "Grind size"} className="grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-muted p-1">
        {sizes.map((s, i) => {
          const on = s.id === value;
          const px = 4 + (i * 10) / Math.max(1, sizes.length - 1);
          return <button key={s.id} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={on} aria-label={s.label} tabIndex={on ? 0 : -1} onClick={() => onValueChange(s.id)} onKeyDown={(e) => onKey(e, i)} className={cn("box-border grid h-12 appearance-none place-items-center rounded-lg border-0 p-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "bg-card shadow-sm" : "bg-transparent hover:bg-card/60")}><span aria-hidden className={cn("rounded-full", on ? "bg-primary" : "bg-muted-foreground")} style={{ width: px, height: px }} /></button>;
        })}
      </div>
      <p role="status" className="m-0 text-xs text-muted-foreground">{active ? <><strong className="text-foreground">{active.label}</strong>{active.hint && ` · ${active.hint}`}</> : "Choose a grind size"}</p>
    </div>
  );
});
GrindSizeSelector.displayName = "GrindSizeSelector";
