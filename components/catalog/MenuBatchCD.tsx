"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ComputerIcon,
  DropletsIcon,
  Money01Icon,
  PenTool01Icon,
  PrinterIcon,
  SafeIcon,
  TelephoneIcon,
  ToolsIcon,
} from "@hugeicons/core-free-icons";

/* Batch 81 - Menus. Kowalski: origin-at-trigger popovers, ease-out,      */
/* press scale, transform-only. Every menu choice really changes state.   */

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
const menuBox = "absolute left-0 right-0 top-6 z-10 rounded-lg border border-border bg-popover p-1 shadow-lg";
const menuItem = "flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] text-foreground transition-colors hover:bg-muted";

function PopMenu({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.18, ease: EASE_OUT }} style={{ transformOrigin: "top right" }} className={menuBox} onMouseLeave={onClose}>
      {children}
    </motion.div>
  );
}

/* 1. Lamination: size menu sets the rate; pieces sealed. */
export function LaminationMenu() {
  const sizes: Record<string, number> = { "ID card": 20, "A4 sheet": 30, "A3 sheet": 50 };
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState("ID card");
  const [sealed, setSealed] = useState(0);
  return (
    <Stage hint="Pick the size and seal the piece.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PrinterIcon} size={13} className="text-muted-foreground" /> Lamination
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{size}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(sizes).map((s) => (
                  <button key={s} onClick={() => { setSize(s); setOpen(false); }} className={menuItem}>{s} - ₹{sizes[s]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setSealed((s) => s + 1)} className={`${smallBtn} w-full justify-center`}>Laminate 1 {size}</button>
        {sealed > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{sealed} {size} laminated - ₹{(sealed * sizes[size]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 2. Typist: document menu sets the rate; pages typed out. */
export function TypistMenu() {
  const docs: Record<string, number> = { Letter: 30, Application: 50, Resume: 80 };
  const [open, setOpen] = useState(false);
  const [doc, setDoc] = useState("Letter");
  const [pages, setPages] = useState(0);
  return (
    <Stage hint="Pick the document and type the pages.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PenTool01Icon} size={13} className="text-muted-foreground" /> Typist
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{doc}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(docs).map((d) => (
                  <button key={d} onClick={() => { setDoc(d); setOpen(false); }} className={menuItem}>{d} - ₹{docs[d]}/page</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setPages((p) => p + 1)} className={`${smallBtn} w-full justify-center`}>Type 1 page of {doc}</button>
        {pages > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{pages} page{pages === 1 ? "" : "s"} {doc} - ₹{(pages * docs[doc]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 3. Money transfer: slab menu sets the fee; transfers go through. */
export function MoneyTransferMenu() {
  const slabs: Record<string, number> = { "₹500": 10, "₹1,000": 15, "₹5,000": 45 };
  const [open, setOpen] = useState(false);
  const [slab, setSlab] = useState("₹1,000");
  const [sent, setSent] = useState(0);
  return (
    <Stage hint="Pick the amount and send it home.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Money01Icon} size={13} className="text-muted-foreground" /> Money transfer
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{slab}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(slabs).map((s) => (
                  <button key={s} onClick={() => { setSlab(s); setOpen(false); }} className={menuItem}>{s} - fee ₹{slabs[s]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setSent((s) => s + 1)} className={`${smallBtn} w-full justify-center`}>Send {slab} (fee ₹{slabs[slab]})</button>
        {sent > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{sent} transfer{sent === 1 ? "" : "s"} of {slab} sent - fees ₹{(sent * slabs[slab]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 4. Water can: size menu sets the price; cans go out. */
export function WaterCanMenu() {
  const cans: Record<string, number> = { "20L can": 30, "20L refill": 25, "10L can": 20 };
  const [open, setOpen] = useState(false);
  const [can, setCan] = useState("20L can");
  const [delivered, setDelivered] = useState(0);
  return (
    <Stage hint="Pick the can and send it out.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DropletsIcon} size={13} className="text-muted-foreground" /> Water can
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{can}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(cans).map((c) => (
                  <button key={c} onClick={() => { setCan(c); setOpen(false); }} className={menuItem}>{c} - ₹{cans[c]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setDelivered((d) => d + 1)} className={`${smallBtn} w-full justify-center`}>Deliver 1 {can}</button>
        {delivered > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{delivered} {can} delivered - ₹{(delivered * cans[can]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 5. Pawn broker: metal menu sets the loan; pledges counted. */
export function PawnBrokerMenu() {
  const metals: Record<string, number> = { "Gold per gram": 4000, "Silver per gram": 50 };
  const [open, setOpen] = useState(false);
  const [metal, setMetal] = useState("Gold per gram");
  const [grams, setGrams] = useState(0);
  return (
    <Stage hint="Pick the metal and weigh the pledge.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={SafeIcon} size={13} className="text-muted-foreground" /> Pawn broker
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{metal}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(metals).map((m) => (
                  <button key={m} onClick={() => { setMetal(m); setOpen(false); }} className={menuItem}>{m} - ₹{metals[m].toLocaleString("en-IN")}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setGrams((g) => g + 5)} className={`${smallBtn} w-full justify-center`}>Pledge 5 g of {metal.replace(" per gram", "")}</button>
        {grams > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{grams} g pledged - loan ₹{(grams * metals[metal]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 6. STD booth: call menu sets the rate; minutes tick by. */
export function StdBoothMenu() {
  const calls: Record<string, number> = { "Local call": 1, "STD call": 2, "ISD call": 15 };
  const [open, setOpen] = useState(false);
  const [call, setCall] = useState("STD call");
  const [mins, setMins] = useState(0);
  return (
    <Stage hint="Pick the call and talk the minutes.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TelephoneIcon} size={13} className="text-muted-foreground" /> STD booth
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{call}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(calls).map((c) => (
                  <button key={c} onClick={() => { setCall(c); setOpen(false); }} className={menuItem}>{c} - ₹{calls[c]}/min</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setMins((m) => m + 5)} className={`${smallBtn} w-full justify-center`}>Talk 5 min on {call}</button>
        {mins > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{mins} min {call} - ₹{(mins * calls[call]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 7. Cyber cafe: service menu sets the rate; jobs done. */
export function CyberCafeMenu() {
  const services: Record<string, string> = { "Browsing 1 hr": "₹20/hr, with wifi", "Print 10 pages": "₹5/page, B/W", "Scan 5 pages": "₹10/page, to email" };
  const [open, setOpen] = useState(false);
  const [svc, setSvc] = useState("Browsing 1 hr");
  const [done, setDone] = useState(0);
  return (
    <Stage hint="Pick the service and finish the job.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ComputerIcon} size={13} className="text-muted-foreground" /> Cyber cafe
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{svc}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(services).map((s) => (
                  <button key={s} onClick={() => { setSvc(s); setOpen(false); }} className={menuItem}>{s}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{services[svc]}</p>
        <button onClick={() => setDone((d) => d + 1)} className={`${smallBtn} w-full justify-center`}>Finish 1 {svc}</button>
        {done > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{done} x {svc} done</p>}
      </div>
    </Stage>
  );
}

/* 8. Mixer repair: fault menu sets the estimate; mixers fixed. */
export function MixerRepairMenu() {
  const faults: Record<string, number> = { "Blade dull": 80, "Motor burnt": 350, "Jar crack": 150 };
  const [open, setOpen] = useState(false);
  const [fault, setFault] = useState("Motor burnt");
  const [fixed, setFixed] = useState(0);
  return (
    <Stage hint="Tell the fault and fix the mixer.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ToolsIcon} size={13} className="text-muted-foreground" /> Mixer repair
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{fault}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(faults).map((f) => (
                  <button key={f} onClick={() => { setFault(f); setOpen(false); }} className={menuItem}>{f} - ₹{faults[f]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setFixed((f) => f + 1)} className={`${smallBtn} w-full justify-center`}>Fix 1 {fault}</button>
        {fixed > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{fixed} {fault} fixed - ₹{(fixed * faults[fault]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}
