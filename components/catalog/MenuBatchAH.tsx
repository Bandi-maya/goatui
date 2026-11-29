"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  CloudBackupIcon,
  Calendar03Icon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  Mail01Icon,
  MinusSignIcon,
  MoonIcon,
  NotificationOff01Icon,
  PlusSignIcon,
  RefreshIcon,
  StarIcon,
  UserGroupIcon,
  VolumeOffIcon,
} from "@hugeicons/core-free-icons";

/* Batch 33 - Menus. Kowalski: origin-at-trigger entries, ease-out.      */
/* Every control works; picks change real demo state. Chevrons only.      */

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

const triggerBtn =
  "flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-foreground transition-all hover:bg-muted active:scale-95 sm:text-[11.5px]";
const item =
  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] text-popover-foreground transition-colors hover:bg-muted";
const popCls =
  "absolute top-full z-20 mt-1.5 w-full max-w-[260px] rounded-xl border border-border bg-popover p-1.5 shadow-lg shadow-black/5";
const check = <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} className="ml-auto text-primary" />;

function Panel({ children, open }: { children: React.ReactNode; open: boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -3 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          style={{ transformOrigin: "top left" }}
          className={popCls}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Chev({ open }: { open: boolean }) {
  return (
    <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="ml-auto">
      <HugeiconsIcon icon={ArrowDown01Icon} size={11} className="text-muted-foreground" />
    </motion.span>
  );
}

/* 1. Minimum-rating filter with a live matching-places count. */
export function RatingFilterMenu() {
  const places = [
    { n: "Blue Tokai", r: 4.6 },
    { n: "Cafe Lota", r: 4.3 },
    { n: "Chai Point", r: 3.8 },
    { n: "Third Wave", r: 4.7 },
    { n: "Keventers", r: 3.4 },
  ];
  const [min, setMin] = useState(4);
  const [open, setOpen] = useState(false);
  const match = places.filter((p) => p.r >= min);
  return (
    <Stage hint="Each rating tier re-filters the list; the count follows instantly.">
      <div className="relative w-full max-w-[240px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={StarIcon} size={12} className="text-amber-500" />
          <span>{min}+ stars</span>
          <span className="text-[10px] text-muted-foreground">{match.length} places</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          {[3, 4, 4.5].map((m) => (
            <button key={m} onClick={() => setMin(m)} className={item}>
              <span className="flex items-center gap-0.5">
                {Array.from({ length: Math.ceil(m) }).map((_, i) => (
                  <HugeiconsIcon key={i} icon={StarIcon} size={10} className="text-amber-500" />
                ))}
              </span>
              <span>{m}+</span>
              <span className="ml-auto text-[10px] text-muted-foreground">{places.filter((p) => p.r >= m).length}</span>
              {min === m && check}
            </button>
          ))}
          <div className="mt-1 border-t border-border px-2 pb-1 pt-1.5">
            {match.map((p) => (
              <p key={p.n} className="flex justify-between py-0.5 text-[11px] text-muted-foreground"><span>{p.n}</span><span className="tabular-nums">{p.r}</span></p>
            ))}
          </div>
        </Panel>
      </div>
    </Stage>
  );
}

/* 2. Backup schedule picker plus a real back-up-now progress run. */

/* 3. Mute durations with a live muted-until state and unmute. */

/* 4. Guest steppers that recompute the stay total. */

/* 5. Signature picker with a live formatted preview. */

/* 6. Round-up donations: toggling updates the monthly donated total. */

/* 7. Calendar feed subscriptions that change the event count. */

/* 8. Passphrase generator: length slider, regenerate, strength meter. */
