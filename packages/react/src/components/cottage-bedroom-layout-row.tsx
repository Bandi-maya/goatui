"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CottageBedroomLayoutRowProps extends Base {
  rooms: { name: string; beds: string }[];
}

/** Bedroom layout row. Lists each bedroom with its beds. */
export const CottageBedroomLayoutRow = React.forwardRef<HTMLDivElement, CottageBedroomLayoutRowProps>(({ rooms, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? "Bedrooms"}</p>
      <ul className="m-0 mt-1 list-none p-0">
        {rooms.map((it) => <li key={it.name} className="flex items-center gap-3 py-1"><span className="w-0 min-w-0 flex-1 break-words text-sm text-foreground">{it.name}</span><span className="shrink-0 text-xs text-muted-foreground">{it.beds}</span></li>)}
      </ul>
    </div>
  );
});
CottageBedroomLayoutRow.displayName = "CottageBedroomLayoutRow";
