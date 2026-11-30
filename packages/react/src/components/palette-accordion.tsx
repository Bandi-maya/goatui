"use client";

import * as React from "react";
import { cn, motion, AnimatePresence, SPRING_SOFT, useT, KitIcon } from "../lib/accordion-kit";

export interface PaletteCommand {
  id: string;
  title: string;
  /** Shortcut hint shown as a key cap. */
  shortcut?: string;
}

export interface PaletteAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  commands: readonly PaletteCommand[];
  /** Called when a command is chosen. */
  onSelect?: (command: PaletteCommand) => void;
  placeholder?: string;
}

/** Scores a query against a title: every query letter must appear in order. Earlier and first-letter hits rank higher. */
export function scoreCommand(title: string, query: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return 1;
  const hay = title.toLowerCase();
  let pos = -1;
  let score = 0;
  for (const ch of q) {
    pos = hay.indexOf(ch, pos + 1);
    if (pos < 0) return 0;
    score += pos === 0 ? 3 : 1;
  }
  return score / q.length;
}

/** Fuzzy-filtered command list. Rows spring as the ranking reshuffles. */
const PaletteAccordion = React.forwardRef<HTMLDivElement, PaletteAccordionProps>(
  ({ commands, onSelect, placeholder = "Type a command...", className, ...props }, ref) => {
    const [query, setQuery] = React.useState("");
    const t = useT();
    const ranked = commands
      .map((c) => ({ c, score: scoreCommand(c.title, query) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);
    return (
      <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        <label className="flex min-h-11 items-center gap-2 border-b border-border px-3 text-muted-foreground focus-within:ring-2 focus-within:ring-inset focus-within:ring-ring">
          <KitIcon name="search" size={14} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={placeholder} aria-label="Filter commands" className="min-h-9 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground" />
        </label>
        <ul className="p-1">
          <AnimatePresence initial={false}>
            {ranked.map(({ c }, i) => (
              <motion.li layout key={c.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={t(SPRING_SOFT)} className="list-none">
                <button type="button" onClick={() => onSelect?.(c)} className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <span className="flex-1">{c.title}</span>
                  {i === 0 && query.trim() !== "" && <span className="text-xs text-primary">best</span>}
                  {c.shortcut && <kbd className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">{c.shortcut}</kbd>}
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
          {ranked.length === 0 && <li className="list-none px-3 py-4 text-center text-sm text-muted-foreground">No commands match.</li>}
        </ul>
      </div>
    );
  }
);
PaletteAccordion.displayName = "PaletteAccordion";

export { PaletteAccordion };
