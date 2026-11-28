"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Baby01Icon,
  BalloonIcon,
  BulbIcon,
  CheckmarkCircle02Icon,
  CloudIcon,
  GiftIcon,
  MusicNote02Icon,
  PartyIcon,
  SpeakerIcon,
} from "@hugeicons/core-free-icons";

/* Batch 102 - Overlays. Party and event rentals: option sheets slide        */
/* bottom-up, close top-down; every selection really changes the quote.      */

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

function PartyStage({ title, icon, openLabel, blurb, onOpen }: { title: string; icon: any; openLabel: string; blurb: string; onOpen: () => void }) {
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

export function BalloonDecorSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Decor packages really change the quote.">
      <PartyStage title="Balloon decoration" icon={BalloonIcon} openLabel="Get decor quote" blurb="Balloon arches, backdrops and table decor for parties." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Balloon decor package" icon={BalloonIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Simple arch", d: "50 balloons", fee: "₹1,200" }, { n: "Backdrop set", d: "arch + stand", fee: "₹2,800" }, { n: "Full hall decor", d: "theme based", fee: "₹6,500" }]}
        cta={(o) => `Quote - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function SoundSystemSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Sound setups really change the rent.">
      <PartyStage title="Sound system rental" icon={SpeakerIcon} openLabel="Rent sound" blurb="Speakers, mixers and mics for functions and processions." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Sound system" icon={SpeakerIcon} onClose={() => setOpen(false)}
        opts={[{ n: "House party", d: "2 speakers + mic", fee: "₹1,500/day" }, { n: "Function hall", d: "4 tops + mixer", fee: "₹4,000/day" }, { n: "Procession set", d: "trolley + horn", fee: "₹6,000/day" }]}
        cta={(o) => `Rent - ${o.fee}`} done={(o) => `${o.n} set reserved`} />
    </Stage>
  );
}
export function PartyLightsSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Light packages really change the rent.">
      <PartyStage title="Party lights rental" icon={BulbIcon} openLabel="Rent lights" blurb="Serial sets, focus lights and disco effects for events." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Party lights" icon={BulbIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Serial set 100", d: "warm white", fee: "₹400/day" }, { n: "RGB disco set", d: "with stand", fee: "₹900/day" }, { n: "Wedding focus", d: "8 halogens", fee: "₹2,200/day" }]}
        cta={(o) => `Rent - ${o.fee}`} done={(o) => `${o.n} reserved`} />
    </Stage>
  );
}
export function StageBackdropSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Backdrop sizes really change the quote.">
      <PartyStage title="Stage backdrop" icon={PartyIcon} openLabel="Book backdrop" blurb="Cloth, flex and floral backdrops for stage events." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Stage backdrop" icon={PartyIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Flex 8x6", d: "printed name", fee: "₹800" }, { n: "Cloth 12x8", d: "with frills", fee: "₹2,500" }, { n: "Floral stage", d: "fresh flowers", fee: "₹7,000" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function BirthdayPropsSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Prop sets really change the rent.">
      <PartyStage title="Birthday props" icon={GiftIcon} openLabel="Rent props" blurb="Photo props, caps, banners and cake table stands." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Birthday props" icon={GiftIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Photo prop set", d: "20 pieces", fee: "₹350/day" }, { n: "Banner + caps", d: "for 15 kids", fee: "₹500/day" }, { n: "Full party kit", d: "props + games", fee: "₹1,200/day" }]}
        cta={(o) => `Rent - ${o.fee}`} done={(o) => `${o.n} reserved`} />
    </Stage>
  );
}
export function KaraokeNightSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Karaoke setups really change the rent.">
      <PartyStage title="Karaoke night" icon={MusicNote02Icon} openLabel="Book karaoke" blurb="Karaoke machines with song libraries and host mics." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Karaoke setup" icon={MusicNote02Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Home karaoke", d: "tablet + 2 mics", fee: "₹1,000/eve" }, { n: "Stage karaoke", d: "screen + mixer", fee: "₹2,500/eve" }, { n: "Hosted night", d: "with emcee", fee: "₹5,000/eve" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
export function FogMachineSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Effect machines really change the rent.">
      <PartyStage title="Stage effects" icon={CloudIcon} openLabel="Rent effects" blurb="Fog, bubble and confetti machines for stage entries." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Stage effects" icon={CloudIcon} onClose={() => setOpen(false)}
        opts={[{ n: "Fog machine", d: "with fluid", fee: "₹700/day" }, { n: "Bubble machine", d: "kids parties", fee: "₹500/day" }, { n: "Confetti blaster", d: "single shot", fee: "₹900/day" }]}
        cta={(o) => `Rent - ${o.fee}`} done={(o) => `${o.n} reserved`} />
    </Stage>
  );
}
export function BouncyCastleSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Inflatable sizes really change the rent.">
      <PartyStage title="Bouncy castle" icon={Baby01Icon} openLabel="Book inflatable" blurb="Inflatable castles and slides for kids parties." onOpen={() => setOpen(true)} />
      <OptionSheet open={open} title="Bouncy castle" icon={Baby01Icon} onClose={() => setOpen(false)}
        opts={[{ n: "Small castle", d: "up to 4 kids", fee: "₹1,800/day" }, { n: "Slide combo", d: "up to 8 kids", fee: "₹3,200/day" }, { n: "Obstacle course", d: "school events", fee: "₹6,500/day" }]}
        cta={(o) => `Book - ${o.fee}`} done={(o) => `${o.n} booked`} />
    </Stage>
  );
}
