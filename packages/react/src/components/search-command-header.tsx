"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";
import type { SearchEntry } from "./search-types";

export interface SearchCommandHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  brand: React.ReactNode;
  entries: readonly SearchEntry[];
  onSelect?: (entry: SearchEntry) => void;
  placeholder?: string;
}

/** Header with a search trigger. Ctrl or Cmd plus K opens a result list with arrow-key navigation and Enter to pick. */
const SearchCommandHeader = React.forwardRef<HTMLElement, SearchCommandHeaderProps>(({ brand, entries, onSelect, placeholder = "Search", className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const box = React.useRef<HTMLDivElement>(null);
  const input = React.useRef<HTMLInputElement>(null);
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const [hot, setHot] = React.useState(0);
  const list = entries.filter((e) => e.label.toLowerCase().includes(q.trim().toLowerCase()));
  const idx = Math.min(hot, Math.max(list.length - 1, 0));
  useOutsidePress(box, open, () => setOpen(false));
  React.useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(true); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);
  React.useEffect(() => { if (open) input.current?.focus(); else setQ(""); }, [open]);
  const pick = (e: SearchEntry) => { onSelect?.(e); setOpen(false); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setHot(Math.min(idx + 1, list.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHot(Math.max(idx - 1, 0)); }
    else if (e.key === "Enter" && list[idx]) { e.preventDefault(); pick(list[idx]); }
    else if (e.key === "Escape") setOpen(false);
  };
  return (
    <header ref={ref as React.Ref<HTMLElement>} className={cn("flex h-14 items-center gap-4 border-b border-border px-4", className)} {...props}>
      <span className="font-semibold text-foreground">{brand}</span>
      <div ref={box} className="relative ml-auto w-full max-w-sm">
        {!open ? (
          <button type="button" onClick={() => setOpen(true)} className="flex h-10 w-full items-center gap-2 rounded-md border border-input bg-muted/50 px-3 text-sm text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="flex-1 truncate text-left">{placeholder}</span>
            <kbd className="hidden rounded-sm border border-border bg-background px-1.5 font-mono text-[11px] sm:inline">Ctrl K</kbd>
          </button>
        ) : (
          <input ref={input} role="combobox" aria-expanded aria-controls={`${uid}-list`} aria-activedescendant={list[idx] ? `${uid}-${list[idx].id}` : undefined} aria-label={placeholder} value={q} placeholder={placeholder} onChange={(e) => { setQ(e.target.value); setHot(0); }} onKeyDown={onKey} className="h-10 w-full rounded-md border border-ring bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        )}
        <AnimatePresence>
          {open && (
            <motion.ul id={`${uid}-list`} role="listbox" initial={reduce ? false : { opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.16, ease: [0.32, 0.72, 0, 1] }} className="absolute inset-x-0 top-full z-20 mt-1 max-h-64 overflow-auto rounded-md border border-border bg-card p-1 shadow-lg">
              {list.map((e, i) => (
                <li key={e.id} id={`${uid}-${e.id}`} role="option" aria-selected={i === idx} onMouseEnter={() => setHot(i)} onClick={() => pick(e)} className={cn("flex h-10 cursor-pointer items-center gap-2 rounded-sm px-2.5 text-sm", i === idx ? "bg-muted text-foreground" : "text-muted-foreground")}>
                  <span className="flex-1 truncate">{e.label}</span>
                  {e.hint && <span className="text-xs">{e.hint}</span>}
                </li>
              ))}
              {list.length === 0 && <li className="px-2.5 py-3 text-sm text-muted-foreground">No results</li>}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
});
SearchCommandHeader.displayName = "SearchCommandHeader";

export { SearchCommandHeader };
