"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus, selectionLens, useActiveRect } from "./glass-surface";

export interface GlassSearchResult { id: string; title: string; description?: string; meta?: string }

export interface GlassSearchResultsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: readonly GlassSearchResult[];
  /** Query shown in the header row. */
  query?: string;
  activeId?: string;
  defaultActiveId?: string;
  onActiveChange?: (id: string) => void;
  onSelect?: (id: string) => void;
  /** Accessible name for the list. Default "Search results". */
  label?: string;
}

/** Result list on a glass lens with a selection lens that slides to the active row. Arrow keys move, Enter selects. */
export function GlassSearchResults({ items, query, activeId, defaultActiveId, onActiveChange, onSelect, label = "Search results", className, ...props }: GlassSearchResultsProps) {
  const [active, setActive] = useControllable<string>(activeId, defaultActiveId ?? items[0]?.id ?? "", onActiveChange);
  const boxRef = React.useRef<HTMLDivElement>(null);
  const uid = React.useId();
  const ind = useActiveRect(boxRef, "[aria-selected='true']", active);
  const extra = React.useMemo(() => selectionLens(ind), [ind]);
  const idx = items.findIndex((r) => r.id === active);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const n = items.length;
      if (!n) return;
      setActive(items[(Math.max(idx, 0) + (e.key === "ArrowDown" ? 1 : n - 1)) % n].id);
    } else if (e.key === "Enter" && idx >= 0) {
      onSelect?.(items[idx].id);
    }
  };
  return (
    <GlassSurface radius={18} extraDraw={extra} className={cn("p-1.5", className)} {...props}>
      <div ref={boxRef}>
        {query !== undefined && <div className="px-3 py-2 text-sm text-white/70">{query}</div>}
        <div role="listbox" aria-label={label} tabIndex={0} aria-activedescendant={idx >= 0 ? uid + items[idx].id : undefined} onKeyDown={onKey} className={cn("rounded-xl", glassFocus)}>
          {items.map((r) => (
            <div
              key={r.id}
              id={uid + r.id}
              role="option"
              aria-selected={r.id === active}
              onMouseEnter={() => setActive(r.id)}
              onClick={() => { setActive(r.id); onSelect?.(r.id); }}
              className="min-h-11 cursor-pointer rounded-xl px-3 py-2"
            >
              <div className="text-sm font-semibold">{r.title}</div>
              {(r.description || r.meta) && <div className="text-xs text-white/60">{r.description}{r.description && r.meta ? " - " : ""}{r.meta && <code>{r.meta}</code>}</div>}
            </div>
          ))}
        </div>
      </div>
    </GlassSurface>
  );
}
