"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BankIcon,
  Book02Icon,
  Bus01Icon,
  Calendar02Icon,
  DropletIcon,
  PercentIcon,
  Restaurant01Icon,
  VegetarianFoodIcon,
} from "@hugeicons/core-free-icons";

/* Batch 87 - Tabs. Weekly life ledgers: layoutId pill indicator, keyed    */
/* panels, every tab switch and control really changes state.              */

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

function TabBar({ tabs, active, onPick }: { tabs: string[]; active: number; onPick: (i: number) => void }) {
  return (
    <div className="flex w-full max-w-[280px] gap-1 rounded-lg border border-border bg-muted/50 p-1">
      {tabs.map((t, i) => (
        <button key={t} onClick={() => onPick(i)} className="relative flex-1 rounded-md px-2 py-1 text-[10px] font-medium">
          {active === i && (
            <motion.span layoutId={tabs.join("|")} className="absolute inset-0 rounded-md bg-card shadow-sm" transition={{ duration: 0.22, ease: EASE_OUT }} />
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

export function MandiRateTabs() {
  const [t, setT] = useState(0);
  const [qty, setQty] = useState(1);
  const veg = [["Tomato", "₹24/kg", "fresh"], ["Onion", "₹32/kg", "medium"], ["Potato", "₹18/kg", "old stock"]];
  const grain = [["Ragi", "₹36/kg", "local"], ["Rice", "₹52/kg", "sona"], ["Wheat", "₹30/kg", "mill"]];
  const flower = [["Jasmine", "₹400/kg", "morning"], ["Marigold", "₹80/kg", "loose"], ["Rose", "₹240/kg", "panel"]];
  const data = [veg, grain, flower][t];
  return (
    <Stage hint="Switch stalls; the stepper multiplies the first item's rate for real.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={VegetarianFoodIcon} size={14} />APMC mandi rates</div>
        <TabBar tabs={["Veg", "Grain", "Flower"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {data.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <span className="text-muted-foreground">{data[0][0]} x {qty} kg</span>
              <div className="flex items-center gap-1">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="rounded border border-border px-1.5 py-0.5 text-[10px] active:scale-95">-</button>
                <span className="w-4 text-center">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="rounded border border-border px-1.5 py-0.5 text-[10px] active:scale-95">+</button>
              </div>
              <span className="font-semibold">₹{parseInt(data[0][1].replace(/[^0-9]/g, "")) * qty}</span>
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function PassbookTabs() {
  const [t, setT] = useState(0);
  const dep = [["12 Nov", "Salary credit", "+₹28,000"], ["10 Nov", "Interest", "+₹412"], ["02 Nov", "Mother transfer", "+₹5,000"]];
  const wd = [["14 Nov", "ATM withdrawal", "-₹4,000"], ["11 Nov", "UPI kirana", "-₹860"], ["08 Nov", "EB bill", "-₹1,240"]];
  const bal = [["Savings", "₹86,420", "active"], ["RD", "₹24,000", "monthly"], ["FD", "₹1,00,000", "locked"]];
  const data = [dep, wd, bal][t];
  return (
    <Stage hint="Passbook sections swap; entries differ per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={BankIcon} size={14} />Bank passbook</div>
        <TabBar tabs={["Deposits", "Withdrawals", "Balance"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>{data.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}</Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function BusPassTabs() {
  const [t, setT] = useState(0);
  const [bought, setBought] = useState<string | null>(null);
  const monthly = [["City ordinary", "₹950", "all routes"], ["Express", "₹1,350", "fast routes"], ["AC city", "₹2,100", "vayu vajra"]];
  const student = [["School pass", "₹180", "per term"], ["College pass", "₹420", "per term"], ["Hostel route", "₹300", "weekends"]];
  const senior = [["Senior citizen", "₹400", "ID needed"], ["Freedom fighter", "Free", "certificate"], ["Physically challenged", "Free", "UDID card"]];
  const data = [monthly, student, senior][t];
  return (
    <Stage hint="Each pass type can be bought; the bought state is per row.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Bus01Icon} size={14} />BMTC bus pass</div>
        <TabBar tabs={["Monthly", "Student", "Concession"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {data.map(([a, b, c]) => (
              <div key={a} className="flex items-center justify-between border-b border-border py-1 text-[11px] last:border-0">
                <span className="font-medium">{a}</span>
                <span className="text-muted-foreground">{c}</span>
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setBought(bought === a ? null : a)}
                  className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${bought === a ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground"}`}
                >
                  {bought === a ? "Bought" : b}
                </motion.button>
              </div>
            ))}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function MandirSevaTabs() {
  const [t, setT] = useState(0);
  const [booked, setBooked] = useState<string | null>(null);
  const archane = [["Archane", "₹20", "one name"], ["Sahasranama", "₹60", "family"], ["Ashtottara", "₹30", "two names"]];
  const abhi = [["Milk abhisheka", "₹100", "Monday"], ["Panchamruta", "₹150", "festival"], ["Rudrabhisheka", "₹250", "pradosha"]];
  const prasadam = [["Puliyogare", "₹10", "packet"], ["Laddu", "₹15", "2 pieces"], ["Kesari bath", "₹10", "cup"]];
  const data = [archane, abhi, prasadam][t];
  return (
    <Stage hint="Seva booking toggles a booked state per item.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Calendar02Icon} size={14} />Temple seva counter</div>
        <TabBar tabs={["Archane", "Abhisheka", "Prasadam"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {data.map(([a, b, c]) => (
              <div key={a} className="flex items-center justify-between border-b border-border py-1 text-[11px] last:border-0">
                <span className="font-medium">{a}</span>
                <span className="text-muted-foreground">{c}</span>
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setBooked(booked === a ? null : a)}
                  className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${booked === a ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground"}`}
                >
                  {booked === a ? "Booked" : b}
                </motion.button>
              </div>
            ))}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function GoldLoanTabs() {
  const [t, setT] = useState(0);
  const [grams, setGrams] = useState(10);
  const perGram = [5250, 5100, 4980];
  const schemes = [["Doorstep", "0.9%/mo", "same day"], ["Branch", "0.85%/mo", "1 hour"], ["Overdraft", "1.0%/mo", "flexible"]];
  const docs = [["Aadhaar", "ID proof", "original"], ["Photo", "2 copies", "recent"], ["Gold", "appraisal", "at counter"]];
  const emi = [["6 months", "₹" + Math.round((grams * perGram[0] * 1.054) / 6).toLocaleString("en-IN"), "tenure"], ["12 months", "₹" + Math.round((grams * perGram[0] * 1.108) / 12).toLocaleString("en-IN"), "tenure"], ["Bullet", "₹" + Math.round(grams * perGram[0] * 1.09).toLocaleString("en-IN"), "at end"]];
  const data = [schemes, docs, emi][t];
  return (
    <Stage hint="Gram slider changes the EMI numbers for real.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={PercentIcon} size={14} />Gold loan desk</div>
        <TabBar tabs={["Schemes", "Documents", "EMI"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {data.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <span className="text-muted-foreground">Gold weight</span>
              <input type="range" min={5} max={50} value={grams} onChange={(e) => setGrams(Number(e.target.value))} className="w-24 accent-current" />
              <span className="font-semibold">{grams}g = ₹{(grams * perGram[0]).toLocaleString("en-IN")}</span>
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function SchoolFeeTabs() {
  const [t, setT] = useState(0);
  const [paidTerm, setPaidTerm] = useState<number | null>(null);
  const term = [["Term 1", "₹12,500", "June"], ["Term 2", "₹12,500", "October"], ["Term 3", "₹12,500", "January"]];
  const extra = [["Bus fee", "₹8,000", "yearly"], ["Books", "₹3,200", "yearly"], ["Uniform", "₹2,400", "2 sets"]];
  const receipt = [["Receipt 1042", "₹12,500", "Term 1 paid"], ["Receipt 1098", "₹8,000", "bus paid"], ["Receipt 1121", "₹3,200", "books paid"]];
  const data = [term, extra, receipt][t];
  return (
    <Stage hint="Term fee rows take a real pay action with paid state.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Book02Icon} size={14} />School fee counter</div>
        <TabBar tabs={["Term fee", "Extras", "Receipts"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {data.map(([a, b, c], i) => (
              <div key={a} className="flex items-center justify-between border-b border-border py-1 text-[11px] last:border-0">
                <span className="font-medium">{a}</span>
                <span className="text-muted-foreground">{c}</span>
                {t === 0 ? (
                  <motion.button
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setPaidTerm(paidTerm === i ? null : i)}
                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${paidTerm === i ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground"}`}
                  >
                    {paidTerm === i ? "Paid" : b}
                  </motion.button>
                ) : (
                  <span className="font-semibold">{b}</span>
                )}
              </div>
            ))}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function RationStockTabs() {
  const [t, setT] = useState(0);
  const [drawn, setDrawn] = useState<string | null>(null);
  const grain = [["Rice BPL", "₹0/kg", "10 kg left"], ["Wheat", "₹2/kg", "5 kg left"], ["Ragi", "₹1/kg", "8 kg left"]];
  const oil = [["Palmolein", "₹38/L", "2 L left"], ["Sunflower", "₹95/L", "1 L left"], ["Kerosene", "₹28/L", "3 L left"]];
  const other = [["Sugar", "₹13/kg", "1 kg left"], ["Toor dal", "₹60/kg", "2 kg left"], ["Salt", "₹5/kg", "in stock"]];
  const data = [grain, oil, other][t];
  return (
    <Stage hint="Drawing an allotment toggles a drawn state per row.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Restaurant01Icon} size={14} />Ration shop stock</div>
        <TabBar tabs={["Grain", "Oil", "Other"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {data.map(([a, b, c]) => (
              <div key={a} className="flex items-center justify-between border-b border-border py-1 text-[11px] last:border-0">
                <span className="font-medium">{a}</span>
                <span className="text-muted-foreground">{c}</span>
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setDrawn(drawn === a ? null : a)}
                  className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${drawn === a ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground"}`}
                >
                  {drawn === a ? "Drawn" : b}
                </motion.button>
              </div>
            ))}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function WellLevelTabs() {
  const [t, setT] = useState(0);
  const [pumped, setPumped] = useState(false);
  const depth = [["Monday", "18 ft", "good"], ["Wednesday", "19 ft", "good"], ["Saturday", "22 ft", "low"]];
  const rain = [["Last week", "12 mm", "light"], ["This week", "34 mm", "heavy"], ["Season", "412 mm", "average"]];
  const motor = [["Run hours", "3.5 h/day", "normal"], ["Power used", "6 units", "per day"], ["Service due", "Dec 12", "oiling"]];
  const data = [depth, rain, motor][t];
  return (
    <Stage hint="The motor switch really starts and stops the pump state.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={DropletIcon} size={14} />Farm well level</div>
        <TabBar tabs={["Depth", "Rainfall", "Motor"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {data.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <span className="text-muted-foreground">Motor</span>
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => setPumped(!pumped)}
                className={`rounded px-2 py-0.5 text-[10px] font-semibold ${pumped ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
              >
                {pumped ? "Running - tap to stop" : "Off - tap to start"}
              </motion.button>
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
