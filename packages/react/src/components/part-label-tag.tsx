"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PartLabelTagProps extends Base {
  /** Short id marked on the piece, for example "A1". */
  id: string;
  name: string;
}

/** Part label tag for a cut piece, matching the pencil mark. */
export const PartLabelTag = React.forwardRef<HTMLSpanElement, PartLabelTagProps>(({ id, name, className, label, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-card px-2 text-xs text-foreground", className)} {...props}>
    <span className="font-bold tabular-nums">{id}</span><span className="text-muted-foreground">{label ?? name}</span>
  </span>
));
PartLabelTag.displayName = "PartLabelTag";
