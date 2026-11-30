"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface ColorPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Hex colours offered as swatches. */
  swatches?: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (hex: string) => void;
  /** Show a hex text field next to the swatches. */
  allowCustom?: boolean;
}

const HEX = /^#([0-9a-f]{6})$/i;
const DEFAULTS = ["#0f172a", "#dc2626", "#ea580c", "#ca8a04", "#16a34a", "#0891b2", "#2563eb", "#db2777"];

/** Swatches plus an optional hex field. The value is always a validated 6-digit hex. */
const ColorPicker = React.forwardRef<HTMLDivElement, ColorPickerProps>(
  ({ swatches = DEFAULTS, value, defaultValue = DEFAULTS[0], onValueChange, allowCustom = true, className, ...props }, ref) => {
    const [v, setV] = useControllable(value, defaultValue, onValueChange);
    const [draft, setDraft] = React.useState(v);
    React.useEffect(() => setDraft(v), [v]);
    const invalid = !HEX.test(draft);
    return (
      <div ref={ref} className={cn("flex flex-col gap-3", className)} {...props}>
        <div role="radiogroup" aria-label="Colour" className="flex flex-wrap gap-2">
          {swatches.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={v.toLowerCase() === c.toLowerCase()}
              aria-label={c}
              onClick={() => setV(c)}
              style={{ backgroundColor: c }}
              className="size-11 rounded-full border border-border ring-offset-2 ring-offset-background transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-checked:ring-2 aria-checked:ring-foreground active:scale-90"
            />
          ))}
        </div>
        {allowCustom && (
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            Hex
            <input
              value={draft}
              aria-invalid={invalid || undefined}
              maxLength={7}
              spellCheck={false}
              onChange={(e) => {
                const t = e.target.value.startsWith("#") ? e.target.value : `#${e.target.value}`;
                setDraft(t);
                if (HEX.test(t)) setV(t.toLowerCase());
              }}
              className={cn("h-11 w-28 rounded-xl border bg-background px-3 font-mono text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", invalid ? "border-destructive" : "border-input")}
            />
          </label>
        )}
      </div>
    );
  }
);
ColorPicker.displayName = "ColorPicker";
export { ColorPicker };
