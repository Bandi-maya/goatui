"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  Clock01Icon,
  DoorIcon,
  DropletIcon,
  MapsIcon,
  PackageIcon,
  ShipIcon,
  StethoscopeIcon,
  TramIcon,
} from "@hugeicons/core-free-icons";

/* Batch 44 - Navigation. Kowalski: layoutId, ease-out, press states.     */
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

/* 1. Ferry routes: pick a sailing, deck seats drop as you reserve. */
export function FerryRouteNav() {
  const [routes, setRoutes] = useState([
    { r: "Gateway - Alibaug", t: "11:30", seats: 22 },
    { r: "Gateway - Mandwa", t: "12:15", seats: 8 },
    { r: "Vashi - Alibaug", t: "13:00", seats: 15 },
  ]);
  const [sel, setSel] = useState(0);
  const [booked, setBooked] = useState(0);
  const reserve = () => {
    setRoutes((rs) => rs.map((x, i) => (i === sel && x.seats > 0 ? { ...x, seats: x.seats - 1 } : x)));
    setBooked((b) => b + 1);
  };
  return (
    <Stage hint="Pick a sailing and reserve: deck seats really drop.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={ShipIcon} size={13} className="text-muted-foreground" /> RoRo ferry
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{booked} reserved</span>
        </div>
        <div className="space-y-1">
          {routes.map((x, i) => (
            <button key={x.r} onClick={() => setSel(i)} className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors ${sel === i ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11.5px] text-foreground">{x.r}</span>
                <span className="block text-[9.5px] text-muted-foreground">Departs {x.t}</span>
              </span>
              <span className={`text-[10px] tabular-nums ${x.seats < 10 ? "font-bold text-amber-600" : "text-muted-foreground"}`}>{x.seats}</span>
            </button>
          ))}
        </div>
        <button onClick={reserve} disabled={routes[sel].seats === 0} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>Reserve on {routes[sel].t} sailing</button>
      </div>
    </Stage>
  );
}

/* 2. Clinic queue: take a token, the desk calls the next one. */
export function ClinicQueueNav() {
  const [serving, setServing] = useState(12);
  const [mine, setMine] = useState<number | null>(null);
  const ahead = mine === null ? 0 : Math.max(0, mine - serving - 1);
  return (
    <Stage hint="Take a token, then call next: your position closes in.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={StethoscopeIcon} size={13} className="text-muted-foreground" /> Dr. Rao's clinic
          </p>
          <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">Serving {serving}</span>
        </div>
        {mine !== null && (
          <p className="mb-2 rounded-lg bg-muted/50 px-2 py-1.5 text-center text-[11px] text-foreground">
            Your token <span className="font-bold">{mine}</span> - {mine <= serving ? "your turn, go in" : `${ahead} ahead of you`}
          </p>
        )}
        <div className="flex gap-1">
          <button onClick={() => setMine((m) => m ?? serving + 3)} className={`${smallBtn} flex-1 justify-center`} disabled={mine !== null}>Take a token</button>
          <button onClick={() => setServing((s) => s + 1)} className={`${smallBtn} flex-1 justify-center`}>Call next</button>
        </div>
      </div>
    </Stage>
  );
}

/* 3. Metro lines: switch lines, station count and ETA follow. */
export function MetroLineNav() {
  const lines = [
    { n: "Purple", c: "bg-violet-500", stations: 17, eta: 3 },
    { n: "Green", c: "bg-emerald-500", stations: 14, eta: 6 },
    { n: "Yellow", c: "bg-amber-500", stations: 5, eta: 9 },
  ];
  const [sel, setSel] = useState(0);
  const [riding, setRiding] = useState<string | null>(null);
  return (
    <Stage hint="Pick a line and board: the status strip follows.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={TramIcon} size={13} className="text-muted-foreground" /> Namma Metro
          </p>
          <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${riding ? "bg-emerald-500/10 text-emerald-600" : "bg-muted text-muted-foreground"}`}>{riding ? `On ${riding} line` : "Not riding"}</span>
        </div>
        <div className="space-y-1">
          {lines.map((l, i) => (
            <div key={l.n} className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${sel === i ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className={`h-2.5 w-2.5 rounded-full ${l.c}`} />
              <button onClick={() => setSel(i)} className="min-w-0 flex-1 text-left">
                <span className="block text-[11.5px] text-foreground">{l.n} line</span>
                <span className="block text-[9.5px] text-muted-foreground">{l.stations} stations - next in {l.eta} min</span>
              </button>
              {sel === i && <button onClick={() => setRiding(riding === l.n ? null : l.n)} className={`${smallBtn} ${riding === l.n ? "border-primary text-primary" : ""}`}>{riding === l.n ? "Get off" : "Board"}</button>}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 4. Stadium gates: crowd levels guide you to the quiet gate. */
export function StadiumGateNav() {
  const [gates, setGates] = useState([
    { g: "Gate A", crowd: 80 }, { g: "Gate B", crowd: 45 }, { g: "Gate C", crowd: 20 },
  ]);
  const [picked, setPicked] = useState<string | null>(null);
  const tone = (c: number) => (c > 60 ? "text-red-600" : c > 30 ? "text-amber-600" : "text-emerald-600");
  const best = gates.reduce((a, b) => (b.crowd < a.crowd ? b : a));
  return (
    <Stage hint="Pick a gate: the least crowded one is flagged for you.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={DoorIcon} size={13} className="text-muted-foreground" /> Chinnaswamy entry
          </p>
          <span className="text-[10px] text-muted-foreground">Best: {best.g}</span>
        </div>
        <div className="space-y-1">
          {gates.map((x) => (
            <button key={x.g} onClick={() => setPicked(x.g)} className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors ${picked === x.g ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className="flex-1 text-[11.5px] text-foreground">{x.g} {x.g === best.g && <span className="text-[9px] font-semibold text-emerald-600">quietest</span>}</span>
              <span className={`text-[10px] font-bold tabular-nums ${tone(x.crowd)}`}>{x.crowd}%</span>
            </button>
          ))}
        </div>
        {picked && <p className="pt-2 text-center text-[10px] text-muted-foreground">Head to {picked} - {gates.find((g) => g.g === picked)?.crowd}% busy</p>}
      </div>
    </Stage>
  );
}

/* 5. Blood bank: request units from a group, stock decrements. */
export function BloodBankNav() {
  const [groups, setGroups] = useState([
    { t: "O+", u: 12 }, { t: "B+", u: 7 }, { t: "AB-", u: 2 }, { t: "A+", u: 9 },
  ]);
  const [sel, setSel] = useState(0);
  const [req, setReq] = useState(0);
  const ask = () => {
    setGroups((gs) => gs.map((g, i) => (i === sel && g.u > 0 ? { ...g, u: g.u - 1 } : g)));
    setReq((r) => r + 1);
  };
  return (
    <Stage hint="Request a unit: the group's stock drops live.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={DropletIcon} size={13} className="text-muted-foreground" /> Blood bank
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{req} requested</span>
        </div>
        <div className="mb-2 grid grid-cols-4 gap-1">
          {groups.map((g, i) => (
            <button key={g.t} onClick={() => setSel(i)} className={`rounded-lg border px-1 py-1.5 text-center transition-all active:scale-95 ${sel === i ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className="block text-[10px] font-bold text-foreground">{g.t}</span>
              <span className={`block text-[9px] tabular-nums ${g.u <= 2 ? "font-bold text-red-600" : "text-muted-foreground"}`}>{g.u}u</span>
            </button>
          ))}
        </div>
        <button onClick={ask} disabled={groups[sel].u === 0} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>Request 1 unit of {groups[sel].t}</button>
      </div>
    </Stage>
  );
}

/* 6. Darshan slots: book a slot, wait time and count update. */
export function TempleQueueNav() {
  const [slots, setSlots] = useState([
    { t: "6:00 AM", wait: 15, left: 40 }, { t: "8:30 AM", wait: 45, left: 12 }, { t: "11:00 AM", wait: 30, left: 25 },
  ]);
  const [sel, setSel] = useState(1);
  const [booked, setBooked] = useState<string | null>(null);
  const book = () => {
    setBooked(slots[sel].t);
    setSlots((ss) => ss.map((s, i) => (i === sel ? { ...s, left: s.left - 1 } : s)));
  };
  return (
    <Stage hint="Book a darshan slot: seats left and the banner update.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Clock01Icon} size={13} className="text-muted-foreground" /> Darshan slots
          </p>
          {booked && <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-600">{booked}</span>}
        </div>
        <div className="space-y-1">
          {slots.map((s, i) => (
            <button key={s.t} onClick={() => setSel(i)} className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors ${sel === i ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className="flex-1 text-[11.5px] text-foreground">{s.t}</span>
              <span className="text-[9.5px] text-muted-foreground">{s.wait}m wait</span>
              <span className={`text-[9.5px] tabular-nums ${s.left < 15 ? "font-bold text-amber-600" : "text-muted-foreground"}`}>{s.left} left</span>
            </button>
          ))}
        </div>
        <button onClick={book} className={`${smallBtn} mt-2 w-full justify-center`}>Book {slots[sel].t} slot</button>
      </div>
    </Stage>
  );
}

/* 7. Trek trails: start a trail, distance progress advances. */
export function TrailTrekNav() {
  const trails = [
    { n: "Skandagiri", d: 8, lvl: "Easy" },
    { n: "Kudremukh", d: 18, lvl: "Hard" },
    { n: "Anthargange", d: 5, lvl: "Easy" },
  ];
  const [sel, setSel] = useState(0);
  const [km, setKm] = useState(0);
  const t = trails[sel];
  const hike = () => setKm((k) => Math.min(t.d, k + 2));
  return (
    <Stage hint="Pick a trail and hike it two km at a time.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={MapsIcon} size={13} className="text-muted-foreground" /> Weekend treks
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{km}/{t.d} km</span>
        </div>
        <div className="mb-2 flex gap-1">
          {trails.map((x, i) => (
            <button key={x.n} onClick={() => { setSel(i); setKm(0); }} className={`flex-1 rounded-lg border px-1 py-1 text-center transition-all active:scale-95 ${sel === i ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className="block truncate text-[9.5px] font-semibold text-foreground">{x.n}</span>
              <span className="block text-[8.5px] text-muted-foreground">{x.d} km - {x.lvl}</span>
            </button>
          ))}
        </div>
        <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-muted">
          <motion.div animate={{ width: `${(km / t.d) * 100}%` }} transition={{ duration: 0.3, ease: EASE_OUT }} className="h-full bg-emerald-500" />
        </div>
        {km < t.d ? (
          <button onClick={hike} className={`${smallBtn} w-full justify-center`}>Hike 2 km</button>
        ) : (
          <p className="text-center text-[11px] font-medium text-emerald-600">Summit reached - {t.n}</p>
        )}
      </div>
    </Stage>
  );
}

/* 8. Courier branches: pick a branch, cutoff and slot follow. */
export function CourierBranchNav() {
  const branches = [
    { n: "HSR hub", cutoff: "6:00 PM", slots: 12 },
    { n: "Koramangala", cutoff: "5:30 PM", slots: 4 },
    { n: "Whitefield", cutoff: "7:00 PM", slots: 20 },
  ];
  const [sel, setSel] = useState(0);
  const [dropped, setDropped] = useState(0);
  const drop = () => {
    setDropped((d) => d + 1);
  };
  const b = branches[sel];
  return (
    <Stage hint="Choose a branch and drop a parcel: the counter moves.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={PackageIcon} size={13} className="text-muted-foreground" /> Drop a parcel
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{dropped} dropped</span>
        </div>
        <div className="space-y-1">
          {branches.map((x, i) => (
            <button key={x.n} onClick={() => setSel(i)} className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors ${sel === i ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className="flex-1 truncate text-[11.5px] text-foreground">{x.n}</span>
              <span className="text-[9.5px] text-muted-foreground">cutoff {x.cutoff}</span>
              <span className="text-[9.5px] tabular-nums text-muted-foreground">{x.slots} slots</span>
            </button>
          ))}
        </div>
        <button onClick={drop} className={`${smallBtn} mt-2 w-full justify-center`}>Drop at {b.n} before {b.cutoff}</button>
      </div>
    </Stage>
  );
}
