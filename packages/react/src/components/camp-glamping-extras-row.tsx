"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CampGlampingExtrasRowProps extends Base {
  extras: { name: string; included: boolean }[];
}

/** Glamping extras. Each says Included or Extra. */
export const CampGlampingExtrasRow = React.forwardRef<HTMLDivElement, CampGlampingExtrasRowProps>(({ extras, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{label ?? "Extras"} · {extras.length}</p>
      <ul className="m-0 mt-1 list-none p-0">
        {extras.map((it, i) => <li key={i} className="flex items-start gap-3 py-1"><span className="w-0 min-w-0 flex-1 break-words text-sm text-foreground">{it.name}</span><span className="shrink-0 text-xs font-semibold text-foreground">{it.included ? "Included" : "Extra"}</span></li>)}
      </ul>
    </div>
  );
});
CampGlampingExtrasRow.displayName = "CampGlampingExtrasRow";
