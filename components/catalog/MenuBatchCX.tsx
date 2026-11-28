"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  DropletIcon,
  DropletsIcon,
  FilterIcon,
  GaugeIcon,
  PipelineIcon,
  Tap01Icon,
  WaterPumpIcon,
} from "@hugeicons/core-free-icons";

/* Batch 101 - Menus. Irrigation supply shop: origin-at-trigger popovers,   */
/* every menu choice really changes the rate and the counter.               */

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

export function DripIrrigationMenu() {
  return (
    <Stage hint="Drip kit sizes reprice the counter for real.">
      <Vendor title="Drip kit dealer" icon={DropletsIcon} unit="per kit" actLabel="Sell" actVerb="sold" items={[
        { n: "Kitchen garden kit", p: 850 }, { n: "Quarter acre kit", p: 3200 }, { n: "One acre kit", p: 11500 },
      ]} />
    </Stage>
  );
}
export function SprinklerMenu() {
  return (
    <Stage hint="Sprinkler types reprice the counter for real.">
      <Vendor title="Sprinkler stall" icon={DropletIcon} unit="per set" actLabel="Sell" actVerb="sold" items={[
        { n: "Butterfly sprinkler", p: 180 }, { n: "Impact sprinkler", p: 450 }, { n: "Mini rain gun", p: 1400 },
      ]} />
    </Stage>
  );
}
export function PumpSetMenu() {
  return (
    <Stage hint="Pump capacities reprice the counter for real.">
      <Vendor title="Pump set shop" icon={WaterPumpIcon} unit="per pump" actLabel="Bill" actVerb="billed" items={[
        { n: "0.5 HP mono", p: 4200 }, { n: "1 HP mono", p: 6800 }, { n: "2 HP submersible", p: 12500 },
      ]} />
    </Stage>
  );
}
export function PipeFittingMenu() {
  return (
    <Stage hint="Pipe sizes reprice the counter for real.">
      <Vendor title="Pipe and fittings" icon={PipelineIcon} unit="per length" actLabel="Cut" actVerb="cut" items={[
        { n: "1 inch PVC 3m", p: 140 }, { n: "2 inch PVC 3m", p: 260 }, { n: "4 inch casing 3m", p: 580 },
      ]} />
    </Stage>
  );
}
export function BorewellPumpMenu() {
  return (
    <Stage hint="Borewell services reprice the counter for real.">
      <Vendor title="Borewell service" icon={GaugeIcon} unit="per job" actLabel="Book" actVerb="booked" items={[
        { n: "Pump lowering", p: 1500 }, { n: "Pump lifting", p: 1800 }, { n: "Bore flushing", p: 6000 },
      ]} />
    </Stage>
  );
}
export function GardenHoseMenu() {
  return (
    <Stage hint="Hose lengths reprice the counter for real.">
      <Vendor title="Garden hose stall" icon={Tap01Icon} unit="per roll" actLabel="Sell" actVerb="sold" items={[
        { n: "10 m braided", p: 240 }, { n: "20 m braided", p: 420 }, { n: "30 m heavy duty", p: 750 },
      ]} />
    </Stage>
  );
}
export function RainGunMenu() {
  return (
    <Stage hint="Rain gun models reprice the counter for real.">
      <Vendor title="Rain gun dealer" icon={DropletsIcon} unit="per unit" actLabel="Sell" actVerb="sold" items={[
        { n: "Plastic rain gun", p: 1600 }, { n: "Brass rain gun", p: 3200 }, { n: "Tripod stand", p: 900 },
      ]} />
    </Stage>
  );
}
export function FilterUnitMenu() {
  return (
    <Stage hint="Filter types reprice the counter for real.">
      <Vendor title="Drip filter counter" icon={FilterIcon} unit="per unit" actLabel="Sell" actVerb="sold" items={[
        { n: "Screen filter 1in", p: 450 }, { n: "Disc filter 2in", p: 1100 }, { n: "Sand filter", p: 4800 },
      ]} />
    </Stage>
  );
}
