"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  DoorIcon,
  DropletIcon,
  File01Icon,
  ShoppingBasket01Icon,
  StarIcon,
  StethoscopeIcon,
  TradeUpIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

/* Batch 59 - Tabs. Kowalski: layoutId pill, keyed panels, ease-out,      */
/* transform-only. Every tab panel's controls really work.                */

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

const card = "w-full max-w-[260px] rounded-xl border border-border bg-card p-3";
const smallBtn = "flex items-center gap-1 rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium transition-all hover:bg-muted active:scale-95";
const row = "flex items-center justify-between rounded-lg border border-border px-2 py-1.5 text-[11px]";

function TabBar({ id, tabs, cur, set }: { id: string; tabs: string[]; cur: string; set: (t: string) => void }) {
  return (
    <div className="mb-2 flex rounded-full border border-border bg-muted/50 p-0.5">
      {tabs.map((t) => (
        <button key={t} onClick={() => set(t)} className="relative flex-1 rounded-full px-1 py-1 text-[9.5px] font-medium transition-colors">
          {cur === t && <motion.span layoutId={`pill-${id}`} transition={{ duration: 0.25, ease: EASE_OUT }} className="absolute inset-0 rounded-full bg-card shadow-sm" />}
          <span className={`relative z-10 ${cur === t ? "text-foreground" : "text-muted-foreground"}`}>{t}</span>
        </button>
      ))}
    </div>
  );
}

function Panel({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <motion.div key={k} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
      {children}
    </motion.div>
  );
}

/* 1. Fair price shop: item tabs show quota and rate; take adds to card. */
export function FairPriceTabs() {
  const items: Record<string, [string, string][]> = {
    Grains: [["Rice", "5 kg free"], ["Wheat", "3 kg - ₹6/kg"]],
    Sugar: [["Sugar", "1 kg - ₹13"]],
    Kerosene: [["Kerosene", "2 L - ₹28/L"]],
  };
  const [cur, setCur] = useState("Grains");
  const [taken, setTaken] = useState(0);
  return (
    <Stage hint="Switch categories and take this month's quota.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ShoppingBasket01Icon} size={13} className="text-muted-foreground" /> FPS 114, BPL card
        </p>
        <TabBar id="fps" tabs={Object.keys(items)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {items[cur].map(([n, q]) => (
                <div key={n} className={row}><span className="text-foreground">{n}</span><span className="text-[10px] text-muted-foreground">{q}</span></div>
              ))}
            </div>
            <button onClick={() => setTaken((t) => t + items[cur].length)} className={`${smallBtn} mt-2 w-full justify-center`}>Take {cur.toLowerCase()} quota</button>
            {taken > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{taken} item{taken > 1 ? "s" : ""} on card</p>}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 2. Co-op society: tabs for members, loans and dividend; actions work. */
export function CoopSocietyTabs() {
  const tabs = ["Members", "Loans", "Dividend"];
  const [cur, setCur] = useState("Members");
  const [loan, setLoan] = useState(false);
  const [years, setYears] = useState(2);
  return (
    <Stage hint="Browse the society books; apply for a loan or declare dividend.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={UserGroupIcon} size={13} className="text-muted-foreground" /> Raitha co-op society
        </p>
        <TabBar id="coop" tabs={tabs} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          {cur === "Members" && (
            <Panel k="m">
              <div className="space-y-1">
                {[["Share capital", "₹500"], ["Members", "214"], ["AGM", "Dec 21"]].map(([k, v]) => (
                  <div key={k} className={row}><span className="text-foreground">{k}</span><span className="text-[10px] text-muted-foreground">{v}</span></div>
                ))}
              </div>
            </Panel>
          )}
          {cur === "Loans" && (
            <Panel k="l">
              <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">Crop loan up to ₹1L at 7%</p>
              <button onClick={() => setLoan((l) => !l)} className={`${smallBtn} w-full justify-center ${loan ? "border-primary text-primary" : ""}`}>{loan ? "Application filed" : "Apply for crop loan"}</button>
            </Panel>
          )}
          {cur === "Dividend" && (
            <Panel k="d">
              <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">9% declared for {years} years</p>
              <button onClick={() => setYears((y) => y + 1)} className={`${smallBtn} w-full justify-center`}>Declare next year</button>
            </Panel>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3. Taluk hospital: department tabs; OPD token and stock check work. */
export function TalukHospitalTabs() {
  const tabs = ["OPD", "Emergency", "Pharmacy"];
  const [cur, setCur] = useState("OPD");
  const [token, setToken] = useState<number | null>(null);
  const [stock, setStock] = useState(false);
  return (
    <Stage hint="Take an OPD token or check pharmacy stock.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={StethoscopeIcon} size={13} className="text-muted-foreground" /> Taluk hospital
        </p>
        <TabBar id="hosp" tabs={tabs} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          {cur === "OPD" && (
            <Panel k="o">
              <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">Dr. Veena - general medicine, 9 AM - 1 PM</p>
              <button onClick={() => setToken((t) => (t === null ? 47 : t + 1))} className={`${smallBtn} w-full justify-center`}>Take token</button>
              {token !== null && <p className="pt-1 text-center text-[10px] font-bold text-primary">Token {token}</p>}
            </Panel>
          )}
          {cur === "Emergency" && (
            <Panel k="e">
              <div className="space-y-1">
                {[["Duty doctor", "Dr. Ashok"], ["Ambulance", "108, on call"], ["Beds free", "6 of 20"]].map(([k, v]) => (
                  <div key={k} className={row}><span className="text-foreground">{k}</span><span className="text-[10px] text-muted-foreground">{v}</span></div>
                ))}
              </div>
            </Panel>
          )}
          {cur === "Pharmacy" && (
            <Panel k="p">
              <button onClick={() => setStock((s) => !s)} className={`${smallBtn} mb-2 w-full justify-center ${stock ? "border-primary text-primary" : ""}`}>{stock ? "Hide stock" : "Check stock"}</button>
              {stock && <p className="rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">ORS, paracetamol, iron in stock; insulin on order</p>}
            </Panel>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4. Krishi mela: tabs list stalls, demos and talks; register works. */
export function KrishiMelaTabs() {
  const tabs = ["Stalls", "Demos", "Talks"];
  const [cur, setCur] = useState("Stalls");
  const [reg, setReg] = useState(false);
  return (
    <Stage hint="Browse the mela plan and register at the gate.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={StarIcon} size={13} className="text-muted-foreground" /> Krishi mela, UAS campus
        </p>
        <TabBar id="mela" tabs={tabs} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {(cur === "Stalls" ? [["Seed stall", "A-12"], ["Drip kits", "B-04"], ["Goat rearing", "C-09"]] : cur === "Demos" ? [["Drone spray", "11 AM"], ["Soil test", "12 PM"]] : [["Millets talk", "2 PM"], ["FPO talk", "3:30 PM"]]).map(([a, b]) => (
                <div key={a} className={row}><span className="text-foreground">{a}</span><span className="text-[10px] text-muted-foreground">{b}</span></div>
              ))}
            </div>
            <button onClick={() => setReg((r) => !r)} className={`${smallBtn} mt-2 w-full justify-center ${reg ? "border-primary text-primary" : ""}`}>{reg ? "Registered" : "Register free"}</button>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 5. Water supply: ward tabs show timings; report counts per ward. */
export function WaterSupplyTabs() {
  const wards: Record<string, string> = { "Ward 3": "Mon/Thu/Sat 6-8 AM", "Ward 7": "Tue/Fri 6-9 AM" };
  const [cur, setCur] = useState("Ward 3");
  const [reports, setReports] = useState<Record<string, number>>({});
  const count = reports[cur] || 0;
  return (
    <Stage hint="Check your ward's timing and report a dry tap.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DropletIcon} size={13} className="text-muted-foreground" /> BWSSB supply
        </p>
        <TabBar id="water" tabs={Object.keys(wards)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{wards[cur]}</p>
            <button onClick={() => setReports((r) => ({ ...r, [cur]: (r[cur] || 0) + 1 }))} className={`${smallBtn} w-full justify-center`}>Report no water in {cur}</button>
            <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{count} report{count === 1 ? "" : "s"} from {cur}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 6. Silk market: variety tabs show rates; booking a lot adds up. */
export function SilkMarketTabs() {
  const lots: Record<string, [string, string][]> = {
    CB: [["CB bivoltine", "₹620/kg"], ["CB multivoltine", "₹430/kg"]],
    RV2: [["RV2 bivoltine", "₹580/kg"]],
    Bivoltine: [["Hybrid BV", "₹680/kg"], ["Pure BV", "₹740/kg"]],
  };
  const [cur, setCur] = useState("CB");
  const [booked, setBooked] = useState(0);
  return (
    <Stage hint="Compare cocoon rates and book your lot.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TradeUpIcon} size={13} className="text-muted-foreground" /> Ramanagara cocoon market
        </p>
        <TabBar id="silk" tabs={Object.keys(lots)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {lots[cur].map(([n, r]) => (
                <div key={n} className={row}><span className="text-foreground">{n}</span><span className="text-[10px] text-muted-foreground">{r}</span></div>
              ))}
            </div>
            <button onClick={() => setBooked((b) => b + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Book {cur} lot</button>
            {booked > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{booked} lot{booked > 1 ? "s" : ""} booked</p>}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 7. Housing board: scheme tabs show size and price; apply per scheme. */
export function HousingBoardTabs() {
  const schemes: Record<string, [string, string]> = {
    LIG: ["450 sq ft", "₹9.5L"],
    MIG: ["720 sq ft", "₹18L"],
    HIG: ["1050 sq ft", "₹32L"],
  };
  const [cur, setCur] = useState("MIG");
  const [applied, setApplied] = useState<string[]>([]);
  const has = applied.includes(cur);
  return (
    <Stage hint="Compare schemes and apply for one.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DoorIcon} size={13} className="text-muted-foreground" /> KHB lottery 2026
        </p>
        <TabBar id="khb" tabs={Object.keys(schemes)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              <div className={row}><span className="text-foreground">Size</span><span className="text-[10px] text-muted-foreground">{schemes[cur][0]}</span></div>
              <div className={row}><span className="text-foreground">Cost</span><span className="text-[10px] text-muted-foreground">{schemes[cur][1]}</span></div>
            </div>
            <button onClick={() => setApplied((a) => (has ? a : [...a, cur]))} disabled={has} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>{has ? "Applied" : `Apply for ${cur}`}</button>
            <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{applied.length} application{applied.length === 1 ? "" : "s"}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 8. Grama One: service tabs list fees; paying gives a receipt count. */
export function GramaOneTabs() {
  const services: Record<string, [string, string][]> = {
    Certificates: [["Caste cert", "₹30"], ["Income cert", "₹30"], ["Domicile", "₹45"]],
    Licenses: [["Trade license", "₹500"], ["FSSAI reg", "₹100"]],
    Bills: [["Bescom bill", "as due"], ["Water bill", "as due"]],
  };
  const [cur, setCur] = useState("Certificates");
  const [paid, setPaid] = useState(0);
  return (
    <Stage hint="Pick a service type and pay at the counter.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={File01Icon} size={13} className="text-muted-foreground" /> Grama One centre
        </p>
        <TabBar id="g1" tabs={Object.keys(services)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {services[cur].map(([n, f]) => (
                <div key={n} className={row}><span className="text-foreground">{n}</span><span className="text-[10px] text-muted-foreground">{f}</span></div>
              ))}
            </div>
            <button onClick={() => setPaid((p) => p + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Pay and print receipt</button>
            {paid > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{paid} receipt{paid > 1 ? "s" : ""} printed</p>}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
