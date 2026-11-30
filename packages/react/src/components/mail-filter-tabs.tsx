"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";

export interface MailFilterTab {
  id: string;
  label: string;
  count?: number;
}
export interface MailFilterTabsProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  tabs: MailFilterTab[];
  value: string;
  onValueChange: (id: string) => void;
}

/** Inbox filter tabs with counts and a sliding pill. Arrow keys move between tabs. */
export const MailFilterTabs = React.forwardRef<HTMLDivElement, MailFilterTabsProps>(({ tabs, value, onValueChange, className, label = "Inbox filters", ...props }, ref) => {
  const uid = React.useId();
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const move = (from: number, d: number) => { const n = (from + d + tabs.length) % tabs.length; refs.current[n]?.focus(); onValueChange(tabs[n].id); };
  return (
    <div ref={ref} role="tablist" aria-label={label} className={cn("box-border inline-flex max-w-full gap-1 overflow-x-auto rounded-xl bg-muted p-1", className)} {...props}>
      {tabs.map((t, i) => {
        const on = t.id === value;
        return (
          <button key={t.id} ref={(el) => { refs.current[i] = el; }} role="tab" type="button" aria-selected={on} tabIndex={on ? 0 : -1} onClick={() => onValueChange(t.id)}
            onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); move(i, 1); } if (e.key === "ArrowLeft") { e.preventDefault(); move(i, -1); } }}
            className={cn("relative flex shrink-0 appearance-none items-center gap-1.5 rounded-lg border-0 bg-transparent px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
            {on && <motion.span layoutId={uid} aria-hidden="true" className="absolute inset-0 rounded-lg bg-card shadow-sm" transition={springSnappy} />}
            <span className="relative">{t.label}</span>
            {t.count !== undefined && t.count > 0 && <span className="relative rounded-full bg-primary px-1.5 text-[11px] font-semibold tabular-nums text-primary-foreground">{t.count}</span>}
          </button>
        );
      })}
    </div>
  );
});
MailFilterTabs.displayName = "MailFilterTabs";
