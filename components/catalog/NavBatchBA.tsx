"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BoatIcon,
  CheckmarkCircle02Icon,
  File01Icon,
  MailboxIcon,
  MapsIcon,
  PodiumIcon,
  RouterIcon,
  SatelliteIcon,
  SwimmingIcon,
} from "@hugeicons/core-free-icons";

/* Batch 52 - Navigation. Kowalski: ease-out, selection indicators,       */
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

/* 1. Boating club: pick a boat, duration chips set the price. */
export function BoatingClubNav() {
  const boats: Record<string, number> = { "Pedal boat": 150, "Row boat": 200, "Shikara": 400 };
  const durs = [30, 60];
  const [sel, setSel] = useState("Shikara");
  const [dur, setDur] = useState(30);
  const [booked, setBooked] = useState<string | null>(null);
  const price = (boats[sel] * (dur / 30)) | 0;
  return (
    <Stage hint="Choose a boat and duration, then book the ride.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BoatIcon} size={13} className="text-muted-foreground" /> Ulsoor lake club
        </p>
        <div className="space-y-1">
          {Object.keys(boats).map((b) => (
            <NavRow key={b} icon={<HugeiconsIcon icon={BoatIcon} size={12} className="shrink-0 text-muted-foreground" />} title={b} sub={`₹${boats[b]}/30 min`} active={sel === b} onClick={() => setSel(b)} />
          ))}
        </div>
        <div className="mt-2 flex gap-1">
          {durs.map((d) => (
            <button key={d} onClick={() => setDur(d)} className={`${smallBtn} flex-1 justify-center ${dur === d ? "border-primary text-primary" : ""}`}>{d} min</button>
          ))}
        </div>
        <button onClick={() => setBooked(`${sel}, ${dur} min - ₹${price}`)} className={`${smallBtn} mt-1 w-full justify-center`}>Book for ₹{price}</button>
        {booked && <p className="pt-1 text-center text-[9.5px] text-primary">{booked}</p>}
      </div>
    </Stage>
  );
}

/* 2. Post office: counter nav shows service fee and queue. */
export function PostOfficeNav() {
  const services = [
    { n: "Speed post", fee: "₹45", q: "3 in queue" },
    { n: "Money order", fee: "₹50 + 5%", q: "1 in queue" },
    { n: "Parcel booking", fee: "₹90/kg", q: "5 in queue" },
  ];
  const [sel, setSel] = useState(0);
  const [token, setToken] = useState<number | null>(null);
  return (
    <Stage hint="Pick a counter service and take a token.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={MailboxIcon} size={13} className="text-muted-foreground" /> Indiranagar PO
        </p>
        <div className="space-y-1">
          {services.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={MailboxIcon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={`${s.fee} - ${s.q}`} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setToken(41 + sel)} className={`${smallBtn} mt-2 w-full justify-center`}>Take a token for {services[sel].n}</button>
        {token !== null && <p className="pt-1 text-center text-[10px] font-bold text-primary">Token {token} - counter 2</p>}
      </div>
    </Stage>
  );
}

/* 3. Pool lanes: lane nav shows depth; book a lane for an hour. */
export function PoolLaneNav() {
  const lanes = [
    { n: "Lane 1", d: "4 ft, learners" },
    { n: "Lane 3", d: "6 ft, laps" },
    { n: "Lane 5", d: "8 ft, deep end" },
  ];
  const [sel, setSel] = useState(1);
  const [booked, setBooked] = useState<number[]>([]);
  return (
    <Stage hint="Pick a lane and book your swim hour.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={SwimmingIcon} size={13} className="text-muted-foreground" /> Community pool
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{booked.length} booked</span>
        </div>
        <div className="space-y-1">
          {lanes.map((l, i) => (
            <NavRow key={l.n} icon={<HugeiconsIcon icon={SwimmingIcon} size={12} className="shrink-0 text-muted-foreground" />} title={l.n} sub={l.d} active={sel === i} onClick={() => setSel(i)} badge={booked.includes(i) ? "Yours" : undefined} />
          ))}
        </div>
        <button onClick={() => setBooked((b) => (b.includes(sel) ? b.filter((x) => x !== sel) : [...b, sel]))} className={`${smallBtn} mt-2 w-full justify-center`}>
          {booked.includes(sel) ? `Release ${lanes[sel].n}` : `Book ${lanes[sel].n} - 6 AM`}
        </button>
      </div>
    </Stage>
  );
}

/* 4. DTH packs: pack nav lists channels; subscribe adds to bill. */
export function DthPackNav() {
  const packs = [
    { n: "Kannada basics", c: "42 channels", p: 149 },
    { n: "Sports add-on", c: "12 channels", p: 99 },
    { n: "Kids pack", c: "18 channels", p: 79 },
  ];
  const [sel, setSel] = useState(0);
  const [subs, setSubs] = useState<number[]>([0]);
  const total = subs.reduce((s, i) => s + packs[i].p, 0);
  return (
    <Stage hint="Add packs from the nav: the monthly bill adds up.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={SatelliteIcon} size={13} className="text-muted-foreground" /> DTH recharge
          </p>
          <span className="text-[10px] font-bold tabular-nums text-primary">₹{total}/mo</span>
        </div>
        <div className="space-y-1">
          {packs.map((p, i) => (
            <NavRow key={p.n} icon={<HugeiconsIcon icon={subs.includes(i) ? CheckmarkCircle02Icon : SatelliteIcon} size={12} className={`shrink-0 ${subs.includes(i) ? "text-emerald-600" : "text-muted-foreground"}`} />} title={p.n} sub={`${p.c} - ₹${p.p}/mo`} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setSubs((s) => (s.includes(sel) ? s.filter((x) => x !== sel) : [...s, sel]))} className={`${smallBtn} mt-2 w-full justify-center`}>
          {subs.includes(sel) ? "Remove pack" : "Add pack"}
        </button>
      </div>
    </Stage>
  );
}

/* 5. Sports day: event nav; register and the roster counts. */
export function SportsDayNav() {
  const events = ["100 m sprint", "4x100 relay", "Long jump", "Lemon spoon"];
  const [sel, setSel] = useState(0);
  const [mine, setMine] = useState<string[]>([]);
  return (
    <Stage hint="Register for sports day events from the nav.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={PodiumIcon} size={13} className="text-muted-foreground" /> Sports day, Dec 12
          </p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{mine.length} entered</span>
        </div>
        <div className="space-y-1">
          {events.map((e, i) => (
            <NavRow key={e} icon={<HugeiconsIcon icon={mine.includes(e) ? CheckmarkCircle02Icon : PodiumIcon} size={12} className={`shrink-0 ${mine.includes(e) ? "text-emerald-600" : "text-muted-foreground"}`} />} title={e} sub={`Heats from 9:${10 + i * 5} AM`} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setMine((m) => (m.includes(events[sel]) ? m.filter((x) => x !== events[sel]) : [...m, events[sel]]))} className={`${smallBtn} mt-2 w-full justify-center`}>
          {mine.includes(events[sel]) ? "Withdraw" : "Register"}
        </button>
      </div>
    </Stage>
  );
}

/* 6. Broadband: plan nav compares speeds; select applies it. */
export function BroadbandPlanNav() {
  const plans = [
    { n: "50 Mbps", p: 499, d: "1000 GB" },
    { n: "100 Mbps", p: 699, d: "Unlimited" },
    { n: "300 Mbps", p: 999, d: "Unlimited + OTT" },
  ];
  const [sel, setSel] = useState(1);
  const [active, setActive] = useState(0);
  return (
    <Stage hint="Compare plans and switch the active connection.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={RouterIcon} size={13} className="text-muted-foreground" /> Home broadband
        </p>
        <div className="space-y-1">
          {plans.map((p, i) => (
            <NavRow key={p.n} icon={<HugeiconsIcon icon={RouterIcon} size={12} className="shrink-0 text-muted-foreground" />} title={p.n} sub={`${p.d} - ₹${p.p}/mo`} active={sel === i} onClick={() => setSel(i)} badge={active === i ? "Active" : undefined} />
          ))}
        </div>
        <button onClick={() => setActive(sel)} disabled={active === sel} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>
          {active === sel ? "Current plan" : `Switch to ${plans[sel].n}`}
        </button>
        {active !== 0 && <p className="pt-1 text-center text-[9.5px] text-primary">Now on {plans[active].n} - ₹{plans[active].p}/mo</p>}
      </div>
    </Stage>
  );
}

/* 7. Zoo zones: zone nav shows timings; mark zones visited. */
export function ZooZoneNav() {
  const zones = [
    { n: "Safari", t: "Bus every 20 min" },
    { n: "Bird park", t: "Feeding 11 AM" },
    { n: "Reptile house", t: "Talk at 3 PM" },
    { n: "Butterfly park", t: "Best before noon" },
  ];
  const [sel, setSel] = useState(0);
  const [seen, setSeen] = useState<number[]>([]);
  return (
    <Stage hint="Walk the zoo: tick off each zone you visit.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={MapsIcon} size={13} className="text-muted-foreground" /> Bannerghatta zoo
          </p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{seen.length}/{zones.length} zones</span>
        </div>
        <div className="space-y-1">
          {zones.map((z, i) => (
            <NavRow key={z.n} icon={<HugeiconsIcon icon={seen.includes(i) ? CheckmarkCircle02Icon : MapsIcon} size={12} className={`shrink-0 ${seen.includes(i) ? "text-emerald-600" : "text-muted-foreground"}`} />} title={z.n} sub={z.t} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setSeen((s) => (s.includes(sel) ? s : [...s, sel]))} disabled={seen.includes(sel)} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>
          {seen.includes(sel) ? "Visited" : `Mark ${zones[sel].n} visited`}
        </button>
        {seen.length === zones.length && <p className="pt-1 text-center text-[9.5px] font-semibold text-emerald-600">Full zoo covered</p>}
      </div>
    </Stage>
  );
}

/* 8. Panchayat services: service nav shows fee and timeline. */
export function PanchayatSevaNav() {
  const sevas = [
    { n: "Water connection", f: "₹500", t: "15 days" },
    { n: "Birth certificate", f: "₹50", t: "3 days" },
    { n: "Trade license", f: "₹1,200", t: "30 days" },
  ];
  const [sel, setSel] = useState(1);
  const [applied, setApplied] = useState<number[]>([]);
  return (
    <Stage hint="Apply for panchayat services straight from the nav.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={File01Icon} size={13} className="text-muted-foreground" /> Gram panchayat
        </p>
        <div className="space-y-1">
          {sevas.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={File01Icon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={`${s.f} - ${s.t}`} active={sel === i} onClick={() => setSel(i)} badge={applied.includes(i) ? "Filed" : undefined} />
          ))}
        </div>
        <button onClick={() => setApplied((a) => (a.includes(sel) ? a : [...a, sel]))} disabled={applied.includes(sel)} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>
          {applied.includes(sel) ? "Application filed" : "Apply online"}
        </button>
      </div>
    </Stage>
  );
}
