"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  HammerIcon,
  Leaf01Icon,
  PaintBrush01Icon,
  Plant01Icon,
  Flower01Icon,
  Sun01Icon,
  Tree01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 125 - Menus. Plant nursery and garden shops: origin-at-trigger         */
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

export function NurseryPlantMenu() {
  return (
    <Stage hint="Plant nursery choices reprice the counter for real.">
      <Vendor title="Plant nursery" icon={Plant01Icon} unit="per plant" actLabel="Sell" actVerb="sold" items={[
        { n: "Money plant", p: 120 }, { n: "Tulsi plant", p: 80 }, { n: "Jasmine plant", p: 150 },
      ]} />
    </Stage>
  );
}
export function SeedShopMenu() {
  return (
    <Stage hint="Seed shop choices reprice the counter for real.">
      <Vendor title="Seed shop" icon={Leaf01Icon} unit="per packet" actLabel="Sell" actVerb="sold" items={[
        { n: "Tomato seeds", p: 40 }, { n: "Chilli seeds", p: 35 }, { n: "Flower mix", p: 60 },
      ]} />
    </Stage>
  );
}
export function PotteryMenu() {
  return (
    <Stage hint="Pot and planter shop choices reprice the counter for real.">
      <Vendor title="Pot and planter shop" icon={PaintBrush01Icon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Clay pot", p: 90 }, { n: "Ceramic planter", p: 350 }, { n: "Hanging planter", p: 250 },
      ]} />
    </Stage>
  );
}
export function FertiliserMenu() {
  return (
    <Stage hint="Fertiliser counter choices reprice the counter for real.">
      <Vendor title="Fertiliser counter" icon={Sun01Icon} unit="per pack" actLabel="Sell" actVerb="sold" items={[
        { n: "Vermicompost 5 kg", p: 220 }, { n: "Neem cake 2 kg", p: 180 }, { n: "Plant booster", p: 150 },
      ]} />
    </Stage>
  );
}
export function GardenToolMenu() {
  return (
    <Stage hint="Garden tools choices reprice the counter for real.">
      <Vendor title="Garden tools" icon={HammerIcon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Hand trowel", p: 120 }, { n: "Watering can", p: 250 }, { n: "Spray bottle", p: 90 },
      ]} />
    </Stage>
  );
}
export function TerraceGardenMenu() {
  return (
    <Stage hint="Terrace garden setup choices reprice the counter for real.">
      <Vendor title="Terrace garden setup" icon={Tree01Icon} unit="per set" actLabel="Sell" actVerb="sold" items={[
        { n: "Starter kit", p: 1500 }, { n: "Grow bag set", p: 900 }, { n: "Drip kit", p: 1800 },
      ]} />
    </Stage>
  );
}
export function BonsaiMenu() {
  return (
    <Stage hint="Bonsai corner choices reprice the counter for real.">
      <Vendor title="Bonsai corner" icon={Tree01Icon} unit="per plant" actLabel="Sell" actVerb="sold" items={[
        { n: "Ficus bonsai", p: 800 }, { n: "Jade bonsai", p: 650 }, { n: "Bonsai tools", p: 900 },
      ]} />
    </Stage>
  );
}
export function FlowerSeedlingMenu() {
  return (
    <Stage hint="Flower seedlings choices reprice the counter for real.">
      <Vendor title="Flower seedlings" icon={Flower01Icon} unit="per tray" actLabel="Sell" actVerb="sold" items={[
        { n: "Marigold tray", p: 120 }, { n: "Petunia tray", p: 180 }, { n: "Rose cuttings", p: 160 },
      ]} />
    </Stage>
  );
}
