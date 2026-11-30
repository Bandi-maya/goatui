"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus, selectionLenses, useActiveRects } from "./glass-surface";

export interface GlassFilterOption { value: string; label: string }

export interface GlassFilterBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  options: readonly GlassFilterOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** "single" behaves like tabs of filters. Default "multiple". */
  mode?: "single" | "multiple";
  /** Value of an "all" chip that clears the others. Optional. */
  allValue?: string;
  label: string;
}

/** Filter chips on a glass bar. Selected chips get a lens. Toggle buttons with aria-pressed. Covers single and multi select. */
export function GlassFilterBar({ options, value, defaultValue, onValueChange, mode = "multiple", allValue, label, className, ...props }: GlassFilterBarProps) {
  const [sel, setSel] = useControllable<string[]>(value, defaultValue ?? (allValue ? [allValue] : []), onValueChange);
  const ref = React.useRef<HTMLDivElement>(null);
  const lens = useActiveRects(ref, "[aria-pressed='true']", sel.join("|"));
  const extra = selectionLenses(lens);
  const toggle = (v: string) => {
    if (mode === "single") return setSel([v]);
    if (allValue && v === allValue) return setSel([allValue]);
    const base = sel.filter((x) => x !== allValue);
    const next = base.includes(v) ? base.filter((x) => x !== v) : [...base, v];
    setSel(next.length === 0 && allValue ? [allValue] : next);
  };
  return (
    <GlassSurface radius={26} extraDraw={extra} className={cn("inline-block max-w-full", className)}>
      <div ref={ref} role="group" aria-label={label} className="flex flex-wrap gap-1 p-1.5" {...props}>
        {options.map((o) => (
          <button key={o.value} type="button" data-lens={o.value} aria-pressed={sel.includes(o.value)} onClick={() => toggle(o.value)} className={cn("min-h-11 rounded-full px-4 text-sm", glassFocus, sel.includes(o.value) && "font-semibold")}>
            {o.label}
          </button>
        ))}
      </div>
    </GlassSurface>
  );
}
