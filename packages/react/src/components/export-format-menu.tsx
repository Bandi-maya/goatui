"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ExportFormatOption { id: string; label: string; hint?: string }

export interface ExportFormatMenuProps extends Omit<LoaderBaseProps, "children" | "onChange" | "onSelect"> {
  formats: ExportFormatOption[];
  onExport: (id: string) => void;
  /** Trigger text. */
  triggerLabel?: string;
}

/** Export button that opens a format list. Arrow keys move, Escape closes. */
export const ExportFormatMenu = React.forwardRef<HTMLDivElement, ExportFormatMenuProps>(({ formats, onExport, triggerLabel = "Export", className, label, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  const items = React.useRef<(HTMLButtonElement | null)[]>([]);
  const trigger = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => { if (open) items.current[0]?.focus(); }, [open]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "Escape") { setOpen(false); trigger.current?.focus(); return; }
    const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (d) { e.preventDefault(); items.current[(i + d + formats.length) % formats.length]?.focus(); }
  };
  return (
    <div ref={ref} className={cn("relative inline-block", className)} {...props}>
      <button ref={trigger} type="button" aria-haspopup="menu" aria-expanded={open} aria-controls={`${id}-m`} onClick={() => setOpen((o) => !o)} className="h-8 appearance-none rounded-lg border border-border bg-card px-3 text-xs font-semibold text-foreground transition-transform active:scale-95 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">{triggerLabel} <span aria-hidden="true">▾</span></button>
      {open && (
        <div id={`${id}-m`} role="menu" aria-label={label ?? "Export format"} className="absolute left-0 top-full z-10 mt-1 grid w-48 gap-0.5 rounded-lg border border-border bg-card p-1 shadow-md">
          {formats.map((f, i) => <button key={f.id} ref={(el) => { items.current[i] = el; }} type="button" role="menuitem" onKeyDown={(e) => onKey(e, i)} onClick={() => { onExport(f.id); setOpen(false); trigger.current?.focus(); }} className="grid appearance-none gap-0 rounded-md border-0 bg-transparent px-2 py-1.5 text-left hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"><span className="text-xs font-medium text-foreground">{f.label}</span>{f.hint && <span className="text-[11px] text-muted-foreground">{f.hint}</span>}</button>)}
        </div>
      )}
    </div>
  );
});
ExportFormatMenu.displayName = "ExportFormatMenu";
