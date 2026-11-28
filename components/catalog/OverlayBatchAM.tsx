"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Car01Icon,
  ChartColumnIcon,
  CheckmarkCircle02Icon,
  MinusSignIcon,
  Moon02Icon,
  PackageIcon,
  PlusSignIcon,
  PrinterIcon,
  Timer01Icon,
  ViewIcon,
  ZapIcon,
} from "@hugeicons/core-free-icons";

/* Batch 38 - Overlays. Sheets open bottom-up, close top-down.            */
/* Kowalski: ease-out, transform-only, opens <300ms. Every control works. */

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
const chip = "rounded-full px-2 py-1 text-[10px] font-semibold transition-all active:scale-95";

function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={onClose} className="absolute inset-0 z-10 bg-black/40" />
      <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.28, ease: EASE_OUT }} className="absolute inset-x-0 bottom-0 z-20 rounded-t-2xl border-t border-border bg-card p-3">
        <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-muted" />
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[12px] font-semibold text-foreground">{title}</p>
          <button onClick={onClose} className={smallBtn}>Done</button>
        </div>
        {children}
      </motion.div>
    </>
  );
}

/* 1. Battery saver: level chips and a real on/off readout. */
export function BatterySaverSheet() {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(false);
  const [level, setLevel] = useState(20);
  return (
    <Stage hint="Open the sheet, flip saver on: the estimate follows.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ZapIcon} size={13} className="text-muted-foreground" /> Battery
        </p>
        <p className="mb-2 rounded-lg bg-muted/50 px-2 py-1.5 text-[11px] text-foreground">{on ? "Saver on - 3h 40m left" : "Saver off - 2h 10m left"}</p>
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`}>Battery saver settings</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Battery saver" onClose={() => setOpen(false)}>
            <button onClick={() => setOn((v) => !v)} className={`${chip} mb-2 w-full ${on ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{on ? "Saver is ON" : "Saver is OFF"}</button>
            <p className="pb-1 text-[10px] text-muted-foreground">Turn on automatically at</p>
            <div className="flex gap-1">
              {[20, 30, 50].map((l) => (
                <button key={l} onClick={() => setLevel(l)} className={`${chip} flex-1 ${level === l ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{l}%</button>
              ))}
            </div>
            <p className="pt-2 text-center text-[10px] text-muted-foreground">Turns on at {level}%</p>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 2. Sleep timer: pick a length, start and stop the timer state. */
export function SleepTimerSheet() {
  const [open, setOpen] = useState(false);
  const [mins, setMins] = useState(30);
  const [running, setRunning] = useState(false);
  return (
    <Stage hint="Set a sleep timer: starting it changes the player status.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Moon02Icon} size={13} className="text-muted-foreground" /> Now playing
        </p>
        <p className="mb-2 rounded-lg bg-muted/50 px-2 py-1.5 text-[11px] text-foreground">{running ? `Stops music in ${mins} min` : "No sleep timer set"}</p>
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`}>Sleep timer</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Sleep timer" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {[15, 30, 45].map((m) => (
                <button key={m} onClick={() => setMins(m)} className={`${chip} flex-1 ${mins === m ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{m} min</button>
              ))}
            </div>
            <button onClick={() => { setRunning((r) => !r); setOpen(false); }} className={`${chip} w-full ${running ? "bg-muted text-red-600" : "bg-primary text-primary-foreground"}`}>{running ? "Stop timer" : `Start ${mins} min timer`}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3. Print preview: copies stepper, pages, and a working print action. */
export function PrintPreviewModal() {
  const [open, setOpen] = useState(false);
  const [copies, setCopies] = useState(1);
  const [sent, setSent] = useState<string | null>(null);
  return (
    <Stage hint="Adjust copies in the preview, then send to the printer.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PrinterIcon} size={13} className="text-muted-foreground" /> Board deck.pdf
        </p>
        {sent && <p className="mb-2 flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2 py-1.5 text-[10.5px] font-medium text-emerald-600"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} /> {sent}</p>}
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`}>Preview and print</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Print preview" onClose={() => setOpen(false)}>
            <div className="mb-2 flex h-16 items-center justify-center rounded-lg border border-dashed border-border bg-muted/40 text-[10px] text-muted-foreground">3 pages - A4 portrait</div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] text-foreground">Copies</span>
              <span className="flex items-center gap-1">
                <button aria-label="Fewer copies" onClick={() => setCopies((c) => Math.max(1, c - 1))} className="rounded border border-border p-1 transition-all hover:bg-muted active:scale-95"><HugeiconsIcon icon={MinusSignIcon} size={10} /></button>
                <span className="w-6 text-center text-[12px] font-bold tabular-nums text-foreground">{copies}</span>
                <button aria-label="More copies" onClick={() => setCopies((c) => Math.min(9, c + 1))} className="rounded border border-border p-1 transition-all hover:bg-muted active:scale-95"><HugeiconsIcon icon={PlusSignIcon} size={10} /></button>
              </span>
            </div>
            <button onClick={() => { setSent(`Sent to OfficeJet - ${copies} ${copies === 1 ? "copy" : "copies"}`); setOpen(false); }} className={`${chip} w-full bg-primary text-primary-foreground`}>Print</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4. Data usage: set a plan limit and alert point, save applies both. */
export function DataUsageSheet() {
  const [open, setOpen] = useState(false);
  const [limit, setLimit] = useState(10);
  const [alertAt, setAlertAt] = useState(80);
  const [saved, setSaved] = useState({ limit: 10, alertAt: 80 });
  return (
    <Stage hint="Tune the plan in the sheet; saving updates the summary.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ChartColumnIcon} size={13} className="text-muted-foreground" /> Mobile data
        </p>
        <p className="mb-2 rounded-lg bg-muted/50 px-2 py-1.5 text-[11px] text-foreground">{saved.limit} GB plan, alert at {saved.alertAt}%</p>
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`}>Plan settings</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Data plan" onClose={() => setOpen(false)}>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] text-foreground">Monthly limit</span>
              <span className="flex items-center gap-1">
                <button aria-label="Lower limit" onClick={() => setLimit((l) => Math.max(2, l - 1))} className="rounded border border-border p-1 transition-all hover:bg-muted active:scale-95"><HugeiconsIcon icon={MinusSignIcon} size={10} /></button>
                <span className="w-12 text-center text-[12px] font-bold tabular-nums text-foreground">{limit} GB</span>
                <button aria-label="Raise limit" onClick={() => setLimit((l) => Math.min(50, l + 1))} className="rounded border border-border p-1 transition-all hover:bg-muted active:scale-95"><HugeiconsIcon icon={PlusSignIcon} size={10} /></button>
              </span>
            </div>
            <p className="pb-1 text-[10px] text-muted-foreground">Warn me at</p>
            <div className="mb-2 flex gap-1">
              {[50, 80, 90].map((a) => (
                <button key={a} onClick={() => setAlertAt(a)} className={`${chip} flex-1 ${alertAt === a ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{a}%</button>
              ))}
            </div>
            <button onClick={() => { setSaved({ limit, alertAt }); setOpen(false); }} className={`${chip} w-full bg-primary text-primary-foreground`}>Save plan</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 5. Package return: choose a reason, schedule the pickup. */
export function PackageReturnSheet() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("Wrong size");
  const [done, setDone] = useState<string | null>(null);
  const reasons = ["Wrong size", "Damaged", "Changed mind"];
  return (
    <Stage hint="Start a return: a reason and one tap schedules pickup.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PackageIcon} size={13} className="text-muted-foreground" /> Order IK-4821
        </p>
        {done ? (
          <p className="mb-2 flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2 py-1.5 text-[10.5px] font-medium text-emerald-600"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} /> {done}</p>
        ) : (
          <p className="mb-2 rounded-lg bg-muted/50 px-2 py-1.5 text-[11px] text-foreground">Headphones - delivered Tue</p>
        )}
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`}>Return this item</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Why return it?" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {reasons.map((r) => (
                <button key={r} onClick={() => setReason(r)} className={`${chip} ${reason === r ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{r}</button>
              ))}
            </div>
            <button onClick={() => { setDone(`Pickup scheduled (${reason.toLowerCase()}) - Mon 10:00`); setOpen(false); }} className={`${chip} w-full bg-primary text-primary-foreground`}>Schedule pickup</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 6. Profile visibility: radio options save into the card badge. */
export function ProfileVisibilitySheet() {
  const [open, setOpen] = useState(false);
  const [vis, setVis] = useState("Friends");
  const [pick, setPick] = useState("Friends");
  const opts = ["Public", "Friends", "Only me"];
  return (
    <Stage hint="Change who sees the profile; saving updates the badge.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={ViewIcon} size={13} className="text-muted-foreground" /> Profile
          </p>
          <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">Visible to: {vis}</span>
        </div>
        <p className="mb-2 rounded-lg bg-muted/50 px-2 py-1.5 text-[11px] text-foreground">Bandi Maya - designer, Bengaluru</p>
        <button onClick={() => { setPick(vis); setOpen(true); }} className={`${smallBtn} w-full justify-center`}>Visibility settings</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Who can see you?" onClose={() => setOpen(false)}>
            <div className="mb-2 space-y-1">
              {opts.map((o) => (
                <button key={o} onClick={() => setPick(o)} className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left text-[11.5px] transition-colors ${pick === o ? "border-primary bg-primary/5 text-foreground" : "border-border text-muted-foreground"}`}>
                  <span className={`h-2 w-2 rounded-full ${pick === o ? "bg-primary" : "bg-muted"}`} /> {o}
                </button>
              ))}
            </div>
            <button onClick={() => { setVis(pick); setOpen(false); }} className={`${chip} w-full bg-primary text-primary-foreground`}>Save visibility</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 7. Session timeout: extend the session or sign out now. */
export function SessionTimeoutDialog() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("Signed in - session 30 min");
  return (
    <Stage hint="Trigger the timeout dialog: both choices change the status.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Timer01Icon} size={13} className="text-muted-foreground" /> Account
        </p>
        <p className="mb-2 rounded-lg bg-muted/50 px-2 py-1.5 text-[11px] text-foreground">{status}</p>
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`}>Simulate timeout warning</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Still there?" onClose={() => setOpen(false)}>
            <p className="mb-2 rounded-lg bg-amber-500/10 px-2 py-1.5 text-[11px] font-medium text-amber-600">Signing out in 0:59 for your security</p>
            <div className="flex gap-1">
              <button onClick={() => { setStatus("Session extended - 30 min more"); setOpen(false); }} className={`${chip} flex-1 bg-primary text-primary-foreground`}>Stay signed in</button>
              <button onClick={() => { setStatus("Signed out - sign in again"); setOpen(false); }} className={`${chip} flex-1 bg-muted text-red-600`}>Sign out now</button>
            </div>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 8. Parking timer: extend the session, end it for a receipt. */
export function ParkingTimerSheet() {
  const [open, setOpen] = useState(false);
  const [mins, setMins] = useState(60);
  const [receipt, setReceipt] = useState<string | null>(null);
  const cost = Math.ceil((mins / 60) * 40);
  const fmt = (m: number) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`;
  return (
    <Stage hint="Extend the parking time, then end the session for a receipt.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Car01Icon} size={13} className="text-muted-foreground" /> Parking - Zone B4
        </p>
        {receipt ? (
          <p className="mb-2 flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2 py-1.5 text-[10.5px] font-medium text-emerald-600"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} /> {receipt}</p>
        ) : (
          <p className="mb-2 rounded-lg bg-muted/50 px-2 py-1.5 text-[11px] text-foreground">Active: {fmt(mins)} - Rs {cost}</p>
        )}
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`} disabled={!!receipt}>Manage session</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Parking session" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {[30, 60, 120].map((m) => (
                <button key={m} onClick={() => setMins((v) => v + m)} className={`${chip} flex-1 bg-muted text-muted-foreground`}>+{m >= 60 ? `${m / 60}h` : `${m}m`}</button>
              ))}
            </div>
            <p className="pb-2 text-center text-[10px] tabular-nums text-muted-foreground">Total {fmt(mins)} - Rs {cost}</p>
            <button onClick={() => { setReceipt(`Paid Rs ${cost} for ${fmt(mins)}`); setOpen(false); }} className={`${chip} w-full bg-primary text-primary-foreground`}>End session and pay</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}
