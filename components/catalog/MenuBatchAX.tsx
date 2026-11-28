"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BicycleIcon,
  CalculatorIcon,
  Car01Icon,
  ChefHatIcon,
  CheckmarkCircle02Icon,
  GraduationCapIcon,
  PackageIcon,
  ZapIcon,
} from "@hugeicons/core-free-icons";

/* Batch 49 - Menus. Kowalski: origin-at-trigger popovers, ease-out,      */
/* press scale, transform-only. Every menu choice really changes state.   */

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
const menuBox = "absolute right-0 top-6 z-10 w-40 rounded-lg border border-border bg-popover p-1 shadow-lg";
const menuItem = "flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] text-foreground transition-colors hover:bg-muted";
const chip = "rounded-full px-2 py-1 text-[10px] font-semibold transition-all active:scale-95";

function PopMenu({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.18, ease: EASE_OUT }} style={{ transformOrigin: "top right" }} className={menuBox} onMouseLeave={onClose}>
      {children}
    </motion.div>
  );
}

/* 1. Tuition fees: plan menu changes the total and the savings line. */
export function TuitionFeeMenu() {
  const plans: Record<string, { per: number; months: number; save: string }> = {
    Monthly: { per: 2000, months: 1, save: "No discount" },
    Quarterly: { per: 5700, months: 3, save: "Save Rs.300" },
    Annual: { per: 21000, months: 12, save: "Save Rs.3,000" },
  };
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState("Quarterly");
  const p = plans[plan];
  return (
    <Stage hint="Compare fee plans from the menu: totals recalculate.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={CalculatorIcon} size={13} className="text-muted-foreground" /> Vidyarthi tuition
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Plan: {plan}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(plans).map((k) => (
                  <button key={k} onClick={() => { setPlan(k); setOpen(false); }} className={menuItem}>{k}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="py-1 text-center text-[18px] font-bold tabular-nums text-foreground">₹{p.per.toLocaleString("en-IN")}</p>
        <p className="text-center text-[10px] text-muted-foreground">for {p.months} month{p.months > 1 ? "s" : ""} - {p.save}</p>
      </div>
    </Stage>
  );
}

/* 2. Ration shop: pick a family member, their quota appears. */
export function RationShopMenu() {
  const members: Record<string, string> = {
    "Amma": "5 kg rice, 2 kg wheat, 1 L oil",
    "Appa": "5 kg rice, 2 kg wheat, 1 L oil",
    "Meera (child)": "3 kg rice, 1 kg wheat",
  };
  const [open, setOpen] = useState(false);
  const [who, setWho] = useState("Amma");
  const [collected, setCollected] = useState<string[]>([]);
  return (
    <Stage hint="Pick a family member and collect their quota.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PackageIcon} size={13} className="text-muted-foreground" /> Fair price shop
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Card: {who}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(members).map((m) => (
                  <button key={m} onClick={() => { setWho(m); setOpen(false); }} className={menuItem}>{m}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[11px] text-foreground">{members[who]}</p>
        <button onClick={() => setCollected((c) => (c.includes(who) ? c : [...c, who]))} disabled={collected.includes(who)} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>
          {collected.includes(who) ? "Collected this month" : `Collect for ${who.split(" ")[0]}`}
        </button>
      </div>
    </Stage>
  );
}

/* 3. Driving school: package menu sets price and mock-test count. */
export function DrivingSchoolMenu() {
  const packs: Record<string, { price: number; tests: number }> = {
    "10 classes": { price: 4500, tests: 1 },
    "20 classes": { price: 8000, tests: 3 },
    "Learner + license": { price: 11000, tests: 5 },
  };
  const [open, setOpen] = useState(false);
  const [pack, setPack] = useState("20 classes");
  const [joined, setJoined] = useState(false);
  const p = packs[pack];
  return (
    <Stage hint="Pick a driving package, then join the batch.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Car01Icon} size={13} className="text-muted-foreground" /> Maruti driving school
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Package: {pack}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(packs).map((k) => (
                  <button key={k} onClick={() => { setPack(k); setOpen(false); }} className={menuItem}>{k}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="text-center text-[16px] font-bold tabular-nums text-foreground">₹{p.price.toLocaleString("en-IN")}</p>
        <p className="pb-2 text-center text-[10px] text-muted-foreground">{p.tests} mock test{p.tests > 1 ? "s" : ""} included</p>
        <button onClick={() => setJoined((j) => !j)} className={`${smallBtn} w-full justify-center ${joined ? "border-primary text-primary" : ""}`}>{joined ? "Joined - 7 AM batch" : "Join 7 AM batch"}</button>
      </div>
    </Stage>
  );
}

/* 4. Solar quote: system-size menu shows subsidy and savings. */
export function SolarQuoteMenu() {
  const sizes: Record<string, { cost: number; subsidy: number; save: number }> = {
    "1 kW": { cost: 65000, subsidy: 30000, save: 900 },
    "3 kW": { cost: 175000, subsidy: 78000, save: 2700 },
    "5 kW": { cost: 285000, subsidy: 78000, save: 4500 },
  };
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState("3 kW");
  const s = sizes[size];
  return (
    <Stage hint="Try each system size: subsidy and savings follow.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ZapIcon} size={13} className="text-muted-foreground" /> Rooftop solar quote
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>System: {size}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(sizes).map((k) => (
                  <button key={k} onClick={() => { setSize(k); setOpen(false); }} className={menuItem}>{k}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="space-y-1 text-[11px]">
          <div className="flex justify-between"><span className="text-muted-foreground">Cost</span><span className="tabular-nums text-foreground">₹{s.cost.toLocaleString("en-IN")}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Subsidy</span><span className="tabular-nums text-emerald-600">-₹{s.subsidy.toLocaleString("en-IN")}</span></div>
          <div className="flex justify-between border-t border-border pt-1"><span className="font-semibold text-foreground">You pay</span><span className="font-bold tabular-nums text-primary">₹{(s.cost - s.subsidy).toLocaleString("en-IN")}</span></div>
        </div>
        <p className="pt-1 text-center text-[9.5px] text-muted-foreground">saves ₹{s.save.toLocaleString("en-IN")}/month on BESCOM</p>
      </div>
    </Stage>
  );
}

/* 5. Catering: cuisine menu and guest stepper price the event. */
export function CateringMenu() {
  const cuisines: Record<string, number> = { "South Indian": 250, "North Indian": 350, "Continental": 550 };
  const [open, setOpen] = useState(false);
  const [cui, setCui] = useState("South Indian");
  const [guests, setGuests] = useState(100);
  const total = cuisines[cui] * guests;
  return (
    <Stage hint="Cuisine plus guest count prices the whole event.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ChefHatIcon} size={13} className="text-muted-foreground" /> Shree caterers
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Cuisine: {cui}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(cuisines).map((k) => (
                  <button key={k} onClick={() => { setCui(k); setOpen(false); }} className={menuItem}>{k}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10.5px] text-muted-foreground">Guests</span>
          <div className="flex items-center gap-1.5">
            <button onClick={() => setGuests((g) => Math.max(25, g - 25))} className={smallBtn}>-</button>
            <span className="text-[11px] font-bold tabular-nums text-foreground">{guests}</span>
            <button onClick={() => setGuests((g) => Math.min(1000, g + 25))} className={smallBtn}>+</button>
          </div>
        </div>
        <p className="rounded-lg bg-primary/5 px-2 py-1.5 text-center text-[12px] font-bold text-foreground">₹{total.toLocaleString("en-IN")} <span className="text-[9.5px] font-normal text-muted-foreground">at ₹{cuisines[cui]}/plate</span></p>
      </div>
    </Stage>
  );
}

/* 6. Bike service: package menu lists what is included. */
export function BikeServiceMenu() {
  const packs: Record<string, { price: number; items: string[] }> = {
    Basic: { price: 499, items: ["Oil change", "Chain lube"] },
    Full: { price: 999, items: ["Oil change", "Brake pads", "Wash"] },
    Annual: { price: 2499, items: ["4 full services", "Pick and drop"] },
  };
  const [open, setOpen] = useState(false);
  const [pack, setPack] = useState("Full");
  const [booked, setBooked] = useState(false);
  const p = packs[pack];
  return (
    <Stage hint="Compare service packages and book one.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BicycleIcon} size={13} className="text-muted-foreground" /> Two-wheeler service
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Package: {pack} - ₹{p.price}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(packs).map((k) => (
                  <button key={k} onClick={() => { setPack(k); setOpen(false); }} className={menuItem}>{k} <span className="ml-auto text-[9px] text-muted-foreground">₹{packs[k].price}</span></button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="mb-2 space-y-0.5">
          {p.items.map((i) => (
            <p key={i} className="flex items-center gap-1 text-[10.5px] text-foreground"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={11} className="text-emerald-600" />{i}</p>
          ))}
        </div>
        <button onClick={() => setBooked((b) => !b)} className={`${smallBtn} w-full justify-center ${booked ? "border-primary text-primary" : ""}`}>{booked ? "Booked for Saturday" : `Book ${pack} service`}</button>
      </div>
    </Stage>
  );
}

/* 7. Exam prep: exam menu sets the weekly study plan. */
export function ExamPrepMenu() {
  const exams: Record<string, { hours: number; focus: string }> = {
    KCET: { hours: 14, focus: "PCM board syllabus" },
    JEE: { hours: 24, focus: "Advanced problem sets" },
    NEET: { hours: 20, focus: "NCERT biology first" },
  };
  const [open, setOpen] = useState(false);
  const [exam, setExam] = useState("JEE");
  const e = exams[exam];
  return (
    <Stage hint="Pick the exam: the weekly plan reshapes itself.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={GraduationCapIcon} size={13} className="text-muted-foreground" /> Exam planner
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Target: {exam}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(exams).map((k) => (
                  <button key={k} onClick={() => { setExam(k); setOpen(false); }} className={menuItem}>{k}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="text-center text-[16px] font-bold tabular-nums text-foreground">{e.hours} hrs/week</p>
        <p className="pb-1 text-center text-[10px] text-muted-foreground">Focus: {e.focus}</p>
        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
          <motion.div animate={{ width: `${(e.hours / 24) * 100}%` }} transition={{ duration: 0.3, ease: EASE_OUT }} className="h-full bg-primary" />
        </div>
      </div>
    </Stage>
  );
}

/* 8. Utility bills: board menu lists dues; pay clears them. */
export function UtilityBillMenu() {
  const bills: Record<string, number> = { BESCOM: 1240, BWSSB: 380, "Piped gas": 620 };
  const [open, setOpen] = useState(false);
  const [paid, setPaid] = useState<string[]>([]);
  const due = Object.entries(bills).filter(([k]) => !paid.includes(k));
  return (
    <Stage hint="Open the bills menu and pay each one off.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={ZapIcon} size={13} className="text-muted-foreground" /> Home bills
          </p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{due.length} due</span>
        </div>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Pay a bill</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(bills).map((k) => (
                  <button key={k} onClick={() => { if (!paid.includes(k)) setPaid((p) => [...p, k]); setOpen(false); }} className={`${menuItem} ${paid.includes(k) ? "opacity-40 line-through" : ""}`}>
                    <span className="flex-1">{k}</span><span className="text-[9px] tabular-nums text-muted-foreground">₹{bills[k]}</span>
                  </button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        {due.length > 0 ? (
          <p className="rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[11px] text-foreground">Total due: <span className="font-bold tabular-nums">₹{due.reduce((s, x) => s + x[1], 0).toLocaleString("en-IN")}</span></p>
        ) : (
          <p className="rounded-lg bg-emerald-500/10 px-2 py-1.5 text-center text-[11px] font-semibold text-emerald-600">All bills paid</p>
        )}
      </div>
    </Stage>
  );
}
