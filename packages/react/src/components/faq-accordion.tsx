"use client";

import * as React from "react";
import { IconPlus } from "../lib/sections";
import { cn } from "../lib/utils";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqAccordionProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  title?: string;
  items?: FaqItem[];
  /** Controlled open index, or null when all are closed. */
  openIndex?: number | null;
  defaultOpenIndex?: number | null;
  onOpenIndexChange?: (index: number | null) => void;
}

/** Single-open FAQ accordion with smooth height animation. */
const FaqAccordion = React.forwardRef<HTMLElement, FaqAccordionProps>(
  ({ className, "aria-label": ariaLabel, title, items = [], openIndex, defaultOpenIndex = null, onOpenIndexChange, ...props }, ref) => {
    const [inner, setInner] = React.useState<number | null>(defaultOpenIndex);
    const open = openIndex !== undefined ? openIndex : inner;
    const uid = React.useId();
    const toggle = (i: number) => {
      const next = open === i ? null : i;
      if (openIndex === undefined) setInner(next);
      onOpenIndexChange?.(next);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
          {title && <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl lg:text-3xl">{title}</h2>}
          <div className="mt-4 divide-y divide-border border-y border-border sm:mt-6">
            {items.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.question}>
                  <h3>
                    <button
                      type="button"
                      id={`${uid}-b${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`${uid}-p${i}`}
                      onClick={() => toggle(i)}
                      className="flex min-h-12 w-full items-center justify-between gap-4 py-3.5 text-left text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-base"
                    >
                      <span className="min-w-0 text-pretty">{f.question}</span>
                      <IconPlus
                        size={18}
                        className="shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none"
                        style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                      />
                    </button>
                  </h3>
                  <div
                    id={`${uid}-p${i}`}
                    role="region"
                    aria-labelledby={`${uid}-b${i}`}
                    className="grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", opacity: isOpen ? 1 : 0 }}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-4 pr-8 text-sm leading-relaxed text-muted-foreground sm:text-base">{f.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
);
FaqAccordion.displayName = "FaqAccordion";

export { FaqAccordion };
