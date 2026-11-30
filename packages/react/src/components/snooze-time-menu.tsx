"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface SnoozeOption {
  id: string;
  label: string;
  /** Resolved time text, such as "Tomorrow, 8:00 AM". */
  detail: string;
}
export interface SnoozeTimeMenuProps extends Omit<LoaderBaseProps, "children" | "onSelect"> {
  options: SnoozeOption[];
  onSelect: (id: string) => void;
  /** Shown as the last row when provided. */
  onPickCustom?: () => void;
}

/** Listbox of snooze presets with their resolved times. Arrow keys move, Enter picks. */
export const SnoozeTimeMenu = React.forwardRef<HTMLDivElement, SnoozeTimeMenuProps>(({ options, onSelect, onPickCustom, className, label = "Snooze until", ...props }, ref) => {
  const [active, setActive] = React.useState(0);
  const count = options.length + (onPickCustom ? 1 : 0);
  const pick = (i: number) => (i < options.length ? onSelect(options[i].id) : onPickCustom?.());
  return (
    <div ref={ref} role="menu" aria-label={label} tabIndex={0}
      onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % count); } if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a - 1 + count) % count); } if (e.key === "Enter") { e.preventDefault(); pick(active); } }}
      className={cn("box-border w-full max-w-xs rounded-xl border border-border bg-card p-1 shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...props}>
      <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Snooze until</div>
      {[...options.map((o) => ({ id: o.id, label: o.label, detail: o.detail })), ...(onPickCustom ? [{ id: "custom", label: "Pick date and time", detail: "" }] : [])].map((o, i) => (
        <button key={o.id} role="menuitem" type="button" tabIndex={-1} onMouseEnter={() => setActive(i)} onClick={() => pick(i)} className={cn("box-border flex w-full appearance-none items-center justify-between gap-3 rounded-lg border-0 px-3 py-2 text-left text-sm text-foreground transition-colors", i === active ? "bg-muted" : "bg-transparent")}>
          <span>{o.label}</span>
          <span className="text-xs text-muted-foreground">{o.detail}</span>
        </button>
      ))}
    </div>
  );
});
SnoozeTimeMenu.displayName = "SnoozeTimeMenu";
