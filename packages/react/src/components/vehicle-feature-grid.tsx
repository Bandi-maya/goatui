"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, useControllable } from "../lib/mkt-utils";

export interface VehicleFeature {
  id: string;
  label: string;
}

export interface VehicleFeatureGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange" | "defaultValue"> {
  features: readonly VehicleFeature[];
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (ids: string[]) => void;
  columns?: 2 | 3;
}

/** A checklist grid of vehicle features, used as a filter or a spec list. */
const VehicleFeatureGrid = React.forwardRef<HTMLDivElement, VehicleFeatureGridProps>(({ features, value, defaultValue = [], onValueChange, columns = 2, className, ...props }, ref) => {
  const [sel, setSel] = useControllable<readonly string[]>(value, defaultValue, (v) => onValueChange?.([...v]));
  const toggle = (id: string) => setSel(sel.includes(id) ? sel.filter((s) => s !== id) : [...sel, id]);
  return (
    <fieldset ref={ref as React.Ref<HTMLFieldSetElement>} className={cn(cardShell, "max-w-[420px]", className)} {...(props as React.HTMLAttributes<HTMLFieldSetElement>)}>
      <legend className="px-1 text-sm font-bold">Features</legend>
      <div className={cn("grid gap-x-3", columns === 3 ? "grid-cols-3" : "grid-cols-2")}>
        {features.map((f) => (
          <label key={f.id} className="flex min-h-11 cursor-pointer items-center gap-2 text-sm"><input type="checkbox" checked={sel.includes(f.id)} onChange={() => toggle(f.id)} className={cn("size-5 accent-primary", focusRing)} />{f.label}</label>
        ))}
      </div>
      <p role="status" className="text-xs text-muted-foreground">{sel.length} selected</p>
    </fieldset>
  );
});
VehicleFeatureGrid.displayName = "VehicleFeatureGrid";

export { VehicleFeatureGrid };
