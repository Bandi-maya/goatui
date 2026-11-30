"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TankInhabitantRowProps extends Base {
  species: string;
  count: number;
  /** Adult size text, for example "4 cm". */
  size?: string;
  /** Temperament note, for example "Peaceful, schooling". */
  temperament?: string;
}

/** Tank inhabitant row with the count and a short care note. */
export const TankInhabitantRow = React.forwardRef<HTMLDivElement, TankInhabitantRowProps>(({ species, count, size, temperament, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? species}</p>
      <p className="m-0 break-words text-xs text-muted-foreground">{[temperament, size ? `adult ${size}` : ""].filter(Boolean).join(" \u00b7 ")}</p>
    </div>
    <p className="m-0 shrink-0 text-sm font-bold tabular-nums text-foreground">x {count}</p>
  </div>
));
TankInhabitantRow.displayName = "TankInhabitantRow";
