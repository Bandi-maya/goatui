"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Book01Icon,
  Brain01Icon,
  Calculator01Icon,
  CheckmarkCircle02Icon,
  Dumbbell01Icon,
  MusicNote01Icon,
  PaintBrush01Icon,
  TranslationIcon,
} from "@hugeicons/core-free-icons";

/* Batch 110 - Overlays. Skill classes and hobby coaching: option sheets      */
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

export function AbacusClassSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Mental maths coaching for kids: plans really change the fee.">
      <CareStage title="Abacus classes" icon={Calculator01Icon} openLabel="Enrol in abacus" blurb="Fast mental maths for kids aged 6 to 12." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Abacus batch" icon={Calculator01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Level 1", d: "8 weeks", fee: "₹1,200" }, { n: "Level 2", d: "8 weeks", fee: "₹1,400" }, { n: "Full course", d: "8 levels", fee: "₹9,000" }]}
        cta={(o) => `Enrol - ${o.fee}`} done={(o) => `${o.n} enrolled`} />
    </Stage>
  );
}
export function ChessClubSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Chess coaching on weekends: plans really change the fee.">
      <CareStage title="Chess coaching" icon={Brain01Icon} openLabel="Join chess club" blurb="Beginner to tournament coaching on weekends." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Chess coaching" icon={Brain01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Beginner", d: "4 weeks", fee: "₹800" }, { n: "Intermediate", d: "8 weeks", fee: "₹1,600" }, { n: "Tournament prep", d: "12 weeks", fee: "₹3,000" }]}
        cta={(o) => `Join - ${o.fee}`} done={(o) => `${o.n} joined`} />
    </Stage>
  );
}
export function SpokenEnglishSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Speaking practice with a trainer: plans really change the fee.">
      <CareStage title="Spoken English" icon={TranslationIcon} openLabel="Book a seat" blurb="Daily speaking practice with a trainer." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Spoken English" icon={TranslationIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Basic", d: "30 days", fee: "₹1,500" }, { n: "Fluency", d: "60 days", fee: "₹2,800" }, { n: "Interview prep", d: "15 days", fee: "₹1,200" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function DrawingClassSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Sketching and exam grades: plans really change the fee.">
      <CareStage title="Drawing class" icon={PaintBrush01Icon} openLabel="Join drawing" blurb="Sketching, colouring and exam grades." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Drawing class" icon={PaintBrush01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Sketching", d: "1 month", fee: "₹700" }, { n: "Grade exam", d: "3 months", fee: "₹2,000" }, { n: "Canvas art", d: "2 months", fee: "₹2,500" }]}
        cta={(o) => `Join - ${o.fee}`} done={(o) => `${o.n} joined`} />
    </Stage>
  );
}
export function KarateDojoSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Belt-wise karate coaching: plans really change the fee.">
      <CareStage title="Karate dojo" icon={Dumbbell01Icon} openLabel="Join dojo" blurb="Belt-wise karate for kids and adults." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Karate dojo" icon={Dumbbell01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "White belt", d: "3 months", fee: "₹1,800" }, { n: "Yellow belt", d: "3 months", fee: "₹2,200" }, { n: "Black belt track", d: "12 months", fee: "₹9,000" }]}
        cta={(o) => `Join - ${o.fee}`} done={(o) => `${o.n} joined`} />
    </Stage>
  );
}
export function SwimCoachSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Safe pool batches: plans really change the fee.">
      <CareStage title="Swim coaching" icon={Dumbbell01Icon} openLabel="Book lessons" blurb="Learn to swim in a safe pool batch." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Swim coaching" icon={Dumbbell01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Beginner", d: "10 days", fee: "₹2,500" }, { n: "Stroke polish", d: "15 days", fee: "₹3,200" }, { n: "Private", d: "10 days", fee: "₹5,000" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function MusicLessonSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Keyboard, guitar and vocals: plans really change the fee.">
      <CareStage title="Music lessons" icon={MusicNote01Icon} openLabel="Book lessons" blurb="Keyboard, guitar and vocal practice." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Music lessons" icon={MusicNote01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Keyboard", d: "1 month", fee: "₹1,200" }, { n: "Guitar", d: "1 month", fee: "₹1,300" }, { n: "Vocal", d: "1 month", fee: "₹1,000" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function SpellBeeSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Reading and spelling practice: plans really change the fee.">
      <CareStage title="Spelling and reading club" icon={Book01Icon} openLabel="Join club" blurb="Weekend reading and spelling practice." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Reading club" icon={Book01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Junior", d: "4 weeks", fee: "₹600" }, { n: "Senior", d: "4 weeks", fee: "₹800" }, { n: "Contest prep", d: "6 weeks", fee: "₹1,100" }]}
        cta={(o) => `Join - ${o.fee}`} done={(o) => `${o.n} joined`} />
    </Stage>
  );
}
