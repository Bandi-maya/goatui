"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Chevron, useOutsidePress } from "../lib/use-dismiss";

export interface ChartExportFormat { id: string; label: string; disabled?: boolean }

export interface ChartExportMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  formats?: ChartExportFormat[];
  /** Called with the chosen format id. You do the export. */
  onExport: (id: string) => void;
  /** Button text. Default "Export". */
  label?: string;
}

const DEFAULTS: ChartExportFormat[] = [{ id: "png", label: "Image (PNG)" }, { id: "csv", label: "Data (CSV)" }, { id: "svg", label: "Vector (SVG)" }];

/** Export button with a small menu of formats. Menu button pattern: Enter, Space or ArrowDown opens, arrows move, Home and End jump, Escape closes and returns focus, a press outside closes. The menu does no exporting; onExport gets the format id. */
export function ChartExportMenu({ formats = DEFAULTS, onExport, label = "Export", className, ...props }: ChartExportMenuProps) {
  const [open, setOpen] = React.useState(false);
  const wrap = React.useRef<HTMLDivElement>(null);
  const btn = React.useRef<HTMLButtonElement>(null);
  const items = React.useRef<(HTMLButtonElement | null)[]>([]);
  const id = React.useId();
  const close = React.useCallback(() => setOpen(false), []);
  useOutsidePress(wrap, open, close);

  const enabled = () => items.current.filter((b): b is HTMLButtonElement => !!b && !b.disabled);
  const focusAt = (i: "first" | "last" | number) => { const e = enabled(); if (!e.length) return; (i === "first" ? e[0] : i === "last" ? e[e.length - 1] : e[(i + e.length) % e.length]).focus(); };
  React.useEffect(() => { if (open) focusAt("first"); }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const onMenuKey = (e: React.KeyboardEvent) => {
    const e2 = enabled(); const i = e2.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "ArrowDown") { e.preventDefault(); focusAt(i + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); focusAt(i - 1); }
    else if (e.key === "Home") { e.preventDefault(); focusAt("first"); }
    else if (e.key === "End") { e.preventDefault(); focusAt("last"); }
    else if (e.key === "Escape") { e.preventDefault(); close(); btn.current?.focus(); }
    else if (e.key === "Tab") close();
  };
  return (
    <div ref={wrap} className={cn("relative inline-block", className)} {...props}>
      <button ref={btn} type="button" aria-haspopup="menu" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen((o) => !o)} onKeyDown={(e) => { if (e.key === "ArrowDown" && !open) { e.preventDefault(); setOpen(true); } }} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">{label}<Chevron size={14} /></button>
      {open && (
        <div id={id} role="menu" aria-label={label} onKeyDown={onMenuKey} className="absolute right-0 z-20 mt-1 min-w-44 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg">
          {formats.map((f, i) => (
            <button key={f.id} ref={(el) => { items.current[i] = el; }} type="button" role="menuitem" disabled={f.disabled} tabIndex={-1} onClick={() => { onExport(f.id); close(); btn.current?.focus(); }} className="flex min-h-11 w-full items-center rounded-lg px-3 text-left text-sm hover:bg-muted focus-visible:bg-muted focus-visible:outline-none disabled:opacity-50">{f.label}</button>
          ))}
        </div>
      )}
    </div>
  );
}
