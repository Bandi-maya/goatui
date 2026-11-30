import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "./utils";

/** Animated popover panel used by the combobox family. */
export function ListPanel({ open, id, children, className, multi }: { open: boolean; id: string; children: React.ReactNode; className?: string; multi?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id={id}
          role="listbox"
          aria-multiselectable={multi || undefined}
          initial={reduce ? false : { opacity: 0, y: -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          style={{ transformOrigin: "top" }}
          onMouseDown={(e) => e.preventDefault()}
          className={cn("absolute left-0 right-0 top-full z-20 mt-1 max-h-60 overflow-auto rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg", className)}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** Bolds the first match of q inside text. */
export function Highlight({ text, q }: { text: string; q: string }) {
  const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <b className="font-semibold text-foreground">{text.slice(i, i + q.length)}</b>
      {text.slice(i + q.length)}
    </>
  );
}

export const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s]/g, "");

export const FIELD =
  "min-h-11 w-full rounded-xl border border-border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function optionClass(active: boolean) {
  return cn("flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2", active && "bg-muted");
}
