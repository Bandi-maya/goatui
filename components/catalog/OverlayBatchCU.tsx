"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  File01Icon,
  IdCardIcon,
  Key01Icon,
  LicenseIcon,
  MoneyReceive02Icon,
  PoliceCapIcon,
  StampIcon,
  TrafficLightIcon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 98 - Overlays. RTO counter services: option sheets slide bottom-up  */
/* close top-down; every selection really changes fee and submit state.      */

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

function RtoStage({ title, icon, openLabel, blurb, onOpen }: { title: string; icon: any; openLabel: string; blurb: string; onOpen: () => void }) {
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

export function RcBookSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="RC services really change the fee.">
      <RtoStage title="RC book services" icon={File01Icon} openLabel="Apply at RTO" blurb="Duplicate RC, address change and smart card conversion." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="RC book service" icon={File01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Duplicate RC", d: "lost or damaged", fee: "₹300" }, { n: "Address change", d: "with proof", fee: "₹200" }, { n: "Smart card", d: "old book to card", fee: "₹250" }]}
        cta={(o) => `Apply - ${o.fee}`} done={(o) => `${o.n} applied`} />
    </Stage>
  );
}
export function PollutionCertSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Vehicle type really changes the PUC fee.">
      <RtoStage title="Pollution certificate" icon={TrafficLightIcon} openLabel="Get PUC" blurb="Pollution under control certificate at the test center." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="PUC certificate" icon={TrafficLightIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Two wheeler", d: "petrol", fee: "₹60" }, { n: "Car petrol", d: "4 wheeler", fee: "₹100" }, { n: "Diesel vehicle", d: "smoke test", fee: "₹150" }]}
        cta={(o) => `Test - ${o.fee}`} done={(o) => `PUC issued - ${o.n}`} />
    </Stage>
  );
}
export function VehiclePermitSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Permit types really change the fee.">
      <RtoStage title="Vehicle permit" icon={StampIcon} openLabel="Apply for permit" blurb="Commercial vehicle permits for autos, cabs and goods." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Vehicle permit" icon={StampIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Auto permit", d: "city limits", fee: "₹1,500/yr" }, { n: "Cab permit", d: "all state", fee: "₹3,000/yr" }, { n: "Goods carrier", d: "national", fee: "₹6,000/yr" }]}
        cta={(o) => `Apply - ${o.fee}`} done={(o) => `${o.n} applied`} />
    </Stage>
  );
}
export function VehicleFitnessSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Vehicle class really changes the fitness fee.">
      <RtoStage title="Fitness certificate" icon={Wrench01Icon} openLabel="Book fitness test" blurb="Annual fitness certificate for commercial vehicles." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Fitness certificate" icon={Wrench01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Auto rickshaw", d: "brake + lights", fee: "₹400" }, { n: "Taxi", d: "full check", fee: "₹600" }, { n: "Lorry", d: "loaded test", fee: "₹1,000" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `Fitness booked - ${o.n}`} />
    </Stage>
  );
}
export function HypothecationSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="HP services really change the fee.">
      <RtoStage title="Loan hypothecation" icon={MoneyReceive02Icon} openLabel="Update HP" blurb="Add or remove loan hypothecation on the RC." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Hypothecation" icon={MoneyReceive02Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Add HP", d: "new vehicle loan", fee: "₹500" }, { n: "Remove HP", d: "loan closed, NOC", fee: "₹300" }, { n: "Change financer", d: "refinance", fee: "₹700" }]}
        cta={(o) => `Submit - ${o.fee}`} done={(o) => `${o.n} submitted`} />
    </Stage>
  );
}
export function OwnershipTransferSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Vehicle type really changes the transfer fee.">
      <RtoStage title="Ownership transfer" icon={Key01Icon} openLabel="Transfer ownership" blurb="Transfer vehicle ownership after a resale." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Ownership transfer" icon={Key01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Two wheeler", d: "Form 29, 30", fee: "₹350" }, { n: "Car", d: "with sale deed", fee: "₹600" }, { n: "Commercial", d: "permit transfer too", fee: "₹1,200" }]}
        cta={(o) => `Transfer - ${o.fee}`} done={(o) => `${o.n} transfer filed`} />
    </Stage>
  );
}
export function FancyNumberSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Number tiers really change the auction fee.">
      <RtoStage title="Fancy number booking" icon={LicenseIcon} openLabel="Book fancy number" blurb="Reserve a choice registration number at the RTO auction." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Fancy number" icon={LicenseIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Lucky digit", d: "like 0786", fee: "₹5,000" }, { n: "Repeating", d: "like 1111", fee: "₹15,000" }, { n: "Single digit", d: "like 0001", fee: "₹50,000" }]}
        cta={(o) => `Bid - ${o.fee}`} done={(o) => `${o.n} number booked`} />
    </Stage>
  );
}
export function ChallanPaySheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Challan types really change the fine.">
      <RtoStage title="Traffic challan payment" icon={PoliceCapIcon} openLabel="Pay challan" blurb="Pay pending traffic violation challans online." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Pay challan" icon={PoliceCapIcon} onClose={() => setOpen(false)}
        opts={[{ n: "No helmet", d: "rider + pillion", fee: "₹500" }, { n: "Signal jump", d: "camera proof", fee: "₹1,000" }, { n: "No parking", d: "towed zone", fee: "₹650" }]}
        cta={(o) => `Pay ${o.fee}`} done={(o) => `${o.n} challan paid`} />
    </Stage>
  );
}
