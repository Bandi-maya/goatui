"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MaterialPart {
  label: string;
  pct: number;
}

/** Fabric composition bar with care instructions. */
export interface MaterialCareRowProps extends React.HTMLAttributes<HTMLDivElement> {
  materials?: MaterialPart[];
  care?: string[];
}

const SEGMENT_TONES = ["bg-primary/70", "bg-success/70", "bg-warning/70", "bg-destructive/70"];

export const MaterialCareRow = React.forwardRef<HTMLDivElement, MaterialCareRowProps>(
  function MaterialCareRow(
    {
      className,
      materials = [
        { label: "Cotton", pct: 78 },
        { label: "Recycled poly", pct: 18 },
        { label: "Elastane", pct: 4 },
      ],
      care = ["Machine wash cold", "No bleach", "Line dry in shade", "Warm iron"],
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">Material and care</p>
        <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-border" role="img"
          aria-label={materials.map((m) => `${m.label} ${m.pct}%`).join(", ")}
        >
          {materials.map((m, i) => (
            <span
              key={m.label}
              className={cn("h-full", SEGMENT_TONES[i % SEGMENT_TONES.length])}
              style={{ width: `${m.pct}%` }}
            />
          ))}
        </div>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {materials.map((m, i) => (
            <li key={m.label} className="inline-flex items-center gap-1.5 tabular-nums">
              <span className={cn("h-2 w-2 rounded-full", SEGMENT_TONES[i % SEGMENT_TONES.length])} />
              {m.label} {m.pct}%
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-dashed border-border pt-2">
          {care.map((step) => (
            <span
              key={step}
              className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground"
            >
              {step}
            </span>
          ))}
        </div>
      </div>
    );
  }
);

export default MaterialCareRow;
