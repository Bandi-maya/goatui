"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  Bookmark01Icon,
  CheckmarkCircle02Icon,
  ChevronRightIcon,
  CreditCardIcon,
  Folder01Icon,
  GlobalIcon,
  HeadphonesIcon,
  Link01Icon,
  Mail01Icon,
  Mic01Icon,
  PlusSignIcon,
  Search01Icon,
  Share08Icon,
  TextFontIcon,
  Tick02Icon,
  VolumeHighIcon,
} from "@hugeicons/core-free-icons";

/* Batch 21 - Menus. Kowalski: origin-at-trigger entries, ease-out,       */
/* press states, transform-only motion. Responsive-first: compact type,   */
/* panels clamp to the card at 360. Left/right controls: chevrons only.   */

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
  "absolute top-full z-20 mt-1.5 w-full max-w-[240px] rounded-xl border border-border bg-popover p-1.5 shadow-lg shadow-black/5";
const check = <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} className="ml-auto text-primary" />;

function Panel({ children, open, wide }: { children: React.ReactNode; open: boolean; wide?: boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -3 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          style={{ transformOrigin: "top left" }}
          className={wide ? popCls.replace("max-w-[240px]", "max-w-[270px]") : popCls}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* 1. Language picker: search + native names. */
export function LanguagePickerMenu() {
  const langs = [
    ["English", "English"], ["Hindi", "\u0939\u093f\u0928\u094d\u0926\u0940"], ["Telugu", "\u0c24\u0c46\u0c32\u0c41\u0c17\u0c41"],
    ["Spanish", "Espa\u00f1ol"], ["French", "Fran\u00e7ais"], ["German", "Deutsch"],
    ["Japanese", "\u65e5\u672c\u8a9e"], ["Arabic", "\u0627\u0644\u0639\u0631\u0628\u064a\u0629"],
  ] as const;
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const [q, setQ] = useState("");
  const list = langs.filter((l) => (l[0] + l[1]).toLowerCase().includes(q.toLowerCase()));
  return (
    <Stage hint="Language picker with search. Type to filter; native script shown beside each name.">
      <div className="relative w-full max-w-[230px]">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
          <HugeiconsIcon icon={GlobalIcon} size={13} className="text-muted-foreground" />
          {langs[sel][0]}
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="ml-auto">
            <HugeiconsIcon icon={ArrowDown01Icon} size={11} className="text-muted-foreground" />
          </motion.span>
        </button>
        <Panel open={open}>
          <div className="mb-1 flex items-center gap-1.5 rounded-md border border-border px-2 py-1">
            <HugeiconsIcon icon={Search01Icon} size={12} className="text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search languages"
              className="w-full bg-transparent text-[12px] outline-none placeholder:text-muted-foreground"
            />
          </div>
          <div className="max-h-40 overflow-y-auto">
            {list.length === 0 && <p className="px-2 py-2 text-[11px] text-muted-foreground">No matches</p>}
            {list.map((l) => {
              const idx = langs.indexOf(l);
              return (
                <button key={l[0]} onClick={() => { setSel(idx); setOpen(false); setQ(""); }} className={item}>
                  <span className="flex-1">{l[0]}</span>
                  <span className="text-[11px] text-muted-foreground">{l[1]}</span>
                  {idx === sel && check}
                </button>
              );
            })}
          </div>
        </Panel>
      </div>
    </Stage>
  );
}

/* 2. Accent color swatches. */

/* 3. Share targets with copy-link feedback. */

/* 4. List density with live row previews. */

/* 5. Audio device picker with grouped selections. */

/* 6. Payment method picker with a working add row. */

/* 7. Font family picker, each row in its own typeface. */

/* 8. Bookmark-to-folder picker with an expandable subfolder. */
