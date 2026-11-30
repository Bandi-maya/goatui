"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Kbd } from "./kbd";

export interface ShortcutItem {
  id: string;
  keys: string[];
  description: string;
}

export interface ShortcutListProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: string;
  shortcuts?: ShortcutItem[];
}

/** Keyboard shortcut reference list (docs UI), renders Kbd combos. */
export const ShortcutList = React.forwardRef<HTMLElement, ShortcutListProps>(function ShortcutList(
  { className, title = "Keyboard shortcuts", shortcuts = [], ...props }, ref
) {
  return (
    <section ref={ref} className={cn("w-full", className)} {...props}>
      <h3 className="mb-3 text-base font-semibold text-foreground">{title}</h3>
      <ul className="divide-y divide-border border-y border-border">
        {shortcuts.map((s) => (
          <li key={s.id} className="flex items-center justify-between gap-4 py-2.5">
            <span className="text-sm text-foreground">{s.description}</span>
            <span className="flex shrink-0 items-center gap-1">
              {s.keys.map((k, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <span className="text-xs text-muted-foreground">+</span>}
                  <Kbd>{k}</Kbd>
                </React.Fragment>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
});
