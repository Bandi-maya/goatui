"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BiscuitIcon,
  ChefIcon,
  CookieIcon,
  DonutIcon,
  FireIcon,
  PackageIcon,
  ShoppingBag01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 105 - Menus. Namkeen and savouries shops: origin-at-trigger         */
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

export function MixtureShopMenu() {
  return (
    <Stage hint="Mixture types reprice the counter for real.">
      <Vendor title="Mixture shop" icon={ShoppingBag01Icon} unit="per 250 g" actLabel="Pack" actVerb="packed" items={[
        { n: "Madras mixture", p: 70 }, { n: "Bombay mix", p: 80 }, { n: "Cornflakes mix", p: 90 },
      ]} />
    </Stage>
  );
}
export function ChivdaStallMenu() {
  return (
    <Stage hint="Chivda kinds reprice the counter for real.">
      <Vendor title="Chivda stall" icon={PackageIcon} unit="per 250 g" actLabel="Pack" actVerb="packed" items={[
        { n: "Poha chivda", p: 60 }, { n: "Puffed rice chivda", p: 50 }, { n: "Dry fruit chivda", p: 140 },
      ]} />
    </Stage>
  );
}
export function KhakhraCounterMenu() {
  return (
    <Stage hint="Khakhra flavours reprice the counter for real.">
      <Vendor title="Khakhra counter" icon={BiscuitIcon} unit="per pack of 5" actLabel="Sell" actVerb="sold" items={[
        { n: "Methi khakhra", p: 45 }, { n: "Jeera khakhra", p: 40 }, { n: "Masala khakhra", p: 50 },
      ]} />
    </Stage>
  );
}
export function FarsanShopMenu() {
  return (
    <Stage hint="Farsan items reprice the counter for real.">
      <Vendor title="Farsan shop" icon={ChefIcon} unit="per 250 g" actLabel="Pack" actVerb="packed" items={[
        { n: "Dhokla", p: 70 }, { n: "Khandvi", p: 80 }, { n: "Patra", p: 90 },
      ]} />
    </Stage>
  );
}
export function NamkeenPackMenu() {
  return (
    <Stage hint="Gift packs reprice the counter for real.">
      <Vendor title="Namkeen packing" icon={PackageIcon} unit="per box" actLabel="Box" actVerb="boxed" items={[
        { n: "Trial box", p: 120 }, { n: "Family box", p: 350 }, { n: "Festival gift box", p: 650 },
      ]} />
    </Stage>
  );
}
export function MurukkuStallMenu() {
  return (
    <Stage hint="Murukku types reprice the counter for real.">
      <Vendor title="Murukku stall" icon={DonutIcon} unit="per 250 g" actLabel="Weigh" actVerb="weighed" items={[
        { n: "Rice murukku", p: 80 }, { n: "Butter murukku", p: 95 }, { n: "Kai murukku", p: 110 },
      ]} />
    </Stage>
  );
}
export function SevStallMenu() {
  return (
    <Stage hint="Sev types reprice the counter for real.">
      <Vendor title="Sev stall" icon={FireIcon} unit="per 250 g" actLabel="Pack" actVerb="packed" items={[
        { n: "Fine sev", p: 55 }, { n: "Garlic sev", p: 65 }, { n: "Palak sev", p: 70 },
      ]} />
    </Stage>
  );
}
export function ChikkiStallMenu() {
  return (
    <Stage hint="Chikki kinds reprice the counter for real.">
      <Vendor title="Chikki stall" icon={CookieIcon} unit="per 250 g" actLabel="Break" actVerb="broken" items={[
        { n: "Groundnut chikki", p: 90 }, { n: "Til chikki", p: 100 }, { n: "Cashew chikki", p: 180 },
      ]} />
    </Stage>
  );
}
