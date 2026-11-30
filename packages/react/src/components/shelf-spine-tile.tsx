"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ShelfSpineTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  author?: string;
  /** Spine tone from the catalog record. */
  tone?: "primary" | "success" | "warning" | "destructive" | "muted";
  pages?: number;
}

const TONE = {
  primary: "bg-primary/15 border-primary/40 text-primary",
  success: "bg-success/15 border-success/40 text-success",
  warning: "bg-warning/15 border-warning/40 text-warning",
  destructive: "bg-destructive/15 border-destructive/40 text-destructive",
  muted: "bg-muted border-border text-muted-foreground",
} as const;

/** Book shelf spine tile: upright spine with vertical title and author. */
export const ShelfSpineTile = React.forwardRef<HTMLDivElement, ShelfSpineTileProps>(function ShelfSpineTile(
  { className, title = "Tides of Glass", author = "Iris Vane", tone = "primary", pages = 342, ...props }, ref
) {
  return (
    <div
      ref={ref}
      className={cn("flex h-44 w-12 flex-col items-center justify-between rounded-md border px-1 py-2", TONE[tone], className)}
      role="img"
      aria-label={`${title} by ${author}, ${pages} pages`}
      {...props}
    >
      <span className="text-[9px] font-semibold uppercase tracking-wide [writing-mode:vertical-rl] break-words max-h-28 overflow-hidden">
        {title}
      </span>
      <span className="text-[8px] [writing-mode:vertical-rl] opacity-75 max-h-14 overflow-hidden">{author}</span>
      <span className="text-[8px] tabular-nums opacity-60">{pages}p</span>
    </div>
  );
});
