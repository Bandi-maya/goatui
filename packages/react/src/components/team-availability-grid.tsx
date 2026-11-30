"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useMotionOk } from "../lib/sections";
import { cn } from "../lib/utils";

export interface TeamAvailabilityPerson {
  name: string;
  /** One boolean per day. */
  free: boolean[];
}

export interface TeamAvailabilityGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  "aria-label": string;
  title?: string;
  subtitle?: string;
  people?: TeamAvailabilityPerson[];
  defaultPeople?: TeamAvailabilityPerson[];
  onPeopleChange?: (people: TeamAvailabilityPerson[]) => void;
  days?: string[];
}

/** Team availability matrix: tap cells to flip days, totals highlight the best day. */
const TeamAvailabilityGrid = React.forwardRef<HTMLDivElement, TeamAvailabilityGridProps>(
  (
    {
      className,
      "aria-label": ariaLabel,
      title,
      subtitle,
      people,
      defaultPeople = [],
      onPeopleChange,
      days = ["M", "T", "W", "T", "F"],
      ...props
    },
    ref
  ) => {
    const ok = useMotionOk();
    const [inner, setInner] = React.useState<TeamAvailabilityPerson[]>(defaultPeople);
    const list = people ?? inner;
    const [pos, setPos] = React.useState({ p: 0, d: 0 });
    const cellRefs = React.useRef<(HTMLButtonElement | null)[][]>([]);
    const flip = (p: number, d: number) => {
      const next = list.map((m, i) => (i === p ? { ...m, free: m.free.map((f, j) => (j === d ? !f : f)) } : m));
      if (people === undefined) setInner(next);
      onPeopleChange?.(next);
    };
    const totals = days.map((_, d) => list.filter((m) => m.free[d]).length);
    const best = totals.length > 0 ? Math.max(...totals) : 0;
    const gridStyle: React.CSSProperties = { gridTemplateColumns: `3rem repeat(${days.length}, minmax(0,1fr))` };
    const focusCell = (p: number, d: number) => {
      const pc = Math.max(0, Math.min(list.length - 1, p));
      const dc = Math.max(0, Math.min(days.length - 1, d));
      setPos({ p: pc, d: dc });
      cellRefs.current[pc]?.[dc]?.focus();
    };
    const onCellKeys = (e: React.KeyboardEvent, p: number, d: number) => {
      if (e.key === "ArrowRight") { e.preventDefault(); focusCell(p, d + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); focusCell(p, d - 1); }
      if (e.key === "ArrowDown") { e.preventDefault(); focusCell(p + 1, d); }
      if (e.key === "ArrowUp") { e.preventDefault(); focusCell(p - 1, d); }
      if (e.key === "Home") { e.preventDefault(); focusCell(p, 0); }
      if (e.key === "End") { e.preventDefault(); focusCell(p, days.length - 1); }
    };
    return (
      <div
        ref={ref}
        role="group"
        aria-label={ariaLabel}
        className={cn("w-full max-w-full rounded-xl border border-border bg-card p-3 shadow-sm sm:p-5", className)}
        {...props}
      >
        {(title || subtitle) && (
          <div className="border-b-2 border-foreground pb-2">
            {title && <h3 className="text-xl leading-none tracking-tight text-foreground sm:text-2xl">{title}</h3>}
            {subtitle && <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>}
          </div>
        )}
        <div className="grid items-center border-b border-border py-1.5" style={gridStyle}>
          <span />
          {days.map((d, i) => (
            <span key={i} className="text-center text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
              {d}
            </span>
          ))}
        </div>
        <ul className="divide-y divide-dashed divide-border">
          {list.map((m, p) => (
            <li key={m.name} className="grid items-center py-1.5" style={gridStyle}>
              <span className="truncate text-xs text-foreground">{m.name}</span>
              {m.free.map((f, d) => (
                  <motion.button
                    key={d}
                    ref={(el) => {
                      (cellRefs.current[p] = cellRefs.current[p] ?? [])[d] = el;
                    }}
                    type="button"
                    role="checkbox"
                    aria-checked={f}
                    aria-label={`${m.name} ${days[d]}`}
                    tabIndex={pos.p === p && pos.d === d ? 0 : -1}
                    onFocus={() => setPos({ p, d })}
                    whileTap={ok ? { scale: 0.96 } : undefined}
                    onClick={() => flip(p, d)}
                    onKeyDown={(e) => onCellKeys(e, p, d)}
                    className="mx-auto flex h-11 w-11 items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span
                      className={cn(
                        "block h-3.5 w-3.5 rounded-md border transition-colors duration-150",
                        f ? "border-foreground bg-foreground" : "border-border bg-transparent"
                      )}
                    />
                  </motion.button>
              ))}
            </li>
          ))}
        </ul>
        <div className="grid items-center border-t border-border pt-1.5" style={gridStyle}>
          <span className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground">Free</span>
          {totals.map((t, d) => (
            <span key={d} className={cn("text-center text-base tabular-nums", t === best && best > 0 ? "font-bold text-primary" : "text-foreground")}>
              {t}
            </span>
          ))}
        </div>
      </div>
    );
  }
);
TeamAvailabilityGrid.displayName = "TeamAvailabilityGrid";

export { TeamAvailabilityGrid };
