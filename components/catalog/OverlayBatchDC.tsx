"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Baby01Icon,
  CheckmarkCircle02Icon,
  ChefIcon,
  FirstAidKitIcon,
  Home03Icon,
  MoonIcon,
  SecurityCheckIcon,
  StethoscopeIcon,
} from "@hugeicons/core-free-icons";

/* Batch 106 - Overlays. Home staffing and care services: option sheets      */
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

export function PatientCareSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Care shifts really change the fee.">
      <CareStage title="Patient care at home" icon={StethoscopeIcon} openLabel="Hire caretaker" blurb="Trained caretakers for bedridden and recovering patients." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Patient caretaker" icon={StethoscopeIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Day shift", d: "8 hours", fee: "₹900/day" }, { n: "Night shift", d: "12 hours", fee: "₹1,200/night" }, { n: "Full day", d: "24 hours", fee: "₹1,800/day" }]}
        cta={(o) => `Hire - ${o.fee}`} done={(o) => `${o.n} caretaker assigned`} />
    </Stage>
  );
}
export function AttendantHireSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Attendant plans really change the fee.">
      <CareStage title="Hospital attendant" icon={FirstAidKitIcon} openLabel="Book attendant" blurb="Attendants for hospital stays and discharge support." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Hospital attendant" icon={FirstAidKitIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Visiting hours", d: "4 hours", fee: "₹400" }, { n: "Overnight", d: "in hospital", fee: "₹900/night" }, { n: "Full admission", d: "till discharge", fee: "₹1,500/day" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} attendant booked`} />
    </Stage>
  );
}
export function NightWatchSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Watch plans really change the fee.">
      <CareStage title="Night watch service" icon={MoonIcon} openLabel="Book night watch" blurb="Night watchmen for houses during travel and functions." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Night watch" icon={MoonIcon} onClose={() => setOpen(false)}
        opts={[{ n: "One night", d: "10 PM - 6 AM", fee: "₹500" }, { n: "Week cover", d: "7 nights", fee: "₹3,000" }, { n: "Month plan", d: "villa rounds", fee: "₹11,000" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} watch booked`} />
    </Stage>
  );
}
export function BabysitSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Sitting hours really change the fee.">
      <CareStage title="Babysitting on call" icon={Baby01Icon} openLabel="Book babysitter" blurb="Verified babysitters for evenings, functions and travel." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Babysitter" icon={Baby01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "3 hours", d: "evening out", fee: "₹450" }, { n: "Full day", d: "9 AM - 6 PM", fee: "₹1,000" }, { n: "Overnight", d: "with infant care", fee: "₹1,500" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} sitter confirmed`} />
    </Stage>
  );
}
export function NannyCareSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Nanny plans really change the fee.">
      <CareStage title="Monthly nanny" icon={Home03Icon} openLabel="Hire nanny" blurb="Live-in and daytime nannies for infants and toddlers." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Nanny plan" icon={Home03Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Daytime nanny", d: "8 hours daily", fee: "₹14,000/mo" }, { n: "Live-in nanny", d: "with meals", fee: "₹20,000/mo" }, { n: "Newborn japa", d: "45 days", fee: "₹35,000" }]}
        cta={(o) => `Hire - ${o.fee}`} done={(o) => `${o.n} requested`} />
    </Stage>
  );
}
export function CookOnCallSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Cook visits really change the fee.">
      <CareStage title="Cook on call" icon={ChefIcon} openLabel="Book a cook" blurb="Cooks for daily meals, functions and special cuisines." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Cook booking" icon={ChefIcon} onClose={() => setOpen(false)}
        opts={[{ n: "One visit", d: "lunch or dinner", fee: "₹400" }, { n: "Both meals", d: "same day", fee: "₹700" }, { n: "Function cook", d: "up to 50 plates", fee: "₹2,500" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} cook booked`} />
    </Stage>
  );
}
export function MaidAgencySheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Maid plans really change the fee.">
      <CareStage title="Maid agency" icon={Home03Icon} openLabel="Find a maid" blurb="Verified maids for cleaning, washing and utensils." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Maid plan" icon={Home03Icon} onClose={() => setOpen(false)}
        opts={[{ n: "One task", d: "utensils or sweep", fee: "₹2,500/mo" }, { n: "Two tasks", d: "daily visit", fee: "₹4,000/mo" }, { n: "Full house help", d: "half day", fee: "₹7,500/mo" }]}
        cta={(o) => `Hire - ${o.fee}`} done={(o) => `${o.n} maid matched`} />
    </Stage>
  );
}
export function SecurityGuardSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Guard postings really change the fee.">
      <CareStage title="Security guard agency" icon={SecurityCheckIcon} openLabel="Post a guard" blurb="Guards for gates, godowns, events and ATMs." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Guard posting" icon={SecurityCheckIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Event guard", d: "one evening", fee: "₹800" }, { n: "Gate duty", d: "12-hour shift", fee: "₹900/day" }, { n: "Monthly guard", d: "with reliever", fee: "₹24,000/mo" }]}
        cta={(o) => `Post - ${o.fee}`} done={(o) => `${o.n} guard posted`} />
    </Stage>
  );
}
