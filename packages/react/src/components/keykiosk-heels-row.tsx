"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeykioskHeelsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Heel heights by pair. */
  heels: KeykioskHeel[];
}

export interface KeykioskHeel {
  id: string;
  /** Pair as written. */
  label: string;
  /** Heel height in millimetres. */
  mm: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A heel heights row. A wedge for each pair drawn as tall as its height with the millimetres under it, and a line in words (Heels 3 pairs, 25 to 70 mm). Heights are props from the desk, nothing is advised. */
const KeykioskHeelsRow = React.forwardRef<HTMLDivElement, KeykioskHeelsRowProps>(({ heels, className, ...props }, ref) => {
  const top = Math.max(1, ...heels.map((h) => h.mm));
  const lo = Math.min(...heels.map((h) => h.mm));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-4 border-b-4 border-foreground">{heels.map((h) => (<li key={h.id} className="flex flex-col items-center gap-1 text-xs font-bold tabular-nums text-foreground"><svg viewBox="0 0 24 40" className="w-6" style={{ height: `${6 + (h.mm / top) * 34}px` }} preserveAspectRatio="none" fill="currentColor"><path d="M2 0h20v40H10z" /></svg><span>{`${h.mm} mm`}</span><span className="font-semibold text-muted-foreground">{h.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{heels.length === 0 ? "Heels none listed" : `Heels ${plural(heels.length, "pair")}, ${lo} to ${top} mm`}</p>
    </div>
  );
});
KeykioskHeelsRow.displayName = "KeykioskHeelsRow";

export { KeykioskHeelsRow };
