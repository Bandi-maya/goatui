"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AlarmClockIcon,
  Book01Icon,
  CheckmarkCircle02Icon,
  CreditCardIcon,
  PrinterIcon,
  ScissorIcon,
  SparklesIcon,
  Tag01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 46 - Overlays. Sheets open bottom-up, close top-down; modals      */
/* scale+fade from center. Every control works, theme tokens only.        */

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

const triggerBtn = "flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground transition-all active:scale-95";
const smallBtn = "flex items-center gap-1 rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium transition-all hover:bg-muted active:scale-95";
const chip = "rounded-full px-2 py-1 text-[10px] font-semibold transition-all active:scale-95";
const chipOn = `${chip} bg-primary text-primary-foreground`;
const chipOff = `${chip} bg-muted text-muted-foreground`;

function Sheet({ children, onClose, title }: { children: React.ReactNode; onClose: () => void; title: string }) {
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="absolute inset-0 bg-black/40" onClick={onClose} />
      <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.28, ease: EASE_OUT }} className="absolute inset-x-2 bottom-2 rounded-t-xl border border-border bg-popover p-3 shadow-xl">
        <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-border" />
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[12px] font-semibold text-foreground">{title}</p>
          <button onClick={onClose} className={smallBtn}>Close</button>
        </div>
        {children}
      </motion.div>
    </>
  );
}

function Modal({ children, onClose, title }: { children: React.ReactNode; onClose: () => void; title: string }) {
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="absolute inset-0 bg-black/40" onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.22, ease: EASE_OUT }} className="absolute z-10 w-[230px] rounded-xl border border-border bg-popover p-3 shadow-xl">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[12px] font-semibold text-foreground">{title}</p>
          <button onClick={onClose} className={smallBtn}>Close</button>
        </div>
        {children}
      </motion.div>
    </>
  );
}

/* 1. Rent receipt: pick a month, the receipt and its filename follow. */
export function RentReceiptSheet() {
  const months = ["September", "October", "November"];
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState("November");
  const [saved, setSaved] = useState<string[]>([]);
  return (
    <Stage hint="Open the sheet, pick a month and download the receipt.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={PrinterIcon} size={13} /> PG rent receipts
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Rent receipt" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {months.map((m) => (
                <button key={m} onClick={() => setMonth(m)} className={month === m ? chipOn : chipOff}>{m.slice(0, 3)}</button>
              ))}
            </div>
            <div className="mb-2 rounded-lg border border-border p-2">
              <div className="flex justify-between text-[11px]"><span className="text-muted-foreground">Rent ({month})</span><span className="font-bold tabular-nums text-foreground">₹9,500</span></div>
              <div className="flex justify-between text-[11px]"><span className="text-muted-foreground">Mess</span><span className="tabular-nums text-foreground">₹2,800</span></div>
              <div className="mt-1 flex justify-between border-t border-border pt-1 text-[11px]"><span className="font-semibold text-foreground">Total</span><span className="font-bold tabular-nums text-primary">₹12,300</span></div>
            </div>
            <button onClick={() => { setSaved((s) => [...s, month]); setOpen(false); }} className={`${chipOn} w-full`}>Download {month} receipt</button>
          </Sheet>
        )}
      </AnimatePresence>
      {saved.length > 0 && <p className="absolute bottom-8 text-[10px] text-muted-foreground">Saved: {saved.join(", ")}</p>}
    </Stage>
  );
}

/* 2. Festival greeting: festival chips rewrite the card, copy it. */
export function FestivalGreetingModal() {
  const greetings: Record<string, string> = {
    Diwali: "May your home glow brighter than a thousand diyas. Happy Diwali!",
    Eid: "Eid Mubarak! May the day be full of biryani and blessings.",
    Christmas: "Wishing you plum cake, carols and a very merry Christmas!",
  };
  const [open, setOpen] = useState(false);
  const [fest, setFest] = useState("Diwali");
  const [copied, setCopied] = useState(false);
  return (
    <Stage hint="Choose a festival: the greeting rewrites and copies.">
      <button onClick={() => { setOpen(true); setCopied(false); }} className={triggerBtn}>
        <HugeiconsIcon icon={SparklesIcon} size={13} /> Send a greeting
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Greeting card" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {Object.keys(greetings).map((f) => (
                <button key={f} onClick={() => { setFest(f); setCopied(false); }} className={fest === f ? chipOn : chipOff}>{f}</button>
              ))}
            </div>
            <p className="mb-2 min-h-14 rounded-lg bg-muted/40 p-2 text-[11px] leading-relaxed text-foreground">{greetings[fest]}</p>
            <button onClick={() => setCopied(true)} className={`${copied ? chipOff : chipOn} w-full`}>{copied ? "Copied to clipboard" : "Copy greeting"}</button>
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3. Barber booking: barber and slot chips, confirm the chair. */
export function BarberBookingSheet() {
  const barbers = ["Ravi", "Imran", "Suresh"];
  const slots = ["10 AM", "12 PM", "4 PM"];
  const [open, setOpen] = useState(false);
  const [barber, setBarber] = useState("Ravi");
  const [slot, setSlot] = useState("12 PM");
  const [booked, setBooked] = useState<string | null>(null);
  return (
    <Stage hint="Pick a barber and a slot, then confirm the cut.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={ScissorIcon} size={13} /> Book a haircut
      </button>
      {booked && !open && <p className="absolute bottom-8 text-[10px] text-muted-foreground">Booked: {booked}</p>}
      <AnimatePresence>
        {open && (
          <Sheet title="Style cut salon" onClose={() => setOpen(false)}>
            <p className="mb-1 text-[10px] font-semibold text-muted-foreground">Barber</p>
            <div className="mb-2 flex gap-1">
              {barbers.map((b) => (
                <button key={b} onClick={() => setBarber(b)} className={barber === b ? chipOn : chipOff}>{b}</button>
              ))}
            </div>
            <p className="mb-1 text-[10px] font-semibold text-muted-foreground">Slot</p>
            <div className="mb-2 flex gap-1">
              {slots.map((s) => (
                <button key={s} onClick={() => setSlot(s)} className={slot === s ? chipOn : chipOff}>{s}</button>
              ))}
            </div>
            <button onClick={() => { setBooked(`${barber}, ${slot} - haircut ₹250`); setOpen(false); }} className={`${chipOn} w-full`}>Confirm {barber} at {slot}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4. Tutor trial: subject chips change the teacher card, book it. */
export function TutorTrialModal() {
  const tutors: Record<string, { t: string; r: string }> = {
    Maths: { t: "Meera ma'am", r: "IIT Delhi, 8 yrs" },
    Physics: { t: "Arun sir", r: "IISc, 6 yrs" },
    English: { t: "Sana ma'am", r: "CELTA, 5 yrs" },
  };
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState("Maths");
  const [booked, setBooked] = useState<string | null>(null);
  const t = tutors[sub];
  return (
    <Stage hint="Switch subjects to meet each teacher, then book a trial.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Book01Icon} size={13} /> Book a free trial
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Trial class" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {Object.keys(tutors).map((s) => (
                <button key={s} onClick={() => setSub(s)} className={sub === s ? chipOn : chipOff}>{s}</button>
              ))}
            </div>
            <div className="mb-2 rounded-lg border border-border p-2">
              <p className="text-[11.5px] font-semibold text-foreground">{t.t}</p>
              <p className="text-[10px] text-muted-foreground">{t.r}</p>
              <p className="pt-1 text-[10px] text-primary">Saturday 11 AM, 45 min, free</p>
            </div>
            <button onClick={() => { setBooked(`${sub} with ${t.t}`); setOpen(false); }} className={`${chipOn} w-full`}>Book {sub} trial</button>
          </Modal>
        )}
      </AnimatePresence>
      {booked && !open && <p className="absolute bottom-8 text-[10px] text-muted-foreground">Booked: {booked}</p>}
    </Stage>
  );
}

/* 5. Medicine reminder: add a dose with time, the list grows. */
export function MedicineReminderSheet() {
  const times = ["8 AM", "2 PM", "9 PM"];
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("8 AM");
  const [meds, setMeds] = useState([{ n: "Vitamin D", t: "8 AM" }]);
  const add = () => {
    const names = ["Paracetamol", "Iron", "Zinc", "B12"];
    const n = names[meds.length % names.length];
    setMeds((m) => [...m, { n, t: time }]);
  };
  return (
    <Stage hint="Add doses at different times; remove them again.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={AlarmClockIcon} size={13} /> Medicine reminders
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Reminders" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {times.map((t) => (
                <button key={t} onClick={() => setTime(t)} className={time === t ? chipOn : chipOff}>{t}</button>
              ))}
            </div>
            <button onClick={add} className={`${smallBtn} mb-2 w-full justify-center`}>Add dose at {time}</button>
            <div className="max-h-24 space-y-1 overflow-y-auto">
              {meds.map((m, i) => (
                <div key={i} className="flex items-center justify-between rounded-md border border-border px-2 py-1 text-[10.5px]">
                  <span className="text-foreground">{m.n} <span className="text-muted-foreground">{m.t}</span></span>
                  <button onClick={() => setMeds((x) => x.filter((_, j) => j !== i))} className="text-[10px] text-red-600">Remove</button>
                </div>
              ))}
            </div>
          </Sheet>
        )}
      </AnimatePresence>
      <p className="absolute bottom-8 text-[10px] text-muted-foreground">{meds.length} reminder{meds.length === 1 ? "" : "s"} set</p>
    </Stage>
  );
}

/* 6. Wedding RSVP: attending toggle, guest stepper, meal choice. */
export function WeddingRsvpModal() {
  const [open, setOpen] = useState(false);
  const [going, setGoing] = useState(true);
  const [guests, setGuests] = useState(2);
  const [meal, setMeal] = useState("Veg");
  const [sent, setSent] = useState<string | null>(null);
  return (
    <Stage hint="RSVP with guests and meal preference, then send.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} /> RSVP: Ananya weds Vikram
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Your RSVP" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              <button onClick={() => setGoing(true)} className={going ? chipOn : chipOff}>Attending</button>
              <button onClick={() => setGoing(false)} className={!going ? chipOn : chipOff}>Can't make it</button>
            </div>
            {going && (
              <>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[10.5px] text-muted-foreground">Guests</span>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => setGuests((g) => Math.max(1, g - 1))} className={smallBtn}>-</button>
                    <span className="text-[11px] font-bold tabular-nums text-foreground">{guests}</span>
                    <button onClick={() => setGuests((g) => Math.min(6, g + 1))} className={smallBtn}>+</button>
                  </div>
                </div>
                <div className="mb-2 flex gap-1">
                  {["Veg", "Non-veg"].map((m) => (
                    <button key={m} onClick={() => setMeal(m)} className={meal === m ? chipOn : chipOff}>{m}</button>
                  ))}
                </div>
              </>
            )}
            <button onClick={() => { setSent(going ? `${guests} guest${guests > 1 ? "s" : ""}, ${meal}` : "Declined"); setOpen(false); }} className={`${chipOn} w-full`}>Send RSVP</button>
          </Modal>
        )}
      </AnimatePresence>
      {sent && !open && <p className="absolute bottom-8 text-[10px] text-muted-foreground">RSVP sent: {sent}</p>}
    </Stage>
  );
}

/* 7. Metro card recharge: amount chips top up the balance. */
export function MetroCardRechargeSheet() {
  const amounts = [100, 200, 500];
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState(200);
  const [balance, setBalance] = useState(84);
  return (
    <Stage hint="Recharge the metro card: the balance climbs.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={CreditCardIcon} size={13} /> Metro card: ₹{balance}
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Recharge metro card" onClose={() => setOpen(false)}>
            <p className="mb-1 text-[10px] font-semibold text-muted-foreground">Amount</p>
            <div className="mb-2 flex gap-1">
              {amounts.map((a) => (
                <button key={a} onClick={() => setAmount(a)} className={amount === a ? chipOn : chipOff}>₹{a}</button>
              ))}
            </div>
            <div className="mb-2 flex justify-between rounded-lg bg-muted/40 px-2 py-1.5 text-[11px]">
              <span className="text-muted-foreground">New balance</span>
              <span className="font-bold tabular-nums text-primary">₹{balance + amount}</span>
            </div>
            <button onClick={() => { setBalance((b) => b + amount); setOpen(false); }} className={`${chipOn} w-full`}>Pay ₹{amount} with UPI</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 8. Budget envelopes: move salary into envelopes, remaining drops. */
export function BudgetEnvelopesSheet() {
  const [open, setOpen] = useState(false);
  const [left, setLeft] = useState(12000);
  const [envs, setEnvs] = useState([
    { n: "Groceries", v: 0 }, { n: "Rent", v: 0 }, { n: "Fun", v: 0 },
  ]);
  const addTo = (i: number) => {
    if (left < 1000) return;
    setEnvs((e) => e.map((x, j) => (j === i ? { ...x, v: x.v + 1000 } : x)));
    setLeft((l) => l - 1000);
  };
  return (
    <Stage hint="Allocate the salary into envelopes, ₹1000 at a time.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Tag01Icon} size={13} /> Budget envelopes
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="December salary: ₹12,000" onClose={() => setOpen(false)}>
            <p className="mb-2 text-center text-[11px] text-muted-foreground">Left to allocate: <span className="font-bold tabular-nums text-primary">₹{left.toLocaleString("en-IN")}</span></p>
            <div className="space-y-1">
              {envs.map((e, i) => (
                <div key={e.n} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
                  <span className="flex-1 text-[11px] text-foreground">{e.n}</span>
                  <span className="text-[10.5px] font-bold tabular-nums text-foreground">₹{e.v.toLocaleString("en-IN")}</span>
                  <button onClick={() => addTo(i)} disabled={left < 1000} className={`${smallBtn} disabled:opacity-40`}>+1000</button>
                </div>
              ))}
            </div>
            {left === 0 && <p className="pt-2 text-center text-[10px] font-semibold text-emerald-600">Every rupee has a job</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}
