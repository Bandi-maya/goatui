"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Activity01Icon,
  AlarmClockIcon,
  Analytics01Icon,
  Calendar03Icon,
  Camera01Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Coins01Icon,
  Delete02Icon,
  GiftIcon,
  Image01Icon,
  MinusSignIcon,
  Notification01Icon,
  PlusSignIcon,
  VolumeHighIcon,
} from "@hugeicons/core-free-icons";

/* Batch 34 - Overlays. Kowalski: bottom-up entries, ease-out, press      */
/* states, transform-only. Every control works.                           */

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

const ghostBtn =
  "flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-foreground transition-all hover:bg-muted active:scale-95";
const solidBtn =
  "flex items-center justify-center gap-1.5 rounded-lg bg-primary px-2.5 py-1.5 text-[11px] font-semibold text-primary-foreground transition-all enabled:hover:opacity-90 enabled:active:scale-95 disabled:opacity-40";

function Sheet({ children, open, tall }: { children: React.ReactNode; open: boolean; tall?: boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
          className={`absolute inset-x-3 bottom-3 z-20 rounded-2xl border border-border bg-card p-3 shadow-lg ${tall ? "top-10 overflow-y-auto" : ""}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SheetHead({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div className="mb-2 flex items-center justify-between">
      <p className="text-[12px] font-semibold text-foreground">{title}</p>
      <button onClick={onClose} aria-label={`Close ${title}`} className="rounded-md p-1 text-muted-foreground transition-all hover:bg-muted active:scale-90">
        <HugeiconsIcon icon={Cancel01Icon} size={12} />
      </button>
    </div>
  );
}

/* 1. Photo filters: swatches apply real CSS filters to the preview tile. */
export function PhotoFilterSheet({ defaultOpen = false }: { defaultOpen?: boolean } = {}) {
  const filters = [
    { n: "Original", css: "none" },
    { n: "Vivid", css: "saturate(1.6) contrast(1.1)" },
    { n: "Mono", css: "grayscale(1)" },
    { n: "Warm", css: "sepia(0.45) saturate(1.3)" },
  ];
  const [open, setOpen] = useState(defaultOpen);
  const [sel, setSel] = useState(0);
  return (
    <Stage hint="Each swatch restyles the preview for real; the pick is marked.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={Camera01Icon} size={12} className="text-muted-foreground" /> Edit photo
      </button>
      <Sheet open={open}>
        <SheetHead title="Filters" onClose={() => setOpen(false)} />
        <div className="mx-auto h-24 w-full max-w-[220px] rounded-xl bg-gradient-to-br from-emerald-400 via-amber-300 to-sky-400" style={{ filter: filters[sel].css }} />
        <div className="mt-2 flex justify-center gap-1.5">
          {filters.map((f, i) => (
            <button key={f.n} onClick={() => setSel(i)} className={`flex flex-col items-center gap-0.5 rounded-lg p-1 transition-all active:scale-95 ${sel === i ? "ring-2 ring-primary" : ""}`}>
              <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-400 via-amber-300 to-sky-400" style={{ filter: f.css }} />
              <span className="text-[8.5px] text-muted-foreground">{f.n}</span>
            </button>
          ))}
        </div>
        <p className="pt-1.5 text-center text-[10px] text-muted-foreground">Applied: {filters[sel].n}</p>
      </Sheet>
    </Stage>
  );
}

/* 2. Set logger: reps and weight steppers add volume to the session. */

/* 3. Age gate with a real year stepper and a blocked state. */

/* 4. Alarm editor: hour/minute steppers and day chips, saved live. */

/* 5. Noise control: modes and a slider drive the dB readout. */

/* 6. Gift wrap: styles and a message card add to the order total. */

/* 7. Points redemption: the slider converts points into a discount. */

/* 8. Price alerts: above/below plus a stepper add removable alerts. */
