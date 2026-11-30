"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SandpaperGritStepChipProps extends Base {
  /** Grits in order, for example [80, 120, 220]. */
  grits: number[];
  /** Index of the grit in use, from 0. */
  current: number;
}

/** Sanding sequence. Each grit says Done, Now or Next. */
export const SandpaperGritStepChip = React.forwardRef<HTMLOListElement, SandpaperGritStepChipProps>(({ grits, current, className, label, ...props }, ref) => (
  <ol ref={ref} aria-label={label ?? "Sanding steps"} className={cn("m-0 flex w-full max-w-lg list-none flex-wrap gap-2 p-0", className)} {...(props as React.OlHTMLAttributes<HTMLOListElement>)}>
    {grits.map((g, i) => (
      <li key={`${g}-${i}`} aria-current={i === current ? "step" : undefined} className={cn("inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold tabular-nums text-foreground", i === current ? "border-primary bg-primary/10" : "border-border", i < current ? "bg-muted" : "")}>
        <span>{g} grit</span><span className="font-normal text-muted-foreground">{i < current ? "Done" : i === current ? "Now" : "Next"}</span>
      </li>
    ))}
  </ol>
));
SandpaperGritStepChip.displayName = "SandpaperGritStepChip";
