"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clampItem, collides, snapToGrid, type GridItem } from "../lib/sortable-core";

export type { GridItem };

export interface SnapGridEditorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: GridItem[];
  onChange: (items: GridItem[]) => void;
  /** Columns and rows of the grid, in cells. */
  cols: number;
  rows: number;
  /** Cell size in px. Default 64. */
  cellSize?: number;
  /** Let items overlap. Default false: a move that would overlap is refused. */
  allowOverlap?: boolean;
  /** Accessible name of the editor. Required. */
  label: string;
}

/** Layout editor on a grid. Drag an item and it snaps to cells; arrow keys move it one cell, Shift plus arrows resize it. Moves stay inside the grid and, by default, refuse overlaps. A live region reports the new place. */
export function SnapGridEditor({ items, onChange, cols, rows, cellSize = 64, allowOverlap = false, label, className, style, ...props }: SnapGridEditorProps) {
  const [say, setSay] = React.useState("");
  const itemsRef = React.useRef(items); itemsRef.current = items;
  const drag = React.useRef<{ id: string; sx: number; sy: number; ox: number; oy: number } | null>(null);

  const place = (id: string, patch: Partial<GridItem>): boolean => {
    const cur = itemsRef.current;
    const it = cur.find((x) => x.id === id);
    if (!it) return false;
    const next = clampItem({ ...it, ...patch }, cols, rows);
    if (next.x === it.x && next.y === it.y && next.w === it.w && next.h === it.h) return false;
    if (!allowOverlap && cur.some((o) => collides(next, o))) return false;
    onChange(cur.map((x) => (x.id === id ? next : x)));
    setSay(`${it.label ?? it.id}: column ${next.x + 1}, row ${next.y + 1}, ${next.w} by ${next.h}`);
    return true;
  };

  const onKey = (e: React.KeyboardEvent, it: GridItem) => {
    const dx = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
    const dy = e.key === "ArrowUp" ? -1 : e.key === "ArrowDown" ? 1 : 0;
    if (!dx && !dy) return;
    e.preventDefault();
    if (e.shiftKey) place(it.id, { w: Math.min(it.w + dx, cols - it.x), h: Math.min(it.h + dy, rows - it.y) });
    else place(it.id, { x: it.x + dx, y: it.y + dy });
  };

  return (
    <div>
      <div
        role="group"
        aria-label={label}
        className={cn("relative rounded-lg border border-border bg-muted/40", className)}
        style={{ width: cols * cellSize, height: rows * cellSize, backgroundSize: `${cellSize}px ${cellSize}px`, backgroundImage: "linear-gradient(to right, var(--border, rgba(128,128,128,.25)) 1px, transparent 1px), linear-gradient(to bottom, var(--border, rgba(128,128,128,.25)) 1px, transparent 1px)", ...style }}
        {...props}
      >
        {items.map((it) => (
          <div
            key={it.id}
            role="button"
            tabIndex={0}
            aria-label={`${it.label ?? it.id}, column ${it.x + 1}, row ${it.y + 1}, ${it.w} by ${it.h}. Arrow keys move, Shift and arrow keys resize.`}
            data-grid-id={it.id}
            onKeyDown={(e) => onKey(e, it)}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); drag.current = { id: it.id, sx: e.clientX, sy: e.clientY, ox: it.x, oy: it.y }; }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (!d || d.id !== it.id) return;
              place(it.id, { x: d.ox + snapToGrid(e.clientX - d.sx, cellSize), y: d.oy + snapToGrid(e.clientY - d.sy, cellSize) });
            }}
            onPointerUp={() => { drag.current = null; }}
            onPointerCancel={() => { drag.current = null; }}
            className="absolute flex cursor-grab touch-none select-none items-center justify-center overflow-hidden rounded-md border border-primary bg-card text-xs font-medium shadow-sm outline-none transition-[left,top,width,height] duration-150 focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing motion-reduce:transition-none"
            style={{ left: it.x * cellSize + 2, top: it.y * cellSize + 2, width: it.w * cellSize - 4, height: it.h * cellSize - 4 }}
          >
            {it.label ?? it.id}
          </div>
        ))}
      </div>
      <p role="status" aria-live="polite" className="sr-only">{say}</p>
    </div>
  );
}
