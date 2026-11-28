"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BatteryFullIcon,
  Camera01Icon,
  FuelStationIcon,
  HammerIcon,
  MapsIcon,
  Medicine02Icon,
  SmartPhone01Icon,
  WashingMachineIcon,
} from "@hugeicons/core-free-icons";

/* Batch 64 - Navigation. Kowalski: ease-out, selection indicators,       */
/* press scale, transform-only. Every nav item really navigates or acts.  */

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
      {active && <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-primary" />}
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-foreground">{title}</span>
        <span className="block truncate text-[9px] text-muted-foreground">{sub}</span>
      </span>
      {badge && <span className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-bold tabular-nums text-muted-foreground">{badge}</span>}
    </button>
  );
}

/* 1. Petrol bunk: fuel nav shows rate; filling adds litres to the bill. */
export function PetrolBunkNav() {
  const fuels = [
    { n: "Petrol", r: 104 },
    { n: "Diesel", r: 91 },
    { n: "Premium", r: 118 },
  ];
  const [sel, setSel] = useState(0);
  const [litres, setLitres] = useState(0);
  const total = fuels[sel].r * litres;
  return (
    <Stage hint="Pick a fuel and fill up; the bill follows.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FuelStationIcon} size={13} className="text-muted-foreground" /> Bharath fuels
        </p>
        <div className="space-y-1">
          {fuels.map((f, i) => (
            <NavRow key={f.n} icon={<HugeiconsIcon icon={FuelStationIcon} size={12} className="shrink-0 text-muted-foreground" />} title={f.n} sub={`₹${f.r}/litre`} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setLitres((l) => l + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Fill 1 litre {fuels[sel].n.toLowerCase()}</button>
        {litres > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{litres} L - bill ₹{total}</p>}
      </div>
    </Stage>
  );
}

/* 2. Coffee estate: block nav shows picking days; booking a crew works. */
export function CoffeeEstatesNav() {
  const blocks = [
    { n: "Robusta block A", d: "Picking Dec 5-9", a: "12 acres" },
    { n: "Arabica block B", d: "Picking Dec 12-16", a: "8 acres" },
    { n: "Nursery patch", d: "Saplings ready", a: "2 acres" },
  ];
  const [sel, setSel] = useState(0);
  const [crew, setCrew] = useState<string[]>([]);
  const has = crew.includes(blocks[sel].n);
  return (
    <Stage hint="Pick a block and book the picking crew.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={MapsIcon} size={13} className="text-muted-foreground" /> Coorg estate
        </p>
        <div className="space-y-1">
          {blocks.map((b, i) => (
            <NavRow key={b.n} icon={<HugeiconsIcon icon={MapsIcon} size={12} className="shrink-0 text-muted-foreground" />} title={b.n} sub={`${b.d} - ${b.a}`} active={sel === i} onClick={() => setSel(i)} badge={crew.includes(b.n) ? "Crew" : undefined} />
          ))}
        </div>
        <button onClick={() => setCrew((c) => (has ? c.filter((x) => x !== blocks[sel].n) : [...c, blocks[sel].n]))} className={`${smallBtn} mt-2 w-full justify-center ${has ? "border-primary text-primary" : ""}`}>{has ? "Release crew" : "Book 6-member crew"}</button>
      </div>
    </Stage>
  );
}

/* 3. Laundry: service nav shows rate; adding clothes builds the bill. */
export function LaundryServiceNav() {
  const services = [
    { n: "Wash + fold", r: 60, u: "per kg" },
    { n: "Wash + iron", r: 90, u: "per kg" },
    { n: "Dry clean", r: 180, u: "per piece" },
  ];
  const [sel, setSel] = useState(1);
  const [qty, setQty] = useState(0);
  const s = services[sel];
  return (
    <Stage hint="Pick a service and add load to the slip.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={WashingMachineIcon} size={13} className="text-muted-foreground" /> Ujala laundry
        </p>
        <div className="space-y-1">
          {services.map((x, i) => (
            <NavRow key={x.n} icon={<HugeiconsIcon icon={WashingMachineIcon} size={12} className="shrink-0 text-muted-foreground" />} title={x.n} sub={`₹${x.r} ${x.u}`} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setQty((q) => q + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Add 1 {s.u === "per kg" ? "kg" : "piece"}</button>
        {qty > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{s.n} x{qty} - ₹{s.r * qty}</p>}
      </div>
    </Stage>
  );
}

/* 4. Photo studio: shoot nav shows price; booking blocks the slot. */
export function PhotoStudioNav() {
  const shoots = [
    { n: "Passport photos", p: "₹150 - 8 copies" },
    { n: "Family portrait", p: "₹1,200 - 1 hour" },
    { n: "Event coverage", p: "₹8,000 - half day" },
  ];
  const [sel, setSel] = useState(0);
  const [booked, setBooked] = useState<string | null>(null);
  return (
    <Stage hint="Pick a shoot and book the studio.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Camera01Icon} size={13} className="text-muted-foreground" /> Sri Sai studio
        </p>
        <div className="space-y-1">
          {shoots.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={Camera01Icon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={s.p} active={sel === i} onClick={() => { setSel(i); setBooked(null); }} />
          ))}
        </div>
        <button onClick={() => setBooked(`${shoots[sel].n} - Sat 11 AM`)} className={`${smallBtn} mt-2 w-full justify-center`}>Book slot</button>
        {booked && <p className="pt-1 text-center text-[9.5px] text-primary">{booked}</p>}
      </div>
    </Stage>
  );
}

/* 5. Battery swap: station nav shows range; swapping counts trips. */
export function BatterySwapNav() {
  const stations = [
    { n: "Indiranagar hub", s: "6 packs ready", d: "2.1 km" },
    { n: "HSR junction", s: "2 packs ready", d: "4.8 km" },
    { n: "Koramangala 80ft", s: "9 packs ready", d: "3.5 km" },
  ];
  const [sel, setSel] = useState(2);
  const [swaps, setSwaps] = useState(0);
  return (
    <Stage hint="Pick a station and swap the scooter battery.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BatteryFullIcon} size={13} className="text-muted-foreground" /> Swap stations
        </p>
        <div className="space-y-1">
          {stations.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={BatteryFullIcon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={`${s.s} - ${s.d}`} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setSwaps((s) => s + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Swap at {stations[sel].n}</button>
        {swaps > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{swaps} swap{swaps > 1 ? "s" : ""} - ₹65 each</p>}
      </div>
    </Stage>
  );
}

/* 6. Carpentry: work nav shows rate; ordering a piece adds up. */
export function CarpentryShopNav() {
  const works = [
    { n: "Teak door", p: "₹14,000 - 10 days" },
    { n: "Study table", p: "₹4,500 - 5 days" },
    { n: "Pooja shelf", p: "₹6,200 - 7 days" },
  ];
  const [sel, setSel] = useState(1);
  const [orders, setOrders] = useState<string[]>([]);
  const has = orders.includes(works[sel].n);
  return (
    <Stage hint="Pick a piece and place the order.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={HammerIcon} size={13} className="text-muted-foreground" /> Manjunath woodworks
        </p>
        <div className="space-y-1">
          {works.map((w, i) => (
            <NavRow key={w.n} icon={<HugeiconsIcon icon={HammerIcon} size={12} className="shrink-0 text-muted-foreground" />} title={w.n} sub={w.p} active={sel === i} onClick={() => setSel(i)} badge={orders.includes(w.n) ? "Ordered" : undefined} />
          ))}
        </div>
        <button onClick={() => setOrders((o) => (has ? o : [...o, works[sel].n]))} disabled={has} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>{has ? "Order placed" : "Place order"}</button>
      </div>
    </Stage>
  );
}

/* 7. Recharge plans: plan nav shows data; recharging prints a txn id. */
export function MobileRechargeNav() {
  const plans = [
    { n: "₹239 pack", d: "1.5 GB/day - 28 days" },
    { n: "₹299 pack", d: "2 GB/day - 28 days" },
    { n: "₹839 pack", d: "2 GB/day - 84 days" },
  ];
  const [sel, setSel] = useState(1);
  const [txn, setTxn] = useState<string | null>(null);
  return (
    <Stage hint="Pick a pack and recharge the number.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={SmartPhone01Icon} size={13} className="text-muted-foreground" /> Recharge 98450 XXXXX
        </p>
        <div className="space-y-1">
          {plans.map((p, i) => (
            <NavRow key={p.n} icon={<HugeiconsIcon icon={SmartPhone01Icon} size={12} className="shrink-0 text-muted-foreground" />} title={p.n} sub={p.d} active={sel === i} onClick={() => { setSel(i); setTxn(null); }} />
          ))}
        </div>
        <button onClick={() => setTxn(`TXN-${6600 + sel}`)} className={`${smallBtn} mt-2 w-full justify-center`}>Recharge {plans[sel].n}</button>
        {txn && <p className="pt-1 text-center text-[9.5px] text-primary">{txn} successful</p>}
      </div>
    </Stage>
  );
}

/* 8. Clinic pharmacy: shelf nav shows stock; billing adds strips. */
export function ClinicPharmacyNav() {
  const shelves = [
    { n: "Fever shelf", s: "Paracetamol, ibuprofen" },
    { n: "Diabetic shelf", s: "Metformin, glimepiride" },
    { n: "Baby care", s: "ORS, zinc drops" },
  ];
  const [sel, setSel] = useState(0);
  const [strips, setStrips] = useState(0);
  return (
    <Stage hint="Pick a shelf and bill strips from it.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Medicine02Icon} size={13} className="text-muted-foreground" /> Clinic pharmacy
        </p>
        <div className="space-y-1">
          {shelves.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={Medicine02Icon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={s.s} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setStrips((s) => s + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Bill 1 strip from {shelves[sel].n.toLowerCase()}</button>
        {strips > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{strips} strip{strips > 1 ? "s" : ""} billed</p>}
      </div>
    </Stage>
  );
}
