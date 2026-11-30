"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ShortcutGroup { title: string; items: { keys: string[]; label: string }[] }

export interface ShortcutSheetProps extends React.HTMLAttributes<HTMLDivElement> {
  groups: ShortcutGroup[];
}

/** A keyboard shortcut cheat sheet with a filter field. Keys render as rounded caps; groups with no match disappear. */
const ShortcutSheet = React.forwardRef<HTMLDivElement, ShortcutSheetProps>(({ groups, className, ...props }, ref) => {
  const [q, setQ] = React.useState("");
  const f = q.trim().toLowerCase();
  const view = groups.map((g) => ({ ...g, items: g.items.filter((i) => !f || i.label.toLowerCase().includes(f) || i.keys.join(" ").toLowerCase().includes(f)) })).filter((g) => g.items.length);
  return (
    <div ref={ref} className={cn("w-[32rem] max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <input type="search" aria-label="Filter shortcuts" placeholder="Filter shortcuts" value={q} onChange={(e) => setQ(e.target.value)} className="mb-4 h-11 w-full rounded-full border border-border bg-background px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      {view.length === 0 && <p className="m-0 py-6 text-center text-sm text-muted-foreground">No shortcuts match.</p>}
      <div className="flex flex-col gap-4">
        {view.map((g) => (
          <section key={g.title} aria-label={g.title}>
            <h3 className="m-0 mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{g.title}</h3>
            <ul className="m-0 list-none p-0">
              {g.items.map((i) => (
                <li key={i.label} className="flex min-h-11 items-center justify-between gap-3 border-b border-border/60 last:border-0"><span className="text-sm text-foreground">{i.label}</span><span className="flex shrink-0 gap-1">{i.keys.map((k) => <kbd key={k} className="inline-flex h-6 min-w-6 items-center justify-center rounded-full border border-border bg-muted px-2 font-mono text-[11px] text-foreground">{k}</kbd>)}</span></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
});
ShortcutSheet.displayName = "ShortcutSheet";

export { ShortcutSheet };
