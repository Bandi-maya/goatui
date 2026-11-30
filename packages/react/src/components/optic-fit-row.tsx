"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type OpticFitState = "fits" | "snug" | "loose" | "unchecked";

export interface OpticFitMeasure {
  id: string;
  /** What was measured, for example Bridge width. */
  label: string;
  /** The frame value as written, for example 18 mm. */
  value: string;
  /** Result recorded by the optician. */
  state: OpticFitState;
}

export interface OpticFitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Frame as written, for example Harbour 52. */
  frame: string;
  /** Fit measures recorded for the frame. */
  measures: OpticFitMeasure[];
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const FIT: Record<OpticFitState, { word: string; tone: keyof typeof FRAME; mark: string }> = {
  fits: { word: "Fits", tone: "plain", mark: "M4 10.5l4 4 8-9" },
  snug: { word: "Snug", tone: "warning", mark: "M5 10h10" },
  loose: { word: "Loose", tone: "warning", mark: "M5 10h10" },
  unchecked: { word: "Not checked", tone: "plain", mark: "M7 10h6" },
};

/** A frame fit row. The frame and a line per measure (bridge, temple length, lens width) with the frame value and the result the optician recorded in words (Fits, Snug, Loose, Not checked) with a mark and a frame. A line counts the measures that fit. Results are props, nothing is measured here. */
const OpticFitRow = React.forwardRef<HTMLDivElement, OpticFitRowProps>(({ frame, measures, className, ...props }, ref) => {
  const ok = measures.filter((m) => m.state === "fits").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <p className="mb-1 text-sm font-semibold text-foreground">{frame}</p>
      <ul className="flex flex-col gap-2">
        {measures.map((m) => { const f = FIT[m.state]; return (
          <li key={m.id} className={cn("flex flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3", FRAME[f.tone])}>
            <span className="text-sm text-foreground">{m.label}<span className="block text-xs text-muted-foreground">{m.value}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={f.mark} /></svg>{f.word}</span>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ok} of {measures.length} measures fit</p>
    </div>
  );
});
OpticFitRow.displayName = "OpticFitRow";

export { OpticFitRow };
