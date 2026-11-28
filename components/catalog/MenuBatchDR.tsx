"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Album01Icon,
  DrumIcon,
  GuitarIcon,
  HeadphonesIcon,
  Mic01Icon,
  MusicNote01Icon,
  MusicNote02Icon,
  Speaker01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 121 - Menus. Musical instrument shops: origin-at-trigger         */
/* popovers, every menu choice really changes the rate and the counter.      */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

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
const smallBtn = "flex items-center gap-1 rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium transition-all hover:bg-muted active:scale-95";
const menuBox = "absolute left-0 right-0 top-7 z-10 rounded-lg border border-border bg-popover p-1 shadow-lg";
const menuItem = "flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] text-foreground transition-colors hover:bg-muted";

function PopMenu({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.18, ease: EASE_OUT }}
      style={{ transformOrigin: "top right" }}
      className={menuBox}
      onMouseLeave={onClose}
    >
      {children}
    </motion.div>
  );
}

function Vendor({
  title,
  icon,
  unit,
  items,
  actLabel,
  actVerb,
}: {
  title: string;
  icon: any;
  unit: string;
  items: { n: string; p: number }[];
  actLabel: string;
  actVerb: string;
}) {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const [count, setCount] = useState(0);
  const [log, setLog] = useState("");
  const it = items[sel];
  return (
    <div className={card}>
      <div className="relative mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-bold">
          <HugeiconsIcon icon={icon} size={14} />
          {title}
        </div>
        <div className="relative">
          <motion.button whileTap={{ scale: 0.94 }} onClick={() => setOpen(!open)} className={smallBtn}>
            {it.n} ₹{it.p}
          </motion.button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {items.map((m, i) => (
                  <button
                    key={m.n}
                    onClick={() => { setSel(i); setOpen(false); }}
                    className={`${menuItem} ${sel === i ? "bg-muted font-semibold" : ""}`}
                  >
                    <span className="flex-1">{m.n}</span>
                    <span className="text-muted-foreground">₹{m.p}</span>
                  </button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-muted-foreground">{unit}</span>
        <div className="flex items-center gap-1">
          <button onClick={() => setCount(Math.max(0, count - 1))} className="rounded border border-border px-1.5 py-0.5 text-[10px] active:scale-95">-</button>
          <span className="w-4 text-center font-semibold">{count}</span>
          <button onClick={() => setCount(count + 1)} className="rounded border border-border px-1.5 py-0.5 text-[10px] active:scale-95">+</button>
        </div>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => count > 0 && setLog(`${count} ${it.n} ${actVerb} - ₹${count * it.p}`)}
          className="rounded-md bg-primary px-2 py-1 text-[10px] font-semibold text-primary-foreground"
        >
          {actLabel}
        </motion.button>
      </div>
      <div className="mt-2 min-h-[16px] text-[10px] font-medium text-muted-foreground">
        {log || `Pick an item, set count, tap ${actLabel}.`}
      </div>
    </div>
  );
}

export function GuitarShopMenu() {
  return (
    <Stage hint="Guitar shop choices reprice the counter for real.">
      <Vendor title="Guitar shop" icon={GuitarIcon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Acoustic beginner", p: 3500 }, { n: "Electric guitar", p: 12000 }, { n: "Guitar strings", p: 350 },
      ]} />
    </Stage>
  );
}
export function TablaShopMenu() {
  return (
    <Stage hint="Tabla shop choices reprice the counter for real.">
      <Vendor title="Tabla shop" icon={DrumIcon} unit="per set" actLabel="Sell" actVerb="sold" items={[
        { n: "Student tabla", p: 3000 }, { n: "Concert tabla", p: 9000 }, { n: "Tabla cover", p: 400 },
      ]} />
    </Stage>
  );
}
export function PianoShopMenu() {
  return (
    <Stage hint="Keyboard shop choices reprice the counter for real.">
      <Vendor title="Keyboard shop" icon={MusicNote01Icon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "49 key keyboard", p: 6500 }, { n: "61 key keyboard", p: 11000 }, { n: "Keyboard stand", p: 1200 },
      ]} />
    </Stage>
  );
}
export function VeenaShopMenu() {
  return (
    <Stage hint="Veena and sitar choices reprice the counter for real.">
      <Vendor title="Veena and sitar" icon={MusicNote02Icon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Student veena", p: 14000 }, { n: "Sitar", p: 18000 }, { n: "Spare strings", p: 600 },
      ]} />
    </Stage>
  );
}
export function FluteStallMenu() {
  return (
    <Stage hint="Flute stall choices reprice the counter for real.">
      <Vendor title="Flute stall" icon={MusicNote01Icon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Bamboo flute", p: 250 }, { n: "Concert flute", p: 1800 }, { n: "Flute bag", p: 300 },
      ]} />
    </Stage>
  );
}
export function DrumShopMenu() {
  return (
    <Stage hint="Drum kit shop choices reprice the counter for real.">
      <Vendor title="Drum kit shop" icon={DrumIcon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Practice pad", p: 900 }, { n: "Junior kit", p: 12000 }, { n: "Drum sticks", p: 450 },
      ]} />
    </Stage>
  );
}
export function HarmoniumMenu() {
  return (
    <Stage hint="Harmonium shop choices reprice the counter for real.">
      <Vendor title="Harmonium shop" icon={Album01Icon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Travel harmonium", p: 5500 }, { n: "Scale change", p: 12000 }, { n: "Harmonium cover", p: 600 },
      ]} />
    </Stage>
  );
}
export function MicSpeakerMenu() {
  return (
    <Stage hint="Mic and speaker shop choices reprice the counter for real.">
      <Vendor title="Mic and speaker shop" icon={Mic01Icon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Wired mic", p: 800 }, { n: "Wireless mic", p: 3500 }, { n: "PA speaker", p: 9500 },
      ]} />
    </Stage>
  );
}
