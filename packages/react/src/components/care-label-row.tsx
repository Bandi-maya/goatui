"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CareInstruction {
  /** Short instruction, for example Wash cold. */
  label: string;
  /** What it means, for example Water up to 30 C. */
  meaning?: string;
}

export interface CareLabelRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Garment name. */
  garment: string;
  /** Instructions read from the garment label. */
  instructions: CareInstruction[];
}

/** A special care label row. The garment and each instruction read from its label as a chip with its meaning underneath. Display only, the instructions come from the parent and the row adds none. */
const CareLabelRow = React.forwardRef<HTMLDivElement, CareLabelRowProps>(({ garment, instructions, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
    <p className="break-words text-sm font-semibold text-foreground">{garment}, care label</p>
    <ul className="mt-1.5 flex flex-wrap gap-2">
      {instructions.map((i) => <li key={i.label} className="rounded-md border-2 border-border px-2 py-1"><p className="text-xs font-semibold text-foreground">{i.label}</p>{i.meaning && <p className="text-xs text-muted-foreground">{i.meaning}</p>}</li>)}
    </ul>
  </div>
));
CareLabelRow.displayName = "CareLabelRow";

export { CareLabelRow };
