"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VinylshopVariantsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Variants with copies in stock. */
  variants: VinylshopVariant[];
}

export interface VinylshopVariant {
  id: string;
  /** Variant as written, such as Black. */
  label: string;
  /** Copies in stock. */
  copies: number;
}

/** A pressing variants row. A stack of discs for each variant named in words with the count over it and the most stocked variant solid, and a line in words (Variants 3, 14 copies, most Black). Counts are props from the counter, display only, nothing is advised. */
const VinylshopVariantsRow = React.forwardRef<HTMLDivElement, VinylshopVariantsRowProps>(({ variants, className, ...props }, ref) => {
  const top = Math.max(0, ...variants.map((v) => v.copies));
  const total = variants.reduce((a, v) => a + v.copies, 0);
  const most = variants.find((v) => v.copies === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-3 text-xs font-bold tabular-nums text-foreground">{variants.map((v) => (<li key={v.id} className="flex flex-1 flex-col items-center gap-1"><span>{v.copies}</span><span className="flex min-h-[3rem] flex-col-reverse gap-0.5">{Array.from({ length: Math.min(v.copies, 8) }, (_, i) => (<span key={i} className={cn("h-2 w-9 rounded-full border-2 border-foreground", v === most ? "bg-foreground" : "bg-card")} />))}</span><span className="text-center">{v.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{variants.length === 0 || !most || total === 0 ? "Variants none in stock" : `Variants ${variants.length}, ${total} ${total === 1 ? "copy" : "copies"}, most ${most.label}`}</p>
    </div>
  );
});
VinylshopVariantsRow.displayName = "VinylshopVariantsRow";

export { VinylshopVariantsRow };
