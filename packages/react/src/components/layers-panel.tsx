"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Layer {
  id: string;
  name: string;
  visible?: boolean;
  locked?: boolean;
}

export interface LayersPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Top layer first. */
  layers: readonly Layer[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  onToggleVisible?: (id: string, visible: boolean) => void;
  onToggleLocked?: (id: string, locked: boolean) => void;
  /** Move one step toward the top (up) or the bottom (down). */
  onMove?: (id: string, direction: "up" | "down") => void;
  emptyText?: string;
}

/** Layer stack: select, hide, lock and reorder. The top of the list is the top layer. */
const LayersPanel = React.forwardRef<HTMLDivElement, LayersPanelProps>(({ layers, selectedId, onSelect, onToggleVisible, onToggleLocked, onMove, emptyText = "No layers yet.", className, ...props }, ref) => {
  const small = "size-8 cursor-pointer rounded-md text-xs text-muted-foreground hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("rounded-2xl border border-border bg-card p-2 text-card-foreground", className)} {...props}>
      <h3 className="px-2 py-1 text-sm font-semibold">Layers</h3>
      {layers.length === 0 ? <p className="px-2 py-4 text-center text-xs text-muted-foreground">{emptyText}</p> : (
        <ul>
          {layers.map((l, i) => {
            const visible = l.visible !== false;
            const sel = l.id === selectedId;
            return (
              <li key={l.id} aria-current={sel ? "true" : undefined} className={cn("flex items-center gap-1 rounded-lg", sel && "bg-primary/10")}>
                <button type="button" aria-label={`${visible ? "Hide" : "Show"} ${l.name}`} aria-pressed={visible} onClick={() => onToggleVisible?.(l.id, !visible)} className={small}>{visible ? "◉" : "○"}</button>
                <button type="button" onClick={() => onSelect?.(l.id)} className={cn("min-h-9 min-w-0 flex-1 cursor-pointer truncate rounded-md px-1 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", !visible && "text-muted-foreground")}>{l.name}</button>
                <button type="button" aria-label={`${l.locked ? "Unlock" : "Lock"} ${l.name}`} aria-pressed={!!l.locked} onClick={() => onToggleLocked?.(l.id, !l.locked)} className={small}>{l.locked ? "🔒" : "🔓"}</button>
                {onMove && (
                  <>
                    <button type="button" aria-label={`Move ${l.name} up`} disabled={i === 0} onClick={() => onMove(l.id, "up")} className={small}>↑</button>
                    <button type="button" aria-label={`Move ${l.name} down`} disabled={i === layers.length - 1} onClick={() => onMove(l.id, "down")} className={small}>↓</button>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
});
LayersPanel.displayName = "LayersPanel";

export { LayersPanel };
