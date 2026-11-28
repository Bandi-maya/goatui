"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BatteryCharging01Icon,
  DropletIcon,
  RefrigeratorIcon,
  SnowflakeIcon,
  Tap01Icon,
  Tv01Icon,
  WashingMachineIcon,
  ZapIcon,
} from "@hugeicons/core-free-icons";

/* Batch 82 - Overlays. Kowalski: sheets slide bottom-up, close top-down; */
/* modals scale+fade. Every control works. Theme tokens only.             */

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

const triggerBtn = "flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground transition-all active:scale-95";
const smallBtn = "flex items-center gap-1 rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium transition-all hover:bg-muted active:scale-95";
const chip = "rounded-full px-2 py-1 text-[10px] font-semibold transition-all active:scale-95";
const chipOn = `${chip} bg-primary text-primary-foreground`;
const chipOff = `${chip} bg-muted text-muted-foreground`;

function Sheet({ children, onClose, title }: { children: React.ReactNode; onClose: () => void; title: string }) {
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="absolute inset-0 bg-black/40" onClick={onClose} />
      <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.28, ease: EASE_OUT }} className="absolute inset-x-2 bottom-2 z-10 rounded-t-xl border border-border bg-popover p-3 shadow-xl">
        <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-border" />
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[12px] font-semibold text-foreground">{title}</p>
          <button onClick={onClose} className={smallBtn}>Close</button>
        </div>
        {children}
      </motion.div>
    </>
  );
}

function Modal({ children, onClose, title }: { children: React.ReactNode; onClose: () => void; title: string }) {
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="absolute inset-0 bg-black/40" onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.22, ease: EASE_OUT }} className="absolute z-10 w-[230px] rounded-xl border border-border bg-popover p-3 shadow-xl">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[12px] font-semibold text-foreground">{title}</p>
          <button onClick={onClose} className={smallBtn}>Close</button>
        </div>
        {children}
      </motion.div>
    </>
  );
}

/* 1. Fridge repair: fault chips set the estimate; visit books. */
export function FridgeRepairSheet() {
  const faults: Record<string, number> = { "No cooling": 600, "Gas refill": 1800, "Compressor": 3500 };
  const [open, setOpen] = useState(false);
  const [fault, setFault] = useState("No cooling");
  const [booked, setBooked] = useState(false);
  return (
    <Stage hint="Tell the fault and book the visit.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={RefrigeratorIcon} size={13} /> Fridge repair
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Fridge repair" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(faults).map((f) => (
                <button key={f} onClick={() => { setFault(f); setBooked(false); }} className={fault === f ? chipOn : chipOff}>{f}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{fault} - about ₹{faults[fault].toLocaleString("en-IN")}</p>
            <button onClick={() => setBooked(true)} disabled={booked} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{booked ? "Visit booked - technician by 5 pm" : "Book technician visit"}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 2. TV repair: fault chips set the estimate; sets taken in. */
export function TvRepairSheet() {
  const faults: Record<string, number> = { "No display": 800, "No sound": 400, "Board repair": 1200 };
  const [open, setOpen] = useState(false);
  const [fault, setFault] = useState("No display");
  const [sets, setSets] = useState(0);
  return (
    <Stage hint="Tell the fault and leave the TV.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Tv01Icon} size={13} /> TV repair
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="TV repair bench" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(faults).map((f) => (
                <button key={f} onClick={() => setFault(f)} className={fault === f ? chipOn : chipOff}>{f}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{fault} - about ₹{faults[fault].toLocaleString("en-IN")}</p>
            <button onClick={() => setSets((s) => s + 1)} className={`${smallBtn} w-full justify-center`}>Leave 1 TV with {fault}</button>
            {sets > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{sets} TV in for {fault} - est ₹{(sets * faults[fault]).toLocaleString("en-IN")}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3. Washing machine: fault chips set the estimate; visit books. */
export function WashingMachineSheet() {
  const faults: Record<string, number> = { "Drum jam": 700, "Motor fault": 1500, "Timer stuck": 400 };
  const [open, setOpen] = useState(false);
  const [fault, setFault] = useState("Drum jam");
  const [booked, setBooked] = useState(false);
  return (
    <Stage hint="Tell the fault and book the service.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={WashingMachineIcon} size={13} /> Washing machine
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Washing machine service" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(faults).map((f) => (
                <button key={f} onClick={() => { setFault(f); setBooked(false); }} className={fault === f ? chipOn : chipOff}>{f}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{fault} - about ₹{faults[fault].toLocaleString("en-IN")}</p>
            <button onClick={() => setBooked(true)} disabled={booked} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{booked ? "Service booked - Sunday morning" : "Book service visit"}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4. AC service: job chips set the rate; units serviced. */
export function AcServiceModal() {
  const jobs: Record<string, number> = { "General service": 500, "Gas top-up": 2500, "PCB repair": 1800 };
  const [open, setOpen] = useState(false);
  const [job, setJob] = useState("General service");
  const [units, setUnits] = useState(0);
  return (
    <Stage hint="Pick the job and service the AC.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={SnowflakeIcon} size={13} /> AC service
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="AC service" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(jobs).map((j) => (
                <button key={j} onClick={() => setJob(j)} className={job === j ? chipOn : chipOff}>{j}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{job} - ₹{jobs[job].toLocaleString("en-IN")}/unit</p>
            <button onClick={() => setUnits((u) => u + 1)} className={`${smallBtn} w-full justify-center`}>Service 1 unit - {job}</button>
            {units > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{units} unit{units === 1 ? "" : "s"} {job} - ₹{(units * jobs[job]).toLocaleString("en-IN")}</p>}
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 5. Pump repair: fault chips set the rate; pumps fixed. */
export function PumpRepairSheet() {
  const faults: Record<string, number> = { "Bearing noise": 350, "Coil rewind": 900, "Capacitor weak": 150 };
  const [open, setOpen] = useState(false);
  const [fault, setFault] = useState("Coil rewind");
  const [fixed, setFixed] = useState(0);
  return (
    <Stage hint="Tell the fault and fix the pump.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={DropletIcon} size={13} /> Pump repair
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Pump repair shed" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(faults).map((f) => (
                <button key={f} onClick={() => setFault(f)} className={fault === f ? chipOn : chipOff}>{f}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{fault} - ₹{faults[fault].toLocaleString("en-IN")}</p>
            <button onClick={() => setFixed((x) => x + 1)} className={`${smallBtn} w-full justify-center`}>Fix 1 pump - {fault}</button>
            {fixed > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{fixed} pump{fixed === 1 ? "" : "s"} {fault} - ₹{(fixed * faults[fault]).toLocaleString("en-IN")}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 6. Motor winding: HP chips set the rate; motors wound. */
export function MotorWindingModal() {
  const hps: Record<string, number> = { "0.5 HP": 800, "1 HP": 1200, "2 HP": 2000 };
  const [open, setOpen] = useState(false);
  const [hp, setHp] = useState("1 HP");
  const [wound, setWound] = useState(0);
  return (
    <Stage hint="Pick the HP and rewind the motor.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={ZapIcon} size={13} /> Motor winding
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Motor winding shop" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(hps).map((h) => (
                <button key={h} onClick={() => setHp(h)} className={hp === h ? chipOn : chipOff}>{h}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{hp} rewind - ₹{hps[hp].toLocaleString("en-IN")}</p>
            <button onClick={() => setWound((w) => w + 1)} className={`${smallBtn} w-full justify-center`}>Wind 1 motor of {hp}</button>
            {wound > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{wound} {hp} motor{wound === 1 ? "" : "s"} wound - ₹{(wound * hps[hp]).toLocaleString("en-IN")}</p>}
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 7. Inverter battery: size chips set the price; batteries sold. */
export function InverterBatterySheet() {
  const sizes: Record<string, number> = { "150 Ah": 14000, "200 Ah": 18000, "Water top-up": 200 };
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState("150 Ah");
  const [sold, setSold] = useState(0);
  return (
    <Stage hint="Pick the size and fit the battery.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={BatteryCharging01Icon} size={13} /> Inverter battery
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Inverter battery" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(sizes).map((s) => (
                <button key={s} onClick={() => setSize(s)} className={size === s ? chipOn : chipOff}>{s}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{size} - ₹{sizes[size].toLocaleString("en-IN")}</p>
            <button onClick={() => setSold((x) => x + 1)} className={`${smallBtn} w-full justify-center`}>Fit 1 {size}</button>
            {sold > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{sold} {size} fitted - ₹{(sold * sizes[size]).toLocaleString("en-IN")}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 8. Plumber visit: job chips set the rate; jobs booked. */
export function PlumberVisitSheet() {
  const jobs: Record<string, number> = { "Tap change": 150, "Pipe leak": 400, "Tank cleaning": 600 };
  const [open, setOpen] = useState(false);
  const [job, setJob] = useState("Tap change");
  const [booked, setBooked] = useState(0);
  return (
    <Stage hint="Pick the job and call the plumber.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Tap01Icon} size={13} /> Plumber visit
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Plumber visit" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(jobs).map((j) => (
                <button key={j} onClick={() => setJob(j)} className={job === j ? chipOn : chipOff}>{j}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{job} - ₹{jobs[job].toLocaleString("en-IN")}</p>
            <button onClick={() => setBooked((b) => b + 1)} className={`${smallBtn} w-full justify-center`}>Book 1 {job}</button>
            {booked > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{booked} {job} booked - ₹{(booked * jobs[job]).toLocaleString("en-IN")}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}
