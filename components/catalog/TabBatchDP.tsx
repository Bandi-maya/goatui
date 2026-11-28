"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Bug01Icon,
  DrillIcon,
  FlashIcon,
  HammerIcon,
  PaintBrush01Icon,
  Plug01Icon,
  ToolsIcon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 119 - Tabs. Home repair visits: layoutId pill         */
/* indicator, keyed panels, every tab switch and control really works.       */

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


export function ElectricianCallTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Switch change", "₹150", "per point"], ["Fan fitting", "₹250", "per fan"], ["Wiring check", "₹500", "per room"]];
  const bk: [string, string, string][] = [["Today evening", "Book", "5 to 8 PM"], ["Tomorrow", "Book", "9 AM to 12"], ["Emergency", "Book", "within 2 hours"]];
  const c = [["Flat 3A", "fan fitted", "done"], ["House 9", "wiring check", "tomorrow"], ["Shop 4", "MCB change", "today"]];
  return (
    <Stage hint="Jobs, slots and visits really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={FlashIcon} size={14} />Electrician on call</div>
        <TabBar id="electriciancalltabs" tabs={["Jobs", "Slots", "Visits"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function PlumberCallTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Tap repair", "₹200", "per tap"], ["Leak fix", "₹400", "per spot"], ["Tank cleaning", "₹900", "per tank"]];
  const bk: [string, string, string][] = [["Today", "Book", "4 to 7 PM"], ["Tomorrow", "Book", "10 AM to 1"], ["Emergency", "Book", "within 90 min"]];
  const c = [["Flat 7C", "tap fixed", "done"], ["House 2", "leak fix", "tomorrow"], ["Villa 1", "tank clean", "Sunday"]];
  return (
    <Stage hint="Jobs, slots and visits really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Wrench01Icon} size={14} />Plumber on call</div>
        <TabBar id="plumbercalltabs" tabs={["Jobs", "Slots", "Visits"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function CarpenterWorkTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Door repair", "₹500", "per door"], ["Shelf fitting", "₹800", "per shelf"], ["Bed repair", "₹1,200", "per bed"]];
  const bk: [string, string, string][] = [["Site visit", "Book", "free"], ["Weekend work", "Book", "Sat 9 AM"], ["Quick fix", "Book", "same day"]];
  const c = [["Order 5", "wardrobe", "in progress"], ["Order 6", "door", "ready Mon"], ["Order 7", "shelf", "started"]];
  return (
    <Stage hint="Jobs, slots and orders really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={HammerIcon} size={14} />Carpenter works</div>
        <TabBar id="carpenterworktabs" tabs={["Jobs", "Slots", "Orders"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function PainterQuoteTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["1 BHK", "₹9,000", "interior"], ["2 BHK", "₹14,000", "interior"], ["Exterior wall", "₹18 per sq ft", "weatherproof"]];
  const bk: [string, string, string][] = [["Measure visit", "Book", "free"], ["Colour advice", "Book", "free"], ["Start date", "Book", "next week"]];
  const c = [["Flat 12", "2 BHK", "day 3"], ["House 4", "exterior", "starts Mon"], ["Shop 8", "touch up", "done"]];
  return (
    <Stage hint="Rates, visits and jobs really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={PaintBrush01Icon} size={14} />Painter quotes</div>
        <TabBar id="painterquotetabs" tabs={["Rates", "Visits", "Jobs"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function PestControlTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Cockroach", "₹900", "1 BHK"], ["Termite", "₹3,500", "per room set"], ["Bed bug", "₹1,500", "per bed"]];
  const bk: [string, string, string][] = [["Morning", "Book", "9 to 12"], ["Afternoon", "Book", "2 to 5"], ["Weekend", "Book", "Sat 10 AM"]];
  const c = [["Flat 2B", "cockroach", "done"], ["House 6", "termite", "Tuesday"], ["Hostel 1", "bed bug", "today"]];
  return (
    <Stage hint="Plans, slots and visits really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Bug01Icon} size={14} />Pest control</div>
        <TabBar id="pestcontroltabs" tabs={["Plans", "Slots", "Visits"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function AcServiceTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Jet wash", "₹600", "per unit"], ["Gas refill", "₹2,200", "per unit"], ["Annual plan", "₹1,500", "2 services"]];
  const bk: [string, string, string][] = [["Today", "Book", "3 to 6 PM"], ["Tomorrow", "Book", "10 AM to 1"], ["Weekend", "Book", "Sat 11 AM"]];
  const c = [["Flat 5D", "jet wash", "done"], ["Shop 1", "gas refill", "tomorrow"], ["Office 3", "annual plan", "due"]];
  return (
    <Stage hint="Plans, slots and visits really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Plug01Icon} size={14} />AC service desk</div>
        <TabBar id="acservicetabs" tabs={["Plans", "Slots", "Visits"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function HandymanTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Curtain rod", "₹200", "per rod"], ["TV mounting", "₹500", "per TV"], ["Furniture assembly", "₹700", "per set"]];
  const bk: [string, string, string][] = [["Today", "Book", "4 to 7 PM"], ["Tomorrow", "Book", "10 AM to 1"], ["Weekend", "Book", "Sun 11 AM"]];
  const c = [["Flat 8A", "TV mounted", "done"], ["House 3", "assembly", "tomorrow"], ["Flat 1B", "rods", "today"]];
  return (
    <Stage hint="Tasks, slots and visits really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={ToolsIcon} size={14} />Handyman desk</div>
        <TabBar id="handymantabs" tabs={["Tasks", "Slots", "Visits"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function WallDrillingTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Per hole", "₹30", "brick wall"], ["10 holes", "₹250", "brick wall"], ["Hook set", "₹400", "fitting included"]];
  const bk: [string, string, string][] = [["Morning", "Book", "9 to 12"], ["Afternoon", "Book", "2 to 5"], ["Same day", "Book", "+₹100"]];
  const c = [["Flat 6A", "10 holes", "done"], ["Flat 2C", "hook set", "tomorrow"], ["Shop 9", "per hole", "today"]];
  return (
    <Stage hint="Rates, slots and visits really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={DrillIcon} size={14} />Wall drilling</div>
        <TabBar id="walldrillingtabs" tabs={["Rates", "Slots", "Visits"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
