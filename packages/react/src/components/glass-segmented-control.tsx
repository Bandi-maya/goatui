"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus, selectionLens, useActiveRect } from "./glass-surface";

export interface GlassSegment { value: string; label: string; disabled?: boolean }

export interface GlassSegmentedControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  segments: readonly GlassSegment[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Accessible name. */
  label: string;
}

/** Segmented control on a glass pill. A selection lens slides to the chosen segment. Radio group semantics with arrow keys. */
export function GlassSegmentedControl({ segments, value, defaultValue, onValueChange, label, className, ...props }: GlassSegmentedControlProps) {
  const [cur, setCur] = useControllable<string>(value, defaultValue ?? segments[0]?.value ?? "", onValueChange);
  const ref = React.useRef<HTMLDivElement>(null);
  const ind = useActiveRect(ref, "[aria-checked='true']", cur);
  const extra = React.useMemo(() => selectionLens(ind), [ind]);
  const onKey = (e: React.KeyboardEvent) => {
    const enabled = segments.filter((s) => !s.disabled);
    const i = enabled.findIndex((s) => s.value === cur);
    let n = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % enabled.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + enabled.length) % enabled.length;
    if (n < 0) return;
    e.preventDefault();
    setCur(enabled[n].value);
    requestAnimationFrame(() => ref.current?.querySelector<HTMLElement>("[aria-checked='true']")?.focus());
  };
  return (
    <GlassSurface radius={999} material="capPair" extraDraw={extra} className={cn("inline-block max-w-full", className)}>
      <div ref={ref} role="radiogroup" aria-label={label} onKeyDown={onKey} className="flex gap-0.5 p-1" {...props}>
        {segments.map((s) => (
          <button
            key={s.value}
            type="button"
            role="radio"
            aria-checked={s.value === cur}
            tabIndex={s.value === cur ? 0 : -1}
            disabled={s.disabled}
            onClick={() => setCur(s.value)}
            className={cn("min-h-11 min-w-11 rounded-full px-4 text-sm disabled:opacity-40", glassFocus, s.value === cur && "font-semibold")}
          >
            {s.label}
          </button>
        ))}
      </div>
    </GlassSurface>
  );
}
