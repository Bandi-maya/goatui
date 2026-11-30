"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnroomUnloadRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pieces that came out sound. */
  sound: number;
  /** Pieces that came out cracked. */
  cracked: number;
  /** Pieces with a glaze fault. */
  fault: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** An unload results row. One bar split in three by result, solid for sound, outlined for cracked and dashed for glaze fault, each with its count, and a line in words (Unload 20 pieces, 17 sound, 2 cracked, 1 glaze fault). Counts are props from the desk, nothing is advised. */
const KilnroomUnloadRow = React.forwardRef<HTMLDivElement, KilnroomUnloadRowProps>(({ sound, cracked, fault, className, ...props }, ref) => {
  const total = sound + cracked + fault;
  const seg = (n: number) => ({ flexGrow: Math.max(n, 0.2) });
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-8 gap-0.5 text-xs font-bold tabular-nums"><span style={seg(sound)} className="flex min-w-8 basis-0 items-center justify-center rounded-md border-2 border-foreground bg-foreground text-card">{sound}</span><span style={seg(cracked)} className="flex min-w-8 basis-0 items-center justify-center rounded-md border-2 border-foreground text-foreground">{cracked}</span><span style={seg(fault)} className="flex min-w-8 basis-0 items-center justify-center rounded-md border-2 border-dashed border-foreground text-foreground">{fault}</span></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Unload ${plural(total, "piece")}, ${sound} sound, ${cracked} cracked, ${fault} glaze fault`}</p>
    </div>
  );
});
KilnroomUnloadRow.displayName = "KilnroomUnloadRow";

export { KilnroomUnloadRow };
