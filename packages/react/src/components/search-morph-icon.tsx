"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SearchMorphIconProps extends Omit<React.HTMLAttributes<HTMLFormElement>, "onSubmit" | "onChange"> {
  /** Called with the query when the form is submitted. */
  onSearch?: (query: string) => void;
  placeholder?: string;
  /** Width in px when expanded. */
  expandedWidth?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const SearchGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-5 w-5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
);

/** A search icon that springs open into a field. It folds back on Esc, or on blur when the field is empty. */
const SearchMorphIcon = React.forwardRef<HTMLFormElement, SearchMorphIconProps>(({ onSearch, placeholder = "Search", expandedWidth = 240, open, defaultOpen = false, onOpenChange, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const [q, setQ] = React.useState("");
  const input = React.useRef<HTMLInputElement>(null);
  const set = (v: boolean) => { if (open === undefined) setInner(v); onOpenChange?.(v); };
  React.useEffect(() => { if (isOpen) input.current?.focus(); }, [isOpen]);
  return (
    <form ref={ref} role="search" onSubmit={(e) => { e.preventDefault(); onSearch?.(q); }} className={cn("inline-block", className)} {...props}>
      <motion.div initial={false} animate={{ width: isOpen ? expandedWidth : 44 }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }} className="flex h-11 max-w-full items-center overflow-hidden rounded-full border border-border bg-card">
        <button type="button" aria-label={isOpen ? "Submit search" : "Open search"} aria-expanded={isOpen} onClick={() => { if (!isOpen) set(true); else if (q) onSearch?.(q); }} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <SearchGlyph />
        </button>
        <input ref={input} tabIndex={isOpen ? 0 : -1} aria-label={placeholder} value={q} placeholder={placeholder} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") { setQ(""); set(false); } }} onBlur={() => { if (!q) set(false); }} className="min-w-0 flex-1 bg-transparent pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" />
      </motion.div>
    </form>
  );
});
SearchMorphIcon.displayName = "SearchMorphIcon";

export { SearchMorphIcon };
