"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Airplane01Icon,
  ArrowRight01Icon,
  Car01Icon,
  CheckmarkCircle02Icon,
  Compass01Icon,
  Globe02Icon,
  Home03Icon,
  Location01Icon,
  Money01Icon,
  MountainIcon,
} from "@hugeicons/core-free-icons";

/* Batch 118 - Overlays. Travel and tour desks: option sheets      */
/* slide bottom-up, close top-down; every choice really changes the quote.   */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type Opt = { n: string; d: string; fee: string };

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

function OptionSheet({ open, title, icon, opts, cta, done, onClose }: { open: boolean; title: string; icon: any; opts: Opt[]; cta: (o: Opt) => string; done: (o: Opt) => string; onClose: () => void }) {
  const [sel, setSel] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const pick = (i: number) => { setSel(i); setSubmitted(false); };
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
            <span className="font-semibold">{o.fee}</span>
          </motion.button>
        ))}
      </div>
      {sel !== null && (
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => setSubmitted(true)}
          disabled={submitted}
          className={`flex w-full items-center justify-center gap-1 rounded-lg py-2 text-xs font-semibold transition-all ${submitted ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground"}`}
        >
          {submitted ? (
            <><HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} /> {done(opts[sel])}</>
          ) : cta(opts[sel])}
        </motion.button>
      )}
    </Sheet>
  );
}

function CareStage({ title, icon, openLabel, blurb, onOpen }: { title: string; icon: any; openLabel: string; blurb: string; onOpen: () => void }) {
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

export function TourPackageSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Tour packages: plans really change the fee.">
      <CareStage title="Tour packages" icon={Globe02Icon} openLabel="Book a package" blurb="Weekend and week-long group tours." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Tour package" icon={Globe02Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Weekend trip", d: "2 nights", fee: "₹4,500" }, { n: "Hill station", d: "4 nights", fee: "₹9,500" }, { n: "Week tour", d: "7 nights", fee: "₹16,000" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function HomestayBookSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Homestay booking: plans really change the fee.">
      <CareStage title="Homestay booking" icon={Home03Icon} openLabel="Book homestay" blurb="Family-run rooms with home food." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Homestay" icon={Home03Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Standard room", d: "per night", fee: "₹1,200" }, { n: "Family room", d: "per night", fee: "₹2,000" }, { n: "Full villa", d: "per night", fee: "₹6,500" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function OutstationCabSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Outstation cab: plans really change the fee.">
      <CareStage title="Outstation cab" icon={Car01Icon} openLabel="Book outstation cab" blurb="One-way and round trip cabs." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Outstation cab" icon={Car01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Hatchback", d: "per km", fee: "₹11" }, { n: "Sedan", d: "per km", fee: "₹14" }, { n: "SUV", d: "per km", fee: "₹19" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function TrekBookingSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Trek booking: plans really change the fee.">
      <CareStage title="Trek booking" icon={MountainIcon} openLabel="Join a trek" blurb="Guided weekend treks with meals." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Trek booking" icon={MountainIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Day trek", d: "1 day", fee: "₹800" }, { n: "Weekend trek", d: "2 days", fee: "₹2,200" }, { n: "Himalayan trek", d: "6 days", fee: "₹9,000" }]}
        cta={(o) => `Join - ${o.fee}`} done={(o) => `${o.n} joined`} />
    </Stage>
  );
}
export function VisaHelpSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Visa help desk: plans really change the fee.">
      <CareStage title="Visa help desk" icon={Location01Icon} openLabel="Book visa help" blurb="Forms, photos and appointment help." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Visa help" icon={Location01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Tourist visa", d: "form help", fee: "₹1,500" }, { n: "Document check", d: "one visit", fee: "₹500" }, { n: "Full service", d: "end to end", fee: "₹4,000" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function ForexDeskSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Forex desk: plans really change the fee.">
      <CareStage title="Forex desk" icon={Money01Icon} openLabel="Book forex" blurb="Currency exchange and travel cards." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Forex desk" icon={Money01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Cash exchange", d: "per order", fee: "₹200" }, { n: "Travel card", d: "per card", fee: "₹400" }, { n: "Doorstep delivery", d: "per order", fee: "₹300" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function FlightDeskSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Flight booking desk: plans really change the fee.">
      <CareStage title="Flight booking desk" icon={Airplane01Icon} openLabel="Book flight help" blurb="Tickets, changes and refunds handled." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Flight desk" icon={Airplane01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "New ticket", d: "service fee", fee: "₹300" }, { n: "Date change", d: "service fee", fee: "₹500" }, { n: "Cancel and refund", d: "service fee", fee: "₹250" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function PilgrimTourSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Pilgrim tours: plans really change the fee.">
      <CareStage title="Pilgrim tours" icon={Compass01Icon} openLabel="Book pilgrim tour" blurb="Temple circuits with stay and meals." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Pilgrim tour" icon={Compass01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Local temples", d: "1 day", fee: "₹900" }, { n: "Tirupati", d: "2 days", fee: "₹3,500" }, { n: "Char Dham", d: "10 days", fee: "₹32,000" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
