"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DataRegion {
  id: string;
  label: string;
  /** Short note, for example the legal regime. */
  note?: string;
  disabled?: boolean;
}

export interface RegionSelectorProps {
  regions: readonly DataRegion[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Warns that changing region moves existing data. Default true. */
  warnOnChange?: boolean;
  className?: string;
}

/** Data residency picker. Radio cards with arrow keys; after a change the selector says that data will move. */
function RegionSelector({ regions, value, defaultValue, onValueChange, warnOnChange = true, className }: RegionSelectorProps) {
  const first = defaultValue ?? regions.find((r) => !r.disabled)?.id;
  const [inner, setInner] = React.useState(first);
  const cur = value ?? inner;
  const [changed, setChanged] = React.useState(false);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const enabled = regions.map((r, i) => (r.disabled ? -1 : i)).filter((i) => i >= 0);
  const pick = (i: number) => { const r = regions[i]; if (value === undefined) setInner(r.id); setChanged(r.id !== first); onValueChange?.(r.id); refs.current[i]?.focus(); };
  const step = (i: number, d: number) => { const p = enabled.indexOf(i); pick(enabled[(p + d + enabled.length) % enabled.length]); };
  return (
    <div className={cn("w-full max-w-md", className)}>
      <div role="radiogroup" aria-label="Data region" className="grid gap-2">
        {regions.map((r, i) => (
          <button key={r.id} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={r.id === cur} disabled={r.disabled} tabIndex={r.id === cur ? 0 : -1} onClick={() => pick(i)}
            onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); step(i, 1); } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); step(i, -1); } }}
            className={cn("min-h-11 rounded-2xl border p-3 text-left transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", r.id === cur ? "border-primary bg-card" : "border-border bg-card hover:bg-muted")}>
            <span className="block text-sm font-semibold text-foreground">{r.label}{r.disabled && <span className="ml-2 text-xs font-normal text-muted-foreground">Unavailable</span>}</span>
            {r.note && <span className="block text-xs text-muted-foreground">{r.note}</span>}
          </button>
        ))}
      </div>
      <p role="status" className="mt-2 text-sm text-warning">{warnOnChange && changed ? "Changing region moves your existing data. This can take a while." : ""}</p>
    </div>
  );
}

export { RegionSelector };
