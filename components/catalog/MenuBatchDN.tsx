"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BatteryFullIcon,
  Camera01Icon,
  ComputerIcon,
  HeadphonesIcon,
  KeyboardIcon,
  Plug01Icon,
  PrinterIcon,
  Tv01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 117 - Menus. Electronics shops and service desks: origin-at-trigger         */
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

export function EarphoneStallMenu() {
  return (
    <Stage hint="Earphone stall choices reprice the counter for real.">
      <Vendor title="Earphone stall" icon={HeadphonesIcon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Wired earphones", p: 150 }, { n: "Neckband", p: 699 }, { n: "Earbuds", p: 1299 },
      ]} />
    </Stage>
  );
}
export function TvRepairMenu() {
  return (
    <Stage hint="TV repair desk choices reprice the counter for real.">
      <Vendor title="TV repair desk" icon={Tv01Icon} unit="per job" actLabel="Sell" actVerb="sold" items={[
        { n: "Panel check", p: 300 }, { n: "Power board fix", p: 1200 }, { n: "Backlight repair", p: 2500 },
      ]} />
    </Stage>
  );
}
export function PrinterInkMenu() {
  return (
    <Stage hint="Printer ink shop choices reprice the counter for real.">
      <Vendor title="Printer ink shop" icon={PrinterIcon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Black ink bottle", p: 350 }, { n: "Colour ink set", p: 900 }, { n: "Toner refill", p: 650 },
      ]} />
    </Stage>
  );
}
export function CctvInstallMenu() {
  return (
    <Stage hint="CCTV installation choices reprice the counter for real.">
      <Vendor title="CCTV installation" icon={Camera01Icon} unit="per set" actLabel="Sell" actVerb="sold" items={[
        { n: "2 camera kit", p: 7500 }, { n: "4 camera kit", p: 12500 }, { n: "8 camera kit", p: 24000 },
      ]} />
    </Stage>
  );
}
export function InverterBatteryMenu() {
  return (
    <Stage hint="Inverter batteries choices reprice the counter for real.">
      <Vendor title="Inverter batteries" icon={BatteryFullIcon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "100 Ah", p: 8500 }, { n: "150 Ah", p: 12500 }, { n: "200 Ah", p: 16500 },
      ]} />
    </Stage>
  );
}
export function ChargerCableMenu() {
  return (
    <Stage hint="Charger and cable counter choices reprice the counter for real.">
      <Vendor title="Charger and cable counter" icon={Plug01Icon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "USB cable", p: 120 }, { n: "Fast charger", p: 599 }, { n: "Car charger", p: 350 },
      ]} />
    </Stage>
  );
}
export function KeyboardMouseMenu() {
  return (
    <Stage hint="Keyboard and mouse choices reprice the counter for real.">
      <Vendor title="Keyboard and mouse" icon={KeyboardIcon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Wired keyboard", p: 350 }, { n: "Wireless mouse", p: 450 }, { n: "Combo set", p: 799 },
      ]} />
    </Stage>
  );
}
export function LaptopServiceMenu() {
  return (
    <Stage hint="Laptop service desk choices reprice the counter for real.">
      <Vendor title="Laptop service desk" icon={ComputerIcon} unit="per job" actLabel="Sell" actVerb="sold" items={[
        { n: "Cleaning", p: 500 }, { n: "Windows install", p: 700 }, { n: "Screen change", p: 4500 },
      ]} />
    </Stage>
  );
}
