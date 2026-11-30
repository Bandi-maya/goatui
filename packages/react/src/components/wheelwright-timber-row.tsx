"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WheelwrightTimberRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Timber species with the boards in stock. */
  species: WheelwrightTimber[];
}

export interface WheelwrightTimber {
  id: string;
  /** Species as written, such as Ash. */
  label: string;
  /** Boards in stock. */
  boards: number;
}

/** A timber stock row. A log end with growth rings for each species and its count in the middle, the largest solid, and a line in words (Timber 3 species, 40 boards, most Ash). Counts are props from the yard, display only, nothing is advised. */
const WheelwrightTimberRow = React.forwardRef<HTMLDivElement, WheelwrightTimberRowProps>(({ species, className, ...props }, ref) => {
  const total = species.reduce((a, s) => a + s.boards, 0);
  const top = Math.max(0, ...species.map((s) => s.boards));
  const most = species.find((s) => s.boards === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{species.map((s) => (<li key={s.id} className="flex flex-col items-center gap-1"><span className={cn("flex h-14 w-14 items-center justify-center rounded-full border-2 border-foreground", s === most ? "bg-foreground text-background" : "bg-card")}><span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-current"><span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-current text-[10px]">{s.boards}</span></span></span><span>{s.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{species.length === 0 || !most || total === 0 ? "Timber none in stock" : `Timber ${species.length} species, ${total} ${total === 1 ? "board" : "boards"}, most ${most.label}`}</p>
    </div>
  );
});
WheelwrightTimberRow.displayName = "WheelwrightTimberRow";

export { WheelwrightTimberRow };
