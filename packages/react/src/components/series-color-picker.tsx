"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { SERIES_COLORS } from "../lib/chart-utils";

export interface SeriesColor { value: string; name: string }

export interface SeriesColorPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  colors?: SeriesColor[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Colors already used by other series. They stay pickable but are marked "in use". */
  usedColors?: string[];
  /** Accessible name. Default "Series color". */
  label?: string;
}

/** Swatch picker for a series color. Native radio inputs, so arrow keys work. Each swatch is named (Orange, Teal...) and the chosen one shows a check, so it is not color alone. The default palette avoids purple and navy. */
export function SeriesColorPicker({ colors = SERIES_COLORS, value, defaultValue, onValueChange, usedColors = [], label = "Series color", className, ...props }: SeriesColorPickerProps) {
  const [sel, setSel] = useControllable<string>(value, defaultValue ?? colors[0]?.value ?? "", onValueChange);
  const name = React.useId();
  return (
    <div role="radiogroup" aria-label={label} className={cn("flex flex-wrap gap-1", className)} {...props}>
      {colors.map((c) => {
        const used = usedColors.includes(c.value) && c.value !== sel;
        return (
          <label key={c.value} className="relative inline-flex size-11 cursor-pointer items-center justify-center rounded-full has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring">
            <input type="radio" name={name} value={c.value} checked={sel === c.value} onChange={() => setSel(c.value)} aria-label={used ? `${c.name}, in use` : c.name} className="peer sr-only" />
            <span aria-hidden className={cn("flex size-7 items-center justify-center rounded-full border-2 text-white transition-transform motion-reduce:transition-none", sel === c.value ? "scale-110 border-foreground" : "border-transparent", used && "opacity-50")} style={{ background: c.value }}>
              {sel === c.value && <svg viewBox="0 0 16 16" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5l3 3 6-6.5" /></svg>}
            </span>
          </label>
        );
      })}
    </div>
  );
}
