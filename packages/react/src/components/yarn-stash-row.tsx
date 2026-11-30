"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface YarnStashRowProps extends Base {
  yarn: string;
  /** CSS color for the swatch chip. */
  color: string;
  skeins: number;
  /** Weight per skein text, for example "100 g". */
  weight?: string;
  /** Color name text. */
  colorName?: string;
}

/** Yarn stash row with a swatch and a skein count. Says Used up at zero. */
export const YarnStashRow = React.forwardRef<HTMLDivElement, YarnStashRowProps>(({ yarn, color, skeins, weight, colorName, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <span aria-hidden className="h-9 w-9 shrink-0 rounded-full border border-border" style={{ backgroundColor: color }} />
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? yarn}</p>
      <p className="m-0 break-words text-xs text-muted-foreground">{[colorName, weight].filter(Boolean).join(" \u00b7 ")}</p>
    </div>
    <p className="m-0 shrink-0 text-sm font-bold tabular-nums text-foreground">{skeins <= 0 ? "Used up" : `${skeins} ${skeins === 1 ? "skein" : "skeins"}`}</p>
  </div>
));
YarnStashRow.displayName = "YarnStashRow";
