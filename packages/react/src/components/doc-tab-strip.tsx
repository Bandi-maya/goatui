"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface DocTab {
  id: string;
  label: string;
  /** Dot shown when there are unsaved changes. */
  dirty?: boolean;
}

export interface DocTabStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  tabs: DocTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  onClose?: (id: string) => void;
  /** Called with the new order of ids after a move. Makes tabs reorderable. */
  onReorder?: (ids: string[]) => void;
  closeLabel?: (tab: DocTab) => string;
}

/** Editor-style tab strip. Each tab has a close button. Reorder with drag and drop, or Alt+Arrow keys on a focused tab. Middle-click closes. */
const DocTabStrip = React.forwardRef<HTMLDivElement, DocTabStripProps>(
  ({ tabs, value, defaultValue, onValueChange, onClose, onReorder, closeLabel = (t) => `Close ${t.label}`, className, ...props }, ref) => {
    const [cur, setCur] = React.useState(defaultValue ?? tabs[0]?.id);
    const active = value ?? cur;
    const drag = React.useRef<string | null>(null);
    const refs = React.useRef<Record<string, HTMLButtonElement | null>>({});
    const select = (id: string) => { setCur(id); onValueChange?.(id); };
    const move = (from: number, to: number) => {
      if (!onReorder || to < 0 || to >= tabs.length || from === to) return;
      const ids = tabs.map((t) => t.id);
      const [x] = ids.splice(from, 1);
      ids.splice(to, 0, x);
      onReorder(ids);
    };
    return (
      <div ref={ref} role="tablist" aria-label="Open documents" className={cn("flex overflow-x-auto border-b border-border bg-muted", className)} {...props}>
        {tabs.map((t, i) => (
          <div
            key={t.id}
            draggable={!!onReorder}
            onDragStart={() => { drag.current = t.id; }}
            onDragOver={(e) => { if (drag.current) e.preventDefault(); }}
            onDrop={() => { const from = tabs.findIndex((x) => x.id === drag.current); drag.current = null; move(from, i); }}
            onAuxClick={(e) => { if (e.button === 1) onClose?.(t.id); }}
            data-active={t.id === active}
            className={cn("group flex shrink-0 items-center border-r border-border text-sm", t.id === active ? "bg-card text-foreground" : "text-muted-foreground")}
          >
            <button
              ref={(el) => { refs.current[t.id] = el; }}
              role="tab"
              type="button"
              aria-selected={t.id === active}
              tabIndex={t.id === active ? 0 : -1}
              onClick={() => select(t.id)}
              onKeyDown={(e) => {
                if (e.altKey && e.key === "ArrowRight") { e.preventDefault(); move(i, i + 1); return; }
                if (e.altKey && e.key === "ArrowLeft") { e.preventDefault(); move(i, i - 1); return; }
                const n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
                if (n !== null && tabs[n]) { e.preventDefault(); select(tabs[n].id); refs.current[tabs[n].id]?.focus(); }
              }}
              className="max-w-40 truncate py-2 pl-3 pr-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            >
              {t.label}{t.dirty ? <span aria-label="unsaved" className="ml-1.5 inline-block size-1.5 rounded-full bg-primary align-middle" /> : null}
            </button>
            {onClose ? <button type="button" aria-label={closeLabel(t)} onClick={() => onClose(t.id)} className="mr-1 rounded px-1.5 leading-none opacity-60 hover:bg-background hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">×</button> : null}
          </div>
        ))}
      </div>
    );
  }
);
DocTabStrip.displayName = "DocTabStrip";
export { DocTabStrip };
