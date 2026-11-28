"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  BirdIcon,
  Bone01Icon,
  Car01Icon,
  CatIcon,
  CheckmarkCircle02Icon,
  FishIcon,
  Home03Icon,
  Hospital01Icon,
  ScissorIcon,
} from "@hugeicons/core-free-icons";

/* Batch 114 - Overlays. Pet care services: option sheets      */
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

export function PetGroomingSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Pet grooming: plans really change the fee.">
      <CareStage title="Pet grooming" icon={ScissorIcon} openLabel="Book grooming" blurb="Bath, trim and nail care for dogs and cats." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Pet grooming" icon={ScissorIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Bath only", d: "dog", fee: "₹500" }, { n: "Full groom", d: "trim and nails", fee: "₹900" }, { n: "Cat groom", d: "bath and brush", fee: "₹700" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function PetBoardingSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Pet boarding: plans really change the fee.">
      <CareStage title="Pet boarding" icon={Home03Icon} openLabel="Book boarding" blurb="Safe day and overnight stays while you travel." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Pet boarding" icon={Home03Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Day care", d: "8 hours", fee: "₹400" }, { n: "Overnight", d: "one night", fee: "₹700" }, { n: "Week stay", d: "7 nights", fee: "₹4,200" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function DogTrainingSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Dog training: plans really change the fee.">
      <CareStage title="Dog training" icon={Bone01Icon} openLabel="Join training" blurb="Basic obedience and puppy training." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Dog training" icon={Bone01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Puppy basics", d: "2 weeks", fee: "₹3,000" }, { n: "Obedience", d: "4 weeks", fee: "₹6,000" }, { n: "Home visits", d: "10 days", fee: "₹8,000" }]}
        cta={(o) => `Join - ${o.fee}`} done={(o) => `${o.n} joined`} />
    </Stage>
  );
}
export function PetTaxiSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Pet taxi: plans really change the fee.">
      <CareStage title="Pet taxi" icon={Car01Icon} openLabel="Book pet taxi" blurb="Ride to the vet, groomer or station." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Pet taxi" icon={Car01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Within town", d: "one way", fee: "₹250" }, { n: "To vet", d: "round trip", fee: "₹450" }, { n: "Airport", d: "one way", fee: "₹1,200" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function AquariumCareSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Aquarium care: plans really change the fee.">
      <CareStage title="Aquarium care" icon={FishIcon} openLabel="Book tank care" blurb="Cleaning and water care for home tanks." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Aquarium care" icon={FishIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Small tank", d: "clean", fee: "₹400" }, { n: "Large tank", d: "clean", fee: "₹900" }, { n: "Monthly plan", d: "4 visits", fee: "₹1,400" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function BirdSupplySheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Bird care: plans really change the fee.">
      <CareStage title="Bird care" icon={BirdIcon} openLabel="Book bird visit" blurb="Cage cleaning and check-ups for pet birds." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Bird care" icon={BirdIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Cage clean", d: "one visit", fee: "₹300" }, { n: "Health check", d: "one visit", fee: "₹500" }, { n: "Monthly plan", d: "4 visits", fee: "₹1,000" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function CatSittingSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Cat sitting: plans really change the fee.">
      <CareStage title="Cat sitting" icon={CatIcon} openLabel="Book cat sitter" blurb="Home visits to feed and play with your cat." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Cat sitting" icon={CatIcon} onClose={() => setOpen(false)}
        opts={[{ n: "One visit", d: "30 min", fee: "₹250" }, { n: "Daily visits", d: "7 days", fee: "₹1,500" }, { n: "Overnight", d: "one night", fee: "₹800" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function PetClinicSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Pet clinic: plans really change the fee.">
      <CareStage title="Pet clinic" icon={Hospital01Icon} openLabel="Book clinic slot" blurb="Vaccines and check-ups at the clinic." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Pet clinic" icon={Hospital01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Check-up", d: "20 min", fee: "₹300" }, { n: "Vaccine", d: "one dose", fee: "₹600" }, { n: "Deworming", d: "one dose", fee: "₹200" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
