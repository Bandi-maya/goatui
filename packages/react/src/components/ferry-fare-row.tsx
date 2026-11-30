"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FerryVehicle {
  id: string;
  name: string;
  /** Fare for the vehicle. Zero reads No vehicle fare. */
  fare: number;
  /** Size note, for example Up to 1.9 m high. */
  note?: string;
}

export interface FerryFareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fare for one adult. */
  adultFare: number;
  /** Fare for one child. */
  childFare: number;
  /** Vehicle choices, including a foot passenger choice. */
  vehicles: FerryVehicle[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Most passengers of each kind. Defaults to 9. */
  maxEach?: number;
  /** Initial adults. Defaults to 1. */
  defaultAdults?: number;
  /** Initial children. Defaults to 0. */
  defaultChildren?: number;
  /** Initial vehicle id. */
  defaultVehicle?: string;
  /** Called with adults, children and the vehicle id when anything changes. */
  onFareChange?: (adults: number, children: number, vehicle: string | undefined) => void;
}

const useRadio = (ids: string[], selected: string | undefined, defaultSelected: string | undefined, on?: (id: string) => void) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const cur = selected ?? inner;
  const pick = (id: string) => { if (selected === undefined) setInner(id); on?.(id); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const id = ids[(i + step + ids.length) % ids.length];
    pick(id);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${id}"]`) as HTMLElement | null)?.focus();
  };
  return { cur, pick, onKey };
};
const useCount = (value: number | undefined, def: number, min: number, max: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(min, n)); if (value === undefined) setInner(c); on?.(c); };
  return [cur, set] as const;
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A vehicle and passenger fare row. Steppers for adults and children with the fare of each, a radio group of vehicles with the fare, and a total written out (2 adults, 1 child, Car, $186.00). Counts stop at the limit given. Fares are props, nothing is charged. */
const FerryFareRow = React.forwardRef<HTMLDivElement, FerryFareRowProps>(({ adultFare, childFare, vehicles, currency = "$", maxEach = 9, defaultAdults = 1, defaultChildren = 0, defaultVehicle, onFareChange, className, ...props }, ref) => {
  const [a, setA] = useCount(undefined, defaultAdults, 1, maxEach);
  const [c, setC] = useCount(undefined, defaultChildren, 0, maxEach);
  const v = useRadio(vehicles.map((x) => x.id), undefined, defaultVehicle);
  const veh = vehicles.find((x) => x.id === v.cur);
  const total = a * adultFare + c * childFare + (veh?.fare ?? 0);
  const note = (na: number, nc: number, vid: string | undefined) => onFareChange?.(na, nc, vid);
  const row = (label: string, price: number, n: number, set: (x: number) => void, min: number, kind: "a" | "c") => (
    <div className="flex items-center justify-between gap-2"><p className="min-w-0 text-sm font-semibold text-foreground">{label}<span className="block text-xs font-normal text-muted-foreground">{money(price, currency)} each</span></p><div className="flex items-center gap-2"><button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={n <= min} onClick={() => { set(n - 1); kind === "a" ? note(n - 1, c, v.cur) : note(a, n - 1, v.cur); }} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button><span aria-hidden className="min-w-[2rem] text-center text-sm font-semibold text-foreground">{n}</span><button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={n >= maxEach} onClick={() => { set(n + 1); kind === "a" ? note(n + 1, c, v.cur) : note(a, n + 1, v.cur); }} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button></div></div>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex flex-col gap-2">{row("Adults", adultFare, a, setA, 1, "a")}{row("Children", childFare, c, setC, 0, "c")}</div>
      <div role="radiogroup" aria-label="Vehicle" className="mt-2 flex flex-col gap-2">
        {vehicles.map((x, i) => { const on = x.id === v.cur; return (
          <button key={x.id} type="button" role="radio" aria-checked={on} data-id={x.id} tabIndex={on || (v.cur === undefined && i === 0) ? 0 : -1} onClick={() => { v.pick(x.id); note(a, c, x.id); }} onKeyDown={(e) => v.onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{x.name}, {x.fare === 0 ? "no vehicle fare" : money(x.fare, currency)}</span>{x.note && <span className="block break-words text-xs text-muted-foreground">{x.note}</span>}</span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-2 text-sm font-semibold text-foreground">{a} {a === 1 ? "adult" : "adults"}{c > 0 ? `, ${c} ${c === 1 ? "child" : "children"}` : ""}{veh ? `, ${veh.name}` : ""}, {money(total, currency)}</p>
    </div>
  );
});
FerryFareRow.displayName = "FerryFareRow";

export { FerryFareRow };
