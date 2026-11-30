"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface NeedleSizeChipProps extends Base {
  /** Size text, for example "4.0 mm". */
  size: string;
  /** Type text, for example "circular 80 cm". */
  kind?: string;
  inUse: boolean;
}

/** Needle size chip. Says In use or Free. */
export const NeedleSizeChip = React.forwardRef<HTMLSpanElement, NeedleSizeChipProps>(({ size, kind, inUse, className, label, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex min-h-7 items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs text-foreground", inUse ? "border-primary bg-primary/10" : "border-border bg-card", className)} {...props}>
    <span className="font-bold tabular-nums">{label ?? size}</span>{kind && <span className="text-muted-foreground">{kind}</span>}<span className="font-semibold">{inUse ? "In use" : "Free"}</span>
  </span>
));
NeedleSizeChip.displayName = "NeedleSizeChip";
