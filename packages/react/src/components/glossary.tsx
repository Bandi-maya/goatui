"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, useReducedMotion } from "framer-motion";

export interface GlossaryTerm {
  term: string;
  kind: string;
  meaning: string;
}

export interface GlossaryProps extends React.HTMLAttributes<HTMLDivElement> {
  terms?: GlossaryTerm[];
  title?: string;
  subtitle?: string;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_TERMS: GlossaryTerm[] = [
  { term: "Bleed", kind: "noun", meaning: "Print area that runs past the trim edge." },
  { term: "Kerning", kind: "noun", meaning: "Space adjusted between two letters." },
  { term: "Leading", kind: "noun", meaning: "Vertical space between lines of text." },
  { term: "Gutter", kind: "noun", meaning: "Inner margin where pages meet." },
  { term: "Widow", kind: "noun", meaning: "A lone line stranded at a column top." },
];

const Glossary = React.forwardRef<HTMLDivElement, GlossaryProps>(
  ({ className, terms = DEFAULT_TERMS, title = "Glossary", subtitle = "Print terms", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [q, setQ] = React.useState("");
    const [open, setOpen] = React.useState<string | null>(null);

    const shown = terms
      .filter((t) => t.term.toLowerCase().includes(q.trim().toLowerCase()))
      .sort((a, b) => a.term.localeCompare(b.term));

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="border-b-2 border-foreground pb-2">
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
        </div>

        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Find a term"
          aria-label="Find a term"
          className="mt-2 w-full border-b border-border bg-transparent pb-1.5 text-sm text-foreground outline-none transition-colors duration-150 placeholder:text-muted-foreground focus:border-foreground [&::-webkit-search-cancel-button]:appearance-none"
        />

        <ul className="divide-y divide-dashed divide-border">
          {shown.map((t) => {
            const on = open === t.term;
            return (
              <li key={t.term}>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(on ? null : t.term)}
                  className="flex w-full items-baseline justify-between gap-2 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className={cn("font-serif text-base transition-colors duration-150", on ? "text-primary" : "text-foreground")}>{t.term}</span>
                  <span className="shrink-0 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{t.kind}</span>
                </button>
                {on && (
                  <motion.p
                    initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                    className="mb-2.5 border-l border-border pl-3 font-serif text-xs italic text-muted-foreground"
                  >
                    {t.meaning}
                  </motion.p>
                )}
              </li>
            );
          })}
          {shown.length === 0 && <li className="py-3 font-serif text-sm italic text-muted-foreground">No match.</li>}
        </ul>
      </div>
    );
  }
);
Glossary.displayName = "Glossary";

export { Glossary };
export default Glossary;
