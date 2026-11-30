"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ThresholdLineLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Name, such as "Target" or "SLA". */
  label: string;
  /** Preformatted value, such as "95%". */
  value?: string;
  /** Vertical position in px or a percent string, from the top of the chart box. */
  y?: number | string;
  /** "target" draws a dashed line, "limit" a dotted one and a stronger tag, so they differ without color. */
  kind?: "target" | "limit";
  align?: "left" | "right";
  /** Adds a visible Exceeded or Met note for screen readers and the tag. */
  status?: "met" | "breached";
}

/** Horizontal reference line with a tag, for targets and limits. Place it inside a relative chart box. The line ignores the pointer; the tag text is real text, and the status is spoken when set. */
export function ThresholdLineLabel({ label, value, y, kind = "target", align = "right", status, className, style, ...props }: ThresholdLineLabelProps) {
  return (
    <div className={cn("pointer-events-none absolute inset-x-0 flex items-center", y === undefined && "relative", className)} style={{ top: y, ...style }} {...props}>
      <span aria-hidden data-line className={cn("absolute inset-x-0 border-t border-foreground/50", kind === "target" ? "border-dashed" : "border-dotted border-t-2")} />
      <span className={cn("relative z-10 inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium", kind === "limit" ? "bg-destructive text-white" : "bg-card text-card-foreground ring-1 ring-border", align === "right" ? "ml-auto" : "mr-auto")}>
        {label}{value && <span className="tabular-nums">{value}</span>}
        {status && <span className="sr-only">{status === "met" ? ", met" : ", breached"}</span>}
        {status && <span aria-hidden>{status === "met" ? "\u2713" : "!"}</span>}
      </span>
    </div>
  );
}
