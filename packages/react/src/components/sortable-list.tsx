"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { moveGroupNear, nearestIndex, reorder, shiftGroup } from "../lib/sortable-core";
import { DragHandle } from "./drag-handle";
import { ReorderButtons } from "./reorder-buttons";

export interface SortableItem { id: string; label: string; content?: React.ReactNode }

export interface SortableListProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onChange"> {
  items: SortableItem[];
  onReorder: (items: SortableItem[]) => void;
  /** Accessible name of the list. Required. */
  label: string;
  /** Show Move up and Move down buttons on each row. Default true. */
  showMoveButtons?: boolean;
  /** Show a checkbox per row. Dragging or key-moving a selected row moves every selected row together. */
  selectable?: boolean;
  selected?: string[];
  onSelectedChange?: (ids: string[]) => void;
  /** "list" stacks rows, "grid" lays them out in columns and uses 2D keys. */
  layout?: "list" | "grid";
  /** Columns for layout="grid". Default 3. */
  columns?: number;
}

/** Reorder by dragging the handle, with the keyboard (focus the handle, Space to lift, arrows to move, Space to drop, Escape to cancel), or with the move buttons. Reordering is live while dragging. A live region says what happened. */
export function SortableList({ items, onReorder, label, showMoveButtons = true, selectable = false, selected: selectedProp, onSelectedChange, layout = "list", columns = 3, className, ...props }: SortableListProps) {
  const [innerSel, setInnerSel] = React.useState<string[]>([]);
  const selected = selectedProp ?? innerSel;
  const setSelected = (ids: string[]) => { if (selectedProp === undefined) setInnerSel(ids); onSelectedChange?.(ids); };
  const [lifted, setLifted] = React.useState<string | null>(null);
  const [dragging, setDragging] = React.useState<string | null>(null);
  const [say, setSay] = React.useState("");
  const snapshot = React.useRef<SortableItem[] | null>(null);
  const list = React.useRef<HTMLUListElement>(null);
  const itemsRef = React.useRef(items); itemsRef.current = items;
  const handleRefs = React.useRef(new Map<string, HTMLButtonElement>());
  const getId = (i: SortableItem) => i.id;
  const grid = layout === "grid";

  const groupFor = (id: string) => (selectable && selected.includes(id) ? selected : [id]);
  const announce = (list: SortableItem[], id: string, verb: string) => {
    const i = list.findIndex((x) => x.id === id);
    const g = groupFor(id);
    const what = g.length > 1 ? `${g.length} items` : list[i]?.label;
    setSay(`${what} ${verb} position ${i + 1} of ${list.length}`);
  };
  const keepFocus = (id: string) => requestAnimationFrame?.(() => handleRefs.current.get(id)?.focus());

  const step = (id: string, d: number) => {
    const cur = itemsRef.current;
    const group = groupFor(id);
    let next: SortableItem[];
    if (group.length > 1 && (d === -1 || d === 1)) next = shiftGroup(cur, group, d, getId);
    else if (group.length > 1) {
      // grid row moves with a group: repeat single steps
      next = cur;
      for (let k = 0; k < Math.abs(d); k++) next = shiftGroup(next, group, d < 0 ? -1 : 1, getId);
    } else {
      const from = cur.findIndex((x) => x.id === id);
      next = reorder(cur, from, from + d);
    }
    if (next.some((x, i) => x !== cur[i])) { onReorder(next); announce(next, id, "moved to"); keepFocus(id); }
  };

  const onHandleKey = (e: React.KeyboardEvent, id: string) => {
    const k = e.key;
    if (k === " " || k === "Enter") {
      e.preventDefault();
      if (lifted === id) { setLifted(null); snapshot.current = null; announce(itemsRef.current, id, "dropped at"); }
      else { snapshot.current = itemsRef.current; setLifted(id); announce(itemsRef.current, id, "picked up, now at"); }
      return;
    }
    if (lifted !== id) return;
    if (k === "Escape") {
      e.preventDefault();
      if (snapshot.current) { onReorder(snapshot.current); setSay(`Move cancelled. ${itemsRef.current.find((x) => x.id === id)?.label ?? ""} back in its place`); keepFocus(id); }
      snapshot.current = null; setLifted(null);
      return;
    }
    const d = grid ? (k === "ArrowLeft" ? -1 : k === "ArrowRight" ? 1 : k === "ArrowUp" ? -columns : k === "ArrowDown" ? columns : 0) : (k === "ArrowUp" ? -1 : k === "ArrowDown" ? 1 : 0);
    if (d) { e.preventDefault(); step(id, d); }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>, id: string) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    snapshot.current = itemsRef.current;
    setDragging(id);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>, id: string) => {
    if (dragging !== id) return;
    const els = Array.from(list.current?.querySelectorAll<HTMLElement>(":scope > [data-sortable-id]") ?? []);
    const boxes = els.map((el) => el.getBoundingClientRect());
    const at = nearestIndex(boxes, e.clientX, e.clientY, grid ? "both" : "y");
    if (at < 0) return;
    const cur = itemsRef.current;
    const targetId = els[at].dataset.sortableId!;
    const group = groupFor(id);
    if (group.includes(targetId)) return;
    const from = cur.findIndex((x) => x.id === id);
    const to = cur.findIndex((x) => x.id === targetId);
    const next = moveGroupNear(cur, group, targetId, to > from, getId);
    if (next.some((x, i) => x !== cur[i])) onReorder(next);
  };
  const endDrag = (id: string, cancel = false) => {
    if (dragging !== id) return;
    if (cancel && snapshot.current) onReorder(snapshot.current);
    else announce(itemsRef.current, id, "dropped at");
    snapshot.current = null;
    setDragging(null);
  };

  return (
    <div>
      <ul ref={list} aria-label={label} className={cn(grid ? "grid gap-2" : "space-y-2", className)} style={grid ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` } : undefined} {...props}>
        {items.map((it, i) => {
          const isLifted = lifted === it.id || dragging === it.id;
          const isSel = selectable && selected.includes(it.id);
          return (
            <li
              key={it.id}
              data-sortable-id={it.id}
              data-dragging={isLifted || undefined}
              className={cn("flex items-center gap-1 rounded-lg border bg-card px-1 text-card-foreground transition-shadow motion-reduce:transition-none", isLifted ? "border-primary shadow-lg" : "border-border", isSel && "bg-muted")}
            >
              <DragHandle
                ref={(n) => { if (n) handleRefs.current.set(it.id, n); else handleRefs.current.delete(it.id); }}
                itemLabel={it.label}
                aria-pressed={lifted === it.id}
                onKeyDown={(e) => onHandleKey(e, it.id)}
                onBlur={() => { if (lifted === it.id) { setLifted(null); snapshot.current = null; } }}
                onPointerDown={(e) => onPointerDown(e, it.id)}
                onPointerMove={(e) => onPointerMove(e, it.id)}
                onPointerUp={() => endDrag(it.id)}
                onPointerCancel={() => endDrag(it.id, true)}
              />
              {selectable && (
                <label className="inline-flex size-11 items-center justify-center">
                  <input type="checkbox" className="size-5" checked={isSel} aria-label={`Select ${it.label}`} onChange={(e) => setSelected(e.target.checked ? [...selected, it.id] : selected.filter((x) => x !== it.id))} />
                </label>
              )}
              <div className="min-w-0 flex-1 py-2 text-sm">{it.content ?? it.label}</div>
              {showMoveButtons && (
                <ReorderButtons itemLabel={it.label} onMoveUp={() => step(it.id, -1)} onMoveDown={() => step(it.id, 1)} canMoveUp={i > 0} canMoveDown={i < items.length - 1} />
              )}
            </li>
          );
        })}
      </ul>
      <p role="status" aria-live="assertive" className="sr-only">{say}</p>
    </div>
  );
}
