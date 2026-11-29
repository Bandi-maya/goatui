"use client";

import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Archive02Icon,
  ArrowTurnBackwardIcon,
  Attachment01Icon,
  BellIcon,
  Calendar03Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Csv01Icon,
  Download04Icon,
  File01Icon,
  Folder01Icon,
  Heading01Icon,
  Image01Icon,
  ListViewIcon,
  Pdf01Icon,
  Tick01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";

/* Batch 9 - Menus. Kowalski: origin-at-trigger entries, ease-out,      */
/* press states. Popovers stay <= 220px + max-w-full for the 360 cell.  */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint }: { children: React.ReactNode; hint: string }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-4">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30">
        {children}
      </div>
      <p className="pt-2.5 text-center text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

const menuPop =
  "absolute z-30 w-52 max-w-full overflow-hidden rounded-lg border border-border bg-popover p-1 shadow-xl";
const menuItem =
  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] text-popover-foreground transition-colors hover:bg-muted";

function Avatar({ name, tone }: { name: string; tone: string }) {
  return (
    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${tone}`}>
      {name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
    </span>
  );
}

/* 1 ----------------------------------------------------------------- */
/* MentionAutocompleteMenu: @ trigger with filtered keyboard-selectable  */

const PEOPLE = [
  { name: "Asha Rao", role: "Design", tone: "bg-sky-500/15 text-sky-600 dark:text-sky-400" },
  { name: "Arjun Mehta", role: "Frontend", tone: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" },
  { name: "Bea Silva", role: "PM", tone: "bg-amber-500/15 text-amber-600 dark:text-amber-400" },
  { name: "Ananya Iyer", role: "Data", tone: "bg-rose-500/15 text-rose-600 dark:text-rose-400" },
];

export function MentionAutocompleteMenu() {
  const [text, setText] = useState("Can @");
  const [sel, setSel] = useState(0);
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const at = text.lastIndexOf("@");
  const query = at >= 0 ? text.slice(at + 1) : null;
  const open = query !== null && !query.includes(" ");
  const matches = open ? PEOPLE.filter((p) => p.name.toLowerCase().includes((query ?? "").toLowerCase())).slice(0, 3) : [];
  const insert = (name: string) => {
    setText(text.slice(0, at) + "@" + name.split(" ")[0] + " ");
    areaRef.current?.focus();
  };
  return (
    <Stage hint="Type @ in the note, then pick a teammate from the menu.">
      <div className="w-full max-w-[380px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Reply to thread</p>
        <div className="relative">
          <textarea
            ref={areaRef}
            rows={2}
            value={text}
            onChange={(e) => { setText(e.target.value); setSel(0); }}
            onKeyDown={(e) => {
              if (!open || matches.length === 0) return;
              if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => (s + 1) % matches.length); }
              if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => (s - 1 + matches.length) % matches.length); }
              if (e.key === "Enter") { e.preventDefault(); insert(matches[sel].name); }
            }}
            className="w-full resize-none rounded-lg border border-input bg-background p-2.5 text-[12.5px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          />
          <AnimatePresence>
            {open && matches.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: -3 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -3 }}
                transition={{ duration: 0.15, ease: EASE_OUT }}
                style={{ transformOrigin: "0% 0%" }}
                className={`${menuPop} left-0 top-full mt-1`}
              >
                {matches.map((p, i) => (
                  <button key={p.name} onMouseDown={(e) => { e.preventDefault(); insert(p.name); }} className={`${menuItem} ${i === sel ? "bg-muted" : ""}`}>
                    <Avatar name={p.name} tone={p.tone} />
                    <span className="flex-1 truncate font-medium">{p.name}</span>
                    <span className="text-[10px] text-muted-foreground">{p.role}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">Arrows move, Enter inserts the mention.</p>
      </div>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* SlashCommandMenu: / trigger inserts editor blocks                     */

const COMMANDS = [
  { id: "heading", label: "Heading", desc: "Large section title", icon: Heading01Icon },
  { id: "list", label: "Bullet list", desc: "Simple list of items", icon: ListViewIcon },
  { id: "image", label: "Image", desc: "Upload or embed", icon: Image01Icon },
  { id: "file", label: "Attachment", desc: "Attach a file", icon: Attachment01Icon },
];

export function SlashCommandMenu() {
  const [text, setText] = useState("/");
  const [sel, setSel] = useState(0);
  const [blocks, setBlocks] = useState<string[]>(["Heading"]);
  const slash = text.lastIndexOf("/");
  const query = slash >= 0 ? text.slice(slash + 1) : null;
  const open = query !== null && !query.includes(" ");
  const matches = open ? COMMANDS.filter((c) => c.label.toLowerCase().includes((query ?? "").toLowerCase())) : [];
  const insert = (label: string) => {
    setBlocks((b) => [...b, label]);
    setText("");
  };
  return (
    <Stage hint="Type / for block commands; Enter inserts the block below.">
      <div className="w-full max-w-[380px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="mb-2.5 flex min-h-[44px] flex-wrap gap-1.5">
          {blocks.map((b, i) => (
            <span key={i} className="flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-[11px] font-medium text-foreground">
              {b}
              <button aria-label={`Remove ${b}`} onClick={() => setBlocks((bs) => bs.filter((_, j) => j !== i))} className="text-muted-foreground transition-colors hover:text-foreground">
                <HugeiconsIcon icon={Cancel01Icon} size={10} />
              </button>
            </span>
          ))}
        </div>
        <div className="relative">
          <input
            value={text}
            onChange={(e) => { setText(e.target.value); setSel(0); }}
            onKeyDown={(e) => {
              if (!open || matches.length === 0) return;
              if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => (s + 1) % matches.length); }
              if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => (s - 1 + matches.length) % matches.length); }
              if (e.key === "Enter") { e.preventDefault(); insert(matches[sel].label); }
              if (e.key === "Escape") setText("");
            }}
            placeholder="Type / for commands"
            className="h-9 w-full rounded-lg border border-input bg-background px-2.5 text-[12.5px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          />
          <AnimatePresence>
            {open && matches.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: -3 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -3 }}
                transition={{ duration: 0.15, ease: EASE_OUT }}
                style={{ transformOrigin: "0% 0%" }}
                className={`${menuPop} bottom-full left-0 mb-1`}
              >
                {matches.map((c, i) => (
                  <button key={c.id} onClick={() => insert(c.label)} className={`${menuItem} ${i === sel ? "bg-muted" : ""}`}>
                    <span className="flex h-6 w-6 items-center justify-center rounded-md border border-border bg-background">
                      <HugeiconsIcon icon={c.icon} size={12} />
                    </span>
                    <span className="flex-1">
                      <span className="block font-medium leading-4">{c.label}</span>
                      <span className="block text-[10px] text-muted-foreground">{c.desc}</span>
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

/* 3 ----------------------------------------------------------------- */
/* SnoozePickerMenu: snooze-until options with a clearable state chip    */

/* 4 ----------------------------------------------------------------- */
/* ColumnVisibilityMenu: toggle table columns, live table + reset        */

const COLUMNS = ["Status", "Owner", "Due", "Budget"] as const;

/* 5 ----------------------------------------------------------------- */
/* DownloadFormatMenu: export format picker with sizes and progress      */

const FORMATS = [
  { id: "csv", label: "CSV", size: "12 KB", icon: Csv01Icon },
  { id: "pdf", label: "PDF", size: "86 KB", icon: Pdf01Icon },
  { id: "png", label: "PNG", size: "240 KB", icon: Image01Icon },
];

/* 6 ----------------------------------------------------------------- */
/* DateRangePresetMenu: range presets that drive a stat line             */

const RANGES = [
  { id: "today", label: "Today", events: 18 },
  { id: "7d", label: "Last 7 days", events: 142 },
  { id: "30d", label: "Last 30 days", events: 611 },
  { id: "q", label: "This quarter", events: 1904 },
];

/* 7 ----------------------------------------------------------------- */
/* MoveToMenu: drill into folders, pick a destination                    */

const FOLDERS: Record<string, string[]> = {
  root: ["Design", "Engineering", "Archive"],
  Design: ["Brand", "Web"],
  Engineering: ["API", "App"],
};

/* 8 ----------------------------------------------------------------- */
/* BulkActionsMenu: floating action bar appears when rows are selected   */

const ITEMS = ["Homepage hero", "Pricing page", "Onboarding flow", "Empty states"];

