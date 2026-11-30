"use client";

import * as React from "react";
import { Reorder } from "framer-motion";
import { cn } from "../lib/utils";
import { PlusIcon } from "../lib/nav-icons";
import { XIcon } from "../lib/icons";

export interface ReorderTab {
  id: string;
  label: string;
}

export interface DragReorderTabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  tabs: readonly ReorderTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Called with the new id order after a drag or an Alt + arrow key move. */
  onReorder?: (ids: string[]) => void;
  /** Shows a close button on each tab. */
  onClose?: (id: string) => void;
  /** Shows the add button. */
  onAdd?: () => void;
}

/** Tab strip you can reorder by dragging or with Alt + Left / Right. Optional close and add. */
const DragReorderTabs = React.forwardRef<HTMLDivElement, DragReorderTabsProps>(
  ({ tabs, value, defaultValue, onValueChange, onReorder, onClose, onAdd, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? tabs[0]?.id);
    const active = value ?? inner;
    const ids = tabs.map((t) => t.id);
    const btns = React.useRef(new Map<string, HTMLButtonElement>());

    const pick = (id: string) => {
      if (value === undefined) setInner(id);
      onValueChange?.(id);
    };
    const move = (id: string, d: number) => {
      const i = ids.indexOf(id);
      const j = i + d;
      if (i < 0 || j < 0 || j >= ids.length) return;
      const next = [...ids];
      [next[i], next[j]] = [next[j], next[i]];
      onReorder?.(next);
      requestAnimationFrame(() => btns.current.get(id)?.focus());
    };
    const onKey = (e: React.KeyboardEvent, id: string) => {
      if (e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        e.preventDefault();
        move(id, e.key === "ArrowLeft" ? -1 : 1);
        return;
      }
      const i = ids.indexOf(id);
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d && ids.length) {
        e.preventDefault();
        btns.current.get(ids[(i + d + ids.length) % ids.length])?.focus();
      }
    };

    return (
      <div ref={ref} className={cn("flex w-full items-center gap-1 overflow-x-auto border-b border-border", className)} {...props}>
        <Reorder.Group
          axis="x"
          role="tablist"
          aria-label="Tabs"
          values={ids}
          onReorder={(next: string[]) => onReorder?.(next)}
          className="flex shrink-0 items-center gap-1"
        >
          {tabs.map((t) => {
            const on = t.id === active;
            return (
              <Reorder.Item
                key={t.id}
                value={t.id}
                whileDrag={{ scale: 1.03, zIndex: 10 }}
                transition={{ duration: 0.15, ease: [0.32, 0.72, 0, 1] }}
                className={cn("relative flex h-10 shrink-0 cursor-grab touch-pan-y items-center rounded-t-md active:cursor-grabbing", on ? "bg-card" : "")}
              >
                <button
                  ref={(el) => {
                    if (el) btns.current.set(t.id, el);
                    else btns.current.delete(t.id);
                  }}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => pick(t.id)}
                  onKeyDown={(e) => onKey(e, t.id)}
                  className={cn("h-10 rounded-t-md pl-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", onClose ? "pr-1" : "pr-3", on ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
                >
                  {t.label}
                </button>
                {onClose && (
                  <button type="button" aria-label={`Close ${t.label}`} onClick={() => onClose(t.id)} className="mr-1 inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <XIcon className="h-3.5 w-3.5" />
                  </button>
                )}
                {on && <span aria-hidden className="absolute inset-x-1 -bottom-px h-0.5 rounded-full bg-primary" />}
              </Reorder.Item>
            );
          })}
        </Reorder.Group>
        {onAdd && (
          <button type="button" aria-label="Add tab" onClick={onAdd} className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <PlusIcon className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  }
);
DragReorderTabs.displayName = "DragReorderTabs";

export { DragReorderTabs };
