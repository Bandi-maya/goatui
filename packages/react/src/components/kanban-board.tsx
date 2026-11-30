"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KanbanCard {
  id: string;
  title: string;
  description?: string;
  tags?: readonly string[];
}

export interface KanbanColumn {
  id: string;
  title: string;
  cards: readonly KanbanCard[];
}

export interface KanbanMove {
  cardId: string;
  from: string;
  to: string;
  index: number;
}

export interface KanbanBoardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  columns: readonly KanbanColumn[];
  /** Called with the new columns after a move. The parent owns the data. */
  onColumnsChange?: (columns: KanbanColumn[], move: KanbanMove) => void;
  /** Custom card body. */
  renderCard?: (card: KanbanCard) => React.ReactNode;
  /** Per-column limit. A full column refuses drops. */
  wipLimits?: Readonly<Record<string, number>>;
}

function move(columns: readonly KanbanColumn[], cardId: string, to: string, index: number): { cols: KanbanColumn[]; move: KanbanMove } | null {
  const from = columns.find((c) => c.cards.some((k) => k.id === cardId));
  const dest = columns.find((c) => c.id === to);
  if (!from || !dest) return null;
  const card = from.cards.find((k) => k.id === cardId)!;
  const fromIdx = from.cards.findIndex((k) => k.id === cardId);
  const sameCol = from.id === dest.id;
  let at = Math.min(Math.max(index, 0), sameCol ? from.cards.length - 1 : dest.cards.length);
  if (sameCol && at === fromIdx) return null;
  const cols = columns.map((c) => {
    if (c.id === from.id && !sameCol) return { ...c, cards: c.cards.filter((k) => k.id !== cardId) };
    if (c.id === dest.id) {
      const base = sameCol ? c.cards.filter((k) => k.id !== cardId) : [...c.cards];
      base.splice(at, 0, card);
      return { ...c, cards: base };
    }
    return c;
  });
  return { cols, move: { cardId, from: from.id, to: dest.id, index: at } };
}

/**
 * A board of columns and cards. Move cards by dragging, or with the keyboard: focus a card, press Space to
 * pick it up, Arrow keys to move it (Up/Down within a column, Left/Right across columns), Space to drop, Escape to cancel.
 * Moves are announced to screen readers.
 */
const KanbanBoard = React.forwardRef<HTMLDivElement, KanbanBoardProps>(({ columns, onColumnsChange, renderCard, wipLimits, className, ...props }, ref) => {
  const [grabbed, setGrabbed] = React.useState<string | null>(null);
  const [dragging, setDragging] = React.useState<string | null>(null);
  const [over, setOver] = React.useState<string | null>(null);
  const [say, setSay] = React.useState("");
  const origin = React.useRef<readonly KanbanColumn[] | null>(null);
  const root = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => root.current as HTMLDivElement);
  const full = (colId: string, cardId?: string) => {
    const limit = wipLimits?.[colId];
    const col = columns.find((c) => c.id === colId);
    return limit !== undefined && !!col && col.cards.length >= limit && !col.cards.some((k) => k.id === cardId);
  };
  const apply = (cardId: string, to: string, index: number) => {
    if (full(to, cardId)) return false;
    const r = move(columns, cardId, to, index);
    if (!r) return false;
    onColumnsChange?.(r.cols, r.move);
    const title = r.cols.find((c) => c.id === to)?.title;
    setSay(`Moved to ${title}, position ${r.move.index + 1} of ${r.cols.find((c) => c.id === to)!.cards.length}`);
    return true;
  };
  const refocus = (id: string) => requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-card="${CSS.escape(id)}"]`)?.focus());
  const onKey = (e: React.KeyboardEvent, card: KanbanCard, col: KanbanColumn, i: number) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (grabbed === card.id) {
        setGrabbed(null);
        origin.current = null;
        setSay("Dropped");
      } else {
        setGrabbed(card.id);
        origin.current = columns;
        setSay(`Picked up ${card.title}. Use arrow keys to move, Space to drop, Escape to cancel.`);
      }
      return;
    }
    if (e.key === "Escape" && grabbed === card.id) {
      e.preventDefault();
      const o = origin.current;
      if (o) {
        const from = o.find((c) => c.cards.some((k) => k.id === card.id))!;
        apply(card.id, from.id, from.cards.findIndex((k) => k.id === card.id));
      }
      setGrabbed(null);
      setSay("Move cancelled");
      refocus(card.id);
      return;
    }
    if (grabbed !== card.id) return;
    const ci = columns.findIndex((c) => c.id === col.id);
    let ok = false;
    if (e.key === "ArrowUp") ok = apply(card.id, col.id, i - 1);
    else if (e.key === "ArrowDown") ok = apply(card.id, col.id, i + 1);
    else if (e.key === "ArrowLeft" && ci > 0) ok = apply(card.id, columns[ci - 1].id, Math.min(i, columns[ci - 1].cards.length));
    else if (e.key === "ArrowRight" && ci < columns.length - 1) ok = apply(card.id, columns[ci + 1].id, Math.min(i, columns[ci + 1].cards.length));
    else return;
    e.preventDefault();
    if (ok) refocus(card.id);
  };
  return (
    <div ref={root} className={cn("flex gap-4 overflow-x-auto pb-2", className)} {...props}>
      {columns.map((col) => {
        const limit = wipLimits?.[col.id];
        return (
          <section
            key={col.id}
            aria-label={`${col.title}, ${col.cards.length} cards`}
            data-column={col.id}
            onDragOver={(e) => {
              if (!dragging) return;
              e.preventDefault();
              setOver(col.id);
            }}
            onDragLeave={() => setOver((o) => (o === col.id ? null : o))}
            onDrop={(e) => {
              e.preventDefault();
              const id = e.dataTransfer?.getData("text/plain") || dragging;
              setOver(null);
              setDragging(null);
              if (id) apply(id, col.id, col.cards.length);
            }}
            className={cn("flex w-72 shrink-0 flex-col rounded-2xl border border-border bg-muted/40 p-3 transition-colors", over === col.id && "border-primary bg-primary/5")}
          >
            <h3 className="mb-3 flex items-center justify-between text-sm font-semibold">
              {col.title}
              <span className={cn("rounded-full bg-muted px-2 text-xs tabular-nums text-muted-foreground", limit !== undefined && col.cards.length >= limit && "bg-destructive/10 text-destructive")}>
                {col.cards.length}
                {limit !== undefined && ` / ${limit}`}
              </span>
            </h3>
            <ul className="flex min-h-12 flex-1 flex-col gap-2">
              {col.cards.map((card, i) => (
                <li key={card.id}>
                  <div
                    data-card={card.id}
                    role="button"
                    tabIndex={0}
                    draggable
                    aria-pressed={grabbed === card.id}
                    aria-roledescription="draggable card"
                    onDragStart={(e) => {
                      e.dataTransfer?.setData("text/plain", card.id);
                      setDragging(card.id);
                    }}
                    onDragEnd={() => (setDragging(null), setOver(null))}
                    onKeyDown={(e) => onKey(e, card, col, i)}
                    onBlur={() => grabbed === card.id && (setGrabbed(null), setSay("Dropped"))}
                    className={cn(
                      "cursor-grab rounded-xl border border-border bg-card p-3 text-sm text-card-foreground shadow-sm outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing",
                      grabbed === card.id && "ring-2 ring-primary shadow-lg",
                      dragging === card.id && "opacity-50"
                    )}
                  >
                    {renderCard ? (
                      renderCard(card)
                    ) : (
                      <>
                        <p className="font-medium">{card.title}</p>
                        {card.description && <p className="mt-1 text-xs text-muted-foreground">{card.description}</p>}
                        {card.tags && card.tags.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {card.tags.map((t) => (
                              <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">{t}</span>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <p role="status" aria-live="assertive" className="sr-only">{say}</p>
    </div>
  );
});
KanbanBoard.displayName = "KanbanBoard";

export { KanbanBoard };
