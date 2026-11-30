"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface ExportFormat {
  id: string;
  label: string;
  hint?: string;
  disabled?: boolean;
}

export interface ExportMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  formats: ExportFormat[];
  /** Called with the chosen format id. May return a promise: the button shows a busy state until it settles. */
  onExport: (id: string) => void | Promise<void>;
  label?: string;
  busyLabel?: string;
  align?: "start" | "end";
}

/** Export button with a format menu. Arrow keys move, Escape closes, and an async export shows a busy state and blocks a second run. */
const ExportMenu = React.forwardRef<HTMLDivElement, ExportMenuProps>(
  ({ formats, onExport, label = "Export", busyLabel = "Exporting", align = "end", className, ...props }, ref) => {
    const [open, setOpen] = React.useState(false);
    const [busy, setBusy] = React.useState<string | null>(null);
    const root = React.useRef<HTMLDivElement | null>(null);
    const btn = React.useRef<HTMLButtonElement | null>(null);
    React.useEffect(() => {
      if (!open) return;
      const off = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
      document.addEventListener("pointerdown", off);
      return () => document.removeEventListener("pointerdown", off);
    }, [open]);
    const run = async (id: string) => {
      setOpen(false);
      btn.current?.focus();
      setBusy(id);
      try { await onExport(id); } finally { setBusy(null); }
    };
    const move = (el: HTMLElement, d: number) => {
      const items = Array.from(root.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)') ?? []);
      items[(items.indexOf(el as HTMLButtonElement) + d + items.length) % items.length]?.focus();
    };
    return (
      <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("relative inline-block", className)} {...props}>
        <button ref={btn} type="button" aria-haspopup="menu" aria-expanded={open} aria-busy={busy ? true : undefined} disabled={!!busy} onClick={() => setOpen(!open)} onKeyDown={(e) => { if (e.key === "ArrowDown" && !open) { e.preventDefault(); setOpen(true); } }}
          className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-sm text-card-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60">
          {busy ? busyLabel : label}<span aria-hidden className="text-xs text-muted-foreground">▾</span>
        </button>
        {open ? (
          <div role="menu" aria-label={label} onKeyDown={(e) => {
            if (e.key === "Escape") { e.preventDefault(); setOpen(false); btn.current?.focus(); }
            if (e.key === "ArrowDown") { e.preventDefault(); move(e.target as HTMLElement, 1); }
            if (e.key === "ArrowUp") { e.preventDefault(); move(e.target as HTMLElement, -1); }
          }} className={cn("absolute top-full z-30 mt-1 min-w-44 overflow-hidden rounded-lg border border-border bg-card py-1 text-sm text-card-foreground shadow-lg", align === "end" ? "right-0" : "left-0")}>
            {formats.map((f, i) => (
              <button key={f.id} role="menuitem" type="button" disabled={f.disabled} autoFocus={i === formats.findIndex((x) => !x.disabled)} onClick={() => void run(f.id)} className="flex w-full items-center justify-between gap-4 px-3 py-2 text-left hover:bg-muted focus-visible:bg-muted focus-visible:outline-none disabled:opacity-50">
                {f.label}{f.hint ? <span className="text-xs text-muted-foreground">{f.hint}</span> : null}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    );
  }
);
ExportMenu.displayName = "ExportMenu";
export { ExportMenu };
