"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WebhookEvent { name: string; description: string; group?: string }

export interface WebhookEventListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  events: WebhookEvent[];
  /** Controlled subscribed event names. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (names: string[]) => void;
}

/** A webhook event catalog with a switch per event, group headings, and a "Select all" per group. Event names are monospace for copying. */
const WebhookEventList = React.forwardRef<HTMLDivElement, WebhookEventListProps>(({ events, value, defaultValue = [], onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const sel = value ?? inner;
  const set = (n: string[]) => { if (value === undefined) setInner(n); onValueChange?.(n); };
  const groups = Array.from(new Set(events.map((e) => e.group ?? "Events")));
  return (
    <div ref={ref} className={cn("w-[34rem] max-w-full rounded-2xl border border-border bg-card", className)} {...props}>
      {groups.map((g) => {
        const list = events.filter((e) => (e.group ?? "Events") === g); const all = list.every((e) => sel.includes(e.name));
        return (
          <section key={g} aria-label={g} className="border-b border-border last:border-0">
            <div className="flex items-center justify-between px-4 pt-2"><h3 className="m-0 text-xs font-medium uppercase tracking-wide text-muted-foreground">{g}</h3>
              <button type="button" onClick={() => set(all ? sel.filter((n) => !list.some((e) => e.name === n)) : Array.from(new Set([...sel, ...list.map((e) => e.name)])))} className="inline-flex h-11 items-center rounded-full px-3 text-xs font-medium text-foreground active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{all ? "Clear" : "Select all"}</button></div>
            <ul className="m-0 list-none p-0 pb-1">
              {list.map((e) => { const on = sel.includes(e.name); return (
                <li key={e.name}><button type="button" role="switch" aria-checked={on} onClick={() => set(on ? sel.filter((n) => n !== e.name) : [...sel, e.name])} className="flex min-h-11 w-full items-center gap-3 px-4 py-2 text-left transition-colors duration-100 [@media(hover:hover)]:hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <span className="min-w-0 flex-1"><code className="block truncate font-mono text-sm text-foreground">{e.name}</code><span className="block text-xs leading-5 text-muted-foreground">{e.description}</span></span>
                  <span aria-hidden className={cn("relative h-6 w-10 shrink-0 rounded-full border border-border transition-colors duration-200", on ? "border-transparent bg-primary" : "bg-muted")}><span className={cn("absolute top-px h-5 w-5 rounded-full bg-card shadow transition-[left] duration-200 ease-out", on ? "left-[17px]" : "left-px")} /></span>
                </button></li>
              ); })}
            </ul>
          </section>
        );
      })}
    </div>
  );
});
WebhookEventList.displayName = "WebhookEventList";

export { WebhookEventList };
