"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book01Icon,
  CalculatorIcon,
  ChefHatIcon,
  DoorIcon,
  DropletIcon,
  FireIcon,
  TradeUpIcon,
} from "@hugeicons/core-free-icons";

/* Batch 53 - Menus. Kowalski: origin-at-trigger popovers, ease-out,      */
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

/* 1. Hostel leave: leave-type menu sets the approval rule. */
export function HostelLeaveMenu() {
  const types: Record<string, string> = {
    Weekend: "Auto-approved, back by Sunday 8 PM",
    "Home visit": "Warden approval, 2 days notice",
    Festival: "Office letter needed, up to 5 days",
  };
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("Weekend");
  const [sent, setSent] = useState<string[]>([]);
  return (
    <Stage hint="Pick a leave type: the rules and button follow.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DoorIcon} size={13} className="text-muted-foreground" /> Hostel leave
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Type: {type}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(types).map((t) => (
                  <button key={t} onClick={() => { setType(t); setOpen(false); }} className={menuItem}>{t}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] leading-relaxed text-foreground">{types[type]}</p>
        <button onClick={() => setSent((s) => (s.includes(type) ? s : [...s, type]))} disabled={sent.includes(type)} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>
          {sent.includes(type) ? "Leave applied" : `Apply for ${type.toLowerCase()} leave`}
        </button>
      </div>
    </Stage>
  );
}

/* 2. Tuition subjects: toggle subjects in the menu, fee adds up. */
export function TuitionSubjectMenu() {
  const subjects: Record<string, number> = { Maths: 800, Science: 800, English: 600, Kannada: 500 };
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string[]>(["Maths"]);
  const total = picked.reduce((s, k) => s + subjects[k], 0);
  const toggle = (k: string) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  return (
    <Stage hint="Add subjects from the menu: the monthly fee updates.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Book01Icon} size={13} className="text-muted-foreground" /> Class 9 tuition
          </p>
          <span className="text-[11px] font-bold tabular-nums text-primary">₹{total.toLocaleString("en-IN")}/mo</span>
        </div>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Subjects ({picked.length})</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(subjects).map((k) => (
                  <button key={k} onClick={() => toggle(k)} className={menuItem}>
                    <span className={`h-2 w-2 rounded-full ${picked.includes(k) ? "bg-emerald-500" : "bg-muted"}`} />
                    <span className="flex-1">{k}</span><span className="text-[9px] text-muted-foreground">₹{subjects[k]}</span>
                  </button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="flex flex-wrap gap-1">
          {picked.map((k) => (
            <span key={k} className="rounded-full bg-primary/10 px-2 py-0.5 text-[9.5px] font-semibold text-primary">{k}</span>
          ))}
          {picked.length === 0 && <span className="text-[10px] text-muted-foreground">No subjects picked</span>}
        </div>
      </div>
    </Stage>
  );
}

/* 3. Library membership: type menu shows deposit and book limit. */
export function LibraryMembershipMenu() {
  const types: Record<string, { deposit: number; books: number }> = {
    Student: { deposit: 200, books: 2 },
    General: { deposit: 500, books: 4 },
    Senior: { deposit: 300, books: 3 },
  };
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("Student");
  const [joined, setJoined] = useState(false);
  const t = types[type];
  return (
    <Stage hint="Compare membership types, then join the library.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Book01Icon} size={13} className="text-muted-foreground" /> City library card
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Type: {type}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(types).map((k) => (
                  <button key={k} onClick={() => { setType(k); setOpen(false); }} className={menuItem}>{k}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="text-center text-[15px] font-bold tabular-nums text-foreground">₹{t.deposit} deposit</p>
        <p className="pb-2 text-center text-[10px] text-muted-foreground">borrow {t.books} books for 21 days</p>
        <button onClick={() => setJoined((j) => !j)} className={`${smallBtn} w-full justify-center ${joined ? "border-primary text-primary" : ""}`}>{joined ? `Joined as ${type}` : "Get the card"}</button>
      </div>
    </Stage>
  );
}

/* 4. Farmer loan: crop menu shows eligible amount and rate. */
export function FarmerLoanMenu() {
  const crops: Record<string, { max: number; rate: string }> = {
    Paddy: { max: 150000, rate: "4%" },
    Ragi: { max: 100000, rate: "4%" },
    Sugarcane: { max: 250000, rate: "7%" },
  };
  const [open, setOpen] = useState(false);
  const [crop, setCrop] = useState("Paddy");
  const c = crops[crop];
  return (
    <Stage hint="Pick the crop: KCC eligibility and rate follow.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TradeUpIcon} size={13} className="text-muted-foreground" /> Kisan credit card
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Crop: {crop}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(crops).map((k) => (
                  <button key={k} onClick={() => { setCrop(k); setOpen(false); }} className={menuItem}>{k}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="rounded-lg border border-border p-2 text-[11px]">
          <div className="flex justify-between"><span className="text-muted-foreground">Max loan</span><span className="font-bold tabular-nums text-foreground">₹{c.max.toLocaleString("en-IN")}</span></div>
          <div className="flex justify-between pt-0.5"><span className="text-muted-foreground">Interest</span><span className="font-semibold tabular-nums text-emerald-600">{c.rate}/yr</span></div>
        </div>
      </div>
    </Stage>
  );
}

/* 5. LPG booking: agency menu shows refill price and subsidy. */
export function LpgBookingMenu() {
  const agencies: Record<string, { price: number; subsidy: number }> = {
    Indane: { price: 905, subsidy: 0 },
    "HP Gas": { price: 910, subsidy: 0 },
    "Bharat Gas": { price: 908, subsidy: 0 },
  };
  const [open, setOpen] = useState(false);
  const [agency, setAgency] = useState("Indane");
  const [booked, setBooked] = useState<string | null>(null);
  const a = agencies[agency];
  return (
    <Stage hint="Pick the agency and book the refill cylinder.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FireIcon} size={13} className="text-muted-foreground" /> LPG refill
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Agency: {agency}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(agencies).map((k) => (
                  <button key={k} onClick={() => { setAgency(k); setOpen(false); }} className={menuItem}>{k}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[11px] text-foreground">14.2 kg refill: <span className="font-bold tabular-nums">₹{a.price}</span></p>
        <button onClick={() => setBooked(`${agency} refill booked - delivery in 2 days`)} className={`${smallBtn} w-full justify-center`}>Book refill</button>
        {booked && <p className="pt-1 text-center text-[9.5px] text-primary">{booked}</p>}
      </div>
    </Stage>
  );
}

/* 6. Chit fund: amount menu sets the pool and the auction. */
export function ChitFundMenu() {
  const amounts: Record<string, { members: number; pool: string }> = {
    "₹1,000/mo": { members: 20, pool: "₹20,000" },
    "₹2,000/mo": { members: 25, pool: "₹50,000" },
    "₹5,000/mo": { members: 20, pool: "₹1,00,000" },
  };
  const [open, setOpen] = useState(false);
  const [amt, setAmt] = useState("₹2,000/mo");
  const [joined, setJoined] = useState(false);
  const c = amounts[amt];
  return (
    <Stage hint="Choose a chit size: pool and members update.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={CalculatorIcon} size={13} className="text-muted-foreground" /> Seema chit funds
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Chit: {amt}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(amounts).map((k) => (
                  <button key={k} onClick={() => { setAmt(k); setOpen(false); }} className={menuItem}>{k}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="text-center text-[14px] font-bold tabular-nums text-foreground">Pool {c.pool}</p>
        <p className="pb-2 text-center text-[10px] text-muted-foreground">{c.members} members - auction 1st Sunday</p>
        <button onClick={() => setJoined((j) => !j)} className={`${smallBtn} w-full justify-center ${joined ? "border-primary text-primary" : ""}`}>{joined ? "Seat confirmed" : "Join this chit"}</button>
      </div>
    </Stage>
  );
}

/* 7. Diet plan: plan menu shows calories and weekly cost. */
export function DietPlanMenu() {
  const plans: Record<string, { kcal: number; cost: number }> = {
    "Veg": { kcal: 1800, cost: 1200 },
    "Egg + veg": { kcal: 2000, cost: 1600 },
    "Non-veg": { kcal: 2200, cost: 2100 },
  };
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState("Egg + veg");
  const p = plans[plan];
  return (
    <Stage hint="Switch diet plans: calories and weekly cost follow.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ChefHatIcon} size={13} className="text-muted-foreground" /> Gym diet plan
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
        <div className="grid grid-cols-2 gap-1">
          <p className="rounded-lg border border-border px-2 py-1.5 text-center text-[11px] text-foreground"><span className="font-bold tabular-nums">{p.kcal}</span> kcal/day</p>
          <p className="rounded-lg border border-border px-2 py-1.5 text-center text-[11px] text-foreground">₹<span className="font-bold tabular-nums">{p.cost.toLocaleString("en-IN")}</span>/week</p>
        </div>
      </div>
    </Stage>
  );
}

/* 8. Blood donor: group menu finds the next donation camp. */
export function BloodDonorMenu() {
  const groups: Record<string, { camp: string; date: string }> = {
    "O+": { camp: "Victoria hospital", date: "Dec 1" },
    "B+": { camp: "Jayadeva blood centre", date: "Dec 3" },
    "AB-": { camp: "Rotary camp, HSR", date: "Dec 7" },
  };
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState("O+");
  const [registered, setRegistered] = useState(false);
  const g = groups[group];
  return (
    <Stage hint="Pick your blood group and register for the camp.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DropletIcon} size={13} className="text-muted-foreground" /> Donate blood
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Group: {group}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(groups).map((k) => (
                  <button key={k} onClick={() => { setGroup(k); setRegistered(false); setOpen(false); }} className={menuItem}>{k}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">Next camp: {g.camp}, <span className="font-semibold">{g.date}</span></p>
        <button onClick={() => setRegistered((r) => !r)} className={`${smallBtn} w-full justify-center ${registered ? "border-primary text-primary" : ""}`}>{registered ? `Registered for ${g.date}` : "Register to donate"}</button>
      </div>
    </Stage>
  );
}
