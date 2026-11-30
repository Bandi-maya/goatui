"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { TpChevronLeft, TpChevronRight } from "./timeline-shared";

export interface TimelineKanbanCard {
  id: string | number;
  title: string;
  tag?: string;
}

export interface TimelineKanbanColumn {
  id: string;
  title: string;
  accent?: "blue" | "amber" | "emerald";
  cards: TimelineKanbanCard[];
}

export interface TimelineTimelineKanbanBoardProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: TimelineKanbanColumn[];
  title?: string;
  onMove?: (cardId: TimelineKanbanCard["id"], from: string, to: string) => void;
}

// Kowalski motion rules: layout spring, high damping, no bounce.
const CARD_SPRING = { type: "spring", stiffness: 420, damping: 34, mass: 0.7 } as const;
const TAP = { scale: 0.97 };

const ACCENT: Record<string, string> = {
  blue: "bg-primary",
  amber: "bg-amber-500",
  emerald: "bg-emerald-500",
};

function defaultColumns(): TimelineKanbanColumn[] {
  return [
    {
      id: "todo",
      title: "To do",
      accent: "amber",
      cards: [
        { id: 1, title: "Harvest timeline refs", tag: "research" },
        { id: 2, title: "Kanban drag polish", tag: "motion" },
      ],
    },
    {
      id: "doing",
      title: "Doing",
      accent: "blue",
      cards: [{ id: 3, title: "Spacing audit at 360", tag: "qa" }],
    },
    {
      id: "done",
      title: "Done",
      accent: "emerald",
      cards: [
        { id: 4, title: "Lists batch", tag: "ship" },
        { id: 5, title: "Calendar fixes", tag: "qa" },
      ],
    },
  ];
}

const TimelineKanbanBoard = React.forwardRef<HTMLDivElement, TimelineTimelineKanbanBoardProps>(
  ({ className, columns, title = "Sprint board", onMove, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [internal, setInternal] = React.useState<TimelineKanbanColumn[]>(columns ?? defaultColumns());
    const cols = columns ?? internal;

    const move = (cardId: TimelineKanbanCard["id"], from: string, dir: 1 | -1) => {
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
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="mb-2.5 sm:mb-3 text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
        <div className="overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex min-w-max gap-2.5 sm:gap-3">
            {cols.map((col, colIdx) => (
              <section
                key={col.id}
                className="w-[132px] sm:w-[180px] shrink-0 rounded-md bg-muted/40 p-2"
              >
                <header className="mb-2 flex items-center justify-between gap-1.5 px-0.5">
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", ACCENT[col.accent ?? "blue"])} />
                    <span className="truncate text-[11px] sm:text-xs font-bold text-foreground">{col.title}</span>
                  </span>
                  <span className="shrink-0 rounded-full bg-card px-1.5 py-px text-[9px] sm:text-[10px] font-bold text-muted-foreground tabular-nums">
                    {col.cards.length}
                  </span>
                </header>
                <ul className="space-y-1.5">
                  {col.cards.map((card) => (
                    <motion.li
                      key={card.id}
                      layout={!reduceMotion}
                      transition={CARD_SPRING}
                      className="rounded-md border border-border bg-card p-2 shadow-[0_1px_2px_rgba(16,24,40,0.05)]"
                    >
                      <p className="text-[11px] sm:text-xs font-semibold leading-snug text-foreground">
                        {card.title}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between gap-1">
                        {card.tag ? (
                          <span className="rounded bg-muted px-1 py-px text-[9px] sm:text-[10px] font-medium text-muted-foreground">
                            {card.tag}
                          </span>
                        ) : (
                          <span />
                        )}
                        <span className="flex items-center">
                          {colIdx > 0 && (
                            <motion.button
                              type="button"
                              whileTap={reduceMotion ? undefined : TAP}
                              onClick={() => move(card.id, col.id, -1)}
                              aria-label={`Move ${card.title} to ${cols[colIdx - 1].title}`}
                              className="flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground/70 outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <TpChevronLeft size={11} />
                            </motion.button>
                          )}
                          {colIdx < cols.length - 1 && (
                            <motion.button
                              type="button"
                              whileTap={reduceMotion ? undefined : TAP}
                              onClick={() => move(card.id, col.id, 1)}
                              aria-label={`Move ${card.title} to ${cols[colIdx + 1].title}`}
                              className="flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground/70 outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <TpChevronRight size={11} />
                            </motion.button>
                          )}
                        </span>
                      </div>
                    </motion.li>
                  ))}
                  {col.cards.length === 0 && (
                    <li className="rounded-md border border-dashed border-border px-2 py-3 text-center text-[10px] sm:text-[11px] text-muted-foreground">
                      No cards
                    </li>
                  )}
                </ul>
              </section>
            ))}
          </div>
        </div>
        <p className="mt-2 text-[10px] sm:text-[11px] text-muted-foreground">
          Move cards with the arrows; scroll sideways on small screens.
        </p>
      </div>
    );
  }
);
TimelineKanbanBoard.displayName = "TimelineKanbanBoard";

export default TimelineKanbanBoard;
export { TimelineKanbanBoard };
