"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MeterReading {
  id: string;
  utility: string;
  value: string;
  captured: boolean;
}

/** Final meter readings on move-out day, the numbers the deposit depends on. */
export interface MeterReadingRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCapture"> {
  readings?: MeterReading[];
  onCapture?: (id: string, value: string) => void;
}

export const MeterReadingRow = React.forwardRef<HTMLDivElement, MeterReadingRowProps>(
  function MeterReadingRow(
    {
      className,
      readings = [
        { id: "elec", utility: "Electricity", value: "", captured: false },
        { id: "water", utility: "Water", value: "", captured: false },
        { id: "gas", utility: "Piped gas", value: "", captured: false },
      ],
      onCapture,
      ...props
    },
    ref
  ) {
    const [values, setValues] = React.useState<Record<string, string>>({});

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">Final meter readings</p>
        <ul className="mt-3 space-y-2">
          {readings.map((r) => {
            const v = values[r.id] ?? "";
            return (
              <li key={r.id} className="flex items-center gap-3">
                <span className="w-20 shrink-0 text-sm text-foreground">{r.utility}</span>
                <input
                  type="text"
                  inputMode="decimal"
                  value={v}
                  onChange={(e) => setValues({ ...values, [r.id]: e.target.value })}
                  onBlur={() => v.trim() && onCapture?.(r.id, v.trim())}
                  placeholder="reading"
                  aria-label={`${r.utility} meter reading`}
                  className="w-28 rounded-md border border-border bg-transparent px-2 py-1 text-sm text-foreground tabular-nums placeholder:text-muted-foreground"
                />
                <span className={cn("text-xs", v.trim() ? "text-success" : "text-muted-foreground")}>
                  {v.trim() ? "captured" : "pending"}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
          Photograph each meter after typing; the photo timestamp settles disputes.
        </p>
      </div>
    );
  }
);

export default MeterReadingRow;
