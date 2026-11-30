"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface } from "./glass-surface";

export interface GlassTableColumn<T> {
  key: string;
  header: string;
  /** Right-align numbers. */
  align?: "left" | "right";
  /** Dim the cell text. */
  muted?: boolean;
  render?: (row: T) => React.ReactNode;
}

export interface GlassTableProps<T> extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  columns: readonly GlassTableColumn<T>[];
  rows: readonly T[];
  /** Key for each row. Default is the index. */
  getRowKey?: (row: T, index: number) => string | number;
  /** Table caption for assistive tech. */
  caption?: string;
}

/** Data table on a glass lens. Scrolls sideways on narrow screens. */
export function GlassTable<T extends Record<string, unknown>>({ columns, rows, getRowKey, caption, className, ...props }: GlassTableProps<T>) {
  return (
    <GlassSurface radius={18} className={cn("p-1.5", className)} {...props}>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" className={cn("px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-white/60", c.align === "right" && "text-right")}>{c.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={getRowKey ? getRowKey(r, i) : i} className="border-t border-white/10">
                {columns.map((c, ci) => {
                  const Cell = ci === 0 ? "th" : "td";
                  return (
                    <Cell key={c.key} {...(ci === 0 ? { scope: "row" as const } : {})} className={cn("px-3 py-2.5 font-normal", ci === 0 && "font-medium", c.muted && "text-white/60", c.align === "right" && "text-right tabular-nums")}>
                      {c.render ? c.render(r) : (r[c.key] as React.ReactNode)}
                    </Cell>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassSurface>
  );
}

/** Small status pill for table cells. */
export function GlassStatusPill({ tone = "neutral", children }: { tone?: "live" | "neutral"; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium", tone === "live" ? "border-white/40 bg-white/20" : "border-white/20 bg-white/5 text-white/70")}>
      {children}
    </span>
  );
}
