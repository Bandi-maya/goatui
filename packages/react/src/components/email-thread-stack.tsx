"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronDownIcon } from "../lib/icons";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ThreadMessage {
  id: string;
  from: string;
  time: string;
  body: string;
}
export interface EmailThreadStackProps extends Omit<LoaderBaseProps, "children"> {
  messages: ThreadMessage[];
  /** Messages shown expanded from the end. */
  expandedTail?: number;
}

/** Email thread: older messages collapse to one line, the latest stay open. Click a row to toggle. */
export const EmailThreadStack = React.forwardRef<HTMLDivElement, EmailThreadStackProps>(({ messages, expandedTail = 1, className, label = "Email thread", ...props }, ref) => {
  const [open, setOpen] = React.useState<Set<string>>(() => new Set(messages.slice(-expandedTail).map((m) => m.id)));
  const toggle = (id: string) => setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  return (
    <div ref={ref} role="list" aria-label={label} className={cn("box-border grid w-full max-w-md overflow-hidden rounded-xl border border-border bg-card", className)} {...props}>
      {messages.map((m, i) => {
        const on = open.has(m.id);
        return (
          <div key={m.id} role="listitem" className={cn(i > 0 && "border-t border-border")}>
            <button type="button" aria-expanded={on} onClick={() => toggle(m.id)} className="box-border flex w-full appearance-none items-center gap-2 border-0 bg-transparent px-4 py-2.5 text-left transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
              <span className="text-sm font-semibold text-foreground">{m.from}</span>
              <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">{on ? "" : m.body}</span>
              <span className="shrink-0 text-[11px] text-muted-foreground">{m.time}</span>
              <ChevronDownIcon className={cn("h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none", on && "rotate-180")} />
            </button>
            <div className={cn("grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden"><p className="m-0 px-4 pb-3 text-sm text-foreground">{m.body}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
});
EmailThreadStack.displayName = "EmailThreadStack";
