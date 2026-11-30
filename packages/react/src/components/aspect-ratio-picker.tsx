"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useRovingKeys } from "./creative-utils";

export interface AspectRatioOption {
  id: string;
  label: string;
  /** Width divided by height. Omit for free-form. */
  ratio?: number;
}

export const DEFAULT_ASPECT_RATIOS: readonly AspectRatioOption[] = [
  { id: "free", label: "Free" },
  { id: "1:1", label: "1:1", ratio: 1 },
  { id: "4:3", label: "4:3", ratio: 4 / 3 },
  { id: "16:9", label: "16:9", ratio: 16 / 9 },
  { id: "9:16", label: "9:16", ratio: 9 / 16 },
];

export interface AspectRatioPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: readonly AspectRatioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string, option: AspectRatioOption) => void;
}

/** Radio group of crop shapes with a tiny shape preview. Arrow keys move and select. */
const AspectRatioPicker = React.forwardRef<HTMLDivElement, AspectRatioPickerProps>(({ options = DEFAULT_ASPECT_RATIOS, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? options[0]?.id);
  const v = value ?? inner;
  const onKeyDown = useRovingKeys({ select: true });
  const hasSel = options.some((o) => o.id === v);
  return (
    <div ref={ref} role="radiogroup" aria-label="Aspect ratio" onKeyDown={onKeyDown} className={cn("inline-flex gap-1 rounded-xl border border-border bg-card p-1", className)} {...props}>
      {options.map((o, i) => {
        const on = o.id === v;
        const r = o.ratio ?? 1;
        const w = r >= 1 ? 16 : 16 * r, h = r >= 1 ? 16 / r : 16;
        return (
          <button key={o.id} type="button" role="radio" aria-checked={on} data-roving tabIndex={on || (!hasSel && i === 0) ? 0 : -1}
            onClick={() => { if (value === undefined) setInner(o.id); onValueChange?.(o.id, o); }}
            className={cn("flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
            <span aria-hidden className={cn("border-2", o.ratio ? "border-current" : "border-dashed border-current")} style={{ width: w, height: h }} />
            {o.label}
          </button>
        );
      })}
    </div>
  );
});
AspectRatioPicker.displayName = "AspectRatioPicker";

export { AspectRatioPicker };
