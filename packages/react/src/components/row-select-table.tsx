"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckIcon, FileIcon } from "../lib/table-shared";
import { FOCUS_RING } from "./check-box";

export interface RowSelectItem {
  id?: string | number;
  name: string;
  meta1?: string;
  meta2?: string;
}

export interface RowSelectTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items?: RowSelectItem[];
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (selected: number[]) => void;
  /** Action labels in the floating bar. */
  actions?: { label: string; destructive?: boolean; onClick?: (selected: number[]) => void }[];
}

const DEMO_ITEMS: RowSelectItem[] = [
  { name: "launch-hero.fig", meta1: "18 MB", meta2: "2h ago" },
  { name: "tokens.json", meta1: "12 KB", meta2: "5h ago" },
  { name: "release-notes.md", meta1: "4 KB", meta2: "Yesterday" },
  { name: "promo-cut-v9.mp4", meta1: "240 MB", meta2: "Yesterday" },
  { name: "invoice-1042.pdf", meta1: "86 KB", meta2: "Nov 20" },
];

const DEMO_ACTIONS: { label: string; destructive?: boolean; onClick?: (selected: number[]) => void }[] = [
  { label: "Export" },
  { label: "Remove", destructive: true },
];

/** Selectable rows that summon a floating action toolbar. Migration of gallery TableV28. */
const RowSelectTable = React.forwardRef<HTMLDivElement, RowSelectTableProps>(
  ({ items = DEMO_ITEMS, value, defaultValue = [], onValueChange, actions = DEMO_ACTIONS, className, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [inner, setInner] = React.useState<number[]>(defaultValue);
    const sel = value ?? inner;
    const setSel = (next: number[]) => {
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const toggle = (i: number) => setSel(sel.includes(i) ? sel.filter((x) => x !== i) : [...sel, i]);
    const all = items.length > 0 && sel.length === items.length;
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <AnimatePresence>
          {sel.length > 0 && (
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0.1 : 0.18, ease: [0.32, 0.72, 0, 1] }}
              className="mb-2 flex items-center justify-between rounded-xl border border-border bg-card px-3 py-2 shadow-md"
            >
              <strong className="text-[13px] tabular-nums text-foreground">{sel.length} selected</strong>
              <span className="flex gap-1.5">
                {actions.map((a) => (
                  <button
                    key={a.label}
                    type="button"
                    onClick={() => a.onClick?.(sel)}
                    className={cn(
                      "min-h-[32px] rounded-md border px-2.5 text-[12px] font-semibold transition-colors",
                      a.destructive ? "border-destructive/40 text-destructive hover:bg-destructive/10" : "border-border text-foreground hover:bg-muted",
                      FOCUS_RING
                    )}
                  >
                    {a.label}
                  </button>
                ))}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <button
              type="button"
              aria-label="Select all rows"
              aria-pressed={all}
              onClick={() => setSel(all ? [] : items.map((_, i) => i))}
              className={cn(
                "grid size-5 place-items-center rounded border transition-colors",
                all ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card",
                FOCUS_RING
              )}
            >
              {all && <CheckIcon size={11} />}
            </button>
            <span className="flex-1">Name</span>
            <span className="w-20 text-right">Size</span>
            <span className="w-24 text-right">Modified</span>
          </div>
          <ul>
            {items.map((f, i) => {
              const on = sel.includes(i);
              return (
                <li
                  key={f.id ?? f.name}
                  onClick={() => toggle(i)}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 border-b border-border px-3 py-2.5 transition-colors last:border-0 hover:bg-muted/40",
                    on && "bg-primary/[0.05]"
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "grid size-5 shrink-0 place-items-center rounded border transition-colors",
                      on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
                    )}
                  >
                    {on && <CheckIcon size={11} />}
                  </span>
                  <span className="flex min-w-0 flex-1 items-center gap-1.5 text-[13px] text-foreground">
                    <FileIcon size={13} />
                    <span className="truncate">{f.name}</span>
                  </span>
                  <span className="w-20 shrink-0 text-right text-[12px] tabular-nums text-muted-foreground">{f.meta1}</span>
                  <span className="w-24 shrink-0 text-right text-[12px] text-muted-foreground">{f.meta2}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    );
  }
);
RowSelectTable.displayName = "RowSelectTable";

export { RowSelectTable };
