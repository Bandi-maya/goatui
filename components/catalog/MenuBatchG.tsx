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

export function SnoozePickerMenu() {
  const [open, setOpen] = useState(false);
  const [snoozed, setSnoozed] = useState<string | null>(null);
  const options = ["Later today, 6:00 PM", "Tomorrow, 9:00 AM", "Next Monday, 9:00 AM", "In 2 hours"];
  return (
    <Stage hint="Snooze the alert; the chip shows the state and clears it.">
      <div className="w-full max-w-[340px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
            <HugeiconsIcon icon={BellIcon} size={15} className="text-foreground" />
          </span>
          <span className="flex-1">
            <span className="block text-[12.5px] font-semibold text-foreground">Invoice #2041 is overdue</span>
            <span className="block text-[11px] text-muted-foreground">Payment was due 3 days ago</span>
          </span>
          <span className="relative">
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              className="rounded-md border border-border px-2.5 py-1.5 text-[11.5px] font-medium text-foreground transition-all hover:bg-muted active:scale-95"
            >
              Snooze
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: -3 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -3 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  style={{ transformOrigin: "100% 0%" }}
                  className={`${menuPop} right-0 top-full mt-1`}
                >
                  <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Snooze until</p>
                  {options.map((o) => (
                    <button key={o} onClick={() => { setSnoozed(o); setOpen(false); }} className={menuItem}>
                      <HugeiconsIcon icon={Calendar03Icon} size={12} className="text-muted-foreground" /> {o}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </span>
        </div>
        <AnimatePresence>
          {snoozed && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="mt-2.5 flex items-center gap-2 rounded-lg bg-muted/70 px-2.5 py-1.5 text-[11.5px] text-foreground"
            >
              <HugeiconsIcon icon={Tick01Icon} size={12} className="text-emerald-500" />
              Snoozed until {snoozed}
              <button aria-label="Clear snooze" onClick={() => setSnoozed(null)} className="ml-auto rounded p-0.5 text-muted-foreground transition-colors hover:text-foreground">
                <HugeiconsIcon icon={Cancel01Icon} size={11} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4 ----------------------------------------------------------------- */
/* ColumnVisibilityMenu: toggle table columns, live table + reset        */

const COLUMNS = ["Status", "Owner", "Due", "Budget"] as const;

export function ColumnVisibilityMenu() {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState<Record<string, boolean>>({ Status: true, Owner: true, Due: true, Budget: false });
  const rows = [
    { name: "Homepage redesign", Status: "Active", Owner: "Asha", Due: "May 2", Budget: "$4k" },
    { name: "Billing API v2", Status: "Paused", Owner: "Arjun", Due: "May 9", Budget: "$9k" },
  ];
  const visible = COLUMNS.filter((c) => on[c]);
  return (
    <Stage hint="Toggle columns from the menu; the mini table updates live.">
      <div className="w-full max-w-[400px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-foreground">Projects</p>
          <span className="relative">
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              className="rounded-md border border-border px-2.5 py-1 text-[11.5px] font-medium text-foreground transition-all hover:bg-muted active:scale-95"
            >
              Columns
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: -3 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -3 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  style={{ transformOrigin: "100% 0%" }}
                  className={`${menuPop} right-0 top-full mt-1`}
                >
                  {COLUMNS.map((c) => (
                    <button key={c} onClick={() => setOn((s) => ({ ...s, [c]: !s[c] }))} className={`${menuItem} justify-between`}>
                      <span>{c}</span>
                      <span className={`relative h-4 w-7 rounded-full transition-colors ${on[c] ? "bg-primary" : "bg-muted"}`}>
                        <motion.span layout transition={{ duration: 0.18, ease: EASE_OUT }} className={`absolute top-0.5 h-3 w-3 rounded-full bg-white shadow ${on[c] ? "right-0.5" : "left-0.5"}`} />
                      </span>
                    </button>
                  ))}
                  <span className="my-1 block h-px bg-border" />
                  <button onClick={() => setOn({ Status: true, Owner: true, Due: true, Budget: false })} className={`${menuItem} text-muted-foreground`}>
                    <HugeiconsIcon icon={ArrowTurnBackwardIcon} size={12} /> Reset to default
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </span>
        </div>
        <div className="rounded-lg border border-border">
          <table className="w-full table-fixed text-left text-[11px]">
            <thead>
              <tr className="border-b border-border bg-muted/50 text-muted-foreground">
                <th className="px-1.5 py-1.5 font-medium">Name</th>
                {visible.map((c) => <th key={c} className="px-1.5 py-1.5 font-medium">{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.name} className="border-b border-border last:border-0">
                  <td className="truncate px-1.5 py-1.5 font-medium text-foreground">{r.name}</td>
                  {visible.map((c) => <td key={c} className="truncate px-1.5 py-1.5 text-muted-foreground">{r[c as keyof typeof r]}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Stage>
  );
}

/* 5 ----------------------------------------------------------------- */
/* DownloadFormatMenu: export format picker with sizes and progress      */

const FORMATS = [
  { id: "csv", label: "CSV", size: "12 KB", icon: Csv01Icon },
  { id: "pdf", label: "PDF", size: "86 KB", icon: Pdf01Icon },
  { id: "png", label: "PNG", size: "240 KB", icon: Image01Icon },
];

export function DownloadFormatMenu() {
  const [open, setOpen] = useState(false);
  const [fmt, setFmt] = useState("csv");
  const [state, setState] = useState<"idle" | "working" | "done">("idle");
  const pick = FORMATS.find((f) => f.id === fmt)!;
  const download = () => {
    setState("working");
    setTimeout(() => setState("done"), 900);
    setTimeout(() => setState("idle"), 2600);
  };
  return (
    <Stage hint="Pick a format in the menu, then run the export.">
      <div className="w-full max-w-[340px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <p className="mb-2 text-[12.5px] font-semibold text-foreground">Monthly report</p>
        <div className="flex items-center gap-2">
          <span className="relative">
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-[11.5px] font-medium text-foreground transition-all hover:bg-muted active:scale-95"
            >
              <HugeiconsIcon icon={pick.icon} size={13} /> {pick.label}
              <span className="text-muted-foreground">{pick.size}</span>
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: -3 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -3 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  style={{ transformOrigin: "0% 0%" }}
                  className={`${menuPop} left-0 top-full mt-1`}
                >
                  {FORMATS.map((f) => (
                    <button key={f.id} onClick={() => { setFmt(f.id); setOpen(false); }} className={menuItem}>
                      <HugeiconsIcon icon={f.icon} size={13} className="text-muted-foreground" />
                      <span className="flex-1">{f.label}</span>
                      <span className="text-[10px] text-muted-foreground">{f.size}</span>
                      {fmt === f.id && <HugeiconsIcon icon={Tick01Icon} size={12} className="text-primary" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </span>
          <button
            onClick={download}
            disabled={state === "working"}
            className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-[11.5px] font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95 disabled:opacity-60"
          >
            {state === "done" ? <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} /> : <HugeiconsIcon icon={Download04Icon} size={13} className={state === "working" ? "animate-bounce" : ""} />}
            {state === "working" ? "Exporting..." : state === "done" ? `Saved report.${fmt}` : "Export"}
          </button>
        </div>
        <p className="mt-2.5 rounded-lg bg-muted/60 p-2.5 text-[11.5px] text-muted-foreground">
          The export uses the filters currently applied to the report.
        </p>
      </div>
    </Stage>
  );
}

/* 6 ----------------------------------------------------------------- */
/* DateRangePresetMenu: range presets that drive a stat line             */

const RANGES = [
  { id: "today", label: "Today", events: 18 },
  { id: "7d", label: "Last 7 days", events: 142 },
  { id: "30d", label: "Last 30 days", events: 611 },
  { id: "q", label: "This quarter", events: 1904 },
];

export function DateRangePresetMenu() {
  const [open, setOpen] = useState(false);
  const [range, setRange] = useState("7d");
  const r = RANGES.find((x) => x.id === range)!;
  return (
    <Stage hint="Choose a preset range; the stat below follows it.">
      <div className="w-full max-w-[340px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-foreground">Signups</p>
          <span className="relative">
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-[11.5px] font-medium text-foreground transition-all hover:bg-muted active:scale-95"
            >
              <HugeiconsIcon icon={Calendar03Icon} size={12} /> {r.label}
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: -3 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -3 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  style={{ transformOrigin: "100% 0%" }}
                  className={`${menuPop} right-0 top-full mt-1`}
                >
                  {RANGES.map((o) => (
                    <button key={o.id} onClick={() => { setRange(o.id); setOpen(false); }} className={menuItem}>
                      <span className="flex-1">{o.label}</span>
                      {range === o.id && <HugeiconsIcon icon={Tick01Icon} size={12} className="text-primary" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={range}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="mt-3 rounded-lg bg-muted/60 p-3"
          >
            <p className="text-xl font-bold tracking-tight text-foreground">{r.events}</p>
            <p className="text-[11px] text-muted-foreground">signups in {r.label.toLowerCase()}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 7 ----------------------------------------------------------------- */
/* MoveToMenu: drill into folders, pick a destination                    */

const FOLDERS: Record<string, string[]> = {
  root: ["Design", "Engineering", "Archive"],
  Design: ["Brand", "Web"],
  Engineering: ["API", "App"],
};

export function MoveToMenu() {
  const [open, setOpen] = useState(false);
  const [path, setPath] = useState<string[]>([]);
  const [moved, setMoved] = useState<string | null>(null);
  const here = path.length ? path[path.length - 1] : "root";
  const items = FOLDERS[here] ?? [];
  const pick = (name: string) => {
    const dest = [...path, name].join(" / ");
    setMoved(dest);
    setOpen(false);
    setPath([]);
  };
  return (
    <Stage hint="Drill into folders or select one to complete the move.">
      <div className="w-full max-w-[360px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
            <HugeiconsIcon icon={File01Icon} size={14} className="text-foreground" />
          </span>
          <span className="flex-1 truncate text-[12.5px] font-medium text-foreground">launch-assets.sketch</span>
          <span className="relative">
            <button
              onClick={() => { setOpen(!open); setPath([]); }}
              aria-expanded={open}
              className="rounded-md border border-border px-2.5 py-1.5 text-[11.5px] font-medium text-foreground transition-all hover:bg-muted active:scale-95"
            >
              Move to
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: -3 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -3 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  style={{ transformOrigin: "100% 0%" }}
                  className={`${menuPop} right-0 top-full mt-1`}
                >
                  {path.length > 0 && (
                    <button onClick={() => setPath((p) => p.slice(0, -1))} className={`${menuItem} text-muted-foreground`}>
                      <HugeiconsIcon icon={ChevronLeftIcon} size={12} /> Back
                    </button>
                  )}
                  {items.map((f) => (
                    <span key={f} className="flex items-center">
                      <button onClick={() => pick(f)} className={`${menuItem} flex-1`}>
                        <HugeiconsIcon icon={Folder01Icon} size={13} className="text-muted-foreground" /> {f}
                      </button>
                      {FOLDERS[f] && (
                        <button aria-label={`Open ${f}`} onClick={() => setPath((p) => [...p, f])} className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                          <HugeiconsIcon icon={ChevronRightIcon} size={12} />
                        </button>
                      )}
                    </span>
                  ))}
                  {path.length > 0 && (
                    <button onClick={() => pick(path[path.length - 1])} className={`${menuItem} mt-0.5 border-t border-border font-medium text-primary`}>
                      <HugeiconsIcon icon={Tick01Icon} size={12} /> Move into {path[path.length - 1]}
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </span>
        </div>
        <AnimatePresence>
          {moved && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-muted/70 px-2.5 py-1.5 text-[11.5px] text-foreground"
            >
              <HugeiconsIcon icon={Tick01Icon} size={12} className="text-emerald-500" /> Moved to {moved}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 8 ----------------------------------------------------------------- */
/* BulkActionsMenu: floating action bar appears when rows are selected   */

const ITEMS = ["Homepage hero", "Pricing page", "Onboarding flow", "Empty states"];

export function BulkActionsMenu() {
  const [selected, setSelected] = useState<string[]>([]);
  const [archived, setArchived] = useState<string[]>([]);
  const [deleted, setDeleted] = useState<string[]>([]);
  const toggle = (n: string) => setSelected((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]));
  const rows = ITEMS.filter((n) => !deleted.includes(n));
  return (
    <Stage hint="Select rows to reveal the bulk action bar, then act on them.">
      <div className="relative w-full max-w-[320px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="space-y-1">
          {rows.map((n) => {
            const isSel = selected.includes(n);
            const isArc = archived.includes(n);
            return (
              <button
                key={n}
                onClick={() => toggle(n)}
                className={`flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left text-[12px] transition-colors ${isSel ? "border-primary/40 bg-primary/5" : "border-transparent hover:bg-muted"} ${isArc ? "opacity-40" : ""}`}
              >
                <span className={`flex h-4 w-4 items-center justify-center rounded border transition-colors ${isSel ? "border-primary bg-primary text-primary-foreground" : "border-input"}`}>
                  {isSel && <HugeiconsIcon icon={Tick01Icon} size={10} strokeWidth={3} />}
                </span>
                <span className="flex-1 font-medium text-foreground">{n}</span>
                {isArc && <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">Archived</span>}
              </button>
            );
          })}
          {rows.length === 0 && <p className="py-4 text-center text-[12px] text-muted-foreground">All items deleted. Refresh to restore.</p>}
        </div>
        <AnimatePresence>
          {selected.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="absolute inset-x-3 bottom-2 z-10 flex items-center gap-1 rounded-lg border border-border bg-popover px-2 py-1.5 shadow-xl"
            >
              <span className="px-1 text-[11px] font-semibold text-foreground">{selected.length} selected</span>
              <span className="mx-1 h-4 w-px bg-border" />
              <button onClick={() => { setArchived((a) => [...new Set([...a, ...selected])]); setSelected([]); }} className="flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-popover-foreground transition-colors hover:bg-muted">
                <HugeiconsIcon icon={Archive02Icon} size={12} /> Archive
              </button>
              <button onClick={() => { setDeleted((d) => [...d, ...selected]); setSelected([]); }} className="flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-destructive transition-colors hover:bg-destructive/10">
                <HugeiconsIcon icon={Cancel01Icon} size={12} /> Delete
              </button>
              <button onClick={() => setSelected([])} className="ml-auto rounded-md px-2 py-1 text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                Clear
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
}
