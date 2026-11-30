"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Initials } from "../lib/initials";

export interface Contact {
  id: string;
  name: string;
  detail?: string;
}

export interface ContactListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  contacts: readonly Contact[];
  onSelectContact?: (id: string) => void;
}

/** Contacts grouped under sticky A to Z headings, with a letter rail that jumps to a section. */
const ContactList = React.forwardRef<HTMLDivElement, ContactListProps>(({ contacts, onSelectContact, className, ...props }, ref) => {
  const sorted = [...contacts].sort((a, b) => a.name.localeCompare(b.name));
  const groups: [string, Contact[]][] = [];
  for (const c of sorted) { const L = (c.name[0] ?? "#").toUpperCase(); const g = groups.find((x) => x[0] === L); if (g) g[1].push(c); else groups.push([L, [c]]); }
  const scroller = React.useRef<HTMLDivElement>(null);
  const jump = (L: string) => scroller.current?.querySelector<HTMLElement>(`[data-letter="${L}"]`)?.scrollIntoView({ block: "start" });
  return (
    <div ref={ref} className={cn("relative flex rounded-md border border-border bg-card", className)} {...props}>
      <div ref={scroller} className="max-h-80 flex-1 overflow-y-auto">
        {groups.map(([L, list]) => (
          <section key={L} data-letter={L} aria-label={L}>
            <h3 className="sticky top-0 z-10 bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">{L}</h3>
            <ul>
              {list.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => onSelectContact?.(c.id)} className="flex min-h-12 w-full items-center gap-3 px-3 py-2 text-left hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                    <Initials name={c.name} size={32} />
                    <span className="min-w-0"><span className="block truncate text-sm font-medium text-foreground">{c.name}</span>{c.detail && <span className="block truncate text-xs text-muted-foreground">{c.detail}</span>}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <nav aria-label="Jump to letter" className="flex w-7 flex-col items-center justify-center border-l border-border py-1">
        {groups.map(([L]) => <button key={L} type="button" onClick={() => jump(L)} className="h-5 w-6 rounded-sm text-[11px] font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{L}</button>)}
      </nav>
    </div>
  );
});
ContactList.displayName = "ContactList";

export { ContactList };
