"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_SNAP, focusRing, useIds, useSingleOpen, useT, type AccordionEntry, type SingleOpenProps } from "../lib/accordion-kit";

export interface CommandListItem extends AccordionEntry {
  /** Shortcut hint shown as a key cap. */
  shortcut?: string;
}

export interface CommandListAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  items: readonly CommandListItem[];
}

/** Roving-tabindex list. Arrows or j/k move, Home/End jump, Enter or Space toggles. */
const CommandListAccordion = React.forwardRef<HTMLDivElement, CommandListAccordionProps>(
  ({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const [focus, setFocus] = React.useState(0);
    const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
    const ids = useIds();
    const t = useT();
    const onKey = (e: React.KeyboardEvent) => {
      const n = items.length;
      let next: number | null = null;
      if (e.key === "ArrowDown" || e.key === "j") next = (focus + 1) % n;
      if (e.key === "ArrowUp" || e.key === "k") next = (focus - 1 + n) % n;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = n - 1;
      if (next !== null) {
        e.preventDefault();
        setFocus(next);
        refs.current[next]?.focus();
      }
    };
    return (
      <div ref={ref} role="list" onKeyDown={onKey} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        {items.map((it, i) => {
          const open = d.isOpen(it.value);
          return (
            <div key={it.value} role="listitem" className="border-b border-border last:border-b-0">
              <h3>
                <button
                  type="button"
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  id={ids.h(it.value)}
                  tabIndex={focus === i ? 0 : -1}
                  aria-expanded={open}
                  aria-controls={ids.p(it.value)}
                  onFocus={() => setFocus(i)}
                  onClick={() => d.toggle(it.value)}
                  className={cn("relative flex min-h-11 w-full items-center gap-3 px-4 text-left text-sm font-medium", focusRing)}
                >
                  <motion.span aria-hidden="true" animate={{ scaleY: focus === i ? 1 : 0, opacity: focus === i ? 1 : 0 }} transition={t(SPRING_SNAP)} className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-primary" />
                  <span className="flex-1">{it.title}</span>
                  {it.shortcut && <kbd className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">{it.shortcut}</kbd>}
                </button>
              </h3>
              <Reveal open={open} id={ids.p(it.value)} labelledBy={ids.h(it.value)}>
                <p className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground">{it.content}</p>
              </Reveal>
            </div>
          );
        })}
        <p className="px-4 py-2 text-xs text-muted-foreground">Use arrow keys or j and k, Enter to expand</p>
      </div>
    );
  }
);
CommandListAccordion.displayName = "CommandListAccordion";

export { CommandListAccordion };
