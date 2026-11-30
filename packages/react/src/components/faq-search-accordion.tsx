"use client";

import * as React from "react";
import { cn, motion, AnimatePresence, Reveal, SPRING_SNAP, SPRING_SOFT, headBase, useIds, useSingleOpen, useT, KitIcon, type AccordionEntry, type SingleOpenProps } from "../lib/accordion-kit";

export interface FaqSearchItem extends Omit<AccordionEntry, "title" | "content"> {
  question: string;
  answer: string;
}

export interface FaqSearchAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  items: readonly FaqSearchItem[];
  placeholder?: string;
}

function Mark({ text, query }: { text: string; query: string }) {
  const i = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-sm bg-primary/20 px-0.5 text-foreground">{text.slice(i, i + query.length)}</mark>
      {text.slice(i + query.length)}
    </>
  );
}

/** A filter box above the list. Matches are highlighted, the rest collapse away. */
const FaqSearchAccordion = React.forwardRef<HTMLDivElement, FaqSearchAccordionProps>(
  ({ items, value, defaultValue, onValueChange, placeholder = "Filter answers...", className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const [query, setQuery] = React.useState("");
    const ids = useIds();
    const t = useT();
    const q = query.trim();
    const visible = items.filter((f) => !q || f.question.toLowerCase().includes(q.toLowerCase()) || f.answer.toLowerCase().includes(q.toLowerCase()));
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <label className={cn("mb-3 flex min-h-11 items-center gap-2 rounded-xl border border-input bg-card px-3 text-muted-foreground focus-within:ring-2 focus-within:ring-ring")}>
          <KitIcon name="search" size={14} />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={placeholder} aria-label="Filter questions" className="min-h-9 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground" />
        </label>
        <div className="rounded-xl border border-border bg-card text-card-foreground">
          <AnimatePresence initial={false}>
            {visible.map((f) => {
              const open = d.isOpen(f.value);
              return (
                <motion.div key={f.value} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={t(SPRING_SOFT)} className="border-b border-border last:border-b-0">
                  <h3>
                    <button type="button" id={ids.h(f.value)} aria-expanded={open} aria-controls={ids.p(f.value)} onClick={() => d.toggle(f.value)} className={cn(headBase, "justify-between px-4")}>
                      <span><Mark text={f.question} query={q} /></span>
                      <motion.span animate={{ rotate: open ? 180 : 0 }} transition={t(SPRING_SNAP)} className="text-muted-foreground">
                        <KitIcon name="chevron" size={14} />
                      </motion.span>
                    </button>
                  </h3>
                  <Reveal open={open} id={ids.p(f.value)} labelledBy={ids.h(f.value)}>
                    <p className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground"><Mark text={f.answer} query={q} /></p>
                  </Reveal>
                </motion.div>
              );
            })}
          </AnimatePresence>
          {visible.length === 0 && <p className="px-4 py-6 text-center text-sm text-muted-foreground">No answers match &ldquo;{query}&rdquo;.</p>}
        </div>
      </div>
    );
  }
);
FaqSearchAccordion.displayName = "FaqSearchAccordion";

export { FaqSearchAccordion };
