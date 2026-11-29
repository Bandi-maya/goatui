"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpDownIcon,
  Flag02Icon,
  GlobeIcon,
  KeyboardIcon,
  Search01Icon,
  SmileIcon,
  SortByDown01Icon,
  Tag01Icon,
  Tick01Icon,
  User02Icon,
} from "@hugeicons/core-free-icons";

/* Batch 18 - Menus. Kowalski: origin-at-trigger entries, ease-out,      */
/* press states, transform-only motion. Responsive-first: compact type,  */
/* tight padding, panels clamp to the card at 360.                       */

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
  "absolute right-0 top-full z-30 mt-1 w-52 max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-border bg-popover p-1 shadow-xl";

function PopMenu({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: -3 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -3 }}
      transition={{ duration: 0.15, ease: EASE_OUT }}
      style={{ transformOrigin: "100% 0%" }}
      className={popCls}
    >
      {children}
    </motion.div>
  );
}

function Tick({ on }: { on: boolean }) {
  return (
    <span className={`ml-auto ${on ? "text-foreground" : "text-transparent"}`}>
      <HugeiconsIcon icon={Tick01Icon} className="h-3.5 w-3.5" />
    </span>
  );
}

/* 1 ----------------------------------------------------------------- */
/* SortOrderMenu: sort a file list; direction toggle reorders live.     */

const FILES = [
  { name: "roadmap.md", size: 12, mod: 3 },
  { name: "budget.xlsx", size: 84, mod: 1 },
  { name: "launch-notes.txt", size: 4, mod: 5 },
  { name: "assets.zip", size: 240, mod: 2 },
];
const SORTS = [
  { id: "name", label: "Name" },
  { id: "size", label: "Size" },
  { id: "mod", label: "Last modified" },
] as const;

export function SortOrderMenu() {
  const [open, setOpen] = useState(false);
  const [key, setKey] = useState<(typeof SORTS)[number]["id"]>("name");
  const [asc, setAsc] = useState(true);
  const rows = [...FILES].sort((a, b) => {
    const d = key === "name" ? a.name.localeCompare(b.name) : a[key] - b[key];
    return asc ? d : -d;
  });
  return (
    <Stage hint="Sort the list; the arrow flips the direction.">
      <div className="w-full max-w-[280px] space-y-2 p-2">
        <div className="relative flex justify-end">
          <button className={triggerBtn} onClick={() => setOpen((o) => !o)}>
            <HugeiconsIcon icon={ArrowUpDownIcon} className="h-3.5 w-3.5" />
            Sort
          </button>
          <AnimatePresence>
            {open && (
              <PopMenu>
                {SORTS.map((s) => (
                  <button
                    key={s.id}
                    className={item}
                    onClick={() => {
                      if (key === s.id) setAsc((a) => !a);
                      else {
                        setKey(s.id);
                        setAsc(true);
                      }
                    }}
                  >
                    {s.label}
                    <Tick on={key === s.id} />
                  </button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="rounded-lg border border-border bg-card">
          {rows.map((f, i) => (
            <div
              key={f.name}
              className={`flex items-center justify-between px-2.5 py-1.5 text-[11.5px] text-foreground ${i > 0 ? "border-t border-border" : ""}`}
            >
              <span className="truncate">{f.name}</span>
              <span className="shrink-0 text-[10px] text-muted-foreground">
                {key === "size" ? `${f.size} KB` : key === "mod" ? `${f.mod}d ago` : ""}
                {key === "name" ? `${f.size} KB` : ""}
              </span>
            </div>
          ))}
        </div>
        <p className="text-center text-[10px] text-muted-foreground">
          {SORTS.find((s) => s.id === key)!.label}, {asc ? "ascending" : "descending"}
        </p>
      </div>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* LabelPickerMenu: multi-select labels render as chips on the issue.   */

const LABELS = [
  { id: "bug", name: "bug", cls: "bg-red-500" },
  { id: "design", name: "design", cls: "bg-blue-500" },
  { id: "docs", name: "docs", cls: "bg-amber-500" },
  { id: "perf", name: "performance", cls: "bg-emerald-500" },
] as const;

/* 3 ----------------------------------------------------------------- */
/* AssigneePickerMenu: search people, pick one, the row follows.        */

const PEOPLE = [
  { id: "ana", name: "Ana Sousa", role: "Design" },
  { id: "rio", name: "Rio Tanaka", role: "Engineering" },
  { id: "mia", name: "Mia Chen", role: "Product" },
  { id: "leo", name: "Leo Park", role: "Engineering" },
] as const;

/* 4 ----------------------------------------------------------------- */
/* NotificationFilterMenu: filter the feed by kind, with counts.        */

const NOTIFS = [
  { id: 1, kind: "mention", text: "Ana mentioned you in Spec review" },
  { id: 2, kind: "comment", text: "Rio commented on Checkout totals" },
  { id: 3, kind: "assigned", text: "Mia assigned you Empty states" },
  { id: 4, kind: "mention", text: "Leo mentioned you in Retro notes" },
  { id: 5, kind: "comment", text: "Ana commented on Type scale" },
] as const;
const FILTERS = [
  { id: "all", label: "Everything" },
  { id: "mention", label: "Mentions" },
  { id: "comment", label: "Comments" },
  { id: "assigned", label: "Assigned to me" },
] as const;

/* 5 ----------------------------------------------------------------- */
/* TimezonePickerMenu: search zones with offsets; meeting line follows. */

const ZONES = [
  { id: "ist", city: "Kolkata", off: "GMT+5:30", hour: 18 },
  { id: "pt", city: "San Francisco", off: "GMT-7", hour: 5 },
  { id: "lon", city: "London", off: "GMT+1", hour: 13 },
  { id: "tyo", city: "Tokyo", off: "GMT+9", hour: 21 },
  { id: "syd", city: "Sydney", off: "GMT+11", hour: 23 },
] as const;

/* 6 ----------------------------------------------------------------- */
/* KeyboardShortcutMenu: run an action from the shortcut list.          */

const SHORTCUTS = [
  { id: "search", label: "Quick search", keys: ["Cmd", "K"] },
  { id: "new", label: "New document", keys: ["N"] },
  { id: "toggle", label: "Toggle sidebar", keys: ["["] },
  { id: "invite", label: "Invite people", keys: ["Shift", "I"] },
] as const;

export function KeyboardShortcutMenu() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState("Nothing run yet.");
  return (
    <Stage hint="Each entry really runs; the log shows the last action.">
      <div className="w-full max-w-[280px] space-y-2 p-2 text-center">
        <div className="relative flex justify-center">
          <button className={triggerBtn} onClick={() => setOpen((o) => !o)}>
            <HugeiconsIcon icon={KeyboardIcon} className="h-3.5 w-3.5" />
            Shortcuts
          </button>
          <AnimatePresence>
            {open && (
              <PopMenu>
                {SHORTCUTS.map((s) => (
                  <button
                    key={s.id}
                    className={item}
                    onClick={() => {
                      setLog(`Ran "${s.label}" from the menu.`);
                      setOpen(false);
                    }}
                  >
                    {s.label}
                    <span className="ml-auto flex gap-0.5">
                      {s.keys.map((k) => (
                        <kbd
                          key={k}
                          className="rounded border border-border bg-muted px-1 py-0.5 text-[9px] font-medium text-muted-foreground"
                        >
                          {k}
                        </kbd>
                      ))}
                    </span>
                  </button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="rounded-lg border border-dashed border-border bg-muted/40 px-2 py-1.5 text-[11px] text-muted-foreground">
          {log}
        </p>
      </div>
    </Stage>
  );
}

/* 7 ----------------------------------------------------------------- */
/* ReactionPickerMenu: emoji row; picking sets the reaction bubble.     */

const EMOJIS = ["👍", "🎉", "❤️", "😂", "😮"] as const;

/* 8 ----------------------------------------------------------------- */
/* PriorityPickerMenu: flag colors P0-P3 drive the task row.            */

const PRIORITIES = [
  { id: "p0", label: "P0 - urgent", cls: "text-red-500" },
  { id: "p1", label: "P1 - high", cls: "text-amber-500" },
  { id: "p2", label: "P2 - medium", cls: "text-blue-500" },
  { id: "p3", label: "P3 - low", cls: "text-muted-foreground" },
] as const;

