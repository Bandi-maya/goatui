"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SearchIcon, XIcon } from "../lib/icons";

export interface Payee {
  id: string;
  name: string;
}

export interface PayeeSearchBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSearch" | "onSelect" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  recents?: Payee[];
  onSearch?: (query: string) => void;
  onSelect?: (payee: Payee) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };
const DEFAULT_RECENTS: Payee[] = [
  { id: "p1", name: "Asha" },
  { id: "p2", name: "Rohan" },
  { id: "p3", name: "Meera" },
  { id: "p4", name: "Kiran" },
  { id: "p5", name: "Zoya" },
];

const PayeeSearchBar = React.forwardRef<HTMLDivElement, PayeeSearchBarProps>(
  ({ recents = DEFAULT_RECENTS, onSearch, onSelect, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [query, setQuery] = React.useState("");
    const visible = query.trim() === "" ? recents : recents.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[360px] rounded-2xl border border-border bg-card p-3 shadow-sm", className)}
        {...props}
      >
        <div className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2">
          <SearchIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            type="text"
            value={query}
            aria-label="Search payees"
            placeholder="Name, account or UPI ID"
            onChange={(e) => {
              setQuery(e.target.value);
              onSearch?.(e.target.value);
            }}
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {query !== "" && (
            <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="text-muted-foreground hover:text-foreground">
              <XIcon className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {visible.map((p, i) => (
            <motion.button
              key={p.id}
              type="button"
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={reduce ? { duration: 0 } : { ...SPRING, delay: i * 0.03 }}
              whileTap={reduce ? undefined : { scale: 0.94 }}
              onClick={() => onSelect?.(p)}
              className="flex items-center gap-1.5 rounded-full border border-border bg-card py-1 pl-1 pr-2.5 text-xs font-medium shadow-sm transition-colors hover:border-primary/40"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[9px] font-bold text-primary">
                {p.name[0]}
              </span>
              {p.name}
            </motion.button>
          ))}
          {visible.length === 0 && <span className="py-1 text-[11px] text-muted-foreground">No recent payees match "{query}"</span>}
        </div>
      </div>
    );
  }
);
PayeeSearchBar.displayName = "PayeeSearchBar";

export { PayeeSearchBar };
