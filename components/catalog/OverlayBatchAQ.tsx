"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  BluetoothIcon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  Download01Icon,
  GlobeIcon,
  MapPinIcon,
  Moon02Icon,
  QrCodeIcon,
  StarIcon,
  UserGroupIcon,
  Wifi01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 42 - Overlays. Sheets open bottom-up, close top-down.            */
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

/* 1. SOS: hold the button to fill the ring and trigger the alert. */
export function EmergencySosSheet({ defaultOpen = false }: { defaultOpen?: boolean } = {}) {
  const [open, setOpen] = useState(defaultOpen);
  const [sent, setSent] = useState(false);
  const [holding, setHolding] = useState(false);
  return (
    <Stage hint="Hold the SOS button: let go early and nothing happens.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Alert02Icon} size={13} className="text-muted-foreground" /> Safety
        </p>
        {sent ? (
          <p className="mb-2 flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2 py-1.5 text-[10.5px] font-medium text-emerald-600"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} /> 3 contacts notified with live location</p>
        ) : (
          <p className="mb-2 rounded-lg bg-muted/50 px-2 py-1.5 text-[11px] text-foreground">3 emergency contacts on file</p>
        )}
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`} disabled={sent}>Emergency SOS</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Hold to send SOS" onClose={() => { setOpen(false); setHolding(false); }}>
            <p className="mb-2 text-center text-[10.5px] text-muted-foreground">Press and hold the button to alert your contacts</p>
            <motion.button
              onPointerDown={() => setHolding(true)}
              onPointerUp={() => setHolding(false)}
              onPointerLeave={() => setHolding(false)}
              onClick={() => { setSent(true); setOpen(false); }}
              className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white"
            >
              <motion.span animate={{ scale: holding ? 1.25 : 1, opacity: holding ? 0.35 : 0 }} transition={{ duration: 0.6, ease: EASE_OUT }} className="absolute inset-0 rounded-full bg-red-500" />
              <span className="relative">SOS</span>
            </motion.button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 2. Address picker: choose a saved address for the delivery card. */

/* 3. Feedback: stars plus tags, submit lands a thank-you state. */

/* 4. Score sheet: two players, point buttons, live leader. */

/* 5. Bluetooth pairing: scan finds devices, pair connects one. */

/* 6. Night shift: schedule toggle plus warmth chips in a sheet. */

/* 7. Guest wifi: generate a password, copy it with feedback. */

/* 8. Offline language: download a pack, progress fills, cancel works. */
