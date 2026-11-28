"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Baby01Icon,
  BalloonsIcon,
  CricketBatIcon,
  FootballIcon,
  GameController01Icon,
  GiftIcon,
  PuzzleIcon,
  ToyTrainIcon,
} from "@hugeicons/core-free-icons";

/* Batch 113 - Menus. Toy and games shops: origin-at-trigger         */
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

export function ToyCounterMenu() {
  return (
    <Stage hint="Toy counter choices reprice the counter for real.">
      <Vendor title="Toy counter" icon={ToyTrainIcon} unit="per toy" actLabel="Sell" actVerb="sold" items={[
        { n: "Toy car", p: 120 }, { n: "Toy train set", p: 450 }, { n: "Remote car", p: 900 },
      ]} />
    </Stage>
  );
}
export function PuzzleStallMenu() {
  return (
    <Stage hint="Puzzle stall choices reprice the counter for real.">
      <Vendor title="Puzzle stall" icon={PuzzleIcon} unit="per puzzle" actLabel="Sell" actVerb="sold" items={[
        { n: "50 piece", p: 80 }, { n: "200 piece", p: 220 }, { n: "500 piece", p: 450 },
      ]} />
    </Stage>
  );
}
export function BoardGameMenu() {
  return (
    <Stage hint="Board game shelf choices reprice the counter for real.">
      <Vendor title="Board game shelf" icon={GameController01Icon} unit="per game" actLabel="Sell" actVerb="sold" items={[
        { n: "Ludo", p: 150 }, { n: "Chess set", p: 300 }, { n: "Business game", p: 550 },
      ]} />
    </Stage>
  );
}
export function BalloonShopMenu() {
  return (
    <Stage hint="Balloon shop choices reprice the counter for real.">
      <Vendor title="Balloon shop" icon={BalloonsIcon} unit="per pack" actLabel="Sell" actVerb="sold" items={[
        { n: "Plain pack of 50", p: 100 }, { n: "Foil balloons", p: 180 }, { n: "Party arch kit", p: 700 },
      ]} />
    </Stage>
  );
}
export function BabyToysMenu() {
  return (
    <Stage hint="Baby toys choices reprice the counter for real.">
      <Vendor title="Baby toys" icon={Baby01Icon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Rattle", p: 60 }, { n: "Teether", p: 90 }, { n: "Play mat", p: 650 },
      ]} />
    </Stage>
  );
}
export function FootballShopMenu() {
  return (
    <Stage hint="Football shop choices reprice the counter for real.">
      <Vendor title="Football shop" icon={FootballIcon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Size 3 ball", p: 250 }, { n: "Size 5 ball", p: 450 }, { n: "Goal gloves", p: 350 },
      ]} />
    </Stage>
  );
}
export function BatBallMenu() {
  return (
    <Stage hint="Bat and ball stall choices reprice the counter for real.">
      <Vendor title="Bat and ball stall" icon={CricketBatIcon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Tennis ball", p: 30 }, { n: "Kids bat", p: 350 }, { n: "Full size bat", p: 1200 },
      ]} />
    </Stage>
  );
}
export function GiftToyMenu() {
  return (
    <Stage hint="Return gift toys choices reprice the counter for real.">
      <Vendor title="Return gift toys" icon={GiftIcon} unit="per pack" actLabel="Sell" actVerb="sold" items={[
        { n: "Pack of 10", p: 250 }, { n: "Pack of 20", p: 450 }, { n: "Pack of 50", p: 1000 },
      ]} />
    </Stage>
  );
}
