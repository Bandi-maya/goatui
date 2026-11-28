"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CakeIcon,
  ChurchIcon,
  FireIcon,
  FlowerIcon,
  PrinterIcon,
  SmartPhone01Icon,
  SparklesIcon,
  TrophyIcon,
} from "@hugeicons/core-free-icons";

/* Batch 65 - Menus. Kowalski: origin-at-trigger popovers, ease-out,      */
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
const menuBox = "absolute left-0 right-0 top-6 z-10 rounded-lg border border-border bg-popover p-1 shadow-lg";
const menuItem = "flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] text-foreground transition-colors hover:bg-muted";

function PopMenu({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.18, ease: EASE_OUT }} style={{ transformOrigin: "top right" }} className={menuBox} onMouseLeave={onClose}>
      {children}
    </motion.div>
  );
}

/* 1. Church choir: service menu sets practice time; join toggles. */
export function ChurchChoirMenu() {
  const services: Record<string, string> = { "Sunday mass": "Practice Sat 5 PM", "Carol service": "Practice daily 6 PM", "Youth choir": "Practice Sun 8 AM" };
  const [open, setOpen] = useState(false);
  const [svc, setSvc] = useState("Sunday mass");
  const [joined, setJoined] = useState(false);
  return (
    <Stage hint="Pick a choir group and join its practice.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ChurchIcon} size={13} className="text-muted-foreground" /> Parish choir
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{svc}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(services).map((s) => (
                  <button key={s} onClick={() => { setSvc(s); setOpen(false); }} className={menuItem}>{s}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{services[svc]}</p>
        <button onClick={() => setJoined((j) => !j)} className={`${smallBtn} w-full justify-center ${joined ? "border-primary text-primary" : ""}`}>{joined ? "Leave choir" : "Join choir"}</button>
        {joined && <p className="pt-1 text-center text-[9.5px] text-primary">Joined {svc}</p>}
      </div>
    </Stage>
  );
}

/* 2. Bakery: cake menu sets the price; orders add up. */
export function BakeryOrderMenu() {
  const cakes: Record<string, string> = { "Honey cake": "₹35/slice", "Plum cake 1kg": "₹650", "Butterscotch 1kg": "₹550" };
  const [open, setOpen] = useState(false);
  const [cake, setCake] = useState("Honey cake");
  const [orders, setOrders] = useState(0);
  return (
    <Stage hint="Pick a cake and order it.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={CakeIcon} size={13} className="text-muted-foreground" /> Iyengar bakery
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{cake}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.entries(cakes).map(([k, v]) => (
                  <button key={k} onClick={() => { setCake(k); setOpen(false); }} className={menuItem}>{k} - {v}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setOrders((o) => o + 1)} className={`${smallBtn} w-full justify-center`}>Order {cake.toLowerCase()}</button>
        {orders > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{orders} order{orders > 1 ? "s" : ""} - ready by 5 PM</p>}
      </div>
    </Stage>
  );
}

/* 3. Xerox shop: job menu sets the rate; prints add up. */
export function PhotocopyShopMenu() {
  const jobs: Record<string, string> = { "B/W xerox": "₹2/page", "Color print": "₹10/page", "Spiral binding": "₹40/book" };
  const [open, setOpen] = useState(false);
  const [job, setJob] = useState("B/W xerox");
  const [count, setCount] = useState(0);
  return (
    <Stage hint="Pick a job and add pages to the bill.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PrinterIcon} size={13} className="text-muted-foreground" /> Venkatesh xerox
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{job} - {jobs[job]}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.entries(jobs).map(([k, v]) => (
                  <button key={k} onClick={() => { setJob(k); setOpen(false); }} className={menuItem}>{k} - {v}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setCount((c) => c + 1)} className={`${smallBtn} w-full justify-center`}>Add 1 to bill</button>
        {count > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{job} x{count} on bill</p>}
      </div>
    </Stage>
  );
}

/* 4. Beauty parlour: service menu sets price; booking shows the chair. */
export function BeautyParlourMenu() {
  const services: Record<string, string> = { Haircut: "₹150 - chair 2", Facial: "₹600 - chair 1", "Mehendi (both hands)": "₹350 - chair 3" };
  const [open, setOpen] = useState(false);
  const [svc, setSvc] = useState("Haircut");
  const [booked, setBooked] = useState<string | null>(null);
  return (
    <Stage hint="Pick a service and book the chair.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={SparklesIcon} size={13} className="text-muted-foreground" /> Lakme parlour
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{svc}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(services).map((s) => (
                  <button key={s} onClick={() => { setSvc(s); setOpen(false); }} className={menuItem}>{s}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setBooked(`${services[svc]} booked`)} className={`${smallBtn} w-full justify-center`}>Book {svc.toLowerCase()}</button>
        {booked && <p className="pt-1 text-center text-[9.5px] text-primary">{booked}</p>}
      </div>
    </Stage>
  );
}

/* 5. Mobile repair: fault menu sets the quote; job id prints on confirm. */
export function MobileRepairMenu() {
  const faults: Record<string, string> = { "Screen crack": "₹1,800 - 2 hours", "Battery drain": "₹900 - 1 hour", "Charging port": "₹650 - 45 min" };
  const [open, setOpen] = useState(false);
  const [fault, setFault] = useState("Screen crack");
  const [jobId, setJobId] = useState<string | null>(null);
  return (
    <Stage hint="Pick the fault and confirm the repair.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={SmartPhone01Icon} size={13} className="text-muted-foreground" /> Fix-my-mobile
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{fault}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.entries(faults).map(([k, v]) => (
                  <button key={k} onClick={() => { setFault(k); setOpen(false); }} className={menuItem}>{k} - {v}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setJobId(`JOB-${fault.length}${fault.charCodeAt(0) % 10}7`)} className={`${smallBtn} w-full justify-center`}>Confirm repair</button>
        {jobId && <p className="pt-1 text-center text-[9.5px] text-primary">{jobId} - {fault}</p>}
      </div>
    </Stage>
  );
}

/* 6. Flower garlands: garland menu sets price per foot; orders add up. */
export function FlowerGarlandMenu() {
  const garlands: Record<string, string> = { Jasmine: "₹40/ft", "Crossandra (kanakambara)": "₹30/ft", "Rose petals": "₹25/ft" };
  const [open, setOpen] = useState(false);
  const [g, setG] = useState("Jasmine");
  const [feet, setFeet] = useState(0);
  return (
    <Stage hint="Pick a flower and order garland length.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FlowerIcon} size={13} className="text-muted-foreground" /> KR market, shop 14
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{g}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.entries(garlands).map(([k, v]) => (
                  <button key={k} onClick={() => { setG(k); setOpen(false); }} className={menuItem}>{k} - {v}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setFeet((f) => f + 1)} className={`${smallBtn} w-full justify-center`}>Add 1 ft</button>
        {feet > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{feet} ft of {g.toLowerCase()}</p>}
      </div>
    </Stage>
  );
}

/* 7. Gas agency: service menu sets the charge; booking prints a ref. */
export function GasAgencyMenu() {
  const services: Record<string, string> = { "Cylinder refill": "₹1,105 - delivery 2 days", "New connection": "₹2,200 - with stove check", "Regulator change": "₹350 - same day" };
  const [open, setOpen] = useState(false);
  const [svc, setSvc] = useState("Cylinder refill");
  const [ref, setRef] = useState<string | null>(null);
  return (
    <Stage hint="Pick a service and book it with the agency.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FireIcon} size={13} className="text-muted-foreground" /> Shree gas agency
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{svc}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(services).map((s) => (
                  <button key={s} onClick={() => { setSvc(s); setOpen(false); }} className={menuItem}>{s}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{services[svc]}</p>
        <button onClick={() => setRef(`GAS-${svc.length}${svc.charCodeAt(0) % 9}`)} className={`${smallBtn} w-full justify-center`}>Book now</button>
        {ref && <p className="pt-1 text-center text-[9.5px] text-primary">Ref {ref}</p>}
      </div>
    </Stage>
  );
}

/* 8. Sports coaching: sport menu sets fee and days; enroll toggles. */
export function SportsCoachingMenu() {
  const sports: Record<string, string> = { Cricket: "₹1,500/mo - Sat/Sun", Badminton: "₹1,200/mo - Mon/Wed/Fri", Football: "₹1,000/mo - Tue/Thu" };
  const [open, setOpen] = useState(false);
  const [sport, setSport] = useState("Cricket");
  const [enrolled, setEnrolled] = useState(false);
  return (
    <Stage hint="Pick a sport and enroll in the academy.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TrophyIcon} size={13} className="text-muted-foreground" /> Champions academy
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{sport}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(sports).map((s) => (
                  <button key={s} onClick={() => { setSport(s); setOpen(false); }} className={menuItem}>{s}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{sports[sport]}</p>
        <button onClick={() => setEnrolled((e) => !e)} className={`${smallBtn} w-full justify-center ${enrolled ? "border-primary text-primary" : ""}`}>{enrolled ? "Withdraw" : "Enroll"}</button>
        {enrolled && <p className="pt-1 text-center text-[9.5px] text-primary">Enrolled in {sport.toLowerCase()}</p>}
      </div>
    </Stage>
  );
}
