"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  DropletIcon,
  FactoryIcon,
  FireIcon,
  Knife01Icon,
  Leaf01Icon,
  OilBarrelIcon,
  PackageIcon,
  WeightIcon,
} from "@hugeicons/core-free-icons";

/* Batch 99 - Tabs. Coconut and coir trade: layoutId pill indicator, keyed   */
/* panels, every tab switch and control really changes state.               */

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

function TabBar({ id, tabs, active, onPick }: { id: string; tabs: string[]; active: number; onPick: (i: number) => void }) {
  return (
    <div className="flex w-full max-w-[280px] gap-1 rounded-lg border border-border bg-muted/50 p-1">
      {tabs.map((t, i) => (
        <button key={t} onClick={() => onPick(i)} className="relative flex-1 rounded-md px-2 py-1 text-[10px] font-medium">
          {active === i && (
            <motion.span layoutId={id} className="absolute inset-0 rounded-md bg-card shadow-sm" transition={{ duration: 0.22, ease: EASE_OUT }} />
          )}
          <span className={`relative ${active === i ? "text-foreground" : "text-muted-foreground"}`}>{t}</span>
        </button>
      ))}
    </div>
  );
}

function Panel({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <motion.div
      key={k}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: EASE_OUT }}
      className="w-full max-w-[280px] rounded-xl border border-border bg-card p-3 text-card-foreground"
    >
      {children}
    </motion.div>
  );
}

function Row({ a, b, c }: { a: string; b: string; c?: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border py-1 text-[11px] last:border-0">
      <span className="font-medium">{a}</span>
      <span className="text-muted-foreground">{b}</span>
      {c && <span className="font-semibold">{c}</span>}
    </div>
  );
}

function BookRows({ rows, label }: { rows: [string, string, string][]; label: string }) {
  const [booked, setBooked] = useState<string | null>(null);
  return (
    <>
      {rows.map(([a, b, c]) => (
        <div key={a} className="flex items-center justify-between border-b border-border py-1 text-[11px] last:border-0">
          <span className="font-medium">{a}</span>
          <span className="text-muted-foreground">{c}</span>
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={() => setBooked(booked === a ? null : a)}
            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${booked === a ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground"}`}
          >
            {booked === a ? label : b}
          </motion.button>
        </div>
      ))}
    </>
  );
}

export function CopraTradeTabs() {
  const [t, setT] = useState(0);
  const grades: [string, string, string][] = [["Ball copra", "₹185/kg", "sun dried"], ["Cup copra", "₹160/kg", "kiln dried"], ["Milling copra", "₹140/kg", "for oil"]];
  const lots: [string, string, string][] = [["500 kg lot", "Quote", "Monday yard"], ["1 tonne lot", "Quote", "Wednesday yard"], ["5 tonne lot", "Quote", "weekly auction"]];
  const rates = [["Nov 28", "ball copra", "₹185"], ["Nov 27", "cup copra", "₹158"], ["Nov 26", "milling", "₹139"]];
  return (
    <Stage hint="Grades, lot quotes and daily rates swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={WeightIcon} size={14} />Copra trading yard</div>
        <TabBar id="copra" tabs={["Grades", "Lots", "Rates"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={grades} label="Sold" />}
            {t === 1 && <BookRows rows={lots} label="Quoted" />}
            {t === 2 && rates.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function CoirMatTabs() {
  const [t, setT] = useState(0);
  const mats: [string, string, string][] = [["Door mat 16x24", "₹120", "bristle"], ["Floor mat 3x5", "₹450", "woven"], ["Cricket mat 4x8", "₹900", "heavy"]];
  const orders: [string, string, string][] = [["50 door mats", "Order", "lodge supply"], ["20 floor mats", "Order", "school order"], ["5 cricket mats", "Order", "club order"]];
  const stock = [["Bristle coir", "in stock", "120 kg"], ["Woven rolls", "in stock", "60 rolls"], ["Heavy mat", "2 days", "on loom"]];
  return (
    <Stage hint="Mats, bulk orders and stock really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={FactoryIcon} size={14} />Coir mat unit</div>
        <TabBar id="coirmat" tabs={["Mats", "Orders", "Stock"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={mats} label="Added" />}
            {t === 1 && <BookRows rows={orders} label="Placed" />}
            {t === 2 && stock.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function CoconutOilTabs() {
  const [t, setT] = useState(0);
  const packs: [string, string, string][] = [["500 ml bottle", "₹180", "cold pressed"], ["1 litre tin", "₹340", "cold pressed"], ["5 litre can", "₹1,550", "bulk pack"]];
  const press: [string, string, string][] = [["Own copra pressing", "Book", "₹12 per kg"], ["Bottle filling", "Book", "bring bottles"], ["Home delivery", "Book", "within 5 km"]];
  const quality = [["FFA", "under 1%", "good"], ["Moisture", "0.2%", "passed"], ["Colour", "water clear", "grade A"]];
  return (
    <Stage hint="Packs, pressing services and quality swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={OilBarrelIcon} size={14} />Coconut oil mill</div>
        <TabBar id="cocoil" tabs={["Packs", "Pressing", "Quality"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={packs} label="Added" />}
            {t === 1 && <BookRows rows={press} label="Booked" />}
            {t === 2 && quality.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function HuskFibreTabs() {
  const [t, setT] = useState(0);
  const fibre: [string, string, string][] = [["Brown fibre", "₹28/kg", "retetted"], ["White fibre", "₹45/kg", "green husk"], ["Bristle fibre", "₹60/kg", "combed"]];
  const bales: [string, string, string][] = [["25 kg bale", "Book", "rope making"], ["50 kg bale", "Book", "mattress fill"], ["100 kg bale", "Book", "export pack"]];
  const uses = [["Rope and cord", "twisted", "strong"], ["Mattress filling", "rubberised", "springy"], ["Grow bags", "coco peat", "gardening"]];
  return (
    <Stage hint="Fibre grades, bales and uses swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={PackageIcon} size={14} />Husk fibre yard</div>
        <TabBar id="husk" tabs={["Fibre", "Bales", "Uses"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={fibre} label="Sold" />}
            {t === 1 && <BookRows rows={bales} label="Booked" />}
            {t === 2 && uses.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function CoconutFarmTabs() {
  const [t, setT] = useState(0);
  const works: [string, string, string][] = [["Plucking round", "Book", "60 trees"], ["Dehusking", "Book", "per 100 nuts"], ["Basin cleaning", "Book", "with manure"]];
  const inputs: [string, string, string][] = [["Coconut manure", "₹350", "50 kg bag"], ["Neem cake", "₹28/kg", "pest control"], ["Salt", "₹15/kg", "2 kg per tree"]];
  const harvest = [["Nov round", "3,200 nuts", "picked"], ["Oct round", "2,950 nuts", "sold"], ["Sep round", "3,100 nuts", "sold"]];
  return (
    <Stage hint="Farm works, inputs and harvest really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Leaf01Icon} size={14} />Coconut farm diary</div>
        <TabBar id="farm" tabs={["Works", "Inputs", "Harvest"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={works} label="Booked" />}
            {t === 1 && <BookRows rows={inputs} label="Added" />}
            {t === 2 && harvest.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function DehuskingTabs() {
  const [t, setT] = useState(0);
  const rates: [string, string, string][] = [["Hand spike", "₹80/100", "small lots"], ["Machine", "₹50/100", "fast"], ["Farm pickup", "₹60/100", "plus loading"]];
  const slots: [string, string, string][] = [["Morning 7-10", "Book", "machine free"], ["Noon 11-2", "Book", "2 slots left"], ["Evening 4-7", "Book", "busy"]];
  const queue = [["Ravi", "400 nuts", "in progress"], ["Somu", "250 nuts", "next"], ["Gowri", "600 nuts", "waiting"]];
  return (
    <Stage hint="Rates, machine slots and queue really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Knife01Icon} size={14} />Dehusking station</div>
        <TabBar id="dehusk" tabs={["Rates", "Slots", "Queue"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={rates} label="Picked" />}
            {t === 1 && <BookRows rows={slots} label="Booked" />}
            {t === 2 && queue.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function CopraDryerTabs() {
  const [t, setT] = useState(0);
  const batches: [string, string, string][] = [["Hot air batch", "Book", "8 hours"], ["Sun yard", "Book", "3 clear days"], ["Smoke kiln", "Book", "12 hours"]];
  const fuel: [string, string, string][] = [["Husk shells", "₹8/kg", "own fuel"], ["Firewood", "₹6/kg", "bought in"], ["LPG burner", "₹40/hr", "clean heat"]];
  const batches2 = [["Batch 41", "drying", "60% done"], ["Batch 40", "cooled", "ready"], ["Batch 39", "sold", "₹18,500"]];
  return (
    <Stage hint="Drying batches, fuel and status really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={FireIcon} size={14} />Copra dryer shed</div>
        <TabBar id="dryer" tabs={["Drying", "Fuel", "Batches"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={batches} label="Booked" />}
            {t === 1 && <BookRows rows={fuel} label="Added" />}
            {t === 2 && batches2.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function NeeraTappingTabs() {
  const [t, setT] = useState(0);
  const products: [string, string, string][] = [["Fresh neera", "₹60/l", "morning only"], ["Neera jaggery", "₹220/kg", "cooled slabs"], ["Neera honey", "₹300/l", "thick syrup"]];
  const booking: [string, string, string][] = [["Morning litre", "Book", "6-8 AM"], ["Jaggery slab", "Book", "500 g"], ["Weekly supply", "Book", "7 litres"]];
  const tapping = [["Tree 12", "3.2 l today", "tapper Nanu"], ["Tree 18", "2.8 l today", "tapper Nanu"], ["Tree 21", "resting", "next month"]];
  return (
    <Stage hint="Neera products, bookings and tapping swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={DropletIcon} size={14} />Neera tapping centre</div>
        <TabBar id="neera" tabs={["Products", "Book", "Tapping"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={products} label="Added" />}
            {t === 1 && <BookRows rows={booking} label="Booked" />}
            {t === 2 && tapping.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
