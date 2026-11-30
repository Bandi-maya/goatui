import * as React from "react";
import { cn } from "../lib/utils";
import { tone as toneColor, type GoatTone } from "../lib/gallery-utils";

export interface TreemapItem {
  id: string;
  label: string;
  value: number;
  tone?: GoatTone;
}

export interface TreemapTilesProps extends React.HTMLAttributes<HTMLDivElement> {
  items: TreemapItem[];
  height?: number;
  formatValue?: (n: number) => string;
  label?: string;
}

interface Rect { x: number; y: number; w: number; h: number }

/** Split items into two groups of similar weight and recurse, cutting along the longer side. */
export function layoutTreemap(items: Array<{ id: string; value: number }>, rect: Rect, aspect = 1): Record<string, Rect> {
  const out: Record<string, Rect> = {};
  const rec = (list: typeof items, r: Rect) => {
    if (list.length === 0) return;
    if (list.length === 1) { out[list[0].id] = r; return; }
    const total = list.reduce((a, b) => a + b.value, 0);
    let acc = 0;
    let k = 0;
    while (k < list.length - 1 && acc + list[k].value / 2 < total / 2) { acc += list[k].value; k++; }
    k = Math.max(1, k);
    const a = list.slice(0, k);
    const b = list.slice(k);
    const fa = a.reduce((s, i) => s + i.value, 0) / (total || 1);
    if (r.w * aspect >= r.h) {
      rec(a, { x: r.x, y: r.y, w: r.w * fa, h: r.h });
      rec(b, { x: r.x + r.w * fa, y: r.y, w: r.w * (1 - fa), h: r.h });
    } else {
      rec(a, { x: r.x, y: r.y, w: r.w, h: r.h * fa });
      rec(b, { x: r.x, y: r.y + r.h * fa, w: r.w, h: r.h * (1 - fa) });
    }
  };
  rec([...items].filter((i) => i.value > 0).sort((p, q) => q.value - p.value), rect);
  return out;
}

const DEFAULT_TONES: GoatTone[] = ["primary", "success", "warning", "foreground", "muted-foreground", "destructive"];

/** Treemap as a grid of tiles. Tile area follows the value. Tiles are positioned in percent so the grid scales with its container. */
const TreemapTiles = React.forwardRef<HTMLDivElement, TreemapTilesProps>(
  ({ items, height = 240, formatValue = (n) => String(n), label = "Treemap", className, ...props }, ref) => {
    const total = items.reduce((a, b) => a + Math.max(0, b.value), 0);
    const rects = React.useMemo(() => layoutTreemap(items, { x: 0, y: 0, w: 100, h: 100 }, 1.6), [items]);
    return (
      <div ref={ref} role="list" aria-label={label} className={cn("relative w-full overflow-hidden rounded-lg", className)} style={{ height }} {...props}>
        {items.map((it, i) => {
          const r = rects[it.id];
          if (!r) return null;
          const c = it.tone ?? DEFAULT_TONES[i % DEFAULT_TONES.length];
          return (
            <div key={it.id} role="listitem" data-tile={it.id} aria-label={`${it.label}: ${formatValue(it.value)}, ${Math.round((it.value / (total || 1)) * 100)}%`} className="absolute p-0.5" style={{ left: `${r.x}%`, top: `${r.y}%`, width: `${r.w}%`, height: `${r.h}%` }}>
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-md p-2 text-xs" style={{ background: toneColor(c, 0.16), border: `1px solid ${toneColor(c, 0.4)}` }}>
                <span className="truncate font-medium text-foreground">{it.label}</span>
                <span className="text-muted-foreground">{formatValue(it.value)}</span>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
);
TreemapTiles.displayName = "TreemapTiles";
export { TreemapTiles };
