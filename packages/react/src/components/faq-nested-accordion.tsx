"use client";

import * as React from "react";
import { IconChevronRight } from "../lib/sections";
import { cn } from "../lib/utils";
import type { FaqItem } from "./faq-accordion";

export interface FaqNestedGroup {
  group: string;
  items: FaqItem[];
}

export interface FaqNestedAccordionProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  "aria-label": string;
  groups?: FaqNestedGroup[];
  /** Controlled open group index, or null. */
  openGroup?: number | null;
  defaultOpenGroup?: number | null;
  onOpenGroupChange?: (index: number | null) => void;
  /** Controlled open question index within the open group, or null. */
  openQuestion?: number | null;
  defaultOpenQuestion?: number | null;
  onOpenQuestionChange?: (index: number | null) => void;
}

/** Two-level FAQ: topic groups expand to reveal questions, which expand to answers. */
const FaqNestedAccordion = React.forwardRef<HTMLElement, FaqNestedAccordionProps>(
  (
    {
      className,
      "aria-label": ariaLabel,
      groups = [],
      openGroup,
      defaultOpenGroup = 0,
      onOpenGroupChange,
      openQuestion,
      defaultOpenQuestion = null,
      onOpenQuestionChange,
      ...props
    },
    ref
  ) => {
    const [innerG, setInnerG] = React.useState<number | null>(defaultOpenGroup);
    const [innerQ, setInnerQ] = React.useState<number | null>(defaultOpenQuestion);
    const g = openGroup !== undefined ? openGroup : innerG;
    const q = openQuestion !== undefined ? openQuestion : innerQ;
    const toggleGroup = (i: number) => {
      const next = g === i ? null : i;
      if (openGroup === undefined) setInnerG(next);
      onOpenGroupChange?.(next);
      if (openQuestion === undefined) setInnerQ(null);
      onOpenQuestionChange?.(null);
    };
    const toggleQuestion = (i: number) => {
      const next = q === i ? null : i;
      if (openQuestion === undefined) setInnerQ(next);
      onOpenQuestionChange?.(next);
    };
    const chev = (o: boolean) =>
      cn("shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none", o && "rotate-90");
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
          <ul className="space-y-2">
            {groups.map((x, gi) => {
              const gOpen = g === gi;
              return (
                <li key={x.group} className="rounded-xl border border-border bg-card">
                  <button
                    type="button"
                    aria-expanded={gOpen}
                    onClick={() => toggleGroup(gi)}
                    className="flex min-h-11 w-full items-center justify-between gap-2 p-3 text-left text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>{x.group}</span>
                    <IconChevronRight size={16} className={chev(gOpen)} />
                  </button>
                  {gOpen && (
                    <ul className="space-y-1 px-2 pb-2">
                      {x.items.map((f, qi) => {
                        const qOpen = q === qi;
                        return (
                          <li key={f.question} className="rounded-lg bg-muted">
                            <button
                              type="button"
                              aria-expanded={qOpen}
                              onClick={() => toggleQuestion(qi)}
                              className="flex min-h-11 w-full items-start justify-between gap-2 px-3 py-2 text-left text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <span className="min-w-0 break-words">{f.question}</span>
                              <IconChevronRight size={14} className={cn("mt-0.5", chev(qOpen))} />
                            </button>
                            {qOpen && <p className="px-3 pb-2 text-xs leading-relaxed text-muted-foreground break-words">{f.answer}</p>}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    );
  }
);
FaqNestedAccordion.displayName = "FaqNestedAccordion";

export { FaqNestedAccordion };
