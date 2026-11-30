"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface ShortcutItem {
  /** Key caps, e.g. ["Cmd", "K"]. */
  keys: readonly string[];
  action: string;
}

function Kbd({ k }: { k: string }) {
  return (
    <kbd className="flex h-5 min-w-5 items-center justify-center rounded-[4px] border border-border bg-muted px-1 text-[9px] font-bold text-foreground shadow-[0_1px_0_hsl(var(--border))]">
      {k}
    </kbd>
  );
}

export interface ShortcutsMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  shortcuts: readonly ShortcutItem[];
  /** Scroll speed in px/s. Default 55. */
  speed?: number;
  "aria-label": string;
}

/** Keyboard shortcut chips with kbd styling drifting by. */
const ShortcutsMarquee = React.forwardRef<HTMLElement, ShortcutsMarqueeProps>(
  ({ shortcuts, speed = 55, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
      <div className="rounded-md border border-border bg-muted/40 py-1">
        <MarqueeTrack speed={speed} fade className="py-1.5">
          {shortcuts.map((s) => (
            <span key={s.action} className="mx-2 flex shrink-0 items-center gap-2 rounded-md border border-border bg-card px-3 py-2 shadow-sm">
              <span className="flex items-center gap-0.5">
                {s.keys.map((k) => (
                  <Kbd key={k} k={k} />
                ))}
              </span>
              <span className="text-[11px] font-medium text-foreground">{s.action}</span>
            </span>
          ))}
        </MarqueeTrack>
      </div>
    </section>
  )
);
ShortcutsMarquee.displayName = "ShortcutsMarquee";

export { ShortcutsMarquee };
