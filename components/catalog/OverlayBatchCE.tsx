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
export function FridgeRepairSheet({ defaultOpen = false }: { defaultOpen?: boolean } = {}) {
  const faults: Record<string, number> = { "No cooling": 600, "Gas refill": 1800, "Compressor": 3500 };
  const [open, setOpen] = useState(defaultOpen);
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

/* 3. Washing machine: fault chips set the estimate; visit books. */

/* 4. AC service: job chips set the rate; units serviced. */

/* 5. Pump repair: fault chips set the rate; pumps fixed. */

/* 6. Motor winding: HP chips set the rate; motors wound. */

/* 7. Inverter battery: size chips set the price; batteries sold. */

/* 8. Plumber visit: job chips set the rate; jobs booked. */
