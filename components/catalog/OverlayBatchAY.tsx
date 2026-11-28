"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book01Icon,
  CheckmarkCircle02Icon,
  CreditCardIcon,
  DropletIcon,
  File01Icon,
  IdIcon,
  PassportIcon,
  SparklesIcon,
  StethoscopeIcon,
} from "@hugeicons/core-free-icons";

/* Batch 50 - Overlays. Sheets bottom-up / top-down, modals center        */
/* scale+fade. Every control works. Theme tokens only.                    */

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

/* 1. School fees: pick a term, see the breakdown, pay it. */
export function SchoolFeeSheet() {
  const terms: Record<string, { tuition: number; transport: number }> = {
    "Term 1": { tuition: 18000, transport: 4000 },
    "Term 2": { tuition: 18000, transport: 4000 },
    "Term 3": { tuition: 12000, transport: 2600 },
  };
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState("Term 1");
  const [paid, setPaid] = useState<string[]>([]);
  const t = terms[term];
  return (
    <Stage hint="Open the fee sheet, pick a term and pay it.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Book01Icon} size={13} /> School fees
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Fees - Diya, class 3" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {Object.keys(terms).map((k) => (
                <button key={k} onClick={() => setTerm(k)} className={term === k ? chipOn : chipOff}>{k}</button>
              ))}
            </div>
            <div className="mb-2 rounded-lg border border-border p-2 text-[11px]">
              <div className="flex justify-between"><span className="text-muted-foreground">Tuition</span><span className="tabular-nums text-foreground">₹{t.tuition.toLocaleString("en-IN")}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Transport</span><span className="tabular-nums text-foreground">₹{t.transport.toLocaleString("en-IN")}</span></div>
              <div className="mt-1 flex justify-between border-t border-border pt-1"><span className="font-semibold text-foreground">Total</span><span className="font-bold tabular-nums text-primary">₹{(t.tuition + t.transport).toLocaleString("en-IN")}</span></div>
            </div>
            <button onClick={() => { if (!paid.includes(term)) setPaid((p) => [...p, term]); }} disabled={paid.includes(term)} className={`${paid.includes(term) ? chipOff : chipOn} w-full disabled:opacity-50`}>
              {paid.includes(term) ? `${term} paid` : `Pay ${term}`}
            </button>
          </Sheet>
        )}
      </AnimatePresence>
      {paid.length > 0 && !open && <p className="absolute bottom-8 text-[10px] text-muted-foreground">Paid: {paid.join(", ")}</p>}
    </Stage>
  );
}

/* 2. Passport: application type changes fee and appointment. */
export function PassportApplyModal() {
  const types: Record<string, { fee: number; slot: string }> = {
    Fresh: { fee: 1500, slot: "Dec 9, 10:15 AM" },
    Renewal: { fee: 1500, slot: "Dec 4, 2:45 PM" },
    Tatkaal: { fee: 3500, slot: "Nov 30, 9 AM" },
  };
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("Renewal");
  const [booked, setBooked] = useState<string | null>(null);
  const t = types[type];
  return (
    <Stage hint="Choose the application type, then book the slot.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={PassportIcon} size={13} /> Passport seva
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="New application" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {Object.keys(types).map((k) => (
                <button key={k} onClick={() => setType(k)} className={type === k ? chipOn : chipOff}>{k}</button>
              ))}
            </div>
            <div className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-[11px]">
              <p className="text-foreground">Fee: <span className="font-bold tabular-nums">₹{t.fee.toLocaleString("en-IN")}</span></p>
              <p className="text-muted-foreground">Next slot: {t.slot}</p>
            </div>
            <button onClick={() => { setBooked(`${type} - ${t.slot}`); setOpen(false); }} className={`${chipOn} w-full`}>Book {type} slot</button>
          </Modal>
        )}
      </AnimatePresence>
      {booked && !open && <p className="absolute bottom-8 text-[10px] text-muted-foreground">Booked: {booked}</p>}
    </Stage>
  );
}

/* 3. KYC: verify each document, the ring fills to done. */
export function KycVerifyModal() {
  const docs = ["Aadhaar", "PAN", "Photo"];
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState<string[]>([]);
  const pct = Math.round((done.length / docs.length) * 100);
  return (
    <Stage hint="Verify all three documents to finish KYC.">
      <button onClick={() => { setOpen(true); setDone([]); }} className={triggerBtn}>
        <HugeiconsIcon icon={IdIcon} size={13} /> Complete KYC
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="KYC verification" onClose={() => setOpen(false)}>
            <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-muted">
              <motion.div animate={{ width: `${pct}%` }} transition={{ duration: 0.3, ease: EASE_OUT }} className="h-full bg-primary" />
            </div>
            <div className="mb-2 space-y-1">
              {docs.map((d) => (
                <div key={d} className="flex items-center justify-between rounded-md border border-border px-2 py-1.5 text-[11px]">
                  <span className="text-foreground">{d}</span>
                  {done.includes(d) ? (
                    <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={11} />Verified</span>
                  ) : (
                    <button onClick={() => setDone((x) => [...x, d])} className={smallBtn}>Verify</button>
                  )}
                </div>
              ))}
            </div>
            {pct === 100 && <p className="text-center text-[10.5px] font-semibold text-emerald-600">KYC complete - full access unlocked</p>}
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4. Puja booking: puja type sets priest, items and dakshina. */
export function PujaBookingSheet() {
  const pujas: Record<string, { by: string; fee: number }> = {
    "Satyanarayan": { by: "Shastri ji", fee: 2100 },
    "Griha pravesh": { by: "Joshi ji", fee: 5100 },
    "Namkaran": { by: "Bhat ji", fee: 1500 },
  };
  const [open, setOpen] = useState(false);
  const [puja, setPuja] = useState("Satyanarayan");
  const [booked, setBooked] = useState<string | null>(null);
  const p = pujas[puja];
  return (
    <Stage hint="Pick the puja and confirm the priest's visit.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={SparklesIcon} size={13} /> Book a puja
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Puja at home" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(pujas).map((k) => (
                <button key={k} onClick={() => setPuja(k)} className={puja === k ? chipOn : chipOff}>{k}</button>
              ))}
            </div>
            <div className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-[11px]">
              <p className="text-foreground">{p.by} - samagri included</p>
              <p className="text-muted-foreground">Dakshina: <span className="font-bold tabular-nums text-foreground">₹{p.fee.toLocaleString("en-IN")}</span></p>
            </div>
            <button onClick={() => { setBooked(`${puja} with ${p.by}`); setOpen(false); }} className={`${chipOn} w-full`}>Confirm {puja}</button>
          </Sheet>
        )}
      </AnimatePresence>
      {booked && !open && <p className="absolute bottom-8 text-[10px] text-muted-foreground">Booked: {booked}</p>}
    </Stage>
  );
}

/* 5. Internship offer: read the terms, accept or negotiate. */
export function InternshipOfferModal() {
  const [open, setOpen] = useState(false);
  const [st, setSt] = useState<string | null>(null);
  return (
    <Stage hint="Open the offer, then accept or negotiate.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={File01Icon} size={13} /> Offer letter
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Summer internship" onClose={() => setOpen(false)}>
            <div className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-[11px] leading-relaxed text-foreground">
              <p className="font-semibold">Product design intern</p>
              <p className="text-muted-foreground">8 weeks, remote-friendly</p>
              <p className="pt-1">Stipend: <span className="font-bold tabular-nums">₹25,000/month</span></p>
            </div>
            <div className="flex gap-1">
              <button onClick={() => { setSt("Accepted"); setOpen(false); }} className={`${chipOn} flex-1`}>Accept</button>
              <button onClick={() => { setSt("Negotiation sent"); setOpen(false); }} className={`${chipOff} flex-1`}>Negotiate</button>
            </div>
          </Modal>
        )}
      </AnimatePresence>
      {st && !open && <p className="absolute bottom-8 text-[10px] text-muted-foreground">Offer: {st}</p>}
    </Stage>
  );
}

/* 6. Lab report: values with flags; download marks it saved. */
export function LabReportModal() {
  const rows: [string, string, string, boolean][] = [
    ["HbA1c", "6.4", "%", true],
    ["Vitamin D", "22", "ng/mL", true],
    ["Haemoglobin", "13.8", "g/dL", false],
  ];
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <Stage hint="Open the report: flagged values stand out.">
      <button onClick={() => { setOpen(true); setSaved(false); }} className={triggerBtn}>
        <HugeiconsIcon icon={StethoscopeIcon} size={13} /> Lab report
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Health check - Nov 26" onClose={() => setOpen(false)}>
            <div className="mb-2 space-y-1">
              {rows.map(([n, v, u, flag]) => (
                <div key={n} className="flex items-center justify-between rounded-md border border-border px-2 py-1 text-[10.5px]">
                  <span className="text-foreground">{n}</span>
                  <span className={`tabular-nums font-semibold ${flag ? "text-amber-600" : "text-emerald-600"}`}>{v} {u}{flag ? " !" : ""}</span>
                </div>
              ))}
            </div>
            <button onClick={() => setSaved(true)} className={`${saved ? chipOff : chipOn} w-full`}>{saved ? "Saved to records" : "Download PDF"}</button>
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 7. Lost card: pick the card, block it, order a replacement. */
export function LostCardSheet() {
  const [open, setOpen] = useState(false);
  const [cards, setCards] = useState([
    { n: "HDFC debit **4412", st: "active" },
    { n: "SBI credit **8890", st: "active" },
  ]);
  const [sel, setSel] = useState(0);
  const block = () => setCards((c) => c.map((x, i) => (i === sel ? { ...x, st: "blocked" } : x)));
  return (
    <Stage hint="Select the lost card and block it right away.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={CreditCardIcon} size={13} /> Lost a card?
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Block a card" onClose={() => setOpen(false)}>
            <div className="mb-2 space-y-1">
              {cards.map((c, i) => (
                <button key={c.n} onClick={() => setSel(i)} className={`flex w-full items-center justify-between rounded-lg border px-2 py-1.5 text-[11px] transition-all active:scale-[0.98] ${sel === i ? "border-primary bg-primary/5" : "border-border"}`}>
                  <span className="text-foreground">{c.n}</span>
                  <span className={`text-[9.5px] font-semibold ${c.st === "active" ? "text-emerald-600" : "text-red-600"}`}>{c.st}</span>
                </button>
              ))}
            </div>
            <button onClick={block} disabled={cards[sel].st === "blocked"} className={`${chipOn} w-full disabled:opacity-40`}>
              {cards[sel].st === "blocked" ? "Blocked - replacement ordered" : `Block ${cards[sel].n.split(" ")[0]}`}
            </button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 8. Water tanker: size and slot chips, price follows. */
export function WaterTankerSheet() {
  const sizes: Record<string, number> = { "4,000 L": 700, "6,000 L": 950, "10,000 L": 1400 };
  const slots = ["Today 4 PM", "Tomorrow 7 AM", "Tomorrow 11 AM"];
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState("6,000 L");
  const [slot, setSlot] = useState(slots[0]);
  const [booked, setBooked] = useState<string | null>(null);
  return (
    <Stage hint="Book a tanker: size, slot and price all line up.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={DropletIcon} size={13} /> Book water tanker
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Tanker booking" onClose={() => setOpen(false)}>
            <p className="mb-1 text-[10px] font-semibold text-muted-foreground">Size</p>
            <div className="mb-2 flex gap-1">
              {Object.keys(sizes).map((k) => (
                <button key={k} onClick={() => setSize(k)} className={size === k ? chipOn : chipOff}>{k}</button>
              ))}
            </div>
            <p className="mb-1 text-[10px] font-semibold text-muted-foreground">Slot</p>
            <div className="mb-2 flex flex-wrap gap-1">
              {slots.map((s) => (
                <button key={s} onClick={() => setSlot(s)} className={slot === s ? chipOn : chipOff}>{s}</button>
              ))}
            </div>
            <button onClick={() => { setBooked(`${size}, ${slot}`); setOpen(false); }} className={`${chipOn} w-full`}>Book {size} - ₹{sizes[size].toLocaleString("en-IN")}</button>
          </Sheet>
        )}
      </AnimatePresence>
      {booked && !open && <p className="absolute bottom-8 text-[10px] text-muted-foreground">Tanker: {booked}</p>}
    </Stage>
  );
}
