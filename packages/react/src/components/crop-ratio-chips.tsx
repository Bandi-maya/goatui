"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface CropRatio {
  id: string;
  /** e.g. "1:1". */
  label: string;
}

export interface CropRatioChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  ratios?: CropRatio[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Crop ratio chips: aspect ratios for cropping with a free option. */
export const CropRatioChips = React.forwardRef<HTMLDivElement, CropRatioChipsProps>(function CropRatioChips(
  { className, ratios = [{ id: "free", label: "Free" }, { id: "1:1", label: "1:1" }, { id: "4:5", label: "4:5" }, { id: "16:9", label: "16:9" }], value, defaultValue = "free", onValueChange, ...props }, ref
) {
  const [active, setActive] = useControllable<string>(value, defaultValue, onValueChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Crop ratio" className={cn("flex w-full flex-wrap gap-1.5", className)} {...props}>
      {ratios.map((r) => (
        <button
          key={r.id}
          type="button"
          role="radio"
          aria-checked={active === r.id}
          onClick={() => setActive(r.id)}
          className={cn(
            "rounded-full border px-3 py-1 text-xs font-medium tabular-nums transition-colors duration-150 ease-out motion-reduce:transition-none",
            active === r.id ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground",
            FOCUS_RING
          )}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
});
