"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface PrefsPane {
  id: string;
  label: string;
  icon?: React.ReactNode;
  content: React.ReactNode;
}

export interface PrefsSidebarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  panes: PrefsPane[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  title?: string;
}

/** Preferences layout: a list of panes on the left, the chosen pane on the right. The list is a vertical tablist with arrow-key navigation. */
const PrefsSidebar = React.forwardRef<HTMLDivElement, PrefsSidebarProps>(
  ({ panes, value, defaultValue, onValueChange, title = "Settings", className, ...props }, ref) => {
    const [cur, setCur] = React.useState(defaultValue ?? panes[0]?.id);
    const active = value ?? cur;
    const idx = Math.max(0, panes.findIndex((p) => p.id === active));
    const btns = React.useRef<Array<HTMLButtonElement | null>>([]);
    const pick = (i: number) => { const k = (i + panes.length) % panes.length; setCur(panes[k].id); onValueChange?.(panes[k].id); btns.current[k]?.focus(); };
    return (
      <div ref={ref} className={cn("flex overflow-hidden rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        <div className="w-52 shrink-0 border-r border-border bg-muted/40 p-2">
          <h2 className="px-2 pb-2 pt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{title}</h2>
          <div role="tablist" aria-orientation="vertical" aria-label={title} onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); pick(idx + 1); }
            if (e.key === "ArrowUp") { e.preventDefault(); pick(idx - 1); }
          }} className="grid gap-0.5">
            {panes.map((p, i) => (
              <button key={p.id} ref={(el) => { btns.current[i] = el; }} role="tab" type="button" id={`prefs-t-${p.id}`} aria-selected={i === idx} aria-controls={`prefs-p-${p.id}`} tabIndex={i === idx ? 0 : -1} onClick={() => pick(i)}
                className={cn("flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", i === idx ? "bg-primary text-primary-foreground" : "hover:bg-muted")}>
                {p.icon ? <span aria-hidden className="w-4 text-center">{p.icon}</span> : null}{p.label}
              </button>
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-1 p-5">
          {panes.map((p, i) => <div key={p.id} role="tabpanel" id={`prefs-p-${p.id}`} aria-labelledby={`prefs-t-${p.id}`} hidden={i !== idx}>{i === idx ? p.content : null}</div>)}
        </div>
      </div>
    );
  }
);
PrefsSidebar.displayName = "PrefsSidebar";
export { PrefsSidebar };
