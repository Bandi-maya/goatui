"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SettingsRow {
  id: string;
  title: string;
  description?: string;
  on: boolean;
}

export interface SettingsListCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  title?: string;
  rows?: readonly SettingsRow[];
  defaultRows?: readonly SettingsRow[];
  onRowsChange?: (rows: SettingsRow[]) => void;
  /** Optional trailing link row. */
  linkRow?: { title: string; description?: string; onClick?: () => void };
}

/** A settings list with switches and a transient saved notice. */
const SettingsListCard = React.forwardRef<HTMLDivElement, SettingsListCardProps>(
  ({ title = "Settings", rows, defaultRows = [], onRowsChange, linkRow, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<SettingsRow[]>([...defaultRows]);
    const list = rows ? [...rows] : inner;
    const [saved, setSaved] = React.useState("");
    React.useEffect(() => {
      if (!saved) return;
      const t = setTimeout(() => setSaved(""), 1800);
      return () => clearTimeout(t);
    }, [saved]);
    const flip = (id: string, v: boolean) => {
      const next = list.map((x) => (x.id === id ? { ...x, on: v } : x));
      if (!rows) setInner(next);
      onRowsChange?.(next);
      const row = list.find((x) => x.id === id);
      setSaved(`${row?.title ?? "Setting"} ${v ? "on" : "off"}`);
    };
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <header className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-foreground">{title}</h3>
          <span aria-live="polite" className="text-[11px] font-semibold text-primary">{saved}</span>
        </header>
        <ul className="mt-2 divide-y divide-border">
          {list.map((r) => (
            <li key={r.id} className="flex items-center gap-3 py-2.5">
              <div className="min-w-0 flex-1">
                <strong className="block text-xs font-semibold text-foreground">{r.title}</strong>
                {r.description && <span className="block truncate text-[11px] text-muted-foreground">{r.description}</span>}
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={r.on}
                aria-label={r.title}
                onClick={() => flip(r.id, !r.on)}
                className={cn(
                  "relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  r.on ? "bg-primary" : "bg-muted"
                )}
              >
                <i
                  className={cn(
                    "absolute top-0.5 h-5 w-5 rounded-full bg-card shadow transition-transform",
                    r.on ? "translate-x-[22px]" : "translate-x-0.5"
                  )}
                />
              </button>
            </li>
          ))}
          {linkRow && (
            <li className="flex items-center gap-3 py-2.5">
              <div className="min-w-0 flex-1">
                <strong className="block text-xs font-semibold text-foreground">{linkRow.title}</strong>
                {linkRow.description && <span className="block truncate text-[11px] text-muted-foreground">{linkRow.description}</span>}
              </div>
              <button
                type="button"
                aria-label={"Edit " + linkRow.title}
                onClick={linkRow.onClick}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
              </button>
            </li>
          )}
        </ul>
      </div>
    );
  }
);
SettingsListCard.displayName = "SettingsListCard";

export { SettingsListCard };
