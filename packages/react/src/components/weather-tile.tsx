"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useDrag, useSpring } from "../lib/card-motion";

export interface WeatherHour {
  /** Label such as "Now" or "14". */
  label: string;
  temp: number;
  /** 0 (night) to 1 (full sun); drives sky brightness and the sun's strength. */
  light: number;
}

export interface WeatherTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  place: string;
  summary?: string;
  hours: readonly WeatherHour[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
}

/** Scrub the day by dragging across the tile, with arrow keys, or by picking an hour. */
const WeatherTile = React.forwardRef<HTMLDivElement, WeatherTileProps>(
  ({ place, summary, hours, index, defaultIndex = 0, onIndexChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultIndex);
    const last = Math.max(0, hours.length - 1);
    const idx = Math.min(last, Math.max(0, index ?? inner));
    const set = (n: number) => {
      const next = Math.min(last, Math.max(0, n));
      if (index === undefined) setInner(next);
      onIndexChange?.(next);
    };
    const prog = useSpring(idx, { stiffness: 210, damping: 24 });
    const drag = useDrag((x) => {
      set(idx - Math.round(x / 46));
      return { x: 0, y: 0 };
    });
    const cur = hours[idx];
    if (!cur) return null;
    const pos = last ? (prog / last) * 100 : 0;
    const when = cur.label === "Now" ? "Now" : `${cur.label}:00`;
    return (
      <div ref={ref} className={cn("w-full max-w-[360px]", className)} {...props}>
        <div
          className="touch-none overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-md"
          onPointerDown={drag.dragProps.onPointerDown}
          onPointerMove={drag.dragProps.onPointerMove}
          onPointerUp={drag.dragProps.onPointerUp}
          onPointerCancel={drag.dragProps.onPointerCancel}
        >
          <div
            role="slider"
            tabIndex={0}
            aria-label="Hour of day"
            aria-valuemin={0}
            aria-valuemax={last}
            aria-valuenow={idx}
            aria-valuetext={`${when}, ${cur.temp} degrees`}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            onKeyDown={(e) => {
              const map: Record<string, number> = { ArrowRight: idx + 1, ArrowLeft: idx - 1, Home: 0, End: last };
              if (e.key in map) {
                e.preventDefault();
                set(map[e.key]);
              }
            }}
          >
            <div className="relative h-24 overflow-hidden bg-primary/15" style={{ filter: `brightness(${(0.6 + cur.light * 0.4).toFixed(2)})` }}>
              <i aria-hidden="true" className="absolute top-4 size-9 rounded-full bg-warning" style={{ left: `${(8 + pos * 0.84).toFixed(2)}%`, opacity: 0.35 + cur.light * 0.65 }} />
            </div>
            <div className="flex items-end justify-between p-4">
              <div>
                <strong className="block text-base">{place}</strong>
                {summary ? <span className="text-xs text-muted-foreground">{summary}</span> : null}
              </div>
              <div className="text-right">
                <strong className="block text-4xl font-bold leading-none tabular-nums">{cur.temp}°</strong>
                <span className="text-xs text-muted-foreground">{when}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-1 overflow-x-auto border-t border-border p-2" role="group" aria-label="Hour">
            {hours.map((h, i) => (
              <button
                type="button"
                key={`${h.label}-${i}`}
                aria-pressed={i === idx}
                aria-label={`${h.label} ${h.temp}°`}
                onClick={() => set(i)}
                className={cn(
                  "flex min-h-11 min-w-11 flex-1 flex-col items-center justify-center rounded-lg text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  i === idx ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"
                )}
              >
                <span>{h.label}</span>
                <b className="tabular-nums">{h.temp}°</b>
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">Drag across the tile, or use arrow keys, to scrub the day.</p>
      </div>
    );
  }
);
WeatherTile.displayName = "WeatherTile";

export { WeatherTile };
