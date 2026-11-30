"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { ArrowLeftIcon, ArrowRightIcon, TAP } from "../lib/date-shared";

export interface KanbanPageCard {
  id: string | number;
  title: string;
  tag?: string;
}
export interface KanbanPageColumn {
  id: string;
  title: string;
  accent?: "primary" | "warning" | "success";
  cards: KanbanPageCard[];
}

export interface KanbanPageProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: KanbanPageColumn[];
  title?: string;
  onMove?: (cardId: KanbanPageCard["id"], from: string, to: string) => void;
}

const CARD_SPRING = { type: "spring", stiffness: 420, damping: 34, mass: 0.7 } as const;
const ACCENT: Record<string, string> = {
  primary: "bg-primary",
  warning: "bg-warning",
  success: "bg-success",
};

function defaultColumns(): KanbanPageColumn[] {
  return [
    { id: "todo", title: "To do", accent: "warning", cards: [
      { id: 1, title: "Harvest timeline refs", tag: "research" },
      { id: 2, title: "Kanban drag polish", tag: "motion" },
    ]},
    { id: "doing", title: "Doing", accent: "primary", cards: [{ id: 3, title: "Spacing audit at 360", tag: "qa" }] },
    { id: "done", title: "Done", accent: "success", cards: [
      { id: 4, title: "Lists batch", tag: "ship" },
      { id: 5, title: "Calendar fixes", tag: "qa" },
    ]},
  ];
}

/** Migration of gallery KanbanBoard (app/components/ui/kanban-board). Palette accents converted to tokens; renamed to avoid the existing KanbanPipelineTable naming family. */
export const KanbanPage = React.forwardRef<HTMLDivElement, KanbanPageProps>(function KanbanPage(
  { className, columns, title = "Sprint board", onMove, ...props }, ref
) {
  const reduceMotion = useReducedMotion();
  const [internal, setInternal] = React.useState<KanbanPageColumn[]>(columns ?? defaultColumns());
  const cols = columns ?? internal;

  const move = (cardId: KanbanPageCard["id"], from: string, dir: 1 | -1) => {
    const fromIdx = cols.findIndex((c) => c.id === from);
    const toIdx = fromIdx + dir;
    if (fromIdx < 0 || toIdx < 0 || toIdx >= cols.length) return;
    const next = cols.map((c) => ({ ...c, cards: [...c.cards] }));
    const cardIdx = next[fromIdx].cards.findIndex((k) => k.id === cardId);
    if (cardIdx < 0) return;
    const [card] = next[fromIdx].cards.splice(cardIdx, 1);
    next[toIdx].cards.push(card);
    if (!columns) setInternal(next);
    onMove?.(cardId, from, next[toIdx].id);
  };

  return (
    <div ref={ref} className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4", "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]", className)} {...props}>
      <div className="mb-3 flex items-end justify-between gap-3 border-b-2 border-foreground pb-2">
        <h3 className="font-serif text-xl leading-none tracking-tight text-foreground sm:text-2xl">{title}</h3>
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {cols.reduce((n, c) => n + c.cards.length, 0)} cards
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {cols.map((col, colIdx) => (
          <section key={col.id} aria-label={col.title} className="rounded-lg border border-border bg-muted/30 p-2">
            <header className="mb-2 flex items-center gap-2 px-1">
              <span className={cn("size-2 rounded-full", ACCENT[col.accent ?? "primary"])} aria-hidden />
              <h4 className="text-xs font-bold uppercase tracking-wide text-foreground">{col.title}</h4>
              <span className="ml-auto text-[10px] tabular-nums text-muted-foreground">{col.cards.length}</span>
            </header>
            <div className="space-y-2">
              {col.cards.map((card) => (
                <motion.article
                  key={card.id}
                  layout={!reduceMotion || undefined}
                  transition={reduceMotion ? { duration: 0 } : CARD_SPRING}
                  className="rounded-md border border-border bg-card p-2.5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="min-w-0 text-sm font-medium text-foreground break-words">{card.title}</p>
                    <div className="flex shrink-0">
                      <button type="button" aria-label={`Move ${card.title} left`} disabled={colIdx === 0} onClick={() => move(card.id, col.id, -1)} className={cn("rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30", FOCUS_RING)}>
                        <ArrowLeftIcon />
                      </button>
                      <button type="button" aria-label={`Move ${card.title} right`} disabled={colIdx === cols.length - 1} onClick={() => move(card.id, col.id, 1)} className={cn("rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30", FOCUS_RING)}>
                        <ArrowRightIcon />
                      </button>
                    </div>
                  </div>
                  {card.tag && (
                    <span className="mt-1.5 inline-block rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">{card.tag}</span>
                  )}
                </motion.article>
              ))}
              {col.cards.length === 0 && <p className="px-1 py-3 text-center text-xs text-muted-foreground">No cards</p>}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
});
