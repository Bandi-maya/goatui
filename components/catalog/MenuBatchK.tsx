"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  ArrowDown01Icon,
  Calendar03Icon,
  File01Icon,
  Folder01Icon,
  FormIcon,
  GitBranchIcon,
  GlobeIcon,
  GridViewIcon,
  LeftToRightListDashIcon,
  Link01Icon,
  LockIcon,
  PlayIcon,
  Search01Icon,
  SheetIcon,
  TextFontIcon,
  Tick01Icon,
  TimelineIcon,
} from "@hugeicons/core-free-icons";

/* Batch 13 - Menus. Kowalski: origin-at-trigger entries, ease-out,      */
/* press states. Popovers w-52 max-w-full for narrow 360 cells.          */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint, top }: { children: React.ReactNode; hint: string; top?: boolean }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-4">
      <div className={`relative flex flex-1 ${top ? "items-start pt-2" : "items-center"} justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30`}>
        {children}
      </div>
      <p className="pt-2.5 text-center text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

const pop =
  "absolute z-30 w-52 max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-border bg-popover p-1 shadow-xl";
const item =
  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] text-popover-foreground transition-colors hover:bg-muted";

function PopMenu({ children, up }: { children: React.ReactNode; up?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: -3 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -3 }}
      transition={{ duration: 0.15, ease: EASE_OUT }}
      style={{ transformOrigin: up ? "100% 100%" : "100% 0%" }}
      className={`${pop} right-0 ${up ? "bottom-full mb-1" : "top-full mt-1"}`}
    >
      {children}
    </motion.div>
  );
}

const triggerBtn =
  "flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11.5px] font-medium text-foreground transition-all hover:bg-muted active:scale-95";

/* 1 ----------------------------------------------------------------- */
/* VisibilitySelectMenu: public/unlisted/private with a state badge      */

const VISIBILITY = [
  { id: "public", label: "Public", desc: "Anyone on the web", icon: GlobeIcon },
  { id: "unlisted", label: "Unlisted", desc: "Anyone with the link", icon: Link01Icon },
  { id: "private", label: "Private", desc: "Only you and guests", icon: LockIcon },
] as const;

export function VisibilitySelectMenu() {
  const [open, setOpen] = useState(false);
  const [vis, setVis] = useState<(typeof VISIBILITY)[number]["id"]>("unlisted");
  const v = VISIBILITY.find((x) => x.id === vis)!;
  return (
    <Stage hint="Change who can see the doc; the badge follows the choice.">
      <div className="w-full max-w-[360px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-foreground">Q3 launch plan</span>
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${vis === "private" ? "bg-rose-500/10 text-rose-600 dark:text-rose-400" : vis === "public" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-amber-500/10 text-amber-600 dark:text-amber-400"}`}>
            {v.label}
          </span>
          <span className="relative">
            <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
              <HugeiconsIcon icon={v.icon} size={12} />
              <HugeiconsIcon icon={ArrowDown01Icon} size={11} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {open && (
                <PopMenu>
                  {VISIBILITY.map((o) => (
                    <button key={o.id} onClick={() => { setVis(o.id); setOpen(false); }} className={item}>
                      <HugeiconsIcon icon={o.icon} size={13} className="shrink-0 text-muted-foreground" />
                      <span className="flex-1">
                        <span className="block font-medium leading-4">{o.label}</span>
                        <span className="block text-[10px] text-muted-foreground">{o.desc}</span>
                      </span>
                      {vis === o.id && <HugeiconsIcon icon={Tick01Icon} size={12} className="text-primary" />}
                    </button>
                  ))}
                </PopMenu>
              )}
            </AnimatePresence>
          </span>
        </div>
        <p className="mt-2.5 rounded-lg bg-muted/60 p-2.5 text-[11.5px] text-muted-foreground">
          Currently <b className="font-semibold text-foreground">{v.label.toLowerCase()}</b>: {v.desc.toLowerCase()}.
        </p>
      </div>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* ViewSwitcherMenu: board/list/calendar/timeline views swap content     */

const VIEWS = [
  { id: "board", label: "Board", icon: GridViewIcon },
  { id: "list", label: "List", icon: LeftToRightListDashIcon },
  { id: "calendar", label: "Calendar", icon: Calendar03Icon },
  { id: "timeline", label: "Timeline", icon: TimelineIcon },
] as const;

/* 3 ----------------------------------------------------------------- */
/* BranchPickerMenu: git branch picker with search and new-branch row    */

const BRANCHES = ["main", "develop", "feat/nav-rework", "fix/cart-badge", "release/2.4"];

/* 4 ----------------------------------------------------------------- */
/* EnvironmentSwitchMenu: prod/staging/dev switcher with status dots     */

const ENVS = [
  { id: "production", label: "Production", sub: "goat-ui.dev", dot: "bg-emerald-500", warn: false },
  { id: "staging", label: "Staging", sub: "staging.goat-ui.dev", dot: "bg-amber-500", warn: false },
  { id: "development", label: "Development", sub: "localhost:3000", dot: "bg-sky-500", warn: true },
] as const;

/* 5 ----------------------------------------------------------------- */
/* PlaybackSpeedMenu: speed picker on a mock media player bar            */

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

/* 6 ----------------------------------------------------------------- */
/* QualitySelectMenu: video quality with HD badges                       */

const QUALITIES = [
  { id: "auto", label: "Auto", note: "Adjusts to connection", hd: false },
  { id: "1080", label: "1080p", note: "", hd: true },
  { id: "720", label: "720p", note: "", hd: true },
  { id: "480", label: "480p", note: "", hd: false },
  { id: "360", label: "360p", note: "", hd: false },
] as const;

/* 7 ----------------------------------------------------------------- */
/* FontSizeMenu: S/M/L/XL scales sample text live                        */

const SIZES = [
  { id: "S", pt: "text-[11px]", line: "leading-4" },
  { id: "M", pt: "text-[13px]", line: "leading-5" },
  { id: "L", pt: "text-[15px]", line: "leading-6" },
  { id: "XL", pt: "text-[17px]", line: "leading-7" },
] as const;

/* 8 ----------------------------------------------------------------- */
/* CreateNewMenu: create doc/sheet/form/folder; new chip appears         */

const CREATE = [
  { id: "Doc", icon: File01Icon, desc: "Blank document" },
  { id: "Sheet", icon: SheetIcon, desc: "Spreadsheet" },
  { id: "Form", icon: FormIcon, desc: "Collect responses" },
  { id: "Folder", icon: Folder01Icon, desc: "Organize files" },
] as const;

