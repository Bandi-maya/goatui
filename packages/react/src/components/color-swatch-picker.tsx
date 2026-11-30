"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useRovingKeys } from "./creative-utils";

export interface Swatch {
  /** CSS colour, e.g. "#1c1c1c". */
  value: string;
  /** Accessible name, e.g. "Jet black". */
  name: string;
}

/** Neutral and warm to cool hues. No purple, violet or magenta by design. Blacks are neutral, with no blue tint. */
export const DEFAULT_SWATCHES: readonly Swatch[] = [
  { value: "#0a0a0a", name: "Jet black" },
  { value: "#1c1b1a", name: "Leather black" },
  { value: "#6b6b6b", name: "Grey" },
  { value: "#ffffff", name: "White" },
  { value: "#d92d20", name: "Red" },
  { value: "#f97316", name: "Orange" },
  { value: "#f5b301", name: "Amber" },
  { value: "#84cc16", name: "Lime" },
  { value: "#16a34a", name: "Green" },
  { value: "#0d9488", name: "Teal" },
  { value: "#0891b2", name: "Cyan" },
  { value: "#2563eb", name: "Blue" },
  { value: "#8b5a2b", name: "Brown" },
];

export interface ColorSwatchPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  swatches?: readonly Swatch[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string, swatch: Swatch) => void;
}

/** Colour swatch radio group. Selection shows a ring and a check, so it never relies on colour alone. */
const ColorSwatchPicker = React.forwardRef<HTMLDivElement, ColorSwatchPickerProps>(({ swatches = DEFAULT_SWATCHES, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? swatches[0]?.value);
  const v = (value ?? inner)?.toLowerCase();
  const onKeyDown = useRovingKeys({ select: true });
  const hasSel = swatches.some((s) => s.value.toLowerCase() === v);
  return (
    <div ref={ref} role="radiogroup" aria-label="Colour" onKeyDown={onKeyDown} className={cn("flex flex-wrap gap-2", className)} {...props}>
      {swatches.map((s, i) => {
        const on = s.value.toLowerCase() === v;
        return (
          <button key={s.value} type="button" role="radio" aria-checked={on} aria-label={s.name} title={s.name} data-roving tabIndex={on || (!hasSel && i === 0) ? 0 : -1} onClick={() => { if (value === undefined) setInner(s.value); onValueChange?.(s.value, s); }}
            className={cn("flex size-8 cursor-pointer items-center justify-center rounded-full border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on && "ring-2 ring-foreground ring-offset-2 ring-offset-background")} style={{ backgroundColor: s.value }}>
            {on && <svg aria-hidden viewBox="0 0 16 16" className="size-4 text-white mix-blend-difference"><path d="M3.5 8.5l3 3 6-6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
          </button>
        );
      })}
    </div>
  );
});
ColorSwatchPicker.displayName = "ColorSwatchPicker";

export { ColorSwatchPicker };
