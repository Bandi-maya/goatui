"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AnchorIcon,
  Book02Icon,
  ChefHatIcon,
  GemIcon,
  LandmarkIcon,
  ScissorIcon,
  TestTube01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

/* Batch 63 - Tabs. Kowalski: layoutId pill, keyed panels, ease-out,      */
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

/* 1. SSLC syllabus: subject tabs; chapters tick off with a counter. */
export function StdSyllabusTabs() {
  const subjects: Record<string, string[]> = {
    Maths: ["Real numbers", "Polynomials", "Triangles"],
    Science: ["Chemical reactions", "Life processes"],
    Social: ["Nationalism", "Resources"],
  };
  const [cur, setCur] = useState("Maths");
  const [done, setDone] = useState<string[]>([]);
  return (
    <Stage hint="Tick off chapters as you finish them.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Book02Icon} size={13} className="text-muted-foreground" /> SSLC syllabus
        </p>
        <TabBar id="sslc" tabs={Object.keys(subjects)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {subjects[cur].map((c) => (
                <button key={c} onClick={() => setDone((d) => (d.includes(`${cur}:${c}`) ? d.filter((x) => x !== `${cur}:${c}`) : [...d, `${cur}:${c}`]))} className={`${row} w-full text-left ${done.includes(`${cur}:${c}`) ? "border-primary" : ""}`}>
                  <span className="text-foreground">{done.includes(`${cur}:${c}`) ? "✓ " : ""}{c}</span>
                </button>
              ))}
            </div>
            <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{done.length} chapter{done.length === 1 ? "" : "s"} done</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 2. Co-op bank: account tabs; deposit buttons grow each balance. */
export function CoopBankTabs() {
  const [cur, setCur] = useState("Savings");
  const [bal, setBal] = useState<Record<string, number>>({ Savings: 12400, RD: 6000, FD: 25000 });
  const rates: Record<string, string> = { Savings: "3.5% p.a.", RD: "6.5% p.a.", FD: "6.75% p.a." };
  return (
    <Stage hint="Switch accounts and deposit into the open one.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={LandmarkIcon} size={13} className="text-muted-foreground" /> District co-op bank
        </p>
        <TabBar id="bank" tabs={Object.keys(bal)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              <div className={row}><span className="text-foreground">Balance</span><span className="text-[10px] font-bold text-primary">₹{bal[cur].toLocaleString("en-IN")}</span></div>
              <div className={row}><span className="text-foreground">Rate</span><span className="text-[10px] text-muted-foreground">{rates[cur]}</span></div>
            </div>
            <button onClick={() => setBal((b) => ({ ...b, [cur]: b[cur] + 1000 }))} className={`${smallBtn} mt-2 w-full justify-center`}>Deposit ₹1,000 into {cur}</button>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3. Tailoring class: batch tabs with syllabus; enroll per batch. */
export function TailoringBatchTabs() {
  const batches: Record<string, string[]> = {
    Morning: ["Basic stitches", "Blouse cutting", "Salwar fitting"],
    Evening: ["Machine control", "Kurta pattern"],
  };
  const [cur, setCur] = useState("Morning");
  const [joined, setJoined] = useState<string[]>([]);
  const has = joined.includes(cur);
  return (
    <Stage hint="Check each batch's syllabus and enroll.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ScissorIcon} size={13} className="text-muted-foreground" /> Usha tailoring school
        </p>
        <TabBar id="tailor" tabs={Object.keys(batches)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {batches[cur].map((s) => (
                <div key={s} className={row}><span className="text-foreground">{s}</span></div>
              ))}
            </div>
            <button onClick={() => setJoined((j) => (has ? j.filter((x) => x !== cur) : [...j, cur]))} className={`${smallBtn} mt-2 w-full justify-center ${has ? "border-primary text-primary" : ""}`}>{has ? `Leave ${cur.toLowerCase()} batch` : `Enroll - ${cur.toLowerCase()} 9-11 AM`}</button>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4. Handloom weaves: weave tabs show prices; orders add up. */
export function HandloomWeaveTabs() {
  const weaves: Record<string, [string, string][]> = {
    Ilkal: [["Cotton saree", "₹900"], ["Silk border", "₹2,400"]],
    Guledgudda: [["Khana blouse", "₹650"], ["Khana saree", "₹1,800"]],
  };
  const [cur, setCur] = useState("Ilkal");
  const [orders, setOrders] = useState(0);
  return (
    <Stage hint="Compare weaves and place an order.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={GemIcon} size={13} className="text-muted-foreground" /> Handloom expo
        </p>
        <TabBar id="loom" tabs={Object.keys(weaves)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {weaves[cur].map(([n, p]) => (
                <div key={n} className={row}><span className="text-foreground">{n}</span><span className="text-[10px] text-muted-foreground">{p}</span></div>
              ))}
            </div>
            <button onClick={() => setOrders((o) => o + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Order from {cur}</button>
            {orders > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{orders} order{orders > 1 ? "s" : ""} placed</p>}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 5. Harbor auction: fish tabs show rates; bidding counts up. */
export function FisheryHarborTabs() {
  const catchList: Record<string, [string, string][]> = {
    "Seer fish": [["Large", "₹480/kg"], ["Medium", "₹360/kg"]],
    Prawns: [["Tiger", "₹520/kg"], ["White", "₹340/kg"]],
    Sardine: [["Box lot", "₹1,900/box"]],
  };
  const [cur, setCur] = useState("Seer fish");
  const [bids, setBids] = useState(0);
  return (
    <Stage hint="Check the catch rates and place a bid.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={AnchorIcon} size={13} className="text-muted-foreground" /> Malpe harbor auction
        </p>
        <TabBar id="fish" tabs={Object.keys(catchList)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {catchList[cur].map(([n, r]) => (
                <div key={n} className={row}><span className="text-foreground">{n}</span><span className="text-[10px] text-muted-foreground">{r}</span></div>
              ))}
            </div>
            <button onClick={() => setBids((b) => b + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Bid on {cur.toLowerCase()}</button>
            {bids > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{bids} bid{bids > 1 ? "s" : ""} placed</p>}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 6. Agri clinic: crop tabs show remedies; consults add up. */
export function AgriClinicTabs() {
  const crops: Record<string, [string, string][]> = {
    Paddy: [["Blast spots", "Tricyclazole spray"], ["Stem borer", "Pheromone traps"]],
    Ragi: [["Leaf blast", "Mancozeb 0.2%"]],
    Areca: [["Koleroga", "Bordeaux 1%"], ["Yellow leaf", "Micronutrient mix"]],
  };
  const [cur, setCur] = useState("Paddy");
  const [consults, setConsults] = useState(0);
  return (
    <Stage hint="Look up the remedy and book a clinic visit.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TestTube01Icon} size={13} className="text-muted-foreground" /> Raitha clinic
        </p>
        <TabBar id="clinic" tabs={Object.keys(crops)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {crops[cur].map(([d, r]) => (
                <div key={d} className={row}><span className="text-foreground">{d}</span><span className="text-[10px] text-muted-foreground">{r}</span></div>
              ))}
            </div>
            <button onClick={() => setConsults((c) => c + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Book field visit</button>
            {consults > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{consults} visit{consults > 1 ? "s" : ""} booked</p>}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 7. Bhajana mandal: meeting tabs; minutes approve and RSVP work. */
export function MandalMeetingTabs() {
  const tabs = ["Agenda", "Minutes", "Members"];
  const [cur, setCur] = useState("Agenda");
  const [approved, setApproved] = useState(false);
  const [going, setGoing] = useState(false);
  return (
    <Stage hint="Read the agenda, approve minutes, or RSVP.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={UserGroupIcon} size={13} className="text-muted-foreground" /> Bhajana mandal
        </p>
        <TabBar id="mandal" tabs={tabs} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          {cur === "Agenda" && (
            <Panel k="a">
              <div className="space-y-1">
                {["New harmonium fund", "Dasara procession route"].map((a, i) => (
                  <div key={a} className={row}><span className="text-foreground">{i + 1}. {a}</span></div>
                ))}
              </div>
            </Panel>
          )}
          {cur === "Minutes" && (
            <Panel k="m">
              <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">Nov meet: ₹4,200 collected, 3 new members</p>
              <button onClick={() => setApproved((a) => !a)} className={`${smallBtn} w-full justify-center ${approved ? "border-primary text-primary" : ""}`}>{approved ? "Minutes approved" : "Approve minutes"}</button>
            </Panel>
          )}
          {cur === "Members" && (
            <Panel k="b">
              <button onClick={() => setGoing((g) => !g)} className={`${smallBtn} w-full justify-center ${going ? "border-primary text-primary" : ""}`}>{going ? "Attending Sunday" : "RSVP for Sunday"}</button>
              <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{going ? 19 : 18} of 24 attending</p>
            </Panel>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 8. Hostel mess: meal tabs show dishes; rating the meal counts. */
export function HostelMessTabs() {
  const meals: Record<string, string[]> = {
    Breakfast: ["Idli vada", "Chutney", "Tea"],
    Lunch: ["Rice sambar", "Palya", "Curd"],
    Dinner: ["Chapati", "Kurma", "Kheer"],
  };
  const [cur, setCur] = useState("Lunch");
  const [rated, setRated] = useState<string[]>([]);
  const has = rated.includes(cur);
  return (
    <Stage hint="See today's menu and rate the meal.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ChefHatIcon} size={13} className="text-muted-foreground" /> Hostel mess - today
        </p>
        <TabBar id="mess" tabs={Object.keys(meals)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {meals[cur].map((d) => (
                <div key={d} className={row}><span className="text-foreground">{d}</span></div>
              ))}
            </div>
            <button onClick={() => setRated((r) => (has ? r.filter((x) => x !== cur) : [...r, cur]))} className={`${smallBtn} mt-2 w-full justify-center ${has ? "border-primary text-primary" : ""}`}>{has ? "Rated 4/5" : "Rate this meal"}</button>
            <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{rated.length}/3 meals rated</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
