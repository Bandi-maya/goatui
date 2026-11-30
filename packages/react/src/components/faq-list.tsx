"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";

export interface FaqEntry {
  id: string;
  question: string;
  answer: React.ReactNode;
  /** Plain-text version of the answer used by search when `answer` is not a string. */
  searchText?: string;
}

export interface FaqListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  items: readonly FaqEntry[];
  /** Allow several answers open at once. */
  multiple?: boolean;
  defaultOpen?: readonly string[];
  /** Show a search box that filters questions and answers. */
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
}

/** Question and answer list on the Accordion. Optional live search with an empty state. */
const FaqList = React.forwardRef<HTMLDivElement, FaqListProps>(
  ({ items, multiple = false, defaultOpen, searchable = false, searchPlaceholder = "Search questions", emptyText = "No questions match your search.", className, ...props }, ref) => {
    const [q, setQ] = React.useState("");
    const shown = React.useMemo(() => {
      const needle = q.trim().toLowerCase();
      if (!needle) return items;
      return items.filter((i) => `${i.question} ${i.searchText ?? (typeof i.answer === "string" ? i.answer : "")}`.toLowerCase().includes(needle));
    }, [items, q]);
    const acc = multiple
      ? ({ type: "multiple", defaultValue: defaultOpen ? [...defaultOpen] : [] } as const)
      : ({ type: "single", collapsible: true, defaultValue: defaultOpen?.[0] } as const);
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        {searchable && (
          <input
            type="search"
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="mb-3 h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
        )}
        {shown.length === 0 ? (
          <p role="status" className="py-6 text-center text-xs text-muted-foreground">{emptyText}</p>
        ) : (
          <Accordion key={multiple ? "m" : "s"} {...acc}>
            {shown.map((i) => (
              <AccordionItem key={i.id} value={i.id}>
                <AccordionTrigger>{i.question}</AccordionTrigger>
                <AccordionContent>{i.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>
    );
  }
);
FaqList.displayName = "FaqList";

export { FaqList };
