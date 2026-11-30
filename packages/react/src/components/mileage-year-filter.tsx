"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, useControllable } from "../lib/mkt-utils";

export interface MileageYearValue {
  yearFrom: number | null;
  maxMileage: number | null;
}

export interface MileageYearFilterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange" | "defaultValue"> {
  years: readonly number[];
  mileages: readonly number[];
  value?: MileageYearValue;
  defaultValue?: MileageYearValue;
  onValueChange?: (value: MileageYearValue) => void;
  unit?: string;
}

const ANY: MileageYearValue = { yearFrom: null, maxMileage: null };
const sel = cn("mt-1 block min-h-11 w-full rounded-xl border border-border bg-secondary px-3 text-sm font-normal text-secondary-foreground", focusRing);

/** A pair of native selects: earliest year and highest mileage. */
const MileageYearFilter = React.forwardRef<HTMLDivElement, MileageYearFilterProps>(({ years, mileages, value, defaultValue = ANY, onValueChange, unit = "km", className, ...props }, ref) => {
  const [v, setV] = useControllable(value, defaultValue, onValueChange);
  return (
    <div ref={ref} className={cn(cardShell, "grid max-w-[420px] grid-cols-2 gap-3", className)} {...props}>
      <label className="text-sm font-bold">Year from
        <select value={v.yearFrom ?? ""} onChange={(e) => setV({ ...v, yearFrom: e.target.value === "" ? null : Number(e.target.value) })} className={sel}>
          <option value="">Any year</option>{years.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
      </label>
      <label className="text-sm font-bold">Max mileage
        <select value={v.maxMileage ?? ""} onChange={(e) => setV({ ...v, maxMileage: e.target.value === "" ? null : Number(e.target.value) })} className={sel}>
          <option value="">Any mileage</option>{mileages.map((m) => <option key={m} value={m}>Up to {m.toLocaleString("en-US")} {unit}</option>)}
        </select>
      </label>
    </div>
  );
});
MileageYearFilter.displayName = "MileageYearFilter";

export { MileageYearFilter };
