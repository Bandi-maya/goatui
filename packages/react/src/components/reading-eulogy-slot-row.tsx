"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ReadingEulogySlotRowProps extends Base {
  slots: { who: string; kind: "reading" | "eulogy"; time?: string }[];
}

/** Reading and eulogy slots. Each says Reading or Eulogy. */
export const ReadingEulogySlotRow = React.forwardRef<HTMLDivElement, ReadingEulogySlotRowProps>(({ slots, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? "Readings and eulogies"}</p>
      <ul className="m-0 mt-1 list-none p-0">
        {slots.map((it, i) => <li key={i} className="flex items-start gap-3 py-1"><span className="w-0 min-w-0 flex-1 break-words text-sm text-foreground">{it.who}{it.time && <span className="block text-xs tabular-nums text-muted-foreground">{it.time}</span>}</span><span className={`inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-muted`}>{it.kind === "reading" ? "Reading" : "Eulogy"}</span></li>)}
      </ul>
    </div>
  );
});
ReadingEulogySlotRow.displayName = "ReadingEulogySlotRow";
