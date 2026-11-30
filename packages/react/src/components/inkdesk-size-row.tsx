"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InkdeskSizeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Width of the design in centimetres. */
  widthCm: number;
  /** Height of the design in centimetres. */
  heightCm: number;
  /** Size bands from smallest to largest. */
  bands: InkdeskBand[];
}

export interface InkdeskBand {
  id: string;
  /** Band as written, for example Medium. */
  name: string;
  /** Largest side in centimetres the band takes. */
  maxCm: number;
}
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A design size row. A box for the width and height in centimetres and a chip for each size band, the band the larger side falls in marked with a tick and a primary frame, and a line in words (12 x 8 cm, Medium band, or over the largest band). Bands are props from the studio, nothing is priced or advised. */
const InkdeskSizeRow = React.forwardRef<HTMLDivElement, InkdeskSizeRowProps>(({ widthCm, heightCm, bands, className, ...props }, ref) => {
  const side = Math.max(widthCm, heightCm);
  const hit = bands.find((b) => side <= b.maxCm);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[hit ? "plain" : "warning"], className)} {...props}>
      <p className="font-mono text-lg font-semibold text-foreground">{`${widthCm} x ${heightCm} cm`}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {bands.map((b) => { const on = hit?.id === b.id; return (
          <li key={b.id} className={cn("inline-flex items-center gap-1 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", on ? "border-primary" : "border-dashed border-border")}>{on ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{`${b.name}, up to ${b.maxCm} cm`}</li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{hit ? `${widthCm} x ${heightCm} cm, ${hit.name} band` : `${widthCm} x ${heightCm} cm, over the largest band`}</p>
    </div>
  );
});
InkdeskSizeRow.displayName = "InkdeskSizeRow";

export { InkdeskSizeRow };
