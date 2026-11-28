"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  Coins01Icon,
  Coins02Icon,
  File01Icon,
  Key01Icon,
  PercentCircleIcon,
  PiggyBankIcon,
  SafeIcon,
  SignatureIcon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 94 - Overlays. Bank desk services: option sheets slide bottom-up    */
/* close top-down; every selection really changes rate and submit state.     */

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

function DeskStage({ title, icon, openLabel, blurb, onOpen }: { title: string; icon: any; openLabel: string; blurb: string; onOpen: () => void }) {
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

export function FdOpenSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Tenure really changes the FD rate shown.">
      <DeskStage title="Fixed deposit desk" icon={SafeIcon} openLabel="Open an FD" blurb="Book a fixed deposit at the branch counter. Rates vary by tenure." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Open fixed deposit" icon={SafeIcon} onClose={() => setOpen(false)}
        opts={[{ n: "1 year", d: "short term", fee: "6.5% p.a." }, { n: "3 years", d: "medium term", fee: "7.1% p.a." }, { n: "5 years", d: "tax saver", fee: "7.4% p.a." }]}
        cta={(o) => `Book FD at ${o.fee}`} done={(o) => `FD booked at ${o.fee}`} />
    </Stage>
  );
}
export function RdOpenSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Monthly instalment really changes the RD plan.">
      <DeskStage title="Recurring deposit" icon={PiggyBankIcon} openLabel="Start an RD" blurb="Small monthly savings with a fixed return at maturity." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Start recurring deposit" icon={PiggyBankIcon} onClose={() => setOpen(false)}
        opts={[{ n: "₹500 per month", d: "2 years", fee: "6.8% p.a." }, { n: "₹1,000 per month", d: "3 years", fee: "7.0% p.a." }, { n: "₹2,500 per month", d: "5 years", fee: "7.2% p.a." }]}
        cta={(o) => `Start ${o.n} RD`} done={(o) => `${o.n} RD started`} />
    </Stage>
  );
}
export function NomineeUpdateSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Nominee types submit with a real state change.">
      <DeskStage title="Nominee update" icon={SignatureIcon} openLabel="Update nominee" blurb="Add or change the nominee on your savings account." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Update nominee" icon={SignatureIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Spouse", d: "first nominee", fee: "Free" }, { n: "Child", d: "guardian needed", fee: "Free" }, { n: "Parent", d: "second nominee", fee: "Free" }]}
        cta={(o) => `Add ${o.n} as nominee`} done={(o) => `${o.n} added as nominee`} />
    </Stage>
  );
}
export function ChequeDepositSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Clearing types really change the timeline.">
      <DeskStage title="Cheque deposit" icon={File01Icon} openLabel="Deposit a cheque" blurb="Deposit a cheque at the counter and pick the clearing speed." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Deposit cheque" icon={File01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Local clearing", d: "same day", fee: "Free" }, { n: "Outstation", d: "2-3 days", fee: "₹50" }, { n: "Speed clearing", d: "by 4 PM", fee: "₹100" }]}
        cta={(o) => `Deposit via ${o.n}`} done={(o) => `Cheque deposited - ${o.n}`} />
    </Stage>
  );
}
export function DematAccountSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Account tiers really change the AMC.">
      <DeskStage title="Demat account" icon={Shield01Icon} openLabel="Open demat account" blurb="Open a demat and trading account for shares and bonds." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Open demat account" icon={Shield01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Basic BSDA", d: "holdings under 50k", fee: "₹0 AMC" }, { n: "Regular", d: "full features", fee: "₹300 AMC" }, { n: "Premium", d: "research calls", fee: "₹750 AMC" }]}
        cta={(o) => `Open ${o.n} account`} done={(o) => `${o.n} account opened`} />
    </Stage>
  );
}
export function MutualFundSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Fund types really change the SIP start.">
      <DeskStage title="Mutual fund SIP" icon={Coins01Icon} openLabel="Start a SIP" blurb="Start a monthly SIP in a mutual fund at the bank desk." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Start SIP" icon={Coins01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Index fund", d: "low cost", fee: "₹500/mo" }, { n: "Balanced fund", d: "moderate risk", fee: "₹1,000/mo" }, { n: "ELSS tax saver", d: "3-year lock", fee: "₹1,500/mo" }]}
        cta={(o) => `Start ${o.n} SIP`} done={(o) => `${o.n} SIP started`} />
    </Stage>
  );
}
export function BankLockerSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Locker sizes really change the annual rent.">
      <DeskStage title="Bank locker" icon={Key01Icon} openLabel="Allot a locker" blurb="Allot a safe deposit locker for jewellery and documents." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Allot locker" icon={Key01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Small locker", d: "documents", fee: "₹1,500/yr" }, { n: "Medium locker", d: "jewellery", fee: "₹3,000/yr" }, { n: "Large locker", d: "family use", fee: "₹5,500/yr" }]}
        cta={(o) => `Allot ${o.n}`} done={(o) => `${o.n} allotted`} />
    </Stage>
  );
}
export function PpfAccountSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Deposit amounts really change the PPF plan.">
      <DeskStage title="PPF account" icon={PercentCircleIcon} openLabel="Open PPF account" blurb="Public Provident Fund with 15-year lock-in and tax benefit." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Open PPF account" icon={PercentCircleIcon} onClose={() => setOpen(false)}
        opts={[{ n: "₹500 monthly", d: "minimum plan", fee: "7.1% p.a." }, { n: "₹5,000 monthly", d: "steady saver", fee: "7.1% p.a." }, { n: "₹12,500 monthly", d: "max limit", fee: "7.1% p.a." }]}
        cta={(o) => `Open PPF - ${o.n}`} done={(o) => `PPF opened - ${o.n}`} />
    </Stage>
  );
}
