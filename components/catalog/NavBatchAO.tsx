"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BedIcon,
  Book01Icon,
  Building01Icon,
  ChefHatIcon,
  CheckmarkCircle02Icon,
  Route01Icon,
  Ticket01Icon,
  Train01Icon,
  ZapIcon,
} from "@hugeicons/core-free-icons";

/* Batch 40 - Navigation. Kowalski: layoutId, ease-out, press states.     */
/* Chevrons only for directional controls. Every control works.           */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint }: { children: React.ReactNode; hint: string }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-3 sm:p-4">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30">
        {children}
      </div>
      <p className="pt-2 text-center text-[11px] text-muted-foreground sm:text-xs">{hint}</p>
    </div>
  );
}

const card = "w-full max-w-[260px] rounded-xl border border-border bg-card p-3";
const smallBtn = "flex items-center gap-1 rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium transition-all hover:bg-muted active:scale-95";

/* 1. Elevator panel: press a floor, the car indicator glides to it. */
export function ElevatorFloorNav() {
  const floors = ["G", "1", "2", "3", "4", "5"];
  const [cur, setCur] = useState("G");
  return (
    <Stage hint="Press a floor: the car glides and announces arrival.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Building01Icon} size={13} className="text-muted-foreground" /> Sky Tower lift
          </p>
          <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">Floor {cur}</span>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {floors.map((f) => (
            <button key={f} onClick={() => setCur(f)} className={`relative rounded-lg border px-2 py-2 text-[12px] font-bold transition-all active:scale-95 ${cur === f ? "border-primary text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>
              {cur === f && <motion.span layoutId="lift-car" transition={{ duration: 0.3, ease: EASE_OUT }} className="absolute inset-0 rounded-lg bg-primary/10" />}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
        <p className="pt-2 text-center text-[10px] text-muted-foreground">{cur === "G" ? "At lobby - doors open" : `Arriving at floor ${cur}`}</p>
      </div>
    </Stage>
  );
}

/* 2. Train coaches: pick a coach, hold a seat, availability drops. */
export function TrainCoachNav() {
  const [coaches, setCoaches] = useState([
    { c: "S1", open: 18 }, { c: "S2", open: 7 }, { c: "S3", open: 42 }, { c: "S4", open: 3 }, { c: "S5", open: 25 },
  ]);
  const [sel, setSel] = useState(2);
  const [held, setHeld] = useState(0);
  const hold = () => {
    setCoaches((cs) => cs.map((x, i) => (i === sel && x.open > 0 ? { ...x, open: x.open - 1 } : x)));
    setHeld((h) => h + 1);
  };
  return (
    <Stage hint="Switch coaches, hold seats: the open count really drops.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Train01Icon} size={13} className="text-muted-foreground" /> Shatabdi 12026
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{held} held</span>
        </div>
        <div className="mb-2 flex gap-1">
          {coaches.map((x, i) => (
            <button key={x.c} onClick={() => setSel(i)} className={`flex-1 rounded-lg border px-1 py-1.5 text-center transition-all active:scale-95 ${sel === i ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className="block text-[10px] font-bold text-foreground">{x.c}</span>
              <span className={`block text-[9px] tabular-nums ${x.open < 8 ? "font-bold text-amber-600" : "text-muted-foreground"}`}>{x.open}</span>
            </button>
          ))}
        </div>
        <p className="pb-2 text-center text-[10px] text-muted-foreground">{coaches[sel].c} - {coaches[sel].open} seats open</p>
        <button onClick={hold} disabled={coaches[sel].open === 0} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>Hold a seat in {coaches[sel].c}</button>
      </div>
    </Stage>
  );
}

/* 3. Museum exhibits: mark visited, next jumps to the next unseen wing. */
export function MuseumExhibitNav() {
  const [wings, setWings] = useState([
    { n: "Harappan gallery", seen: true }, { n: "Mughal miniatures", seen: false }, { n: "Textile wing", seen: false }, { n: "Modern art hall", seen: false },
  ]);
  const [sel, setSel] = useState(1);
  const seenCount = wings.filter((w) => w.seen).length;
  const visit = () => setWings((ws) => ws.map((w, i) => (i === sel ? { ...w, seen: true } : w)));
  const next = () => { const i = wings.findIndex((w) => !w.seen); if (i >= 0) setSel(i); };
  return (
    <Stage hint="Visit wings in any order; Next finds the first unseen one.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Book01Icon} size={13} className="text-muted-foreground" /> City museum
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{seenCount}/4 visited</span>
        </div>
        <div className="space-y-1">
          {wings.map((w, i) => (
            <button key={w.n} onClick={() => setSel(i)} className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors ${sel === i ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className={`flex-1 truncate text-[11.5px] ${w.seen ? "text-muted-foreground" : "text-foreground"}`}>{w.n}</span>
              {w.seen && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="text-emerald-600" />}
            </button>
          ))}
        </div>
        <div className="mt-2 flex gap-1">
          <button onClick={visit} disabled={wings[sel].seen} className={`${smallBtn} flex-1 justify-center disabled:opacity-40`}>Mark visited</button>
          <button onClick={next} disabled={seenCount === 4} className={`${smallBtn} flex-1 justify-center disabled:opacity-40`}>Next unseen</button>
        </div>
      </div>
    </Stage>
  );
}

/* 4. Delivery route: drop each stop, the van advances down the list. */
export function DeliveryRouteNav() {
  const stops = ["HSR Layout", "Koramangala", "Indiranagar", "Whitefield"];
  const [done, setDone] = useState(0);
  const pct = Math.round((done / stops.length) * 100);
  return (
    <Stage hint="Deliver stop by stop: the progress line fills the route.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Route01Icon} size={13} className="text-muted-foreground" /> Route 7
          </p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{pct}%</span>
        </div>
        <div className="mb-2 h-1 overflow-hidden rounded-full bg-muted">
          <motion.div animate={{ width: `${pct}%` }} transition={{ duration: 0.3, ease: EASE_OUT }} className="h-full bg-primary" />
        </div>
        <div className="space-y-1">
          {stops.map((s, i) => (
            <div key={s} className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${i === done ? "border-primary" : "border-border"} ${i < done ? "opacity-50" : ""}`}>
              <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-bold ${i < done ? "bg-emerald-500 text-white" : i === done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{i + 1}</span>
              <span className={`flex-1 truncate text-[11.5px] ${i < done ? "text-muted-foreground line-through" : "text-foreground"}`}>{s}</span>
              {i === done && <span className="text-[9px] font-semibold text-primary">Next</span>}
            </div>
          ))}
        </div>
        {done < stops.length ? (
          <button onClick={() => setDone((d) => d + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Delivered at {stops[done]}</button>
        ) : (
          <p className="pt-2 text-center text-[11px] font-medium text-emerald-600">Route complete - 4 drops</p>
        )}
      </div>
    </Stage>
  );
}

/* 5. Kitchen stations: bump tickets off the selected station. */
export function KitchenStationNav() {
  const [stations, setStations] = useState([
    { n: "Grill", tickets: 4 }, { n: "Prep", tickets: 2 }, { n: "Pass", tickets: 3 },
  ]);
  const [sel, setSel] = useState(0);
  const bump = () => setStations((ss) => ss.map((s, i) => (i === sel && s.tickets > 0 ? { ...s, tickets: s.tickets - 1 } : s)));
  const total = stations.reduce((t, s) => t + s.tickets, 0);
  return (
    <Stage hint="Pick a station and bump its tickets down to clear.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={ChefHatIcon} size={13} className="text-muted-foreground" /> Kitchen line
          </p>
          <span className="rounded-full bg-amber-500/10 px-1.5 py-0.5 text-[9px] font-bold text-amber-600">{total} open</span>
        </div>
        <div className="space-y-1">
          {stations.map((s, i) => (
            <button key={s.n} onClick={() => setSel(i)} className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors ${sel === i ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className="flex-1 text-[11.5px] text-foreground">{s.n}</span>
              <span className={`text-[10px] tabular-nums ${s.tickets === 0 ? "font-bold text-emerald-600" : "text-muted-foreground"}`}>{s.tickets === 0 ? "clear" : `${s.tickets} tickets`}</span>
            </button>
          ))}
        </div>
        <button onClick={bump} disabled={stations[sel].tickets === 0} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>Bump a {stations[sel].n} ticket</button>
      </div>
    </Stage>
  );
}

/* 6. Gym zones: check into a zone, its live occupancy rises. */
export function GymZoneNav() {
  const [zones, setZones] = useState([
    { n: "Cardio deck", occ: 12 }, { n: "Weights floor", occ: 8 }, { n: "Pool", occ: 3 },
  ]);
  const [inZone, setInZone] = useState<string | null>(null);
  const check = (n: string) => {
    setZones((zs) => zs.map((z) => (z.n === n && inZone !== n ? { ...z, occ: z.occ + 1 } : z.n === inZone ? { ...z, occ: z.occ - 1 } : z)));
    setInZone((z) => (z === n ? null : n));
  };
  return (
    <Stage hint="Check into a zone: occupancy moves with you.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={ZapIcon} size={13} className="text-muted-foreground" /> FitClub
          </p>
          <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${inZone ? "bg-emerald-500/10 text-emerald-600" : "bg-muted text-muted-foreground"}`}>{inZone ? `In: ${inZone}` : "Not checked in"}</span>
        </div>
        <div className="space-y-1">
          {zones.map((z) => (
            <div key={z.n} className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${inZone === z.n ? "border-primary" : "border-border"}`}>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11.5px] text-foreground">{z.n}</p>
                <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-muted">
                  <motion.div animate={{ width: `${Math.min(100, (z.occ / 20) * 100)}%` }} transition={{ duration: 0.3, ease: EASE_OUT }} className="h-full bg-emerald-500" />
                </div>
              </div>
              <span className="text-[9.5px] tabular-nums text-muted-foreground">{z.occ}</span>
              <button onClick={() => check(z.n)} className={`${smallBtn} ${inZone === z.n ? "border-primary text-primary" : ""}`}>{inZone === z.n ? "Leave" : "Check in"}</button>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 7. Theme park: join and leave ride queues, your count follows. */
export function ThemeParkRideNav() {
  const rides = [
    { n: "Sky Spinner", wait: 25 }, { n: "River Rapids", wait: 40 }, { n: "Kiddie Coaster", wait: 10 },
  ];
  const [queue, setQueue] = useState<string[]>([]);
  const toggle = (n: string) => setQueue((q) => (q.includes(n) ? q.filter((x) => x !== n) : [...q, n]));
  return (
    <Stage hint="Queue for rides: your badge counts every queue you join.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Ticket01Icon} size={13} className="text-muted-foreground" /> Wonderla
          </p>
          <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">{queue.length} queued</span>
        </div>
        <div className="space-y-1">
          {rides.map((r) => (
            <div key={r.n} className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${queue.includes(r.n) ? "border-primary" : "border-border"}`}>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11.5px] text-foreground">{r.n}</p>
                <p className="text-[9.5px] text-muted-foreground">{r.wait} min wait</p>
              </div>
              <button onClick={() => toggle(r.n)} className={`${smallBtn} ${queue.includes(r.n) ? "border-primary text-primary" : ""}`}>{queue.includes(r.n) ? "Leave" : "Join queue"}</button>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 8. Hotel floors: pick a floor, book a room, availability drops. */
export function HotelFloorNav() {
  const [floors, setFloors] = useState([
    { f: "3", free: 5 }, { f: "4", free: 2 }, { f: "8", free: 6 }, { f: "9", free: 1 },
  ]);
  const [sel, setSel] = useState(0);
  const [booked, setBooked] = useState<string | null>(null);
  const book = () => {
    setBooked(`${floors[sel].f}0${6 - floors[sel].free + 1}`);
    setFloors((fs) => fs.map((x, i) => (i === sel ? { ...x, free: x.free - 1 } : x)));
  };
  return (
    <Stage hint="Choose a floor and book: free rooms drop and confirm.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={BedIcon} size={13} className="text-muted-foreground" /> Hotel Meridian
          </p>
          {booked && <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-600">Room {booked}</span>}
        </div>
        <div className="mb-2 grid grid-cols-4 gap-1">
          {floors.map((x, i) => (
            <button key={x.f} onClick={() => setSel(i)} className={`rounded-lg border px-1 py-1.5 text-center transition-all active:scale-95 ${sel === i ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className="block text-[10px] font-bold text-foreground">F{x.f}</span>
              <span className={`block text-[9px] tabular-nums ${x.free <= 2 ? "font-bold text-amber-600" : "text-muted-foreground"}`}>{x.free} free</span>
            </button>
          ))}
        </div>
        <button onClick={book} disabled={floors[sel].free === 0} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>Book on floor {floors[sel].f} ({floors[sel].free} left)</button>
      </div>
    </Stage>
  );
}
