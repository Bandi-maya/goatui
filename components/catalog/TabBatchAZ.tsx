"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BedIcon,
  Car01Icon,
  CheckmarkCircle02Icon,
  CricketBatIcon,
  Dumbbell01Icon,
  FavouriteIcon,
  Tag01Icon,
  ToolsIcon,
  TruckIcon,
} from "@hugeicons/core-free-icons";

/* Batch 51 - Tabs. Kowalski: layoutId pill, keyed panels, ease-out,      */
/* transform-only. Every tab and every action really works.               */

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
const row = "flex items-center justify-between rounded-lg border border-border px-2 py-1.5 text-[11px]";

function TabBar({ id, tabs, cur, set }: { id: string; tabs: string[]; cur: string; set: (t: string) => void }) {
  return (
    <div className="mb-2 flex rounded-full border border-border bg-muted/50 p-0.5">
      {tabs.map((t) => (
        <button key={t} onClick={() => set(t)} className="relative flex-1 rounded-full px-1 py-1 text-[9.5px] font-medium transition-colors">
          {cur === t && <motion.span layoutId={`pill-${id}`} transition={{ duration: 0.25, ease: EASE_OUT }} className="absolute inset-0 rounded-full bg-card shadow-sm" />}
          <span className={`relative z-10 ${cur === t ? "text-foreground" : "text-muted-foreground"}`}>{t}</span>
        </button>
      ))}
    </div>
  );
}

function Panel({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <motion.div key={k} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
      {children}
    </motion.div>
  );
}

/* 1. Cricket academy: age-group tabs show coach, fee and seats. */
export function CricketAcademyTabs() {
  const groups: Record<string, { coach: string; fee: number; seats: number }> = {
    "U-12": { coach: "Prasad sir", fee: 1800, seats: 6 },
    "U-16": { coach: "Vinod sir", fee: 2500, seats: 3 },
    "U-19": { coach: "Rakesh sir", fee: 3200, seats: 0 },
  };
  const [cur, setCur] = useState("U-12");
  const [joined, setJoined] = useState<string[]>([]);
  const g = groups[cur];
  return (
    <Stage hint="Each age group has its own coach and open seats.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={CricketBatIcon} size={13} className="text-muted-foreground" /> Chinnaswamy academy
        </p>
        <TabBar id="acad" tabs={Object.keys(groups)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="rounded-lg border border-border p-2 text-[11px]">
              <p className="font-semibold text-foreground">{g.coach}</p>
              <p className="text-muted-foreground">₹{g.fee.toLocaleString("en-IN")}/month - nets + weekends</p>
              <p className={`pt-1 font-semibold ${g.seats === 0 ? "text-red-600" : "text-emerald-600"}`}>{g.seats === 0 ? "Batch full" : `${g.seats} seats open`}</p>
            </div>
            <button onClick={() => setJoined((j) => (j.includes(cur) ? j : [...j, cur]))} disabled={g.seats === 0 || joined.includes(cur)} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>
              {joined.includes(cur) ? `Joined ${cur}` : g.seats === 0 ? "No seats" : `Join ${cur} batch`}
            </button>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 2. RTO services: service tabs list documents and the fee. */
export function RtoServiceTabs() {
  const services: Record<string, { docs: string; fee: number }> = {
    License: { docs: "Aadhaar, 2 photos, LLR copy", fee: 800 },
    "RC renewal": { docs: "Old RC, insurance, PUC", fee: 600 },
    Permit: { docs: "RC, fitness cert, tax receipt", fee: 1500 },
  };
  const [cur, setCur] = useState("License");
  const [applied, setApplied] = useState<string[]>([]);
  const s = services[cur];
  return (
    <Stage hint="Pick a service: documents and fee line up, then apply.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Car01Icon} size={13} className="text-muted-foreground" /> RTO Koramangala
        </p>
        <TabBar id="rto" tabs={Object.keys(services)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <p className="pb-1 text-[10px] leading-relaxed text-muted-foreground">Bring: {s.docs}</p>
            <div className={row}><span className="text-foreground">Fee</span><span className="font-bold tabular-nums text-foreground">₹{s.fee.toLocaleString("en-IN")}</span></div>
            <button onClick={() => setApplied((a) => (a.includes(cur) ? a : [...a, cur]))} disabled={applied.includes(cur)} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>
              {applied.includes(cur) ? "Application filed" : `Apply for ${cur}`}
            </button>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3. PG hostel: sharing-type tabs show rent and vacancy. */
export function PgHostelTabs() {
  const rooms: Record<string, { rent: number; beds: number }> = {
    Single: { rent: 12000, beds: 1 },
    Double: { rent: 8000, beds: 2 },
    Triple: { rent: 6000, beds: 4 },
  };
  const [cur, setCur] = useState("Double");
  const [held, setHeld] = useState<string[]>([]);
  const r = rooms[cur];
  return (
    <Stage hint="Compare sharing options and hold a bed.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BedIcon} size={13} className="text-muted-foreground" /> Lakshmi gents PG
        </p>
        <TabBar id="pg" tabs={Object.keys(rooms)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className={row}><span className="text-foreground">Rent</span><span className="font-bold tabular-nums text-foreground">₹{r.rent.toLocaleString("en-IN")}/mo</span></div>
            <p className="py-1 text-center text-[10px] text-muted-foreground">{r.beds} bed{r.beds > 1 ? "s" : ""} free - food included</p>
            <button onClick={() => setHeld((h) => (h.includes(cur) ? h.filter((x) => x !== cur) : [...h, cur]))} className={`${smallBtn} w-full justify-center ${held.includes(cur) ? "border-primary text-primary" : ""}`}>
              {held.includes(cur) ? "Bed held - visit Sunday" : `Hold a ${cur} bed`}
            </button>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4. Saree shop: fabric tabs list ranges; wishlist the picks. */
export function SareeShopTabs() {
  const fabrics: Record<string, [string, number][]> = {
    Silk: [["Kanjivaram", 8500], ["Mysore silk", 6200]],
    Cotton: [["Ilkal", 1400], ["Chettinad", 1800]],
    Chiffon: [["Printed", 2200], ["Embroidered", 3900]],
  };
  const [cur, setCur] = useState("Silk");
  const [wish, setWish] = useState<string[]>([]);
  return (
    <Stage hint="Browse fabrics and wishlist the sarees you like.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Tag01Icon} size={13} className="text-muted-foreground" /> Nalli silks
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{wish.length} wishlisted</span>
        </div>
        <TabBar id="saree" tabs={Object.keys(fabrics)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {fabrics[cur].map(([n, p]) => (
                <button key={n} onClick={() => setWish((w) => (w.includes(n) ? w.filter((x) => x !== n) : [...w, n]))} className={`${row} w-full ${wish.includes(n) ? "border-primary" : ""}`}>
                  <span className="text-foreground">{n}</span>
                  <span className="tabular-nums text-muted-foreground">₹{p.toLocaleString("en-IN")}</span>
                </button>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 5. Gym trainers: specialty tabs list trainers and open slots. */
export function GymTrainerTabs() {
  const specs: Record<string, { n: string; slot: string }[]> = {
    Strength: [{ n: "Arvind", slot: "6 AM" }, { n: "Kabir", slot: "7 PM" }],
    Cardio: [{ n: "Divya", slot: "7 AM" }],
    Yoga: [{ n: "Meena", slot: "8 AM" }, { n: "Rohit", slot: "6 PM" }],
  };
  const [cur, setCur] = useState("Strength");
  const [booked, setBooked] = useState<string[]>([]);
  return (
    <Stage hint="Find a trainer by specialty and book a slot.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Dumbbell01Icon} size={13} className="text-muted-foreground" /> Iron paradise gym
        </p>
        <TabBar id="gym" tabs={Object.keys(specs)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {specs[cur].map((t) => (
                <div key={t.n} className={row}>
                  <span className="text-foreground">{t.n} <span className="text-[9px] text-muted-foreground">{t.slot}</span></span>
                  <button onClick={() => setBooked((b) => (b.includes(t.n) ? b.filter((x) => x !== t.n) : [...b, t.n]))} className={`${smallBtn} ${booked.includes(t.n) ? "border-primary text-primary" : ""}`}>{booked.includes(t.n) ? "Booked" : "Book"}</button>
                </div>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 6. Phone repair: problem tabs quote a price and time. */
export function PhoneRepairTabs() {
  const jobs: Record<string, { price: number; time: string }> = {
    Screen: { price: 2400, time: "2 hours" },
    Battery: { price: 1200, time: "1 hour" },
    Board: { price: 4500, time: "2 days" },
  };
  const [cur, setCur] = useState("Screen");
  const [booked, setBooked] = useState(false);
  const j = jobs[cur];
  return (
    <Stage hint="Pick the problem: quote and turnaround update.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ToolsIcon} size={13} className="text-muted-foreground" /> FixMyMobile
        </p>
        <TabBar id="repair" tabs={Object.keys(jobs)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <p className="py-1 text-center text-[16px] font-bold tabular-nums text-foreground">₹{j.price.toLocaleString("en-IN")}</p>
            <p className="pb-2 text-center text-[10px] text-muted-foreground">Ready in {j.time} - 90-day warranty</p>
            <button onClick={() => setBooked((b) => !b)} className={`${smallBtn} w-full justify-center ${booked ? "border-primary text-primary" : ""}`}>{booked ? "Repair booked" : `Book ${cur.toLowerCase()} repair`}</button>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 7. School bus: route tabs list stops with pickup times. */
export function SchoolBusTabs() {
  const routes: Record<string, [string, string][]> = {
    "Route 4": [["HSR layout", "7:10 AM"], ["Agara lake", "7:22 AM"], ["School gate", "7:45 AM"]],
    "Route 7": [["BTM 2nd stage", "7:05 AM"], ["Silk board", "7:20 AM"], ["School gate", "7:40 AM"]],
    "Route 9": [["Bellandur", "7:00 AM"], ["Eco space", "7:18 AM"], ["School gate", "7:42 AM"]],
  };
  const [cur, setCur] = useState("Route 4");
  const [board, setBoard] = useState<string | null>(null);
  return (
    <Stage hint="Pick a route and choose the boarding stop.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TruckIcon} size={13} className="text-muted-foreground" /> School bus
        </p>
        <TabBar id="bus" tabs={Object.keys(routes)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {routes[cur].map(([s, t]) => (
                <button key={s} onClick={() => setBoard(board === s ? null : s)} className={`${row} w-full ${board === s ? "border-primary" : ""}`}>
                  <span className="text-foreground">{s}</span>
                  <span className="tabular-nums text-muted-foreground">{t}</span>
                </button>
              ))}
            </div>
            <p className="pt-1.5 text-center text-[10px] text-muted-foreground">{board ? `Boarding at ${board}` : "Tap your stop"}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 8. Yoga classes: style tabs list batches; join and leave. */
export function YogaClassTabs() {
  const styles: Record<string, { time: string; level: string }> = {
    Hatha: { time: "6:30 AM", level: "Beginner" },
    Ashtanga: { time: "7:30 AM", level: "Intermediate" },
    Pranayama: { time: "8:30 AM", level: "All levels" },
  };
  const [cur, setCur] = useState("Hatha");
  const [joined, setJoined] = useState<string[]>([]);
  const s = styles[cur];
  return (
    <Stage hint="Try a style tab and join its morning batch.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FavouriteIcon} size={13} className="text-muted-foreground" /> Shanti yoga shala
        </p>
        <TabBar id="yoga" tabs={Object.keys(styles)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className={row}><span className="text-foreground">{s.time} daily</span><span className="text-[10px] text-muted-foreground">{s.level}</span></div>
            <button onClick={() => setJoined((j) => (j.includes(cur) ? j.filter((x) => x !== cur) : [...j, cur]))} className={`${smallBtn} mt-2 w-full justify-center ${joined.includes(cur) ? "border-primary text-primary" : ""}`}>
              {joined.includes(cur) ? `Joined ${cur} - leave` : `Join ${cur}`}
            </button>
            <p className="pt-1.5 text-center text-[10px] text-muted-foreground">{joined.length} class{joined.length === 1 ? "" : "es"} joined</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
