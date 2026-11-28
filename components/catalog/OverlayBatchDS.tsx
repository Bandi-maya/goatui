"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Apple01Icon,
  ArrowRight01Icon,
  Briefcase01Icon,
  CheckmarkCircle02Icon,
  CustomerSupportIcon,
  Doc01Icon,
  EyeIcon,
  File01Icon,
  Moon02Icon,
  UserSearch01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 122 - Overlays. Advice and consultation desks: option sheets      */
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

export function LegalAdviceSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Legal advice: plans really change the fee.">
      <CareStage title="Legal advice" icon={File01Icon} openLabel="Book legal advice" blurb="Talk to an advocate about property and family matters." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Legal advice" icon={File01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Quick call", d: "15 min", fee: "₹300" }, { n: "Consultation", d: "45 min", fee: "₹1,000" }, { n: "Document review", d: "per file", fee: "₹2,500" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function CareerCounselSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Career counselling: plans really change the fee.">
      <CareStage title="Career counselling" icon={Briefcase01Icon} openLabel="Book counselling" blurb="Stream, course and college guidance." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Career counselling" icon={Briefcase01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Student session", d: "45 min", fee: "₹800" }, { n: "Parent and student", d: "60 min", fee: "₹1,200" }, { n: "Full plan", d: "3 sessions", fee: "₹3,000" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function ResumeReviewSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Resume review: plans really change the fee.">
      <CareStage title="Resume review" icon={Doc01Icon} openLabel="Book review" blurb="Fix your resume before you apply." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Resume review" icon={Doc01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Quick check", d: "one day", fee: "₹200" }, { n: "Rewrite", d: "two days", fee: "₹700" }, { n: "Resume plus LinkedIn", d: "three days", fee: "₹1,200" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function InterviewCoachSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Interview coach: plans really change the fee.">
      <CareStage title="Interview coach" icon={UserSearch01Icon} openLabel="Book mock interview" blurb="Practice rounds with feedback." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Interview coach" icon={UserSearch01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Mock round", d: "30 min", fee: "₹500" }, { n: "HR plus technical", d: "60 min", fee: "₹900" }, { n: "Full prep", d: "3 rounds", fee: "₹2,200" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function AstrologySheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Astrology desk: plans really change the fee.">
      <CareStage title="Astrology desk" icon={Moon02Icon} openLabel="Book reading" blurb="Horoscope and muhurat guidance." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Astrology reading" icon={Moon02Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Short reading", d: "20 min", fee: "₹300" }, { n: "Full horoscope", d: "45 min", fee: "₹1,100" }, { n: "Muhurat pick", d: "one date", fee: "₹500" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function DietitianSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Dietitian: plans really change the fee.">
      <CareStage title="Dietitian" icon={Apple01Icon} openLabel="Book dietitian" blurb="Diet plans for weight and sugar control." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Dietitian" icon={Apple01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "First visit", d: "30 min", fee: "₹500" }, { n: "Monthly plan", d: "4 follow ups", fee: "₹2,000" }, { n: "Family plan", d: "2 people", fee: "₹3,200" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function EyeTestSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Eye test desk: plans really change the fee.">
      <CareStage title="Eye test desk" icon={EyeIcon} openLabel="Book eye test" blurb="Computerised sight check and advice." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Eye test" icon={EyeIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Basic test", d: "15 min", fee: "₹100" }, { n: "Full check", d: "30 min", fee: "₹400" }, { n: "Kids test", d: "30 min", fee: "₹300" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function SupportDeskSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Customer support desk: plans really change the fee.">
      <CareStage title="Customer support desk" icon={CustomerSupportIcon} openLabel="Raise a request" blurb="Callbacks for billing and service issues." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Support request" icon={CustomerSupportIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Callback", d: "30 min", fee: "Free" }, { n: "Priority", d: "10 min", fee: "₹99" }, { n: "Home visit", d: "next day", fee: "₹299" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
