"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GAP_PX, type GapToken } from "../lib/layout";

export interface MasonryColumnsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Ideal column width in px. The browser picks how many columns fit. Default 240. */
  columnWidth?: number;
  /** Fixed number of columns instead of columnWidth. */
  columns?: number;
  gap?: GapToken;
}

/** Masonry with CSS columns: items of different heights pack into columns with no JavaScript. Items must not split across columns (this adds that rule). Reading order runs down each column, then across, so use it for browsing galleries, not for ranked lists. */
export function MasonryColumns({ columnWidth = 240, columns, gap = 4, className, style, children, ...props }: MasonryColumnsProps) {
  return (
    <div className={cn("[&>*]:mb-[var(--masonry-gap)] [&>*]:break-inside-avoid", className)} style={{ columnWidth: columns ? undefined : columnWidth, columnCount: columns, columnGap: GAP_PX[gap], ["--masonry-gap" as string]: `${GAP_PX[gap]}px`, ...style }} {...props}>
      {children}
    </div>
  );
}
