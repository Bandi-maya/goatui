"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  DoorIcon,
  DropletIcon,
  FactoryIcon,
  File01Icon,
  MapsIcon,
  PackageIcon,
  ScissorIcon,
  TradeUpIcon,
} from "@hugeicons/core-free-icons";

/* Batch 60 - Navigation. Kowalski: ease-out, selection indicators,       */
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

/* 1. Areca market: grade nav shows rate and stock; selling books a lot. */
export function ArecaMarketNav() {
  const grades = [
    { n: "Chali", r: "₹42,500/q", s: "18 q in yard" },
    { n: "Rashi", r: "₹38,000/q", s: "9 q in yard" },
    { n: "Bette", r: "₹29,500/q", s: "26 q in yard" },
  ];
  const [sel, setSel] = useState(0);
  const [sold, setSold] = useState<string[]>([]);
  const has = sold.includes(grades[sel].n);
  return (
    <Stage hint="Pick a grade and book your sale at the yard.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TradeUpIcon} size={13} className="text-muted-foreground" /> Shivamogga areca yard
        </p>
        <div className="space-y-1">
          {grades.map((g, i) => (
            <NavRow key={g.n} icon={<HugeiconsIcon icon={TradeUpIcon} size={12} className="shrink-0 text-muted-foreground" />} title={g.n} sub={`${g.r} - ${g.s}`} active={sel === i} onClick={() => setSel(i)} badge={sold.includes(g.n) ? "Booked" : undefined} />
          ))}
        </div>
        <button onClick={() => setSold((s) => (has ? s.filter((x) => x !== grades[sel].n) : [...s, grades[sel].n]))} className={`${smallBtn} mt-2 w-full justify-center ${has ? "border-primary text-primary" : ""}`}>{has ? "Cancel booking" : `Book ${grades[sel].n} sale`}</button>
      </div>
    </Stage>
  );
}

/* 2. Govt exams: exam nav shows date and fee; apply gives a hall ticket. */
export function GovtExamNav() {
  const exams = [
    { n: "KPSC Group C", d: "Mar 8", f: "₹300" },
    { n: "KEA CET", d: "Apr 18", f: "₹650" },
    { n: "FDA recruitment", d: "Feb 22", f: "₹310" },
  ];
  const [sel, setSel] = useState(1);
  const [applied, setApplied] = useState<string[]>([]);
  const has = applied.includes(exams[sel].n);
  return (
    <Stage hint="Pick an exam and apply to get a hall ticket id.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={File01Icon} size={13} className="text-muted-foreground" /> Exam cell
        </p>
        <div className="space-y-1">
          {exams.map((e, i) => (
            <NavRow key={e.n} icon={<HugeiconsIcon icon={File01Icon} size={12} className="shrink-0 text-muted-foreground" />} title={e.n} sub={`${e.d} - fee ${e.f}`} active={sel === i} onClick={() => setSel(i)} badge={applied.includes(e.n) ? "Applied" : undefined} />
          ))}
        </div>
        <button onClick={() => setApplied((a) => (has ? a : [...a, exams[sel].n]))} disabled={has} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>{has ? `HT-${7100 + sel}` : "Apply and pay"}</button>
      </div>
    </Stage>
  );
}

/* 3. Dharmashala: room nav shows rate; booking blocks the night. */
export function DharmashalaNav() {
  const rooms = [
    { n: "Single room", r: "₹250/night", a: "4 free" },
    { n: "Family room", r: "₹500/night", a: "2 free" },
    { n: "Dormitory", r: "₹80/bed", a: "12 beds" },
  ];
  const [sel, setSel] = useState(1);
  const [booked, setBooked] = useState<string | null>(null);
  return (
    <Stage hint="Pick a room type and book tonight's stay.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DoorIcon} size={13} className="text-muted-foreground" /> Dharmashala, temple street
        </p>
        <div className="space-y-1">
          {rooms.map((r, i) => (
            <NavRow key={r.n} icon={<HugeiconsIcon icon={DoorIcon} size={12} className="shrink-0 text-muted-foreground" />} title={r.n} sub={`${r.r} - ${r.a}`} active={sel === i} onClick={() => { setSel(i); setBooked(null); }} />
          ))}
        </div>
        <button onClick={() => setBooked(`${rooms[sel].n} blocked for tonight`)} className={`${smallBtn} mt-2 w-full justify-center`}>Book {rooms[sel].n}</button>
        {booked && <p className="pt-1 text-center text-[9.5px] text-primary">{booked}</p>}
      </div>
    </Stage>
  );
}

/* 4. Weekly santhe: lane nav shows stall count; walk marks it visited. */
export function WeeklySantheNav() {
  const lanes = [
    { n: "Vegetable lane", s: "34 stalls" },
    { n: "Flower lane", s: "11 stalls" },
    { n: "Cloth lane", s: "22 stalls" },
  ];
  const [sel, setSel] = useState(0);
  const [seen, setSeen] = useState<string[]>([]);
  const has = seen.includes(lanes[sel].n);
  return (
    <Stage hint="Walk the santhe lanes and tick them off.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={MapsIcon} size={13} className="text-muted-foreground" /> Thursday santhe
        </p>
        <div className="space-y-1">
          {lanes.map((l, i) => (
            <NavRow key={l.n} icon={<HugeiconsIcon icon={MapsIcon} size={12} className="shrink-0 text-muted-foreground" />} title={l.n} sub={l.s} active={sel === i} onClick={() => setSel(i)} badge={seen.includes(l.n) ? "Seen" : undefined} />
          ))}
        </div>
        <button onClick={() => setSeen((s) => (has ? s : [...s, lanes[sel].n]))} disabled={has} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>{has ? "Lane visited" : "Mark lane visited"}</button>
        <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{seen.length}/3 lanes done</p>
      </div>
    </Stage>
  );
}

/* 5. Canal outlets: distributary nav shows release days; request water. */
export function IrrigationCanalNav() {
  const outlets = [
    { n: "Distributary 4", d: "Mon/Wed release", f: "12 cusecs" },
    { n: "Distributary 7", d: "Tue/Fri release", f: "8 cusecs" },
    { n: "Distributary 9", d: "Daily 6-10 AM", f: "5 cusecs" },
  ];
  const [sel, setSel] = useState(2);
  const [req, setReq] = useState<string[]>([]);
  const has = req.includes(outlets[sel].n);
  return (
    <Stage hint="Pick your outlet and request this week's water.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DropletIcon} size={13} className="text-muted-foreground" /> KRS right bank canal
        </p>
        <div className="space-y-1">
          {outlets.map((o, i) => (
            <NavRow key={o.n} icon={<HugeiconsIcon icon={DropletIcon} size={12} className="shrink-0 text-muted-foreground" />} title={o.n} sub={`${o.d} - ${o.f}`} active={sel === i} onClick={() => setSel(i)} badge={req.includes(o.n) ? "Asked" : undefined} />
          ))}
        </div>
        <button onClick={() => setReq((r) => (has ? r : [...r, outlets[sel].n]))} disabled={has} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>{has ? "Request logged" : "Request water release"}</button>
      </div>
    </Stage>
  );
}

/* 6. Coconut board: product nav shows procurement rate; register lot. */
export function CoconutBoardNav() {
  const products = [
    { n: "Copra", r: "₹10,800/q", m: "MSP procurement" },
    { n: "Coconut oil", r: "₹210/L", m: "Crush rate" },
    { n: "Coir fibre", r: "₹14/kg", m: "Mill gate" },
  ];
  const [sel, setSel] = useState(0);
  const [lots, setLots] = useState(0);
  return (
    <Stage hint="Pick a product and register your lot for pickup.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PackageIcon} size={13} className="text-muted-foreground" /> Coconut board depot
        </p>
        <div className="space-y-1">
          {products.map((p, i) => (
            <NavRow key={p.n} icon={<HugeiconsIcon icon={PackageIcon} size={12} className="shrink-0 text-muted-foreground" />} title={p.n} sub={`${p.r} - ${p.m}`} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setLots((l) => l + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Register {products[sel].n} lot</button>
        {lots > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{lots} lot{lots > 1 ? "s" : ""} registered</p>}
      </div>
    </Stage>
  );
}

/* 7. Weavers' coop: product nav shows looms; ordering books a loom. */
export function WeaversCoopNav() {
  const items = [
    { n: "Ilkal sarees", l: "18 looms", t: "6 days" },
    { n: "Dhotis", l: "9 looms", t: "2 days" },
    { n: "Shirting", l: "5 looms", t: "4 days" },
  ];
  const [sel, setSel] = useState(0);
  const [orders, setOrders] = useState<string[]>([]);
  const has = orders.includes(items[sel].n);
  return (
    <Stage hint="Pick a weave and place the coop order.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ScissorIcon} size={13} className="text-muted-foreground" /> Weavers' co-op
        </p>
        <div className="space-y-1">
          {items.map((x, i) => (
            <NavRow key={x.n} icon={<HugeiconsIcon icon={ScissorIcon} size={12} className="shrink-0 text-muted-foreground" />} title={x.n} sub={`${x.l} - ready in ${x.t}`} active={sel === i} onClick={() => setSel(i)} badge={orders.includes(x.n) ? "Ordered" : undefined} />
          ))}
        </div>
        <button onClick={() => setOrders((o) => (has ? o : [...o, items[sel].n]))} disabled={has} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>{has ? "Order placed" : "Place order"}</button>
      </div>
    </Stage>
  );
}

/* 8. Rice mill: process nav shows the rate; booking a slot prints a token. */
export function RiceMillNav() {
  const steps = [
    { n: "Boiling", r: "₹120/q", q: "2 in queue" },
    { n: "Drying", r: "₹60/q", q: "1 in queue" },
    { n: "Milling", r: "₹180/q", q: "4 in queue" },
  ];
  const [sel, setSel] = useState(2);
  const [token, setToken] = useState<number | null>(null);
  return (
    <Stage hint="Pick a process and take a mill token.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FactoryIcon} size={13} className="text-muted-foreground" /> Gangavathi rice mill
        </p>
        <div className="space-y-1">
          {steps.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={FactoryIcon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={`${s.r} - ${s.q}`} active={sel === i} onClick={() => { setSel(i); setToken(null); }} />
          ))}
        </div>
        <button onClick={() => setToken(210 + sel)} className={`${smallBtn} mt-2 w-full justify-center`}>Token for {steps[sel].n}</button>
        {token !== null && <p className="pt-1 text-center text-[10px] font-bold text-primary">Token {token}</p>}
      </div>
    </Stage>
  );
}
