"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";

export interface ExportChoice { format: string; scope: string; scale: number }
export interface ExportFrameMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  formats?: string[];
  scopes?: string[];
  scales?: number[];
  /** Called with the chosen options when Export is pressed. */
  onExport?: (choice: ExportChoice) => void;
}

function Group({ label, items, value, set, fmt }: { label: string; items: (string | number)[]; value: string | number; set: (v: any) => void; fmt?: (v: any) => string }) {
  return (
    <div className="mt-2 first:mt-0">
      <p className="m-0 mb-1 text-xs font-medium text-muted-foreground">{label}</p>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1.5">
        {items.map((it) => <button key={it} type="button" role="radio" aria-checked={value === it} onClick={() => set(it)} className={cn("inline-flex h-11 items-center rounded-full border px-4 text-sm transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", value === it ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground")}>{fmt ? fmt(it) : it}</button>)}
      </div>
    </div>
  );
}

/** An Export button that opens a small panel: format, what to export and scale, then Export. Escape or a press outside closes it. */
const ExportFrameMenu = React.forwardRef<HTMLDivElement, ExportFrameMenuProps>(({ formats = ["PNG", "SVG", "PDF"], scopes = ["Selection", "Frame", "Whole board"], scales = [1, 2, 3], onExport, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const [format, setFormat] = React.useState(formats[0]);
  const [scope, setScope] = React.useState(scopes[0]);
  const [scale, setScale] = React.useState(scales[0]);
  const root = React.useRef<HTMLDivElement>(null);
  const btn = React.useRef<HTMLButtonElement>(null);
  const id = React.useId();
  const close = React.useCallback(() => setOpen(false), []);
  useOutsidePress(root, open, close);
  return (
    <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("relative inline-block max-w-full", className)} onKeyDown={(e) => { if (e.key === "Escape" && open) { close(); btn.current?.focus(); } }} {...props}>
      <button ref={btn} type="button" aria-expanded={open} aria-haspopup="dialog" aria-controls={id} onClick={() => setOpen(!open)} className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">Export<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 6l4 4 4-4" /></svg></button>
      {open && (
        <div id={id} role="dialog" aria-label="Export options" className="absolute left-0 top-full z-10 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-card p-3 shadow-lg">
          <Group label="Format" items={formats} value={format} set={setFormat} />
          <Group label="Export" items={scopes} value={scope} set={setScope} />
          <Group label="Scale" items={scales} value={scale} set={setScale} fmt={(n) => n + "x"} />
          <button type="button" onClick={() => { onExport?.({ format, scope, scale }); close(); }} className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Export {format}</button>
        </div>
      )}
    </div>
  );
});
ExportFrameMenu.displayName = "ExportFrameMenu";
export { ExportFrameMenu };
