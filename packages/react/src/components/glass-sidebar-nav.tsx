"use client";

import * as React from "react";
import { GlassStage, type StageCtx } from "../glass/engine";
import { RECIPES, sdfRRx, useChildRect, useLens } from "../lib/glass-kit";
import { cn } from "../lib/utils";

export interface GlassSidebarItem {
  id: string;
  label: string;
  /** Optional small count shown at the right. */
  badge?: string;
  /** SVG path data for a 16 by 16 icon. */
  icon?: string;
}

export interface GlassSidebarNavProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange" | "title"> {
  items: readonly GlassSidebarItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  title?: React.ReactNode;
}

/** Vertical glass navigation with a sliding selection lens. */
const GlassSidebarNav = React.forwardRef<HTMLDivElement, GlassSidebarNavProps>(({ items, value, defaultValue, onValueChange, title, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? items[0]?.id);
  const current = value ?? inner;
  const index = Math.max(0, items.findIndex((i) => i.id === current));
  const list = React.useRef<HTMLUListElement>(null);
  const box = React.useRef<HTMLElement>(null);
  const rect = useChildRect(list, index, box);
  const ind = useLens(rect);
  const draw = React.useCallback(
    ({ W, H, glass4 }: StageCtx) => {
      glass4({ sdf: sdfRRx(W / 2, H / 2, W / 2 - 6, H / 2 - 6, 20), x0: 6, y0: 6, x1: W - 6, y1: H - 6, ...RECIPES.cap });
      if (ind.width > 0) {
        const cx = ind.left + ind.width / 2, cy = ind.top + ind.height / 2, w = ind.width / 2, h = ind.height / 2;
        glass4({ sdf: sdfRRx(cx, cy, w, h, h), x0: cx - w, y0: cy - h, x1: cx + w, y1: cy + h, ...RECIPES.capSel });
      }
    },
    [ind]
  );
  const height = 76 + items.length * 48;
  return (
    <div ref={ref} className={cn("w-full max-w-xs", className)} {...props}>
      <GlassStage height={height} draw={draw}>
        <nav ref={box} aria-label="Sidebar" className="absolute inset-0 px-4 py-4 text-white">
          {title && <div className="mb-2 flex h-10 items-center px-3 text-sm font-semibold">{title}</div>}
          <ul ref={list} className="flex flex-col gap-1">
            {items.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  aria-current={n.id === current ? "page" : undefined}
                  onClick={() => {
                    if (value === undefined) setInner(n.id);
                    onValueChange?.(n.id);
                  }}
                  className="flex min-h-11 w-full items-center gap-3 rounded-full px-3 text-left text-sm font-medium transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {n.icon && (
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d={n.icon} /></svg>
                  )}
                  <span className="flex-1">{n.label}</span>
                  {n.badge && <span className="rounded-full bg-white/20 px-2 text-xs tabular-nums">{n.badge}</span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </GlassStage>
    </div>
  );
});
GlassSidebarNav.displayName = "GlassSidebarNav";

export { GlassSidebarNav };
