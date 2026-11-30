"use client";

import * as React from "react";
import { GlassStage, type StageCtx } from "../glass/engine";
import { RECIPES, sdfRRx, useChildRect, useLens } from "../lib/glass-kit";
import { cn } from "../lib/utils";

export interface GlassTabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface GlassTabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  tabs: readonly GlassTabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Stage height in px. Default 190. */
  height?: number;
}

/** Glass tab strip with a sliding selection lens and a glass panel. Arrow keys, Home and End move between tabs. */
const GlassTabs = React.forwardRef<HTMLDivElement, GlassTabsProps>(({ tabs, value, defaultValue, onValueChange, height = 190, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? tabs[0]?.id);
  const current = value ?? inner;
  const index = Math.max(0, tabs.findIndex((t) => t.id === current));
  const row = React.useRef<HTMLDivElement>(null);
  const box = React.useRef<HTMLDivElement>(null);
  const rect = useChildRect(row, index, box);
  const ind = useLens(rect);
  const uid = React.useId();
  const draw = React.useCallback(
    ({ W, H, glass4 }: StageCtx) => {
      const hw = W / 2 - 12;
      glass4({ sdf: sdfRRx(W / 2, 32, hw, 24, 24), x0: 12, y0: 8, x1: W - 12, y1: 56, ...RECIPES.capPair });
      const ph = Math.max(12, (H - 76) / 2), pcy = 66 + ph;
      glass4({ sdf: sdfRRx(W / 2, pcy, hw, ph, 18), x0: 12, y0: 66, x1: W - 12, y1: 66 + ph * 2, ...RECIPES.cap });
      if (ind.width > 0) {
        const cx = ind.left + ind.width / 2, cy = ind.top + ind.height / 2, w = ind.width / 2, h = ind.height / 2;
        glass4({ sdf: sdfRRx(cx, cy, w, h, Math.min(16, h)), x0: cx - w, y0: cy - h, x1: cx + w, y1: cy + h, ...RECIPES.capSel });
      }
    },
    [ind]
  );
  const select = (i: number) => {
    const t = tabs[(i + tabs.length) % tabs.length];
    if (value === undefined) setInner(t.id);
    onValueChange?.(t.id);
    requestAnimationFrame(() => (row.current?.children[(i + tabs.length) % tabs.length] as HTMLElement | undefined)?.focus());
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") select(index + 1);
    else if (e.key === "ArrowLeft") select(index - 1);
    else if (e.key === "Home") select(0);
    else if (e.key === "End") select(tabs.length - 1);
    else return;
    e.preventDefault();
  };
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <GlassStage height={height} draw={draw}>
        <div ref={box} className="absolute inset-0 text-white">
          <div ref={row} role="tablist" aria-label="Sections" onKeyDown={onKey} className="flex h-16 items-center justify-center gap-1 px-5">
            {tabs.map((t) => (
              <button
                key={t.id}
                id={`${uid}-tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={t.id === current}
                aria-controls={`${uid}-panel`}
                tabIndex={t.id === current ? 0 : -1}
                onClick={() => (value === undefined && setInner(t.id), onValueChange?.(t.id))}
                className="min-h-11 flex-1 rounded-full px-3 text-sm font-medium transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t.label}
              </button>
            ))}
          </div>
          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${current}`} className="absolute inset-x-6 bottom-6 top-20 overflow-auto text-sm leading-relaxed text-white/90">
            {tabs[index]?.content}
          </div>
        </div>
      </GlassStage>
    </div>
  );
});
GlassTabs.displayName = "GlassTabs";

export { GlassTabs };
