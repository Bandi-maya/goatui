"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface DateWheelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled date as YYYY-MM-DD. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (iso: string) => void;
  minYear?: number;
  maxYear?: number;
  monthNames?: string[];
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const pad = (n: number) => String(n).padStart(2, "0");
const daysIn = (y: number, m: number) => new Date(y, m, 0).getDate();

function Column({ label, options, value, onPick }: { label: string; options: { v: number; text: string }[]; value: number; onPick: (v: number) => void }) {
  const i = Math.max(0, options.findIndex((o) => o.v === value));
  const go = (n: number) => onPick(options[Math.min(options.length - 1, Math.max(0, n))].v);
  return (
    <div
      role="listbox"
      aria-label={label}
      tabIndex={0}
      aria-activedescendant={`${label}-${value}`}
      onKeyDown={(e) => {
        if (e.key === "ArrowDown") { e.preventDefault(); go(i + 1); }
        if (e.key === "ArrowUp") { e.preventDefault(); go(i - 1); }
        if (e.key === "Home") { e.preventDefault(); go(0); }
        if (e.key === "End") { e.preventDefault(); go(options.length - 1); }
      }}
      onWheel={(e) => { if (e.deltaY) go(i + (e.deltaY > 0 ? 1 : -1)); }}
      className="relative flex-1 touch-none select-none rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {[-2, -1, 0, 1, 2].map((d) => {
        const o = options[i + d];
        return (
          <div
            key={d}
            id={o ? `${label}-${o.v}` : undefined}
            role={o ? "option" : "presentation"}
            aria-selected={o ? d === 0 : undefined}
            onClick={o ? () => onPick(o.v) : undefined}
            className={cn("grid h-9 place-items-center text-sm", d === 0 ? "font-semibold text-foreground" : "cursor-pointer text-muted-foreground", Math.abs(d) === 2 && "opacity-40")}
          >
            {o?.text ?? ""}
          </div>
        );
      })}
    </div>
  );
}

/** Three-column date wheel (day, month, year). Click a neighbour, use the arrow keys or the mouse wheel. The day clamps to the month length. */
const DateWheel = React.forwardRef<HTMLDivElement, DateWheelProps>(
  ({ value, defaultValue, onValueChange, minYear = 1990, maxYear = 2040, monthNames = MONTHS, className, ...props }, ref) => {
    const today = new Date();
    const [inner, setInner] = React.useState(defaultValue ?? `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`);
    const iso = value ?? inner;
    const [y, m, d] = iso.split("-").map(Number);
    const set = (ny: number, nm: number, nd: number) => {
      const day = Math.min(nd, daysIn(ny, nm));
      const out = `${ny}-${pad(nm)}-${pad(day)}`;
      setInner(out);
      onValueChange?.(out);
    };
    const years = Array.from({ length: maxYear - minYear + 1 }, (_, k) => ({ v: minYear + k, text: String(minYear + k) }));
    const months = monthNames.map((text, k) => ({ v: k + 1, text }));
    const days = Array.from({ length: daysIn(y, m) }, (_, k) => ({ v: k + 1, text: String(k + 1) }));
    return (
      <div ref={ref} role="group" aria-label="Date" className={cn("relative flex gap-2 rounded-xl border border-border bg-card p-2 text-card-foreground", className)} {...props}>
        <div aria-hidden className="pointer-events-none absolute inset-x-2 top-1/2 h-9 -translate-y-1/2 rounded-md bg-muted/60" />
        <Column label="Day" options={days} value={d} onPick={(v) => set(y, m, v)} />
        <Column label="Month" options={months} value={m} onPick={(v) => set(y, v, d)} />
        <Column label="Year" options={years} value={y} onPick={(v) => set(v, m, d)} />
      </div>
    );
  }
);
DateWheel.displayName = "DateWheel";
export { DateWheel };
