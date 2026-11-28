"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book01Icon,
  Calendar03Icon,
  File01Icon,
  FootballIcon,
  GraduationScrollIcon,
  Home03Icon,
  TestTube01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

/* Batch 123 - Tabs. School and college office desks: layoutId pill         */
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


export function ExamCellTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Hall ticket", "Get", "print today"], ["Revaluation", "Apply", "₹500"], ["Duplicate marksheet", "Apply", "₹300"]];
  const bk: [string, string, string][] = [["Mon 10 AM", "Book", "counter 1"], ["Wed 2 PM", "Book", "counter 2"], ["Fri 11 AM", "Book", "counter 1"]];
  const c = [["Form 14", "received", "3 days"], ["Form 15", "in review", "5 days"], ["Form 16", "ready", "collect"]];
  return (
    <Stage hint="Forms, slots and status really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Calendar03Icon} size={14} />Exam cell</div>
        <TabBar id="examcelltabs" tabs={["Forms", "Slots", "Status"]} active={t} onPick={setT} />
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
export function LabBookingTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Chemistry lab", "Book", "20 seats"], ["Physics lab", "Book", "24 seats"], ["Computer lab", "Book", "30 seats"]];
  const bk: [string, string, string][] = [["Period 1", "Book", "9 AM"], ["Period 3", "Book", "11 AM"], ["Period 6", "Book", "2 PM"]];
  const c = [["Class 9A", "chemistry", "Mon"], ["Class 10B", "physics", "Tue"], ["Class 8C", "computer", "Thu"]];
  return (
    <Stage hint="Labs, slots and bookings really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={TestTube01Icon} size={14} />Lab booking</div>
        <TabBar id="labbookingtabs" tabs={["Labs", "Slots", "Bookings"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Booked" />}
            {t === 1 && <BookRows rows={bk} label="Reserved" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function SportsKitTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Football", "Issue", "5 in stock"], ["Cricket set", "Issue", "3 in stock"], ["Skipping ropes", "Issue", "12 in stock"]];
  const bk: [string, string, string][] = [["Recess", "Book", "11 AM"], ["After school", "Book", "4 PM"], ["Weekend", "Book", "Sat 9 AM"]];
  const c = [["Team A", "football", "returned"], ["Team B", "cricket", "out"], ["Class 6", "ropes", "out"]];
  return (
    <Stage hint="Kits, slots and returns really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={FootballIcon} size={14} />Sports kit issue</div>
        <TabBar id="sportskittabs" tabs={["Kits", "Slots", "Returns"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Issued" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function PtaMeetTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Sat 10 AM", "Book", "class 6 to 8"], ["Sat 12 PM", "Book", "class 9 to 10"], ["Sun 11 AM", "Book", "class 1 to 5"]];
  const bk: [string, string, string][] = [["Fees", "Add", "agenda"], ["Transport", "Add", "agenda"], ["Exams", "Add", "agenda"]];
  const c = [["Fee talk", "fee hike", "agreed"], ["Bus talk", "bus routes", "pending"], ["Lab talk", "lab upgrade", "approved"]];
  return (
    <Stage hint="Slots, topics and notes really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={UserGroupIcon} size={14} />PTA meetings</div>
        <TabBar id="ptameettabs" tabs={["Slots", "Topics", "Notes"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Booked" />}
            {t === 1 && <BookRows rows={bk} label="Added" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function AdmissionDeskTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Nursery", "Apply", "₹500 form"], ["Class 1", "Apply", "₹500 form"], ["Class 6", "Apply", "₹800 form"]];
  const bk: [string, string, string][] = [["Campus tour", "Book", "Sat 10 AM"], ["Interview", "Book", "Mon 3 PM"], ["Counselling", "Book", "Tue 11 AM"]];
  const c = [["App 201", "documents", "pending"], ["App 202", "interview", "Mon"], ["App 203", "offered", "accept by Fri"]];
  return (
    <Stage hint="Classes, slots and applications really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={GraduationScrollIcon} size={14} />Admission desk</div>
        <TabBar id="admissiondesktabs" tabs={["Classes", "Slots", "Applications"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Applied" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function LibraryDeskTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Maths guide", "Issue", "2 copies"], ["Science atlas", "Issue", "1 copy"], ["Story book", "Issue", "6 copies"]];
  const bk: [string, string, string][] = [["Reading hour", "Book", "11 AM"], ["Study table", "Book", "2 PM"], ["Quiet room", "Book", "4 PM"]];
  const c = [["Ravi", "maths guide", "due Fri"], ["Anu", "atlas", "due Mon"], ["Kiran", "story book", "due Sat"]];
  return (
    <Stage hint="Books, slots and loans really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Book01Icon} size={14} />Library desk</div>
        <TabBar id="librarydesktabs" tabs={["Books", "Slots", "Loans"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Issued" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function HostelDeskTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Single room", "Apply", "₹6,000"], ["Double room", "Apply", "₹4,000"], ["Dorm bed", "Apply", "₹2,500"]];
  const bk: [string, string, string][] = [["Parents day", "Book", "Sun 11 AM"], ["Room visit", "Book", "Sat 4 PM"], ["Warden call", "Book", "Mon 6 PM"]];
  const c = [["Mess menu", "updated", "today"], ["Gate time", "10 PM", "from Mon"], ["Laundry", "Sat", "on time"]];
  return (
    <Stage hint="Rooms, visits and notices really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Home03Icon} size={14} />Hostel desk</div>
        <TabBar id="hosteldesktabs" tabs={["Rooms", "Visits", "Notices"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Applied" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function CertificateDeskTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Bonafide", "Get", "₹50"], ["Transfer certificate", "Get", "₹100"], ["Marks certificate", "Get", "₹150"]];
  const bk: [string, string, string][] = [["Today", "Book", "3 to 5 PM"], ["Tomorrow", "Book", "10 AM to 12"], ["Friday", "Book", "2 to 4 PM"]];
  const c = [["Req 71", "bonafide", "ready"], ["Req 72", "transfer", "2 days"], ["Req 73", "marks", "processing"]];
  return (
    <Stage hint="Types, slots and requests really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={File01Icon} size={14} />Certificate desk</div>
        <TabBar id="certificatedesktabs" tabs={["Types", "Slots", "Requests"]} active={t} onPick={setT} />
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
