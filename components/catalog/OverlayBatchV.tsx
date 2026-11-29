"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CallIcon,
  Cancel01Icon,
  ComputerIcon,
  FavouriteIcon,
  GridIcon,
  Layout01Icon,
  Mic01Icon,
  MinusSignIcon,
  Moon02Icon,
  PauseIcon,
  PlayIcon,
  PlusSignIcon,
  RotateLeft01Icon,
  SmartPhone01Icon,
  SmileIcon,
  TextFontIcon,
  ThumbsUpIcon,
  Timer01Icon,
  TranslateIcon,
  Tv01Icon,
  ViewIcon,
} from "@hugeicons/core-free-icons";

/* Batch 22 - Overlays. Kowalski: bottom-up entries for sheets/modals,    */
/* ease-out, transform-only motion. Every control works.                  */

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

const fab =
  "flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[11.5px] font-semibold text-primary-foreground shadow-md transition-transform hover:scale-[1.03] active:scale-95";
const ghostBtn =
  "flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-foreground transition-all hover:bg-muted active:scale-95";

/* 1. Accessibility quick-settings panel. */
export function AccessibilityPanelOverlay({ defaultOpen = false }: { defaultOpen?: boolean } = {}) {
  const [open, setOpen] = useState(defaultOpen);
  const [size, setSize] = useState(14);
  const [contrast, setContrast] = useState(false);
  const [motionOff, setMotionOff] = useState(false);
  return (
    <Stage hint="Stepper resizes the sample text for real; contrast and motion toggles restyle the sample card.">
      <div className="flex w-full max-w-[240px] flex-col items-center gap-3">
        <div className={`w-full rounded-lg border p-3 transition-colors ${contrast ? "border-foreground bg-foreground text-background" : "border-border bg-card text-foreground"}`}>
          <p style={{ fontSize: size }} className="leading-snug">
            Sample paragraph scales with the text-size stepper below.
          </p>
        </div>
        <div className="relative w-full">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className={ghostBtn}>
            <HugeiconsIcon icon={ViewIcon} size={13} className="text-muted-foreground" /> Accessibility
          </button>
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={motionOff ? { duration: 0 } : { duration: 0.22, ease: EASE_OUT }}
                className="absolute bottom-full left-0 z-20 mb-2 w-full rounded-xl border border-border bg-popover p-2.5 shadow-lg shadow-black/5"
              >
                <p className="px-1 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Text size</p>
                <div className="flex items-center justify-between rounded-lg border border-border px-2 py-1.5">
                  <button aria-label="Smaller text" onClick={() => setSize((s) => Math.max(11, s - 1))} className="rounded-md p-1 transition-colors hover:bg-muted active:scale-90">
                    <HugeiconsIcon icon={MinusSignIcon} size={13} />
                  </button>
                  <span className="text-[12px] font-semibold tabular-nums">{size}px</span>
                  <button aria-label="Larger text" onClick={() => setSize((s) => Math.min(20, s + 1))} className="rounded-md p-1 transition-colors hover:bg-muted active:scale-90">
                    <HugeiconsIcon icon={PlusSignIcon} size={13} />
                  </button>
                </div>
                {[
                  ["High contrast sample", contrast, setContrast],
                  ["Reduce panel motion", motionOff, setMotionOff],
                ].map(([label, val, set]) => (
                  <button key={label as string} onClick={() => (set as (v: boolean) => void)(!(val as boolean))} className="mt-1.5 flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-[12px] transition-colors hover:bg-muted">
                    {label as string}
                    <span className={`flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${val ? "justify-end bg-primary" : "justify-start bg-muted"}`}>
                      <motion.span layout transition={motionOff ? { duration: 0 } : { duration: 0.16 }} className="h-3 w-3 rounded-full bg-white shadow" />
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Stage>
  );
}

/* 2. Voice assistant listening overlay. */

/* 3. Screen-share surface picker. */

/* 4. Widget picker sheet with live count. */

/* 5. Live reactions floating over a stream. */

/* 6. Selection translate bubble. */

/* 7. Incoming call card with a real in-call timer. */

/* 8. Floating focus-timer pill. */
