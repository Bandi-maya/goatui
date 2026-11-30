"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface ColumnOption {
  id: string;
  label: string;
  /** Always shown. Its checkbox is disabled. */
  locked?: boolean;
}

export interface ColumnVisibilityMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  columns: ColumnOption[];
  /** Ids of hidden columns. */
  hiddenIds?: string[];
  defaultHiddenIds?: string[];
  onHiddenIdsChange?: (ids: string[]) => void;
  label?: string;
  resetLabel?: string;
  align?: "start" | "end";
}

/** Button that opens a checklist of columns. Locked columns stay on, and Reset shows everything again. Escape and outside clicks close it. */
const ColumnVisibilityMenu = React.forwardRef<HTMLDivElement, ColumnVisibilityMenuProps>(
  ({ columns, hiddenIds, defaultHiddenIds = [], onHiddenIdsChange, label = "Columns", resetLabel = "Show all", align = "end", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultHiddenIds);
    const [open, setOpen] = React.useState(false);
    const hidden = hiddenIds ?? inner;
    const root = React.useRef<HTMLDivElement | null>(null);
    const btn = React.useRef<HTMLButtonElement | null>(null);
    React.useEffect(() => {
      if (!open) return;
      const off = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
      document.addEventListener("pointerdown", off);
      return () => document.removeEventListener("pointerdown", off);
    }, [open]);
    const set = (ids: string[]) => { setInner(ids); onHiddenIdsChange?.(ids); };
    const shown = columns.length - hidden.length;
    return (
      <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("relative inline-block", className)} onKeyDown={(e) => { if (e.key === "Escape" && open) { setOpen(false); btn.current?.focus(); } }} {...props}>
        <button ref={btn} type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(!open)} className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {label}<span className="text-xs text-muted-foreground">{shown}/{columns.length}</span>
        </button>
        {open ? (
          <div role="dialog" aria-label={label} className={cn("absolute top-full z-30 mt-1 w-56 rounded-lg border border-border bg-card p-2 text-sm shadow-lg", align === "end" ? "right-0" : "left-0")}>
            <ul className="grid gap-0.5">
              {columns.map((c) => {
                const on = !hidden.includes(c.id);
                return (
                  <li key={c.id}>
                    <label className={cn("flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 hover:bg-muted", c.locked && "cursor-not-allowed opacity-60")}>
                      <input type="checkbox" checked={on} disabled={c.locked || (on && shown <= 1)} onChange={() => set(on ? [...hidden, c.id] : hidden.filter((x) => x !== c.id))} className="size-4 accent-[hsl(var(--goat-primary))]" />
                      {c.label}
                    </label>
                  </li>
                );
              })}
            </ul>
            <button type="button" disabled={hidden.length === 0} onClick={() => set([])} className="mt-1 w-full rounded px-2 py-1.5 text-left text-xs text-muted-foreground hover:bg-muted disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{resetLabel}</button>
          </div>
        ) : null}
      </div>
    );
  }
);
ColumnVisibilityMenu.displayName = "ColumnVisibilityMenu";
export { ColumnVisibilityMenu };
