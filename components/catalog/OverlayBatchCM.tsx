"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  BedIcon,
  Bug01Icon,
  Bug02Icon,
  CheckmarkCircle02Icon,
  ChimneyIcon,
  Home11Icon,
  PlugIcon,
  WaterEnergyIcon,
  WaterPumpIcon,
} from "@hugeicons/core-free-icons";

/* Batch 90 - Overlays. Home deep-service booking: option sheets slide      */
/* bottom-up close top-down; every selection really changes price/state.    */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type Opt = { n: string; d: string; fee: number };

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

const card = "w-full max-w-[260px] rounded-xl border border-border bg-card p-3 text-card-foreground";
const bigBtn = "flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95";

function Sheet({ open, title, icon, onClose, children }: { open: boolean; title: string; icon: any; onClose: () => void; children: React.ReactNode }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="absolute inset-0 z-20 flex items-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} onClick={onClose}>
          <div className="absolute inset-0 bg-black/40" />
          <motion.div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full rounded-t-2xl border border-border bg-card p-4 text-card-foreground"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
          >
            <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-border" />
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <HugeiconsIcon icon={icon} size={16} />
              {title}
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function OptionSheet({ open, title, icon, opts, onClose }: { open: boolean; title: string; icon: any; opts: Opt[]; onClose: () => void }) {
  const [sel, setSel] = useState<number | null>(null);
  const [booked, setBooked] = useState(false);
  const pick = (i: number) => { setSel(i); setBooked(false); };
  return (
    <Sheet open={open} title={title} icon={icon} onClose={onClose}>
      <div className="mb-2 space-y-1.5">
        {opts.map((o, i) => (
          <motion.button
            key={o.n}
            whileTap={{ scale: 0.98 }}
            onClick={() => pick(i)}
            className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors ${sel === i ? "border-primary bg-primary/10" : "border-border bg-muted/40"}`}
          >
            <span>
              <span className="font-semibold">{o.n}</span>
              <span className="ml-1 text-muted-foreground">{o.d}</span>
            </span>
            <span className="font-semibold">₹{o.fee}</span>
          </motion.button>
        ))}
      </div>
      {sel !== null && (
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => setBooked(true)}
          disabled={booked}
          className={`flex w-full items-center justify-center gap-1 rounded-lg py-2 text-xs font-semibold transition-all ${booked ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground"}`}
        >
          {booked ? (
            <><HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} /> Visit booked for ₹{opts[sel].fee}</>
          ) : `Book visit - ₹${opts[sel].fee}`}
        </motion.button>
      )}
    </Sheet>
  );
}

function ServiceStage({ title, icon, openLabel, blurb, onOpen }: { title: string; icon: any; openLabel: string; blurb: string; onOpen: () => void }) {
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
        <HugeiconsIcon icon={icon} size={14} />
        {title}
      </div>
      <div className={card}>
        <p className="text-[11px] leading-snug text-muted-foreground">{blurb}</p>
      </div>
      <motion.button whileTap={{ scale: 0.96 }} transition={{ duration: 0.2, ease: EASE_OUT }} onClick={onOpen} className={bigBtn}>
        {openLabel}
        <HugeiconsIcon icon={ArrowRight01Icon} size={12} />
      </motion.button>
    </div>
  );
}

export function PestControlSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Pick a pest plan; price and booking update for real.">
      <ServiceStage title="Pest control service" icon={Bug01Icon} openLabel="Book pest control" blurb="Cockroach, ant and rodent treatment with a 3-month warranty." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Pest control" icon={Bug01Icon} onClose={() => setOpen(false)} opts={[{ n: "Cockroach gel", d: "kitchen + bathrooms", fee: 799 }, { n: "Full home spray", d: "2BHK general", fee: 1499 }, { n: "Rodent control", d: "traps + bait", fee: 999 }]} />
    </Stage>
  );
}
export function TermiteControlSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Termite plans with real price differences.">
      <ServiceStage title="Termite treatment" icon={Bug02Icon} openLabel="Book termite check" blurb="Drill-and-fill termite treatment for doors, wardrobes and walls." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Termite treatment" icon={Bug02Icon} onClose={() => setOpen(false)} opts={[{ n: "Inspection only", d: "moisture meter scan", fee: 299 }, { n: "Spot treatment", d: "one room", fee: 1199 }, { n: "Full flat barrier", d: "5-year warranty", fee: 4999 }]} />
    </Stage>
  );
}
export function GeyserServiceSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Geyser jobs priced per visit type.">
      <ServiceStage title="Geyser service" icon={WaterEnergyIcon} openLabel="Book geyser service" blurb="Descaling, element change and thermostat checks for storage geysers." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Geyser service" icon={WaterEnergyIcon} onClose={() => setOpen(false)} opts={[{ n: "Descaling", d: "chemical clean", fee: 449 }, { n: "Element change", d: "part extra", fee: 599 }, { n: "New install", d: "with fittings", fee: 899 }]} />
    </Stage>
  );
}
export function ChimneyCleanSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Chimney cleaning tiers with a working book action.">
      <ServiceStage title="Chimney cleaning" icon={ChimneyIcon} openLabel="Book chimney clean" blurb="Suction and filter degreasing for kitchen chimneys." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Chimney cleaning" icon={ChimneyIcon} onClose={() => setOpen(false)} opts={[{ n: "Filter wash", d: "baffle filters", fee: 399 }, { n: "Deep clean", d: "motor + ducts", fee: 699 }, { n: "Auto-clean service", d: "oil collector too", fee: 899 }]} />
    </Stage>
  );
}
export function SumpCleanSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Sump sizes change the quote for real.">
      <ServiceStage title="Sump cleaning" icon={WaterPumpIcon} openLabel="Book sump cleaning" blurb="Underground sump sludge removal and disinfectant wash." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Sump cleaning" icon={WaterPumpIcon} onClose={() => setOpen(false)} opts={[{ n: "5000 L sump", d: "single house", fee: 1200 }, { n: "10000 L sump", d: "large house", fee: 1800 }, { n: "Sump + tank combo", d: "overhead too", fee: 2400 }]} />
    </Stage>
  );
}
export function SepticTankSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Tanker trips price the septic job.">
      <ServiceStage title="Septic tank emptying" icon={Home11Icon} openLabel="Book tanker" blurb="Septic tank emptying with licensed tanker disposal." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Septic tank emptying" icon={Home11Icon} onClose={() => setOpen(false)} opts={[{ n: "One trip", d: "3000 L tanker", fee: 1500 }, { n: "Two trips", d: "deep tank", fee: 2700 }, { n: "Emergency night", d: "within 2 hours", fee: 3500 }]} />
    </Stage>
  );
}
export function IntercomInstallSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Intercom kits with a working booking flow.">
      <ServiceStage title="Intercom installation" icon={PlugIcon} openLabel="Book installation" blurb="Apartment intercom and video door phone installation." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Intercom installation" icon={PlugIcon} onClose={() => setOpen(false)} opts={[{ n: "Audio intercom", d: "2 units", fee: 2499 }, { n: "Video door phone", d: "7 inch screen", fee: 6499 }, { n: "Block-wide system", d: "8 flats", fee: 18999 }]} />
    </Stage>
  );
}
export function SofaShampooSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Seat counts price the shampooing for real.">
      <ServiceStage title="Sofa shampooing" icon={BedIcon} openLabel="Book sofa cleaning" blurb="Foam shampooing and wet-vacuum drying for fabric sofas." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Sofa shampooing" icon={BedIcon} onClose={() => setOpen(false)} opts={[{ n: "3 seater", d: "one sofa", fee: 599 }, { n: "5 seater set", d: "3 + 2", fee: 949 }, { n: "Sofa + carpet", d: "combo deal", fee: 1399 }]} />
    </Stage>
  );
}
