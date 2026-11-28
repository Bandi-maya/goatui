"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Coffee01Icon,
  DrinkIcon,
  IceCream02Icon,
  PlateIcon,
  Restaurant01Icon,
  SpoonIcon,
  TeaIcon,
  UtensilsIcon,
} from "@hugeicons/core-free-icons";

/* Batch 93 - Menus. Eatery counters: origin-at-trigger popovers, every     */
/* menu choice really changes the rate and the counter.                     */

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

function Counter({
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

export function CanteenMenu() {
  return (
    <Stage hint="Canteen items reprice the counter for real.">
      <Counter title="Office canteen" icon={Coffee01Icon} unit="per token" actLabel="Token" actVerb="tokened" items={[
        { n: "Meals token", p: 60 }, { n: "Snacks token", p: 25 }, { n: "Tea token", p: 10 },
      ]} />
    </Stage>
  );
}
export function BreakfastCounterMenu() {
  return (
    <Stage hint="Breakfast plates reprice the counter for real.">
      <Counter title="Darshini counter" icon={PlateIcon} unit="per plate" actLabel="Order" actVerb="ordered" items={[
        { n: "Thatte idli", p: 30 }, { n: "Khara bath", p: 25 }, { n: "Poori sagu", p: 35 },
      ]} />
    </Stage>
  );
}
export function JuiceCenterMenu() {
  return (
    <Stage hint="Juice glasses reprice the counter for real.">
      <Counter title="Juice center" icon={DrinkIcon} unit="per glass" actLabel="Blend" actVerb="blended" items={[
        { n: "Mosambi juice", p: 30 }, { n: "ABC juice", p: 50 }, { n: "Grapes juice", p: 40 },
      ]} />
    </Stage>
  );
}
export function FaloodaMenu() {
  return (
    <Stage hint="Falooda glasses reprice the counter for real.">
      <Counter title="Falooda corner" icon={IceCream02Icon} unit="per glass" actLabel="Layer" actVerb="layered" items={[
        { n: "Rose falooda", p: 60 }, { n: "Kesar falooda", p: 80 }, { n: "Dry fruit falooda", p: 100 },
      ]} />
    </Stage>
  );
}
export function ThaliMenu() {
  return (
    <Stage hint="Thali sizes reprice the counter for real.">
      <Counter title="Thali house" icon={UtensilsIcon} unit="per thali" actLabel="Serve" actVerb="served" items={[
        { n: "Mini thali", p: 80 }, { n: "Full thali", p: 120 }, { n: "Special thali", p: 160 },
      ]} />
    </Stage>
  );
}
export function MealsHotelMenu() {
  return (
    <Stage hint="Meals types reprice the counter for real.">
      <Counter title="Pai meals" icon={Restaurant01Icon} unit="per meal" actLabel="Serve" actVerb="served" items={[
        { n: "Veg meals", p: 70 }, { n: "Curd meals", p: 80 }, { n: "Festival meals", p: 110 },
      ]} />
    </Stage>
  );
}
export function CurryPointMenu() {
  return (
    <Stage hint="Curry tubs reprice the counter for real.">
      <Counter title="Curry point" icon={SpoonIcon} unit="per tub" actLabel="Pack" actVerb="packed" items={[
        { n: "Sambar tub", p: 40 }, { n: "Rasam tub", p: 35 }, { n: "Avial tub", p: 50 },
      ]} />
    </Stage>
  );
}
export function DhabaMenu() {
  return (
    <Stage hint="Dhaba dishes reprice the counter for real.">
      <Counter title="Highway dhaba" icon={TeaIcon} unit="per dish" actLabel="Cook" actVerb="cooked" items={[
        { n: "Dal tadka", p: 90 }, { n: "Paneer bhurji", p: 120 }, { n: "Tawa roti x4", p: 40 },
      ]} />
    </Stage>
  );
}
