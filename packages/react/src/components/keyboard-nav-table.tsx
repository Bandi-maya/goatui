"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export interface KeyboardNavItem {
  id?: string | number;
  from: string;
  subject: string;
  time: string;
}

export interface KeyboardNavTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onSelect"> {
  items?: KeyboardNavItem[];
  /** Arrow keys move the highlight when true; default true. */
  keyboard?: boolean;
  onOpen?: (item: KeyboardNavItem, index: number) => void;
  caption?: React.ReactNode;
}

const DEMO_ITEMS: KeyboardNavItem[] = [
  { from: "Figma", subject: "Dev mode seats are ready", time: "9:12" },
  { from: "Linear", subject: "GOAT-211 assigned to you", time: "9:41" },
  { from: "Vercel", subject: "Deployment succeeded", time: "10:03" },
  { from: "Notion", subject: "Mira mentioned you", time: "10:28" },
  { from: "GitHub", subject: "PR #482 approved", time: "11:02" },
  { from: "Stripe", subject: "Payout of $1,204 sent", time: "11:37" },
];

/** Listbox rows navigated with arrow keys (or j/k), Enter opens. Migration of gallery TableV30. */
const KeyboardNavTable = React.forwardRef<HTMLDivElement, KeyboardNavTableProps>(
  ({ items = DEMO_ITEMS, keyboard = true, onOpen, caption, className, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [idx, setIdx] = React.useState(0);
    const [toast, setToast] = React.useState<string | null>(null);
    const idBase = React.useId();

    const openItem = React.useCallback(
      (i: number) => {
        onOpen?.(items[i], i);
        if (!onOpen) {
          setToast(items[i].subject);
          window.setTimeout(() => setToast(null), 1400);
        }
      },
      [items, onOpen]
    );

    React.useEffect(() => {
      if (!keyboard) return;
      const onKey = (e: KeyboardEvent) => {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if (e.key === "ArrowDown" || e.key === "j") {
          e.preventDefault();
          setIdx((i) => Math.min(items.length - 1, i + 1));
        }
        if (e.key === "ArrowUp" || e.key === "k") {
          e.preventDefault();
          setIdx((i) => Math.max(0, i - 1));
        }
        if (e.key === "Enter") openItem(idx);
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [keyboard, items.length, idx, openItem]);

    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.1 : 0.16, ease: [0.32, 0.72, 0, 1] }}
              className="mb-2 rounded-lg border border-border bg-card px-3 py-1.5 text-[12px] font-semibold text-foreground shadow-md"
            >
              Opened “{toast}”
            </motion.div>
          )}
        </AnimatePresence>
        <ul role="listbox" aria-label="Inbox" aria-activedescendant={`${idBase}-r${idx}`} className="overflow-hidden rounded-xl border border-border bg-card">
          {items.map((m, i) => (
            <li
              key={m.id ?? m.subject}
              id={`${idBase}-r${i}`}
              role="option"
              aria-selected={idx === i}
              onClick={() => setIdx(i)}
              onDoubleClick={() => openItem(i)}
              className={cn("relative flex cursor-pointer items-center gap-2 border-b border-border px-3 py-2.5 last:border-0", idx === i && "bg-primary/[0.06]")}
            >
              {idx === i && !reduceMotion && (
                <motion.span layoutId={`${idBase}-hl`} className="absolute left-0 top-1 bottom-1 w-0.5 rounded-full bg-primary" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
              )}
              <strong className="w-14 shrink-0 truncate text-[12px] font-bold text-foreground">{m.from}</strong>
              <span className="min-w-0 flex-1 truncate text-[12px] text-foreground">{m.subject}</span>
              <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{m.time}</span>
            </li>
          ))}
        </ul>
        {caption !== null && (
          <p className="mt-1.5 text-center text-[11px] text-muted-foreground">
            {caption ?? (
              <>
                <kbd className="rounded border border-border bg-muted px-1">↑</kbd> <kbd className="rounded border border-border bg-muted px-1">↓</kbd> or{" "}
                <kbd className="rounded border border-border bg-muted px-1">j</kbd> <kbd className="rounded border border-border bg-muted px-1">k</kbd> to move ·{" "}
                <kbd className="rounded border border-border bg-muted px-1">↵</kbd> to open
              </>
            )}
          </p>
        )}
      </div>
    );
  }
);
KeyboardNavTable.displayName = "KeyboardNavTable";

export { KeyboardNavTable };
