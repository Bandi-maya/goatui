"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Backpack01Icon,
  Calculator01Icon,
  FolderLibraryIcon,
  Notebook01Icon,
  Pen01Icon,
  PaintBrush01Icon,
  PencilIcon,
  TShirtIcon,
} from "@hugeicons/core-free-icons";

/* Batch 109 - Menus. Stationery and school supply shops: origin-at-trigger         */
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

export function NotebookShopMenu() {
  return (
    <Stage hint="Notebook rates reprice the counter for real.">
      <Vendor title="Notebook shop" icon={Notebook01Icon} unit="per notebook" actLabel="Sell" actVerb="sold" items={[
        { n: "Ruled 100 pages", p: 30 }, { n: "Unruled 200 pages", p: 55 }, { n: "Long book 172 pages", p: 70 },
      ]} />
    </Stage>
  );
}
export function PenCounterMenu() {
  return (
    <Stage hint="Pen kinds reprice the counter for real.">
      <Vendor title="Pen counter" icon={Pen01Icon} unit="per pen" actLabel="Sell" actVerb="sold" items={[
        { n: "Ball pen", p: 10 }, { n: "Gel pen", p: 20 }, { n: "Fountain pen", p: 120 },
      ]} />
    </Stage>
  );
}
export function SchoolBagMenu() {
  return (
    <Stage hint="Bag sizes reprice the counter for real.">
      <Vendor title="School bag stall" icon={Backpack01Icon} unit="per bag" actLabel="Sell" actVerb="sold" items={[
        { n: "Small bag", p: 350 }, { n: "Medium bag", p: 550 }, { n: "Large bag", p: 800 },
      ]} />
    </Stage>
  );
}
export function ArtSuppliesMenu() {
  return (
    <Stage hint="Art sets reprice the counter for real.">
      <Vendor title="Art supplies" icon={PaintBrush01Icon} unit="per set" actLabel="Sell" actVerb="sold" items={[
        { n: "Crayon set", p: 60 }, { n: "Water colour set", p: 110 }, { n: "Brush set", p: 90 },
      ]} />
    </Stage>
  );
}
export function UniformShopMenu() {
  return (
    <Stage hint="Uniform pieces reprice the counter for real.">
      <Vendor title="Uniform shop" icon={TShirtIcon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Shirt", p: 280 }, { n: "Shorts", p: 250 }, { n: "Tie and belt", p: 90 },
      ]} />
    </Stage>
  );
}
export function CalculatorShopMenu() {
  return (
    <Stage hint="Calculators reprice the counter for real.">
      <Vendor title="Calculator shop" icon={Calculator01Icon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Basic 12 digit", p: 220 }, { n: "Scientific", p: 650 }, { n: "Geometry box", p: 150 },
      ]} />
    </Stage>
  );
}
export function FileFolderMenu() {
  return (
    <Stage hint="Folder kinds reprice the counter for real.">
      <Vendor title="File and folder desk" icon={FolderLibraryIcon} unit="per piece" actLabel="Sell" actVerb="sold" items={[
        { n: "Plastic folder", p: 15 }, { n: "Spring file", p: 45 }, { n: "Box file", p: 120 },
      ]} />
    </Stage>
  );
}
export function PencilBoxMenu() {
  return (
    <Stage hint="Box types reprice the counter for real.">
      <Vendor title="Pencil box stall" icon={PencilIcon} unit="per box" actLabel="Sell" actVerb="sold" items={[
        { n: "Plastic box", p: 80 }, { n: "Metal box", p: 140 }, { n: "Pencil pack of 10", p: 50 },
      ]} />
    </Stage>
  );
}
