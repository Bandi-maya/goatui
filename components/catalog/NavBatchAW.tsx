"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AnchorIcon,
  BicycleIcon,
  Book01Icon,
  Camera01Icon,
  Car01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  DoorIcon,
  FactoryIcon,
  FuelIcon,
} from "@hugeicons/core-free-icons";

/* Batch 48 - Navigation. Kowalski: ease-out, layoutId selection, press   */
/* scale, transform-only. Every nav item really navigates or acts.        */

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
const navRow = "flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left text-[11px] transition-all active:scale-[0.98]";

function NavRow({ icon, title, sub, active, onClick, badge }: { icon: React.ReactNode; title: string; sub: string; active: boolean; onClick: () => void; badge?: string }) {
  return (
    <button onClick={onClick} className={`${navRow} relative ${active ? "border-primary bg-primary/5" : "border-border"}`}>
      {active && <motion.span layoutId={undefined} className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-primary" />}
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-foreground">{title}</span>
        <span className="block truncate text-[9px] text-muted-foreground">{sub}</span>
      </span>
      {badge && <span className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-bold tabular-nums text-muted-foreground">{badge}</span>}
    </button>
  );
}

/* 1. Road trip fuel stops: pick the pump where the car fills up. */
export function RoadTripFuelNav() {
  const pumps = [
    { n: "Nelamangala HP", km: "km 28", p: "₹104/L" },
    { n: "Tumkur Indian Oil", km: "km 70", p: "₹103/L" },
    { n: "Sira Reliance", km: "km 122", p: "₹105/L" },
  ];
  const [sel, setSel] = useState(0);
  const [filled, setFilled] = useState<number | null>(null);
  return (
    <Stage hint="Choose a pump on the highway, then fill up there.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FuelIcon} size={13} className="text-muted-foreground" /> Bengaluru to Hubballi
        </p>
        <div className="space-y-1">
          {pumps.map((p, i) => (
            <NavRow key={p.n} icon={<HugeiconsIcon icon={FuelIcon} size={12} className="shrink-0 text-muted-foreground" />} title={p.n} sub={`${p.km} - ${p.p}`} active={sel === i} onClick={() => setSel(i)} badge={filled === i ? "Full tank" : undefined} />
          ))}
        </div>
        <button onClick={() => setFilled(sel)} className={`${smallBtn} mt-2 w-full justify-center`}>{filled === sel ? "Tank filled here" : `Fill up at ${pumps[sel].n.split(" ")[0]}`}</button>
      </div>
    </Stage>
  );
}

/* 2. Factory shifts: shift rail shows machines and their state. */
export function FactoryShiftNav() {
  const shifts: Record<string, { crew: string; machines: [string, string][] }> = {
    "Shift A": { crew: "6 AM - 2 PM", machines: [["Loom 1", "Running"], ["Loom 2", "Running"], ["Dyer", "Idle"]] },
    "Shift B": { crew: "2 PM - 10 PM", machines: [["Loom 1", "Running"], ["Loom 2", "Service"], ["Dyer", "Running"]] },
    "Shift C": { crew: "10 PM - 6 AM", machines: [["Loom 1", "Idle"], ["Loom 2", "Running"], ["Dyer", "Running"]] },
  };
  const [sel, setSel] = useState("Shift A");
  const s = shifts[sel];
  return (
    <Stage hint="Each shift reports its own machine board.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FactoryIcon} size={13} className="text-muted-foreground" /> Textile mill
        </p>
        <div className="mb-2 flex gap-1">
          {Object.keys(shifts).map((k) => (
            <button key={k} onClick={() => setSel(k)} className={`flex-1 rounded-md border px-1 py-1 text-[10px] font-semibold transition-all active:scale-95 ${sel === k ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground"}`}>{k}</button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
            <p className="pb-1 text-[10px] text-muted-foreground">{s.crew}</p>
            <div className="space-y-1">
              {s.machines.map(([m, st]) => (
                <div key={m} className="flex items-center justify-between rounded-md border border-border px-2 py-1 text-[10.5px]">
                  <span className="text-foreground">{m}</span>
                  <span className={`font-semibold ${st === "Running" ? "text-emerald-600" : st === "Service" ? "text-amber-600" : "text-muted-foreground"}`}>{st}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3. Fishing harbor: track a boat, its return ETA surfaces. */
export function MarineHarborNav() {
  const boats = [
    { n: "Sea Pearl", d: "32 nm out", eta: "Back 5 PM" },
    { n: "Mathsyagandha", d: "18 nm out", eta: "Back 2 PM" },
    { n: "Ocean Queen", d: "At dock", eta: "Unloading now" },
  ];
  const [sel, setSel] = useState(2);
  return (
    <Stage hint="Track a boat: its harbor status fills the dock card.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={AnchorIcon} size={13} className="text-muted-foreground" /> Malpe harbor
        </p>
        <div className="space-y-1">
          {boats.map((b, i) => (
            <NavRow key={b.n} icon={<HugeiconsIcon icon={AnchorIcon} size={12} className="shrink-0 text-muted-foreground" />} title={b.n} sub={b.d} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.p key={sel} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="mt-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[11px] font-semibold text-foreground">
            {boats[sel].n}: {boats[sel].eta}
          </motion.p>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4. City cycling: pick a loop, start and finish the ride. */
export function CityCycleNav() {
  const routes = [
    { n: "Cubbon loop", d: "6 km, flat" },
    { n: "Nandi climb", d: "22 km, 400 m up" },
    { n: "Lake circuit", d: "11 km, easy" },
  ];
  const [sel, setSel] = useState(0);
  const [riding, setRiding] = useState<number | null>(null);
  const [done, setDone] = useState<number[]>([]);
  return (
    <Stage hint="Pick a loop, start the ride, then finish it.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BicycleIcon} size={13} className="text-muted-foreground" /> Sunday ride
        </p>
        <div className="space-y-1">
          {routes.map((r, i) => (
            <NavRow key={r.n} icon={<HugeiconsIcon icon={BicycleIcon} size={12} className="shrink-0 text-muted-foreground" />} title={r.n} sub={r.d} active={sel === i} onClick={() => setSel(i)} badge={done.includes(i) ? "Done" : undefined} />
          ))}
        </div>
        <button onClick={() => { if (riding === sel) { setDone((d) => [...d, sel]); setRiding(null); } else setRiding(sel); }} className={`${smallBtn} mt-2 w-full justify-center ${riding === sel ? "border-primary text-primary" : ""}`}>
          {riding === sel ? "Finish ride" : done.includes(sel) ? "Ride again" : `Start ${routes[sel].n}`}
        </button>
        {riding !== null && <p className="pt-1 text-center text-[9.5px] text-primary">Riding {routes[riding].n}...</p>}
      </div>
    </Stage>
  );
}

/* 5. Photowalk: check in at each spot on the walk. */
export function PhotoWalkNav() {
  const spots = ["Flower market", "Old fort wall", "Blue doorway", "Rooftop chai"];
  const [sel, setSel] = useState(0);
  const [checked, setChecked] = useState<number[]>([]);
  const checkIn = () => { if (!checked.includes(sel)) setChecked((c) => [...c, sel]); };
  return (
    <Stage hint="Walk the route: check in at every photo spot.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Camera01Icon} size={13} className="text-muted-foreground" /> Pete photowalk
          </p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{checked.length}/{spots.length} spots</span>
        </div>
        <div className="space-y-1">
          {spots.map((s, i) => (
            <NavRow key={s} icon={<HugeiconsIcon icon={checked.includes(i) ? CheckmarkCircle02Icon : Camera01Icon} size={12} className={`shrink-0 ${checked.includes(i) ? "text-emerald-600" : "text-muted-foreground"}`} />} title={s} sub={`Stop ${i + 1}`} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={checkIn} disabled={checked.includes(sel)} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>{checked.includes(sel) ? "Checked in" : `Check in at ${spots[sel]}`}</button>
        {checked.length === spots.length && <p className="pt-1 text-center text-[9.5px] font-semibold text-emerald-600">Walk complete</p>}
      </div>
    </Stage>
  );
}

/* 6. Library sections: browse a section, reserve a shelf slot. */
export function LibrarySectionNav() {
  const sections: Record<string, { shelves: number; slot: string }> = {
    Fiction: { shelves: 14, slot: "Aisle 2" },
    Science: { shelves: 9, slot: "Aisle 4" },
    Kids: { shelves: 6, slot: "Reading corner" },
  };
  const [sel, setSel] = useState("Fiction");
  const [reserved, setReserved] = useState<string[]>([]);
  const s = sections[sel];
  return (
    <Stage hint="Browse a section and reserve its shelf slot.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Book01Icon} size={13} className="text-muted-foreground" /> City library
        </p>
        <div className="space-y-1">
          {Object.keys(sections).map((k) => (
            <NavRow key={k} icon={<HugeiconsIcon icon={Book01Icon} size={12} className="shrink-0 text-muted-foreground" />} title={k} sub={`${sections[k].shelves} shelves - ${sections[k].slot}`} active={sel === k} onClick={() => setSel(k)} badge={reserved.includes(k) ? "Held" : undefined} />
          ))}
        </div>
        <button onClick={() => setReserved((r) => (r.includes(sel) ? r.filter((x) => x !== sel) : [...r, sel]))} className={`${smallBtn} mt-2 w-full justify-center`}>
          {reserved.includes(sel) ? "Release shelf slot" : `Reserve ${s.slot} (${sel})`}
        </button>
      </div>
    </Stage>
  );
}

/* 7. Gate visitors: approve or turn away people at the gate. */
export function GateVisitorNav() {
  const [visitors, setVisitors] = useState([
    { n: "Delivery - Flipkart", t: "10:15 AM", st: "waiting" },
    { n: "Priya (sister)", t: "10:40 AM", st: "waiting" },
    { n: "Plumber - Urban Co", t: "11 AM", st: "waiting" },
  ]);
  const [sel, setSel] = useState(0);
  const act = (st: string) => setVisitors((v) => v.map((x, i) => (i === sel ? { ...x, st } : x)));
  const v = visitors[sel];
  return (
    <Stage hint="Pick a visitor at the gate, then approve or deny.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DoorIcon} size={13} className="text-muted-foreground" /> Main gate, Block B
        </p>
        <div className="space-y-1">
          {visitors.map((x, i) => (
            <NavRow key={x.n} icon={<HugeiconsIcon icon={DoorIcon} size={12} className="shrink-0 text-muted-foreground" />} title={x.n} sub={x.t} active={sel === i} onClick={() => setSel(i)} badge={x.st !== "waiting" ? x.st : undefined} />
          ))}
        </div>
        <div className="mt-2 flex gap-1">
          <button onClick={() => act("approved")} disabled={v.st !== "waiting"} className={`${smallBtn} flex-1 justify-center border-emerald-500 text-emerald-600 disabled:opacity-40`}>Approve</button>
          <button onClick={() => act("denied")} disabled={v.st !== "waiting"} className={`${smallBtn} flex-1 justify-center border-red-300 text-red-600 disabled:opacity-40`}>Deny</button>
        </div>
      </div>
    </Stage>
  );
}

/* 8. Cab stand: hail the nearest cab, its arrival counts down. */
export function CabStandNav() {
  const cabs = [
    { n: "KA 05 MJ 4412", d: "Mini, 2 min away" },
    { n: "KA 03 AB 8810", d: "Sedan, 5 min away" },
    { n: "KA 51 N 2233", d: "Auto, 1 min away" },
  ];
  const [sel, setSel] = useState(2);
  const [hailed, setHailed] = useState<number | null>(null);
  return (
    <Stage hint="Hail a cab from the stand: the board confirms it.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Car01Icon} size={13} className="text-muted-foreground" /> Majestic cab stand
        </p>
        <div className="space-y-1">
          {cabs.map((c, i) => (
            <NavRow key={c.n} icon={<HugeiconsIcon icon={hailed === i ? Clock01Icon : Car01Icon} size={12} className={`shrink-0 ${hailed === i ? "text-primary" : "text-muted-foreground"}`} />} title={c.n} sub={c.d} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setHailed(hailed === sel ? null : sel)} className={`${smallBtn} mt-2 w-full justify-center`}>
          {hailed === sel ? "Cancel ride" : `Hail ${cabs[sel].n}`}
        </button>
        {hailed !== null && <p className="pt-1 text-center text-[9.5px] text-primary">{cabs[hailed].n} is on the way</p>}
      </div>
    </Stage>
  );
}
