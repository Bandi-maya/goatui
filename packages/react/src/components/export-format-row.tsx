"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ExportFormat { id: string; label: string; hint?: string }
export interface ExportFormatRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** Default PDF and Link. */
  formats?: ExportFormat[];
  value: string;
  onValueChange: (id: string) => void;
  onExport?: () => void;
  exportLabel?: string;
}

const DEFAULT: ExportFormat[] = [{ id: "pdf", label: "PDF", hint: "Best for applying" }, { id: "link", label: "Link", hint: "Share online" }];

/** Choose an export format and export. Radio group with arrow keys. */
export const ExportFormatRow = React.forwardRef<HTMLDivElement, ExportFormatRowProps>(({ formats = DEFAULT, value, onValueChange, onExport, exportLabel = "Export", className, label, ...props }, ref) => {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const j = (i + d + formats.length) % formats.length;
    onValueChange(formats[j].id); refs.current[j]?.focus();
  };
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg flex-wrap items-center gap-2", className)} {...props}>
      <div role="radiogroup" aria-label={label ?? "Export format"} className="flex min-w-0 flex-1 gap-2">
        {formats.map((f, i) => { const on = f.id === value; return <button key={f.id} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} onClick={() => onValueChange(f.id)} onKeyDown={(e) => onKey(e, i)} className={cn("box-border grid min-w-0 flex-1 appearance-none gap-0.5 rounded-xl border-2 bg-card px-3 py-2 text-left transition-transform active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary" : "border-border")}><span className="text-sm font-bold text-foreground">{on && <span aria-hidden className="mr-1 text-primary">{"\u2713"}</span>}{f.label}</span>{f.hint && <span className="truncate text-xs text-muted-foreground">{f.hint}</span>}</button>; })}
      </div>
      {onExport && <button type="button" onClick={onExport} className="box-border h-10 shrink-0 appearance-none rounded-xl border-0 bg-primary px-4 text-sm font-semibold text-primary-foreground transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{exportLabel}</button>}
    </div>
  );
});
ExportFormatRow.displayName = "ExportFormatRow";
