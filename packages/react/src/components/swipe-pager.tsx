"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface SwipePagerTab {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface SwipePagerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  tabs: SwipePagerTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Segmented tab header over pages. Drag the page left or right, or use the tabs and arrow keys. */
const SwipePager = React.forwardRef<HTMLDivElement, SwipePagerProps>(
  ({ tabs, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? tabs[0]?.id);
    const current = value ?? inner;
    const idx = Math.max(0, tabs.findIndex((t) => t.id === current));
    const start = React.useRef<number | null>(null);
    const btns = React.useRef<Array<HTMLButtonElement | null>>([]);
    const pick = (i: number, focus = false) => {
      const k = Math.min(tabs.length - 1, Math.max(0, i));
      setInner(tabs[k].id);
      onValueChange?.(tabs[k].id);
      if (focus) btns.current[k]?.focus();
    };
    return (
      <div ref={ref} className={cn("grid gap-3", className)} {...props}>
        <div role="tablist" className="flex rounded-full bg-muted p-1" onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); pick(idx + 1, true); }
          if (e.key === "ArrowLeft") { e.preventDefault(); pick(idx - 1, true); }
        }}>
          {tabs.map((t, i) => (
            <button key={t.id} ref={(el) => { btns.current[i] = el; }} role="tab" type="button" id={`pager-tab-${t.id}`} aria-selected={i === idx} aria-controls={`pager-panel-${t.id}`} tabIndex={i === idx ? 0 : -1} onClick={() => pick(i)}
              className={cn("flex-1 rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", i === idx ? "bg-background text-foreground shadow-sm" : "text-muted-foreground")}>
              {t.label}
            </button>
          ))}
        </div>
        <div
          className="overflow-hidden touch-pan-y"
          onPointerDown={(e) => { start.current = e.clientX; }}
          onPointerUp={(e) => { if (start.current === null) return; const d = e.clientX - start.current; start.current = null; if (d <= -60) pick(idx + 1); else if (d >= 60) pick(idx - 1); }}
          onPointerCancel={() => { start.current = null; }}
        >
          <div className="flex transition-transform duration-300 motion-reduce:transition-none" style={{ transform: `translateX(-${idx * 100}%)` }}>
            {tabs.map((t, i) => (
              <div key={t.id} role="tabpanel" id={`pager-panel-${t.id}`} aria-labelledby={`pager-tab-${t.id}`} aria-hidden={i !== idx} data-active={i === idx} className="w-full shrink-0 text-sm text-foreground">
                {t.content}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
);
SwipePager.displayName = "SwipePager";
export { SwipePager };
