"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BedDoubleIcon,
  CapIcon,
  CleaningBucketIcon,
  DropletIcon,
  FishIcon,
  RainIcon,
  TapeMeasureIcon,
  TicketStarIcon,
} from "@hugeicons/core-free-icons";

/* Batch 97 - Menus. Street vendor carts: origin-at-trigger popovers,       */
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

export function LotteryTicketMenu() {
  return (
    <Stage hint="Ticket series reprice the counter for real.">
      <Vendor title="Lottery seller" icon={TicketStarIcon} unit="per ticket" actLabel="Sell" actVerb="sold" items={[
        { n: "Daily draw", p: 20 }, { n: "Weekly bumper", p: 50 }, { n: "Festival bumper", p: 100 },
      ]} />
    </Stage>
  );
}
export function BroomSellerMenu() {
  return (
    <Stage hint="Broom types reprice the counter for real.">
      <Vendor title="Broom seller" icon={CleaningBucketIcon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Coconut broom", p: 30 }, { n: "Grass broom", p: 25 }, { n: "Soft floor broom", p: 45 },
      ]} />
    </Stage>
  );
}
export function RopeMatMenu() {
  return (
    <Stage hint="Mat sizes reprice the counter for real.">
      <Vendor title="Rope and mat seller" icon={TapeMeasureIcon} unit="per piece" actLabel="Measure" actVerb="measured" items={[
        { n: "Coir mat 3x6", p: 150 }, { n: "Grass mat 4x6", p: 220 }, { n: "Nylon rope 10m", p: 60 },
      ]} />
    </Stage>
  );
}
export function RaincoatCartMenu() {
  return (
    <Stage hint="Rain gear reprices the counter for real.">
      <Vendor title="Raincoat cart" icon={RainIcon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Kids raincoat", p: 250 }, { n: "Adult poncho", p: 350 }, { n: "Rider suit", p: 650 },
      ]} />
    </Stage>
  );
}
export function WoolensCartMenu() {
  return (
    <Stage hint="Woolen wear reprices the counter for real.">
      <Vendor title="Woolens cart" icon={CapIcon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Monkey cap", p: 80 }, { n: "Hand gloves", p: 60 }, { n: "Woolen socks pair", p: 50 },
      ]} />
    </Stage>
  );
}
export function GaddaMakerMenu() {
  return (
    <Stage hint="Mattress sizes reprice the counter for real.">
      <Vendor title="Cotton gadda maker" icon={BedDoubleIcon} unit="per mattress" actLabel="Stuff" actVerb="stuffed" items={[
        { n: "Single gadda", p: 800 }, { n: "Double gadda", p: 1400 }, { n: "Pillow pair", p: 300 },
      ]} />
    </Stage>
  );
}
export function HoneyVendorMenu() {
  return (
    <Stage hint="Honey jars reprice the counter for real.">
      <Vendor title="Forest honey vendor" icon={DropletIcon} unit="per jar" actLabel="Pour" actVerb="poured" items={[
        { n: "250 g jar", p: 120 }, { n: "500 g jar", p: 220 }, { n: "1 kg jar", p: 400 },
      ]} />
    </Stage>
  );
}
export function FishingNetMenu() {
  return (
    <Stage hint="Net types reprice the counter for real.">
      <Vendor title="Fishing net stall" icon={FishIcon} unit="per net" actLabel="Weigh" actVerb="weighed" items={[
        { n: "Cast net 6ft", p: 600 }, { n: "Gill net 20m", p: 450 }, { n: "Drag net", p: 900 },
      ]} />
    </Stage>
  );
}
