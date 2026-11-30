"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassKanbanCard { id: string; title: string; tag?: string; done?: boolean }

export interface GlassKanbanColumnProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  cards: readonly GlassKanbanCard[];
  /** Called when a card's done button is pressed. */
  onToggleDone?: (id: string, done: boolean) => void;
  /** Shows an add button when set. */
  onAddCard?: () => void;
  addLabel?: string;
}

/** Kanban column on a glass lens. Cards are translucent DOM, each with a done toggle. */
export function GlassKanbanColumn({ title, cards, onToggleDone, onAddCard, addLabel = "Add card", className, ...props }: GlassKanbanColumnProps) {
  return (
    <GlassSurface radius={20} as="section" className={cn("w-full max-w-xs p-3", className)} aria-label={title} {...props}>
      <header className="mb-2 flex items-center justify-between px-1">
        <strong className="text-sm">{title}</strong>
        <span aria-label={`${cards.length} cards`} className="rounded-full bg-white/15 px-2 text-xs">{cards.length}</span>
      </header>
      <div className="space-y-2">
        {cards.map((c) => (
          <article key={c.id} className="flex items-start gap-2 rounded-xl border border-white/15 bg-white/10 p-2.5 pl-3">
            <div className="min-w-0 flex-1">
              {c.tag && <span className="mb-1 inline-block rounded-full bg-white/15 px-2 text-[11px] text-white/80">{c.tag}</span>}
              <p className={cn("m-0 text-sm", c.done && "text-white/50 line-through")}>{c.title}</p>
            </div>
            <button
              type="button"
              aria-pressed={!!c.done}
              aria-label={(c.done ? "Mark not done: " : "Mark done: ") + c.title}
              onClick={() => onToggleDone?.(c.id, !c.done)}
              className={cn("grid min-h-11 min-w-11 place-items-center rounded-full", glassFocus)}
            >
              <span aria-hidden="true" className={cn("grid size-6 place-items-center rounded-full border border-white/40", c.done && "border-white bg-white text-black")}>
                {c.done && <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-3"><path d="M2.5 6.5 5 9l4.5-5" /></svg>}
              </span>
            </button>
          </article>
        ))}
      </div>
      {onAddCard && (
        <button type="button" onClick={onAddCard} className={cn("mt-2 min-h-11 w-full rounded-xl border border-dashed border-white/30 text-sm text-white/80", glassFocus)}>
          + {addLabel}
        </button>
      )}
    </GlassSurface>
  );
}
