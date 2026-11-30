"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChartTooltipRow { id: string; label: string; value: React.ReactNode; color?: string; /** Dims a hidden or secondary series. */ muted?: boolean }

export interface ChartTooltipCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Heading, such as the x value ("Mar 4"). */
  title?: React.ReactNode;
  rows: ChartTooltipRow[];
  /** Id of the row under the pointer. It gets bold text. */
  activeId?: string;
  /** Optional footer line, such as "Total" with a value. */
  total?: { label: string; value: React.ReactNode };
}

/** Card for the hover or focus readout of a chart: a title and one row per series with color key, name and value. Draw it where you like; it does not position itself. Values are tabular so they line up. */
export function ChartTooltipCard({ title, rows, activeId, total, className, ...props }: ChartTooltipCardProps) {
  return (
    <div role="group" aria-label={typeof title === "string" ? `Values for ${title}` : "Chart values"} className={cn("min-w-40 rounded-lg border border-border bg-popover p-3 text-xs text-popover-foreground shadow-lg", className)} {...props}>
      {title && <p className="mb-2 font-medium">{title}</p>}
      <ul className="space-y-1.5">
        {rows.map((r) => (
          <li key={r.id} className={cn("flex items-center gap-2", r.muted && "opacity-50")}>
            <span aria-hidden className="size-2.5 shrink-0 rounded-sm" style={{ background: r.color ?? "currentColor" }} />
            <span className={cn("flex-1 text-muted-foreground", r.id === activeId && "font-semibold text-foreground")}>{r.label}</span>
            <span className={cn("tabular-nums", r.id === activeId && "font-semibold")}>{r.value}</span>
          </li>
        ))}
      </ul>
      {total && <p className="mt-2 flex justify-between border-t border-border pt-2 font-medium"><span>{total.label}</span><span className="tabular-nums">{total.value}</span></p>}
    </div>
  );
}
