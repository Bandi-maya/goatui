"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TailorshopCottonsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cottons entries, each with its count. */
  reels: TailorshopCotton[];
}

export interface TailorshopCotton {
  id: string;
  /** Colour as written, such as Navy. */
  label: string;
  /** Reels in stock. */
  reels: number;
}

/** A cottons row. A reel mark for each thread colour with its count, the largest solid, and a line in words (Cottons 3 colours, 14 reels, most Navy). Counts are props from the bench, display only, nothing is advised. */
const TailorshopCottonsRow = React.forwardRef<HTMLDivElement, TailorshopCottonsRowProps>(({ reels, className, ...props }, ref) => {
  const total = reels.reduce((a, x) => a + x.reels, 0);
  const top = Math.max(0, ...reels.map((x) => x.reels));
  const most = reels.find((x) => x.reels === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{reels.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-7" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M7 4h10v3H7zM7 17h10v3H7zM8 7h8v10H8z" /></svg><span>{x.reels}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{reels.length === 0 || !most || total === 0 ? "Cottons none in stock" : `Cottons ${reels.length} ${reels.length === 1 ? "colour" : "colours"}, ${total} ${total === 1 ? "reel" : "reels"}, most ${most.label}`}</p>
    </div>
  );
});
TailorshopCottonsRow.displayName = "TailorshopCottonsRow";

export { TailorshopCottonsRow };
