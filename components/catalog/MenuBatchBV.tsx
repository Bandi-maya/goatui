"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AnvilIcon,
  FireIcon,
  KiteIcon,
  RadioIcon,
  ShoesIcon,
  StarIcon,
  ThreadIcon,
  Watch01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 73 - Menus. Kowalski: origin-at-trigger popovers, ease-out,      */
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

/* 1. Radio repair: fault menu sets the estimate. */
export function RadioRepairMenu() {
  const faults: Record<string, string> = { "No sound": "speaker coil, ₹250", "Knob loose": "new knob, ₹80", "Antenna bent": "replace, ₹120" };
  const [open, setOpen] = useState(false);
  const [fault, setFault] = useState("No sound");
  const [given, setGiven] = useState(false);
  return (
    <Stage hint="Tell the fault and leave the radio.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={RadioIcon} size={13} className="text-muted-foreground" /> Radio repair
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{fault}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(faults).map((f) => (
                  <button key={f} onClick={() => { setFault(f); setGiven(false); setOpen(false); }} className={menuItem}>{f}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{faults[fault]}</p>
        <button onClick={() => setGiven(true)} disabled={given} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{given ? "Radio left - ready by evening" : "Leave for repair"}</button>
      </div>
    </Stage>
  );
}

/* 2. Watch repair: job menu sets the rate; watches count up. */
export function WatchRepairMenu() {
  const jobs: Record<string, number> = { "Battery change": 150, "Strap replace": 200, "Glass polish": 350 };
  const [open, setOpen] = useState(false);
  const [job, setJob] = useState("Battery change");
  const [n, setN] = useState(0);
  return (
    <Stage hint="Pick the job and hand over the watch.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Watch01Icon} size={13} className="text-muted-foreground" /> Watch repair
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{job}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(jobs).map((j) => (
                  <button key={j} onClick={() => { setJob(j); setOpen(false); }} className={menuItem}>{j} - ₹{jobs[j]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setN((v) => v + 1)} className={`${smallBtn} w-full justify-center`}>Give 1 watch for {job.toLowerCase()}</button>
        {n > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{n} watch{n === 1 ? "" : "es"} - ₹{(n * jobs[job]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 3. Embroidery: work menu sets the per-piece rate. */
export function EmbroideryMenu() {
  const works: Record<string, number> = { "Blouse design": 450, "Pillow cover": 200, "Kurta neck": 350 };
  const [open, setOpen] = useState(false);
  const [work, setWork] = useState("Blouse design");
  const [pieces, setPieces] = useState(0);
  return (
    <Stage hint="Pick the work and count the pieces.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ThreadIcon} size={13} className="text-muted-foreground" /> Embroidery unit
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{work}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(works).map((w) => (
                  <button key={w} onClick={() => { setWork(w); setOpen(false); }} className={menuItem}>{w} - ₹{works[w]}/piece</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setPieces((p) => p + 1)} className={`${smallBtn} w-full justify-center`}>Add 1 {work.toLowerCase()}</button>
        {pieces > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{pieces} piece{pieces === 1 ? "" : "s"} - ₹{(pieces * works[work]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 4. Kite shop: kite menu sets the rate; bundles add up. */
export function KiteShopMenu() {
  const kites: Record<string, number> = { "Plain patang": 20, "Fighter kite": 45, "Designer kite": 90 };
  const [open, setOpen] = useState(false);
  const [kite, setKite] = useState("Fighter kite");
  const [n, setN] = useState(0);
  return (
    <Stage hint="Pick the kite and stock up for the season.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={KiteIcon} size={13} className="text-muted-foreground" /> Kite shop
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{kite}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(kites).map((k) => (
                  <button key={k} onClick={() => { setKite(k); setOpen(false); }} className={menuItem}>{k} - ₹{kites[k]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setN((v) => v + 2)} className={`${smallBtn} w-full justify-center`}>Add 2 {kite.toLowerCase()}s</button>
        {n > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{n} {kite.toLowerCase()}s - ₹{n * kites[kite]}</p>}
      </div>
    </Stage>
  );
}

/* 5. Firecracker stall: box menu sets the rate; bundles total. */
export function FirecrackerMenu() {
  const boxes: Record<string, number> = { "Sparklers 10pc": 60, "Flower pots": 120, "Rockets 10pc": 180 };
  const [open, setOpen] = useState(false);
  const [box, setBox] = useState("Sparklers 10pc");
  const [n, setN] = useState(0);
  return (
    <Stage hint="Pick the box and fill the festival bag.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FireIcon} size={13} className="text-muted-foreground" /> Cracker stall
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{box}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(boxes).map((b) => (
                  <button key={b} onClick={() => { setBox(b); setOpen(false); }} className={menuItem}>{b} - ₹{boxes[b]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setN((v) => v + 1)} className={`${smallBtn} w-full justify-center`}>Add 1 box of {box.toLowerCase()}</button>
        {n > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{n} box{n === 1 ? "" : "es"} - ₹{n * boxes[box]}</p>}
      </div>
    </Stage>
  );
}

/* 6. Cobbler: job menu sets the rate; pairs count up. */
export function CobblerMenu() {
  const jobs: Record<string, number> = { "Shoe polish": 30, "Sole stitch": 80, "Heel fix": 120 };
  const [open, setOpen] = useState(false);
  const [job, setJob] = useState("Sole stitch");
  const [pairs, setPairs] = useState(0);
  return (
    <Stage hint="Pick the job and leave the pairs.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ShoesIcon} size={13} className="text-muted-foreground" /> Cobbler corner
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{job}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(jobs).map((j) => (
                  <button key={j} onClick={() => { setJob(j); setOpen(false); }} className={menuItem}>{j} - ₹{jobs[j]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setPairs((p) => p + 1)} className={`${smallBtn} w-full justify-center`}>Give 1 pair for {job.toLowerCase()}</button>
        {pairs > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{pairs} pair{pairs === 1 ? "" : "s"} - ₹{pairs * jobs[job]}</p>}
      </div>
    </Stage>
  );
}

/* 7. Astrologer: reading menu sets the fee; booking fixes the slot. */
export function AstrologerMenu() {
  const readings: Record<string, string> = { "Kundali reading": "₹500, 30 min", "Muhurta fixing": "₹300, 15 min", "Palm reading": "₹250, 20 min" };
  const [open, setOpen] = useState(false);
  const [reading, setReading] = useState("Kundali reading");
  const [fixed, setFixed] = useState(false);
  return (
    <Stage hint="Pick the reading and fix a slot.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={StarIcon} size={13} className="text-muted-foreground" /> Joshi astrology
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{reading}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(readings).map((r) => (
                  <button key={r} onClick={() => { setReading(r); setFixed(false); setOpen(false); }} className={menuItem}>{r}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{readings[reading]}</p>
        <button onClick={() => setFixed(true)} disabled={fixed} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{fixed ? `${reading} - tomorrow 10 AM` : "Fix a slot"}</button>
      </div>
    </Stage>
  );
}

/* 8. Blacksmith: tool menu sets the forging rate. */
export function BlacksmithMenu() {
  const tools: Record<string, number> = { "Axe head": 250, "Kitchen knife": 180, "Crowbar": 320 };
  const [open, setOpen] = useState(false);
  const [tool, setTool] = useState("Axe head");
  const [n, setN] = useState(0);
  return (
    <Stage hint="Pick the tool and count the order.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={AnvilIcon} size={13} className="text-muted-foreground" /> Blacksmith forge
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{tool}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(tools).map((t) => (
                  <button key={t} onClick={() => { setTool(t); setOpen(false); }} className={menuItem}>{t} - ₹{tools[t]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setN((v) => v + 1)} className={`${smallBtn} w-full justify-center`}>Forge 1 {tool.toLowerCase()}</button>
        {n > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{n} {tool.toLowerCase()}{n === 1 ? "" : "s"} - ₹{(n * tools[tool]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}
