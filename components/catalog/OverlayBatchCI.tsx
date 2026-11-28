"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Building01Icon,
  Certificate01Icon,
  CheckmarkCircle02Icon,
  File01Icon,
  Home02Icon,
  IdCardIcon,
  Key01Icon,
  StampIcon,
} from "@hugeicons/core-free-icons";

/* Batch 86 - Overlays. Civic seva counters: option sheets slide bottom-up */
/* close top-down; every selection really changes fee and submit state.    */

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
  const [paid, setPaid] = useState(false);
  const pick = (i: number) => { setSel(i); setPaid(false); };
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
            <span className="font-semibold">{o.fee === 0 ? "Free" : `₹${o.fee}`}</span>
          </motion.button>
        ))}
      </div>
      {sel !== null && (
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => setPaid(true)}
          disabled={paid}
          className={`flex w-full items-center justify-center gap-1 rounded-lg py-2 text-xs font-semibold transition-all ${paid ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground"}`}
        >
          {paid ? (
            <><HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} /> Application submitted</>
          ) : opts[sel].fee === 0 ? "Submit application" : `Pay ₹${opts[sel].fee} and submit`}
        </motion.button>
      )}
    </Sheet>
  );
}

function SevaStage({ title, icon, openLabel, blurb, onOpen }: { title: string; icon: any; openLabel: string; blurb: string; onOpen: () => void }) {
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

export function CasteCertificateSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Pick a certificate type; fee and submit state update for real.">
      <SevaStage title="Caste certificate seva" icon={Certificate01Icon} openLabel="Apply for certificate" blurb="Tahsildar office counter. Pick the certificate type and submit with the counter fee." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Caste certificate" icon={Certificate01Icon} onClose={() => setOpen(false)} opts={[{ n: "Caste certificate", d: "new application", fee: 25 }, { n: "Caste + income", d: "combined certificate", fee: 40 }, { n: "Duplicate copy", d: "reprint of old cert", fee: 15 }]} />
    </Stage>
  );
}
export function IncomeCertificateSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Income slabs change the counter fee live.">
      <SevaStage title="Income certificate desk" icon={File01Icon} openLabel="Apply for certificate" blurb="Nadakacheri counter for income certificates used for scholarships and fee concessions." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Income certificate" icon={File01Icon} onClose={() => setOpen(false)} opts={[{ n: "Below 1 lakh", d: "EWS category", fee: 30 }, { n: "1 to 2.5 lakh", d: "OBC concession", fee: 30 }, { n: "Above 2.5 lakh", d: "general category", fee: 50 }]} />
    </Stage>
  );
}
export function DomicileCertificateSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Residence proof routes with real fee differences.">
      <SevaStage title="Domicile certificate" icon={IdCardIcon} openLabel="Apply for certificate" blurb="Proof of residence certificate for college admissions and government jobs." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Domicile certificate" icon={IdCardIcon} onClose={() => setOpen(false)} opts={[{ n: "By birth", d: "born in the state", fee: 20 }, { n: "By residence", d: "10+ years stay", fee: 35 }, { n: "Urgent tatkal", d: "same-day issue", fee: 100 }]} />
    </Stage>
  );
}
export function KhataTransferSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Transfer type decides the ward office fee.">
      <SevaStage title="Khata transfer" icon={Key01Icon} openLabel="Start transfer" blurb="Transfer property khata to the new owner's name at the ward office." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Khata transfer" icon={Key01Icon} onClose={() => setOpen(false)} opts={[{ n: "Sale deed transfer", d: "registered sale", fee: 300 }, { n: "Inheritance", d: "legal heir transfer", fee: 150 }, { n: "Gift deed", d: "family gift", fee: 200 }]} />
    </Stage>
  );
}
export function PropertyTaxSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Property class changes the annual tax for real.">
      <SevaStage title="Property tax payment" icon={Home02Icon} openLabel="Pay property tax" blurb="Annual property tax for the house at the municipal corporation counter." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Property tax" icon={Home02Icon} onClose={() => setOpen(false)} opts={[{ n: "Site only", d: "vacant plot", fee: 850 }, { n: "House 600 sqft", d: "self occupied", fee: 1400 }, { n: "Rented floor", d: "rented portion", fee: 2100 }]} />
    </Stage>
  );
}
export function WaterConnectionSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Connection type drives the application fee.">
      <SevaStage title="New water connection" icon={Home02Icon} openLabel="Apply for connection" blurb="Apply for a new borewell or board water connection for the house." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Water connection" icon={Home02Icon} onClose={() => setOpen(false)} opts={[{ n: "Domestic tap", d: "half-inch line", fee: 1200 }, { n: "Borewell meter", d: "metered connection", fee: 2500 }, { n: "Temporary build", d: "construction use", fee: 800 }]} />
    </Stage>
  );
}
export function TradeLicenseSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Shop size sets the license fee live.">
      <SevaStage title="Shop trade license" icon={Building01Icon} openLabel="Apply for license" blurb="Annual trade license to run a shop inside municipal limits." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Trade license" icon={Building01Icon} onClose={() => setOpen(false)} opts={[{ n: "Small shop", d: "under 100 sqft", fee: 500 }, { n: "Medium shop", d: "100-500 sqft", fee: 1500 }, { n: "Eatery", d: "food premises", fee: 2500 }]} />
    </Stage>
  );
}
export function CycleSchemeSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Scheme models with a free option and a paid upgrade.">
      <SevaStage title="Free cycle scheme" icon={StampIcon} openLabel="Claim cycle" blurb="Government free bicycle scheme for class 8 students. Verify and claim at school." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Cycle scheme" icon={StampIcon} onClose={() => setOpen(false)} opts={[{ n: "Standard cycle", d: "boys model", fee: 0 }, { n: "Step-through", d: "girls model", fee: 0 }, { n: "Gear cycle", d: "own contribution", fee: 500 }]} />
    </Stage>
  );
}
