"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnroomConesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Witness cones in the kiln. */
  cones: KilnroomCone[];
}

export interface KilnroomCone {
  id: string;
  /** Cone number as written. */
  label: string;
  /** Whether the cone has bent. */
  bent: boolean;
}

/** A witness cones row. A cone shape for each cone with its number, upright when standing and leaning when bent, with the state as a word, and a line in words (Cones 3 listed, 2 bent, 1 standing). States are props from the desk, nothing is advised. */
const KilnroomConesRow = React.forwardRef<HTMLDivElement, KilnroomConesRowProps>(({ cones, className, ...props }, ref) => {
  const b = cones.filter((c) => c.bent).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-4">{cones.map((c) => (<li key={c.id} className="flex flex-col items-center gap-1 text-xs font-semibold text-foreground"><svg viewBox="0 0 24 32" className="h-10 w-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"><g transform={c.bent ? "rotate(55 12 30)" : undefined}><path d="M12 2L18 28H6z" className={c.bent ? "fill-foreground" : "fill-card"} /></g><path d="M3 30h18" strokeLinecap="round" /></svg><span>{c.label}</span><span>{c.bent ? "bent" : "standing"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Cones ${cones.length} listed, ${b} bent, ${cones.length - b} standing`}</p>
    </div>
  );
});
KilnroomConesRow.displayName = "KilnroomConesRow";

export { KilnroomConesRow };
