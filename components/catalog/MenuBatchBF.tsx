"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book01Icon,
  DoorIcon,
  IdentityCardIcon,
  Medicine02Icon,
  PackageIcon,
  PodiumIcon,
  ShoppingBasket01Icon,
  TruckIcon,
} from "@hugeicons/core-free-icons";

/* Batch 57 - Menus. Kowalski: origin-at-trigger popovers, ease-out,      */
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

/* 1. Mandi price: crop menu sets rate and trend; selling books a lot. */
export function CropPriceMenu() {
  const crops: Record<string, { rate: number; trend: string }> = {
    "Ragi (qtl)": { rate: 3350, trend: "+₹85 this week" },
    "Paddy (qtl)": { rate: 2183, trend: "+₹20 this week" },
    "Copra (qtl)": { rate: 11200, trend: "-₹150 this week" },
  };
  const [open, setOpen] = useState(false);
  const [crop, setCrop] = useState("Ragi (qtl)");
  const [lots, setLots] = useState(0);
  const c = crops[crop];
  return (
    <Stage hint="Pick a crop to see its mandi rate, then book a sale lot.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ShoppingBasket01Icon} size={13} className="text-muted-foreground" /> APMC mandi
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
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">₹{c.rate.toLocaleString("en-IN")} - {c.trend}</p>
        <button onClick={() => setLots((l) => l + 1)} className={`${smallBtn} w-full justify-center`}>Book sale lot</button>
        {lots > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{lots} lot{lots > 1 ? "s" : ""} booked for {crop}</p>}
      </div>
    </Stage>
  );
}

/* 2. Stadium stands: stand menu sets price; booking counts tickets. */
export function StadiumSeatMenu() {
  const stands: Record<string, number> = { "East stand": 400, "West stand": 400, Pavilion: 1500 };
  const [open, setOpen] = useState(false);
  const [stand, setStand] = useState("East stand");
  const [tickets, setTickets] = useState(0);
  return (
    <Stage hint="Pick a stand and book tickets for the match.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PodiumIcon} size={13} className="text-muted-foreground" /> Chinnaswamy t20
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Stand: {stand}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.entries(stands).map(([k, p]) => (
                  <button key={k} onClick={() => { setStand(k); setOpen(false); }} className={menuItem}>{k} - ₹{p}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setTickets((t) => t + 1)} className={`${smallBtn} w-full justify-center`}>Book ₹{stands[stand]}</button>
        {tickets > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{tickets} ticket{tickets > 1 ? "s" : ""} - {stand}</p>}
      </div>
    </Stage>
  );
}

/* 3. Milk routes: route menu shows households; mark delivered per route. */
export function MilkRouteMenu() {
  const routes: Record<string, string> = { "Route 4": "38 homes, 06:00", "Route 7": "52 homes, 06:30", "Route 9": "27 homes, 07:00" };
  const [open, setOpen] = useState(false);
  const [route, setRoute] = useState("Route 4");
  const [done, setDone] = useState<string[]>([]);
  const isDone = done.includes(route);
  return (
    <Stage hint="Pick a route and mark its morning delivery done.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TruckIcon} size={13} className="text-muted-foreground" /> Milk delivery
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{route}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(routes).map((r) => (
                  <button key={r} onClick={() => { setRoute(r); setOpen(false); }} className={menuItem}>{r}{done.includes(r) ? " - done" : ""}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{routes[route]}</p>
        <button onClick={() => setDone((d) => (isDone ? d.filter((x) => x !== route) : [...d, route]))} className={`${smallBtn} w-full justify-center ${isDone ? "border-primary text-primary" : ""}`}>{isDone ? "Undo delivery" : "Mark delivered"}</button>
        <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{done.length}/3 routes done</p>
      </div>
    </Stage>
  );
}

/* 4. Scholarships: scheme menu sets amount and deadline; apply per scheme. */
export function ScholarshipMenu() {
  const schemes: Record<string, string> = {
    Vidyasiri: "₹15,000/yr - closes Jan 31",
    "SSP post-matric": "₹8,000/yr - closes Feb 15",
    "Merit cum means": "₹20,000/yr - closes Dec 30",
  };
  const [open, setOpen] = useState(false);
  const [scheme, setScheme] = useState("Vidyasiri");
  const [applied, setApplied] = useState<string[]>([]);
  const has = applied.includes(scheme);
  return (
    <Stage hint="Pick a scholarship and apply before its deadline.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Book01Icon} size={13} className="text-muted-foreground" /> Scholarships
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Scheme: {scheme}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(schemes).map((s) => (
                  <button key={s} onClick={() => { setScheme(s); setOpen(false); }} className={menuItem}>{s}{applied.includes(s) ? " - applied" : ""}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{schemes[scheme]}</p>
        <button onClick={() => setApplied((a) => (has ? a : [...a, scheme]))} disabled={has} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{has ? "Applied" : "Apply now"}</button>
        <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{applied.length} application{applied.length === 1 ? "" : "s"}</p>
      </div>
    </Stage>
  );
}

/* 5. Jan Aushadhi: medicine menu shows salt and saving; add to basket. */
export function JanAushadhiMenu() {
  const meds: Record<string, { salt: string; price: number; mrp: number }> = {
    "Paracetamol 500": { salt: "Paracetamol", price: 9, mrp: 32 },
    "Atorvastatin 10": { salt: "Atorvastatin", price: 14, mrp: 88 },
    "Metformin 500": { salt: "Metformin", price: 11, mrp: 45 },
  };
  const [open, setOpen] = useState(false);
  const [med, setMed] = useState("Paracetamol 500");
  const [basket, setBasket] = useState(0);
  const m = meds[med];
  return (
    <Stage hint="Pick a generic medicine and add strips to the basket.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Medicine02Icon} size={13} className="text-muted-foreground" /> Jan Aushadhi
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{med}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(meds).map((k) => (
                  <button key={k} onClick={() => { setMed(k); setOpen(false); }} className={menuItem}>{k}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">₹{m.price} vs MRP ₹{m.mrp} - save ₹{m.mrp - m.price}</p>
        <button onClick={() => setBasket((b) => b + 1)} className={`${smallBtn} w-full justify-center`}>Add strip</button>
        {basket > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{basket} strip{basket > 1 ? "s" : ""} in basket</p>}
      </div>
    </Stage>
  );
}

/* 6. Wedding halls: hall menu sets capacity and rent; block a date. */
export function WeddingHallMenu() {
  const halls: Record<string, string> = {
    "AC hall": "500 guests - ₹1.2L/day",
    "Non-AC hall": "350 guests - ₹60k/day",
    "Open lawn": "900 guests - ₹90k/day",
  };
  const [open, setOpen] = useState(false);
  const [hall, setHall] = useState("AC hall");
  const [blocked, setBlocked] = useState<string[]>([]);
  const isB = blocked.includes(hall);
  return (
    <Stage hint="Pick a hall and block it for your date.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DoorIcon} size={13} className="text-muted-foreground" /> Kalyana mantapa
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{hall}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(halls).map((h) => (
                  <button key={h} onClick={() => { setHall(h); setOpen(false); }} className={menuItem}>{h}{blocked.includes(h) ? " - blocked" : ""}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{halls[hall]}</p>
        <button onClick={() => setBlocked((b) => (isB ? b.filter((x) => x !== hall) : [...b, hall]))} className={`${smallBtn} w-full justify-center ${isB ? "border-primary text-primary" : ""}`}>{isB ? "Release date" : "Block for Feb 8"}</button>
        <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{blocked.length} hall{blocked.length === 1 ? "" : "s"} blocked</p>
      </div>
    </Stage>
  );
}

/* 7. Voter services: service menu sets fee and days; submit gives a ref. */
export function VoterServicesMenu() {
  const services: Record<string, string> = {
    "Address change": "Free - 15 days",
    "Duplicate EPIC": "₹25 - 7 days",
    "Name correction": "Free - 30 days",
  };
  const [open, setOpen] = useState(false);
  const [svc, setSvc] = useState("Address change");
  const [refs, setRefs] = useState<string[]>([]);
  const has = refs.includes(svc);
  return (
    <Stage hint="Pick a voter service and submit the form.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={IdentityCardIcon} size={13} className="text-muted-foreground" /> Voter seva
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{svc}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(services).map((s) => (
                  <button key={s} onClick={() => { setSvc(s); setOpen(false); }} className={menuItem}>{s}{refs.includes(s) ? " - submitted" : ""}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{services[svc]}</p>
        <button onClick={() => setRefs((r) => (has ? r : [...r, svc]))} disabled={has} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{has ? "Submitted" : "Submit form 6"}</button>
        {has && <p className="pt-1 text-center text-[10px] font-bold text-primary">Ref ECI-{4100 + refs.indexOf(svc) * 13}</p>}
      </div>
    </Stage>
  );
}

/* 8. Courier rates: mode menu sets the per-kg rate; weight chips add up. */
export function CourierRateMenu() {
  const modes: Record<string, number> = { Surface: 45, Air: 90, Express: 140 };
  const weights = [0.5, 1, 2];
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("Air");
  const [wt, setWt] = useState(1);
  const [booked, setBooked] = useState<string | null>(null);
  const cost = Math.round(modes[mode] * wt);
  return (
    <Stage hint="Pick a mode and weight, then book the pickup.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PackageIcon} size={13} className="text-muted-foreground" /> Courier desk
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Mode: {mode} - ₹{modes[mode]}/kg</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.entries(modes).map(([k, r]) => (
                  <button key={k} onClick={() => { setMode(k); setOpen(false); }} className={menuItem}>{k} - ₹{r}/kg</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="mb-2 flex gap-1">
          {weights.map((w) => (
            <button key={w} onClick={() => setWt(w)} className={`${smallBtn} flex-1 justify-center ${wt === w ? "border-primary text-primary" : ""}`}>{w} kg</button>
          ))}
        </div>
        <button onClick={() => setBooked(`${mode}, ${wt} kg - ₹${cost}`)} className={`${smallBtn} w-full justify-center`}>Book pickup ₹{cost}</button>
        {booked && <p className="pt-1 text-center text-[9.5px] text-primary">{booked}</p>}
      </div>
    </Stage>
  );
}
