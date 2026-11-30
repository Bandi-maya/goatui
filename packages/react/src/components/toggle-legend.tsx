"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { tone as toneColor, type GoatTone } from "../lib/gallery-utils";

export interface LegendItem {
  id: string;
  label: string;
  tone?: GoatTone;
  /** Value shown after the label. */
  value?: React.ReactNode;
}

export interface ToggleLegendProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onChange"> {
  items: LegendItem[];
  /** Ids that are switched off. */
  hiddenIds?: string[];
  defaultHiddenIds?: string[];
  onHiddenIdsChange?: (hiddenIds: string[]) => void;
  /** Keep at least one series visible. */
  keepOne?: boolean;
}

const DEFAULT_TONES: GoatTone[] = ["primary", "success", "warning", "destructive", "muted-foreground", "foreground"];

/** Chart legend where each key is a toggle button. The parent decides what hiddenIds ids mean for the chart. */
const ToggleLegend = React.forwardRef<HTMLUListElement, ToggleLegendProps>(
  ({ items, hiddenIds, defaultHiddenIds = [], onHiddenIdsChange, keepOne = true, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<string[]>(defaultHiddenIds);
    const off = hiddenIds ?? inner;
    const toggle = (id: string) => {
      const isOff = off.includes(id);
      if (!isOff && keepOne && items.length - off.length <= 1) return;
      const next = isOff ? off.filter((x) => x !== id) : [...off, id];
      setInner(next);
      onHiddenIdsChange?.(next);
    };
    return (
      <ul ref={ref} className={cn("flex flex-wrap gap-2", className)} {...props}>
        {items.map((it, i) => {
          const isOff = off.includes(it.id);
          return (
            <li key={it.id}>
              <button type="button" aria-pressed={!isOff} onClick={() => toggle(it.id)} className={cn("inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", isOff ? "text-muted-foreground line-through" : "text-foreground")}>
                <span aria-hiddenIds className="size-2.5 rounded-full" style={{ background: isOff ? toneColor("muted-foreground", 0.4) : toneColor(it.tone ?? DEFAULT_TONES[i % DEFAULT_TONES.length]) }} />
                {it.label}
                {it.value !== undefined ? <span className="text-xs text-muted-foreground">{it.value}</span> : null}
              </button>
            </li>
          );
        })}
      </ul>
    );
  }
);
ToggleLegend.displayName = "ToggleLegend";
export { ToggleLegend };
