"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CookieIcon,
  DrinkIcon,
  FireIcon,
  GrapeIcon,
  IceCream02Icon,
  Leaf01Icon,
  PackageIcon,
  WheatIcon,
} from "@hugeicons/core-free-icons";

/* Batch 89 - Menus. Fruit and snack carts: origin-at-trigger popovers,    */
/* every menu choice really changes the rate and the counter.              */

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

function Cart({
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

export function MangoCartMenu() {
  return (
    <Stage hint="Mango varieties reprice the counter for real.">
      <Cart title="Mango cart" icon={Leaf01Icon} unit="per piece" actLabel="Weigh" actVerb="weighed" items={[
        { n: "Banganapalli", p: 40 }, { n: "Alphonso", p: 90 }, { n: "Totapuri", p: 25 },
      ]} />
    </Stage>
  );
}
export function KulfiCartMenu() {
  return (
    <Stage hint="Kulfi flavours reprice the counter for real.">
      <Cart title="Kulfi cart" icon={IceCream02Icon} unit="per stick" actLabel="Serve" actVerb="served" items={[
        { n: "Malai kulfi", p: 20 }, { n: "Kesar pista", p: 35 }, { n: "Mango kulfi", p: 30 },
      ]} />
    </Stage>
  );
}
export function SherbetCartMenu() {
  return (
    <Stage hint="Sherbet flavours reprice the counter for real.">
      <Cart title="Sherbet cart" icon={DrinkIcon} unit="per glass" actLabel="Pour" actVerb="poured" items={[
        { n: "Rose sherbet", p: 15 }, { n: "Khus sherbet", p: 20 }, { n: "Badam milk", p: 30 },
      ]} />
    </Stage>
  );
}
export function FruitCartMenu() {
  return (
    <Stage hint="Cut fruit bowls reprice the counter for real.">
      <Cart title="Fruit cart" icon={GrapeIcon} unit="per bowl" actLabel="Cut" actVerb="cut" items={[
        { n: "Papaya bowl", p: 20 }, { n: "Watermelon bowl", p: 15 }, { n: "Mixed fruit", p: 30 },
      ]} />
    </Stage>
  );
}
export function GroundnutCartMenu() {
  return (
    <Stage hint="Groundnut styles reprice the counter for real.">
      <Cart title="Groundnut cart" icon={PackageIcon} unit="per cone" actLabel="Roast" actVerb="roasted" items={[
        { n: "Plain roast", p: 10 }, { n: "Masala roast", p: 15 }, { n: "Boiled cone", p: 20 },
      ]} />
    </Stage>
  );
}
export function BondaCartMenu() {
  return (
    <Stage hint="Bonda plates reprice the counter for real.">
      <Cart title="Bonda cart" icon={CookieIcon} unit="per plate" actLabel="Fry" actVerb="fried" items={[
        { n: "Aloo bonda", p: 15 }, { n: "Mysore bonda", p: 20 }, { n: "Egg bonda", p: 25 },
      ]} />
    </Stage>
  );
}
export function MirchiBajjiMenu() {
  return (
    <Stage hint="Bajji types reprice the counter for real.">
      <Cart title="Mirchi bajji cart" icon={FireIcon} unit="per plate" actLabel="Fry" actVerb="fried" items={[
        { n: "Mirchi bajji", p: 20 }, { n: "Onion bajji", p: 15 }, { n: "Raw banana bajji", p: 25 },
      ]} />
    </Stage>
  );
}
export function GobiManchuriMenu() {
  return (
    <Stage hint="Manchuri styles reprice the counter for real.">
      <Cart title="Gobi manchuri cart" icon={WheatIcon} unit="per plate" actLabel="Toss" actVerb="tossed" items={[
        { n: "Dry manchuri", p: 40 }, { n: "Gravy manchuri", p: 50 }, { n: "Baby corn manchuri", p: 60 },
      ]} />
    </Stage>
  );
}
