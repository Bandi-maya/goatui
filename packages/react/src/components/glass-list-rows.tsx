"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassListRow { id: string; title: string; description?: string; checked: boolean; disabled?: boolean }

export interface GlassListRowsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  rows: readonly GlassListRow[];
  onRowChange: (id: string, checked: boolean) => void;
}

/** Settings list on a glass lens. Each row has a title, a description and a switch. Controlled. */
export function GlassListRows({ rows, onRowChange, className, ...props }: GlassListRowsProps) {
  return (
    <GlassSurface radius={18} className={cn("p-1.5", className)}>
      <div role="list" {...props}>
        {rows.map((r, i) => (
          <div key={r.id} role="listitem" className={cn("flex items-center justify-between gap-4 px-3 py-2", i > 0 && "border-t border-white/10")}>
            <div className="min-w-0">
              <div className="text-sm font-semibold">{r.title}</div>
              {r.description && <div className="text-xs text-white/60">{r.description}</div>}
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={r.checked}
              aria-label={r.title}
              disabled={r.disabled}
              onClick={() => onRowChange(r.id, !r.checked)}
              className={cn("grid min-h-11 min-w-11 shrink-0 place-items-center rounded-full disabled:opacity-50", glassFocus)}
            >
              <span aria-hidden="true" className={cn("relative h-6 w-10 rounded-full border border-white/30 transition-colors", r.checked ? "bg-white/90" : "bg-white/15")}>
                <span className={cn("absolute top-0.5 rounded-full transition-all", r.checked ? "left-[1.1rem] bg-black" : "left-0.5 bg-white")} style={{ width: 18, height: 18 }} />
              </span>
            </button>
          </div>
        ))}
      </div>
    </GlassSurface>
  );
}
