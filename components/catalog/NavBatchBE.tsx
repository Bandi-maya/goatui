"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AnchorIcon,
  Book01Icon,
  CheckmarkCircle02Icon,
  LandmarkIcon,
  MapsIcon,
  StarIcon,
  ToolsIcon,
  TruckIcon,
  ZapIcon,
} from "@hugeicons/core-free-icons";

/* Batch 56 - Navigation. Kowalski: ease-out, selection indicators,       */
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

/* 1. Cooperative bank: counter nav shows fee; take a token per service. */
export function SahakaraBankNav() {
  const services = [
    { n: "Fixed deposit", fee: "6.75% p.a.", c: "Counter 1" },
    { n: "Gold loan", fee: "9.2% p.a.", c: "Counter 3" },
    { n: "Demand draft", fee: "₹40 flat", c: "Counter 2" },
  ];
  const [sel, setSel] = useState(0);
  const [token, setToken] = useState<number | null>(null);
  return (
    <Stage hint="Pick a counter service and take a token.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={LandmarkIcon} size={13} className="text-muted-foreground" /> Sahakara bank
        </p>
        <div className="space-y-1">
          {services.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={LandmarkIcon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={`${s.fee} - ${s.c}`} active={sel === i} onClick={() => { setSel(i); setToken(null); }} />
          ))}
        </div>
        <button onClick={() => setToken(58 + sel * 3)} className={`${smallBtn} mt-2 w-full justify-center`}>Token for {services[sel].n}</button>
        {token !== null && <p className="pt-1 text-center text-[10px] font-bold text-primary">Token {token} - {services[sel].c}</p>}
      </div>
    </Stage>
  );
}

/* 2. Bus depot: route nav shows time and fare; seat count and book. */
export function KsrtcDepotNav() {
  const routes = [
    { n: "Mysuru", t: "07:15", f: 210 },
    { n: "Mangaluru", t: "08:40", f: 420 },
    { n: "Hubballi", t: "10:05", f: 390 },
  ];
  const [sel, setSel] = useState(1);
  const [seats, setSeats] = useState(1);
  const [booked, setBooked] = useState<string | null>(null);
  const r = routes[sel];
  return (
    <Stage hint="Pick a route, set seats, then book.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TruckIcon} size={13} className="text-muted-foreground" /> Majestic depot 4
        </p>
        <div className="space-y-1">
          {routes.map((x, i) => (
            <NavRow key={x.n} icon={<HugeiconsIcon icon={TruckIcon} size={12} className="shrink-0 text-muted-foreground" />} title={x.n} sub={`Dep ${x.t} - ₹${x.f}`} active={sel === i} onClick={() => { setSel(i); setBooked(null); }} />
          ))}
        </div>
        <div className="mt-2 flex gap-1">
          {[1, 2, 3].map((s) => (
            <button key={s} onClick={() => setSeats(s)} className={`${smallBtn} flex-1 justify-center ${seats === s ? "border-primary text-primary" : ""}`}>{s} seat{s > 1 ? "s" : ""}</button>
          ))}
        </div>
        <button onClick={() => setBooked(`${seats} to ${r.n} - ₹${r.f * seats}`)} className={`${smallBtn} mt-1 w-full justify-center`}>Book ₹{r.f * seats}</button>
        {booked && <p className="pt-1 text-center text-[9.5px] text-primary">{booked}</p>}
      </div>
    </Stage>
  );
}

/* 3. Forest safari: slot nav with vehicle chips; seats left, then book. */
export function ForestSafariNav() {
  const slots = [
    { n: "Morning drive", t: "06:00 - 09:30", left: 6 },
    { n: "Evening drive", t: "15:30 - 18:30", left: 2 },
  ];
  const vehicles = ["Gypsy", "Canter"];
  const [sel, setSel] = useState(0);
  const [veh, setVeh] = useState("Gypsy");
  const [booked, setBooked] = useState<string | null>(null);
  const price = veh === "Gypsy" ? 2600 : 900;
  return (
    <Stage hint="Pick a slot and vehicle, then book the safari.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={MapsIcon} size={13} className="text-muted-foreground" /> Kabini safari
        </p>
        <div className="space-y-1">
          {slots.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={MapsIcon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={`${s.t} - ${s.left} seats left`} active={sel === i} onClick={() => { setSel(i); setBooked(null); }} />
          ))}
        </div>
        <div className="mt-2 flex gap-1">
          {vehicles.map((v) => (
            <button key={v} onClick={() => setVeh(v)} className={`${smallBtn} flex-1 justify-center ${veh === v ? "border-primary text-primary" : ""}`}>{v}</button>
          ))}
        </div>
        <button onClick={() => setBooked(`${slots[sel].n}, ${veh} - ₹${price}`)} className={`${smallBtn} mt-1 w-full justify-center`}>Book ₹{price}</button>
        {booked && <p className="pt-1 text-center text-[9.5px] text-primary">{booked}</p>}
      </div>
    </Stage>
  );
}

/* 4. Community events: event nav shows RSVP counts; join or leave. */
export function KannadaSanghaNav() {
  const events = [
    { n: "Yakshagana night", d: "Sat 7 pm, town hall", c: 84 },
    { n: "Kambala screening", d: "Sun 4 pm, ground", c: 41 },
    { n: "Film evening", d: "Fri 6:30 pm, hall B", c: 27 },
  ];
  const [sel, setSel] = useState(0);
  const [joined, setJoined] = useState<number[]>([]);
  const isIn = joined.includes(sel);
  return (
    <Stage hint="Pick an event and join or leave its RSVP list.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={StarIcon} size={13} className="text-muted-foreground" /> Kannada sangha
        </p>
        <div className="space-y-1">
          {events.map((e, i) => (
            <NavRow key={e.n} icon={<HugeiconsIcon icon={StarIcon} size={12} className="shrink-0 text-muted-foreground" />} title={e.n} sub={e.d} active={sel === i} onClick={() => setSel(i)} badge={`${e.c + (joined.includes(i) ? 1 : 0)}`} />
          ))}
        </div>
        <button onClick={() => setJoined((p) => (isIn ? p.filter((x) => x !== sel) : [...p, sel]))} className={`${smallBtn} mt-2 w-full justify-center ${isIn ? "border-primary text-primary" : ""}`}>{isIn ? "Leave RSVP" : "Join RSVP"}</button>
        <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{events[sel].c + (isIn ? 1 : 0)} going</p>
      </div>
    </Stage>
  );
}

/* 5. Home services: service nav shows rating and base rate; pick a slot. */
export function HomeServiceNav() {
  const services = [
    { n: "Plumber", r: "4.6", b: 249 },
    { n: "Electrician", r: "4.4", b: 199 },
    { n: "Carpenter", r: "4.7", b: 299 },
  ];
  const slots = ["Today 4 pm", "Tomorrow 10 am"];
  const [sel, setSel] = useState(0);
  const [slot, setSlot] = useState(0);
  const [booked, setBooked] = useState<string | null>(null);
  const s = services[sel];
  return (
    <Stage hint="Pick a service and slot, then book the visit.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ToolsIcon} size={13} className="text-muted-foreground" /> Home services
        </p>
        <div className="space-y-1">
          {services.map((x, i) => (
            <NavRow key={x.n} icon={<HugeiconsIcon icon={ToolsIcon} size={12} className="shrink-0 text-muted-foreground" />} title={x.n} sub={`${x.r} rating - from ₹${x.b}`} active={sel === i} onClick={() => { setSel(i); setBooked(null); }} />
          ))}
        </div>
        <div className="mt-2 flex gap-1">
          {slots.map((x, i) => (
            <button key={x} onClick={() => setSlot(i)} className={`${smallBtn} flex-1 justify-center ${slot === i ? "border-primary text-primary" : ""}`}>{x}</button>
          ))}
        </div>
        <button onClick={() => setBooked(`${s.n}, ${slots[slot]} - ₹${s.b}`)} className={`${smallBtn} mt-1 w-full justify-center`}>Book ₹{s.b}</button>
        {booked && <p className="pt-1 text-center text-[9.5px] text-primary">{booked}</p>}
      </div>
    </Stage>
  );
}

/* 6. Power board: service nav shows fee and days; file and get a ref id. */
export function ElectricitySevaNav() {
  const services = [
    { n: "New connection", fee: "₹1,150", d: "7 days" },
    { n: "Name transfer", fee: "₹300", d: "3 days" },
    { n: "Line complaint", fee: "Free", d: "24 hours" },
  ];
  const [sel, setSel] = useState(0);
  const [ref, setRef] = useState<string | null>(null);
  return (
    <Stage hint="Pick a service and file the request to get a reference id.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ZapIcon} size={13} className="text-muted-foreground" /> BESCOM seva
        </p>
        <div className="space-y-1">
          {services.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={ZapIcon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={`${s.fee} - ${s.d}`} active={sel === i} onClick={() => { setSel(i); setRef(null); }} />
          ))}
        </div>
        <button onClick={() => setRef(`BES-${20260 + sel * 7}`)} className={`${smallBtn} mt-2 w-full justify-center`}>File {services[sel].n}</button>
        {ref && <p className="pt-1 text-center text-[10px] font-bold text-primary">Ref {ref} filed</p>}
      </div>
    </Stage>
  );
}

/* 7. Village school: class nav shows teacher and strength; syllabus toggle. */
export function VillageSchoolNav() {
  const classes = [
    { n: "Class 5", t: "Lakshmamma", s: 28, sub: ["Kannada", "Maths", "EVS"] },
    { n: "Class 6", t: "Rangappa sir", s: 31, sub: ["English", "Maths", "Science"] },
    { n: "Class 7", t: "Fathima miss", s: 26, sub: ["Social", "Maths", "Science"] },
  ];
  const [sel, setSel] = useState(1);
  const [open, setOpen] = useState(false);
  const c = classes[sel];
  return (
    <Stage hint="Pick a class and open its subject list.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Book01Icon} size={13} className="text-muted-foreground" /> Govt higher primary
        </p>
        <div className="space-y-1">
          {classes.map((x, i) => (
            <NavRow key={x.n} icon={<HugeiconsIcon icon={Book01Icon} size={12} className="shrink-0 text-muted-foreground" />} title={x.n} sub={`${x.t} - ${x.s} students`} active={sel === i} onClick={() => { setSel(i); setOpen(false); }} />
          ))}
        </div>
        <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} mt-2 w-full justify-center ${open ? "border-primary text-primary" : ""}`}>{open ? "Hide subjects" : `Subjects in ${c.n}`}</button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22, ease: EASE_OUT }} className="overflow-hidden">
              <div className="mt-1 flex flex-wrap gap-1">
                {c.sub.map((s) => (
                  <span key={s} className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground">{s}</span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 8. Fishery dept: scheme nav shows subsidy; apply and count goes up. */
export function FisherySubsidyNav() {
  const schemes = [
    { n: "Boat repair", p: "50%", cap: "up to ₹40k" },
    { n: "Fishing nets", p: "60%", cap: "up to ₹12k" },
    { n: "Ice box", p: "75%", cap: "up to ₹6k" },
  ];
  const [sel, setSel] = useState(0);
  const [applied, setApplied] = useState<number[]>([]);
  const has = applied.includes(sel);
  return (
    <Stage hint="Pick a scheme and apply; apply again to withdraw.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={AnchorIcon} size={13} className="text-muted-foreground" /> Fisheries dept
        </p>
        <div className="space-y-1">
          {schemes.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={AnchorIcon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={`${s.p} subsidy - ${s.cap}`} active={sel === i} onClick={() => setSel(i)} badge={applied.includes(i) ? "Applied" : undefined} />
          ))}
        </div>
        <button onClick={() => setApplied((p) => (has ? p.filter((x) => x !== sel) : [...p, sel]))} className={`${smallBtn} mt-2 w-full justify-center ${has ? "border-primary text-primary" : ""}`}>
          <HugeiconsIcon icon={CheckmarkCircle02Icon} size={10} /> {has ? "Withdraw" : "Apply"}
        </button>
        <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{applied.length} application{applied.length === 1 ? "" : "s"} active</p>
      </div>
    </Stage>
  );
}
