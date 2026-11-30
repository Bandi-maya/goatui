"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ToolChip {
  name: string;
  owned?: boolean;
}

export interface ToolChipRowProps extends React.HTMLAttributes<HTMLDivElement> {
  tools?: ToolChip[];
}

const DEMO: ToolChip[] = [
  { name: "Rotary cutter", owned: true },
  { name: "Cutting mat", owned: true },
  { name: "Sewing machine", owned: true },
  { name: "Serger", owned: false },
];

/** Tool needed chip row: tools with owned / missing tone. */
export const ToolChipRow = React.forwardRef<HTMLDivElement, ToolChipRowProps>(function ToolChipRow(
  { className, tools = DEMO, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <p className="mb-1.5 break-words text-xs text-muted-foreground">Tools needed</p>
      <div className="flex w-full flex-wrap gap-1.5" role="list" aria-label="Tools needed">
        {tools.map((t) => (
          <span
            key={t.name}
            role="listitem"
            className={cn(
              "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm",
              t.owned ? "border-border bg-card text-foreground" : "border-dashed border-warning/50 bg-warning/5 text-warning"
            )}
          >
            {t.name}
            {!t.owned && <span className="text-[10px] font-medium">missing</span>}
          </span>
        ))}
      </div>
    </div>
  );
});
