"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WheelSelectProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Row height in px. Default 44. */
  rowHeight?: number;
  "aria-label": string;
}

/** A snap-scrolling drum with a fixed highlight band. Scroll, tap a row, or use arrow keys. */
const WheelSelect = React.forwardRef<HTMLDivElement, WheelSelectProps>(
  ({ options, value, defaultValue, onValueChange, rowHeight = 44, className, "aria-label": ariaLabel, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? options[0]);
    const current = value ?? inner;
    const idx = Math.max(0, options.indexOf(current));
    const scroller = React.useRef<HTMLDivElement>(null);
    const commit = (k: number) => {
      const v = options[k];
      if (v === current) return;
      if (value === undefined) setInner(v);
      onValueChange?.(v);
    };
    React.useEffect(() => {
      scroller.current?.scrollTo?.({ top: idx * rowHeight });
      // initial position only
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const onScroll = () => {
      const el = scroller.current;
      if (!el) return;
      commit(Math.min(options.length - 1, Math.max(0, Math.round(el.scrollTop / rowHeight))));
    };
    const pick = (k: number) => {
      commit(k);
      scroller.current?.scrollTo?.({ top: k * rowHeight, behavior: "smooth" });
    };
    return (
      <div ref={ref} className={cn("relative w-56 rounded-xl border border-border bg-card", className)} style={{ height: rowHeight * 3 }} {...props}>
        <div className="pointer-events-none absolute inset-x-1 top-1/2 z-10 -translate-y-1/2 rounded-lg bg-muted" style={{ height: rowHeight }} />
        <div
          ref={scroller}
          onScroll={onScroll}
          role="listbox"
          aria-label={ariaLabel}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              pick(Math.min(options.length - 1, idx + 1));
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              pick(Math.max(0, idx - 1));
            }
          }}
          className="relative z-20 h-full snap-y snap-mandatory overflow-y-auto [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-scrollbar]:hidden"
          style={{ paddingBlock: rowHeight }}
        >
          {options.map((o, k) => (
            <div
              key={o}
              role="option"
              aria-selected={k === idx}
              onClick={() => pick(k)}
              className={cn("grid snap-center cursor-pointer place-items-center text-sm tabular-nums transition-all duration-150", k === idx ? "font-semibold text-foreground" : "text-muted-foreground")}
              style={{ height: rowHeight, transform: `scale(${k === idx ? 1 : 0.9})`, opacity: Math.abs(k - idx) > 1 ? 0.4 : 1 }}
            >
              {o}
            </div>
          ))}
        </div>
      </div>
    );
  }
);
WheelSelect.displayName = "WheelSelect";

export { WheelSelect };
