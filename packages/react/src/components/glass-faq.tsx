"use client";

import * as React from "react";
import { GlassPanel } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GlassFaqProps {
  items: readonly GlassFaqItem[];
  /** Id of the item open at first. Default is the first item. */
  defaultOpen?: string | null;
  className?: string;
}

/** Single-open FAQ list; each question is a glass card with a real disclosure button. */
function GlassFaq({ items, defaultOpen, className }: GlassFaqProps) {
  const [open, setOpen] = React.useState<string | null>(defaultOpen === undefined ? items[0]?.id ?? null : defaultOpen);
  const uid = React.useId();
  return (
    <div className={cn("max-w-lg space-y-2", className)}>
      {items.map((it) => {
        const isOpen = open === it.id;
        return (
          <GlassPanel key={it.id} height={isOpen ? 150 : 72} radius={18} inset={4}>
            <div className="w-full text-left text-white">
              <h3>
                <button type="button" id={`${uid}-${it.id}-h`} aria-expanded={isOpen} aria-controls={`${uid}-${it.id}-p`} onClick={() => setOpen(isOpen ? null : it.id)} className="flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-2 text-left text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {it.question}
                  <svg viewBox="0 0 10 10" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={cn("shrink-0 transition-transform duration-200 motion-reduce:transition-none", isOpen && "rotate-180")} aria-hidden="true"><path d="M2.5 3.5 5 6l2.5-2.5" /></svg>
                </button>
              </h3>
              <div id={`${uid}-${it.id}-p`} role="region" aria-labelledby={`${uid}-${it.id}-h`} hidden={!isOpen} className="px-2 pb-1 text-sm text-white/85">{it.answer}</div>
            </div>
          </GlassPanel>
        );
      })}
    </div>
  );
}

export { GlassFaq };
