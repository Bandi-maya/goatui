"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calculator01Icon,
  ComputerIcon,
  IdIcon,
  MailSend01Icon,
  Money01Icon,
  PackageIcon,
  PiggyBankIcon,
  Stamp01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 115 - Tabs. Money, post and paperwork desks: layoutId pill         */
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


export function ChitFundTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["₹50,000 chit", "₹2,500", "20 months"], ["₹1,00,000 chit", "₹5,000", "20 months"], ["₹2,00,000 chit", "₹10,000", "25 months"]];
  const bk: [string, string, string][] = [["This month", "Book", "Sat 11 AM"], ["Next month", "Book", "Sat 11 AM"], ["Special draw", "Book", "Diwali"]];
  const c = [["Ramesh", "paid", "chit 2"], ["Latha", "due", "chit 1"], ["Imran", "paid", "chit 3"]];
  return (
    <Stage hint="Chits, auction and members really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={PiggyBankIcon} size={14} />Chit fund office</div>
        <TabBar id="chitfundtabs" tabs={["Chits", "Auction", "Members"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Joined" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function PostOfficeTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Speed post", "₹41", "per 50 g"], ["Registered post", "₹26", "plus postage"], ["Money order", "₹30", "up to ₹1,000"]];
  const bk: [string, string, string][] = [["Morning", "Book", "10 to 12"], ["Afternoon", "Book", "2 to 4"], ["Saturday", "Book", "10 to 1"]];
  const c = [["Token 14", "parcel", "counter 2"], ["Token 15", "savings", "counter 1"], ["Token 16", "speed post", "counter 3"]];
  return (
    <Stage hint="Services, slots and tokens really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={MailSend01Icon} size={14} />Post office counter</div>
        <TabBar id="postofficetabs" tabs={["Services", "Slots", "Tokens"]} active={t} onPick={setT} />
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
export function CscCentreTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Income certificate", "₹60", "3 days"], ["Ration card edit", "₹40", "7 days"], ["Pension form", "₹30", "same day"]];
  const bk: [string, string, string][] = [["Scan and print", "Book", "₹5 per page"], ["Photo upload", "Book", "₹20"], ["Form fill help", "Book", "₹50"]];
  const c = [["Token 21", "caste cert", "counter 1"], ["Token 22", "bill pay", "counter 2"], ["Token 23", "pension", "counter 1"]];
  return (
    <Stage hint="Forms, fees and queue really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={ComputerIcon} size={14} />Common service centre</div>
        <TabBar id="csccentretabs" tabs={["Forms", "Fees", "Queue"]} active={t} onPick={setT} />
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
export function TaxFilingTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Salaried return", "₹600", "one form"], ["Business return", "₹2,000", "books checked"], ["Senior citizen", "₹500", "with pension"]];
  const bk: [string, string, string][] = [["Evening call", "Book", "6 to 8 PM"], ["Sunday visit", "Book", "11 AM"], ["Doc pickup", "Book", "next day"]];
  const c = [["File 41", "docs pending", "due Jul 31"], ["File 42", "filed", "refund awaited"], ["File 43", "draft ready", "review today"]];
  return (
    <Stage hint="Returns, slots and status really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Calculator01Icon} size={14} />Tax filing desk</div>
        <TabBar id="taxfilingtabs" tabs={["Returns", "Slots", "Status"]} active={t} onPick={setT} />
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
export function NotaryDeskTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Affidavit", "₹100", "per page"], ["Attestation", "₹50", "per copy"], ["Rent agreement", "₹800", "with stamp"]];
  const bk: [string, string, string][] = [["Walk in", "Book", "10 to 1"], ["Appointment", "Book", "3 to 5"], ["Home visit", "Book", "₹500 extra"]];
  const c = [["Case 7", "affidavit", "ready 4 PM"], ["Case 8", "rent deed", "ready Mon"], ["Case 9", "attest", "ready today"]];
  return (
    <Stage hint="Services, slots and queue really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Stamp01Icon} size={14} />Notary desk</div>
        <TabBar id="notarydesktabs" tabs={["Services", "Slots", "Queue"]} active={t} onPick={setT} />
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
export function PanAadhaarTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["New PAN", "₹150", "7 days"], ["Aadhaar update", "₹50", "with docs"], ["PAN correction", "₹120", "5 days"]];
  const bk: [string, string, string][] = [["Morning slot", "Book", "10 to 12"], ["Evening slot", "Book", "5 to 7"], ["Weekend", "Book", "Sat 11 AM"]];
  const c = [["Ref 301", "submitted", "track in 3 days"], ["Ref 302", "approved", "print ready"], ["Ref 303", "docs short", "bring photo"]];
  return (
    <Stage hint="Services, slots and status really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={IdIcon} size={14} />PAN and Aadhaar help</div>
        <TabBar id="panaadhaartabs" tabs={["Services", "Slots", "Status"]} active={t} onPick={setT} />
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
export function CourierDeskTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Within city", "₹40", "1 kg"], ["Within state", "₹70", "1 kg"], ["Metro", "₹110", "1 kg"]];
  const bk: [string, string, string][] = [["Today pickup", "Book", "before 4 PM"], ["Tomorrow", "Book", "10 AM"], ["Bulk pickup", "Book", "call first"]];
  const c = [["AWB 8001", "in transit", "due Tue"], ["AWB 8002", "delivered", "signed"], ["AWB 8003", "out for delivery", "today"]];
  return (
    <Stage hint="Rates, pickup and track really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={PackageIcon} size={14} />Courier desk</div>
        <TabBar id="courierdesktabs" tabs={["Rates", "Pickup", "Track"]} active={t} onPick={setT} />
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
export function RdAgentTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["RD ₹500", "₹500", "per month"], ["RD ₹1,000", "₹1,000", "per month"], ["Child savings", "₹300", "per month"]];
  const bk: [string, string, string][] = [["Weekly visit", "Book", "Sat"], ["Monthly visit", "Book", "1st"], ["Home visit", "Book", "on call"]];
  const c = [["Acct 11", "paid", "month 6"], ["Acct 12", "due", "month 3"], ["Acct 13", "paid", "month 9"]];
  return (
    <Stage hint="Plans, visits and accounts really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Money01Icon} size={14} />Savings agent</div>
        <TabBar id="rdagenttabs" tabs={["Plans", "Visits", "Accounts"]} active={t} onPick={setT} />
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
