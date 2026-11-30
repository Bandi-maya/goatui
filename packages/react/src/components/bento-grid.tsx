"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GAP_CLASS, type GapToken } from "../lib/layout";

export interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Columns from the sm breakpoint up. Below sm it is one column. Default 4. */
  cols?: number;
  /** Height of one row unit in px. Default 140. */
  rowHeight?: number;
  gap?: GapToken;
}

export interface BentoItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Columns to span. Clamped to at least 1. Default 1. */
  colSpan?: number;
  /** Row units to span. Default 1. */
  rowSpan?: number;
}

/** Grid of tiles of different sizes. One column on phones, `cols` from sm up. Rows are rowHeight tall; BentoItem spans columns and rows. Use dense packing by ordering items so spans fill (no auto-reflow tricks). */
export function BentoGrid({ cols = 4, rowHeight = 140, gap = 4, className, style, ...props }: BentoGridProps) {
  const n = Math.max(1, Math.floor(cols));
  return <div className={cn("grid grid-cols-1 sm:[grid-template-columns:repeat(var(--bento-cols),minmax(0,1fr))]", GAP_CLASS[gap], className)} style={{ gridAutoRows: rowHeight, ["--bento-cols" as string]: n, ...style }} {...props} />;
}

export function BentoItem({ colSpan = 1, rowSpan = 1, className, style, ...props }: BentoItemProps) {
  const c = Math.max(1, Math.floor(colSpan)), r = Math.max(1, Math.floor(rowSpan));
  return <div data-col-span={c} data-row-span={r} className={cn("min-w-0 overflow-hidden rounded-xl border border-border bg-card p-4 text-card-foreground sm:[grid-column:span_var(--col-span)]", className)} style={{ gridRow: `span ${r}`, ["--col-span" as string]: c, ...style }} {...props} />;
}
