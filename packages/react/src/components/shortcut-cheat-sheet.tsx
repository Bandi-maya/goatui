"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { filterShortcutGroups, resolveShortcutKey, type ShortcutGroup } from "./onboarding-utils";

export interface ShortcutCheatSheetProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  groups: readonly ShortcutGroup[];
  /** Show Mac symbols for Mod, Alt and Shift. Defaults to false so server and client render the same. */
  mac?: boolean;
  /** Adds a filter box. */
  searchable?: boolean;
  title?: string;
}

/** Keyboard shortcut list grouped by area, with an optional filter. Use "Mod", "Alt" and "Shift" tokens in keys and they follow the platform. */
const ShortcutCheatSheet = React.forwardRef<HTMLElement, ShortcutCheatSheetProps>(({ groups, mac = false, searchable = false, title = "Keyboard shortcuts", className, ...props }, ref) => {
  const [q, setQ] = React.useState("");
  const shown = filterShortcutGroups(groups, q);
  return (
    <section ref={ref} aria-label={title} className={cn("w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <h3 className="text-sm font-semibold">{title}</h3>
      {searchable && <input type="search" aria-label="Filter shortcuts" placeholder="Filter" value={q} onChange={(e) => setQ(e.target.value)} className="min-h-9 w-full rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />}
      {shown.length === 0 && <p className="text-xs text-muted-foreground">No shortcuts match.</p>}
      {shown.map((g) => (
        <div key={g.title}>
          <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{g.title}</h4>
          <ul className="divide-y divide-border">
            {g.shortcuts.map((s) => (
              <li key={s.label} className="flex items-center justify-between gap-3 py-1.5 text-sm">
                <span>{s.label}</span>
                <span className="flex gap-1">
                  {s.keys.map((k, i) => <kbd key={`${k}-${i}`} className="min-w-6 rounded border border-border bg-muted px-1.5 py-0.5 text-center text-xs font-medium">{resolveShortcutKey(k, mac)}</kbd>)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
});
ShortcutCheatSheet.displayName = "ShortcutCheatSheet";

export { ShortcutCheatSheet };
