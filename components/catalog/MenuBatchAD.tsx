"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  BarChartIcon,
  CheckmarkCircle02Icon,
  ClipboardIcon,
  Clock01Icon,
  Copy01Icon,
  Delete02Icon,
  PauseIcon,
  PercentIcon,
  PieChartIcon,
  PinIcon,
  PlayIcon,
  RefreshIcon,
  RepeatIcon,
  Tag01Icon,
  Timer01Icon,
  UserGroupIcon,
  Video01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 29 - Menus. Kowalski: origin-at-trigger entries, ease-out.        */
/* Every control works; picks change real demo state. Chevrons only.       */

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

/* 1. Clipboard history: re-copy moves an item to the top, pin holds it. */
export function ClipboardHistoryMenu() {
  const seed = ["Q3 report.pdf", "https://goat.ui/docs", "Standup at 4pm"];
  const [clips, setClips] = useState<string[]>(seed);
  const [pinned, setPinned] = useState<string[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const recopy = (c: string) => {
    setCopied(c);
    setClips((p) => [c, ...p.filter((x) => x !== c)]);
  };
  const togglePin = (c: string) => setPinned((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));
  const ordered = [...pinned.filter((c) => clips.includes(c)), ...clips.filter((c) => !pinned.includes(c))];
  return (
    <Stage hint="Re-copy brings an item to the top; the pin holds it there; Clear empties the history.">
      <div className="relative w-full max-w-[240px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={ClipboardIcon} size={12} className="text-muted-foreground" />
          <span className="truncate">{copied ? `Copied: ${copied}` : "Clipboard history"}</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          {ordered.length === 0 && <p className="px-2 py-3 text-center text-[11px] text-muted-foreground">Clipboard is empty</p>}
          {ordered.map((c) => (
            <div key={c} className="flex items-center gap-1">
              <button onClick={() => recopy(c)} className={`${item} flex-1`}>
                <HugeiconsIcon icon={Copy01Icon} size={12} className="shrink-0 text-muted-foreground" />
                <span className="truncate">{c}</span>
                {copied === c && check}
              </button>
              <button
                onClick={() => togglePin(c)}
                aria-label={`Pin ${c}`}
                className={`rounded-md p-1.5 transition-all active:scale-90 ${pinned.includes(c) ? "text-primary" : "text-muted-foreground hover:bg-muted"}`}
              >
                <HugeiconsIcon icon={PinIcon} size={12} />
              </button>
            </div>
          ))}
          {ordered.length > 0 && (
            <button
              onClick={() => { setClips([]); setPinned([]); setCopied(null); }}
              className="mt-1 flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] text-red-600 transition-colors hover:bg-red-500/10"
            >
              <HugeiconsIcon icon={Delete02Icon} size={12} /> Clear history
            </button>
          )}
        </Panel>
      </div>
    </Stage>
  );
}

/* 2. Recurrence rule picker with weekday chips and a live summary. */
export function RecurrencePickerMenu() {
  const rules = ["Daily", "Weekly", "Monthly"];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const [rule, setRule] = useState("Weekly");
  const [sel, setSel] = useState<string[]>(["Mon", "Wed"]);
  const [open, setOpen] = useState(false);
  const summary = rule === "Daily" ? "Repeats every day" : rule === "Monthly" ? "Repeats every month" : `Every ${sel.length ? sel.join(", ") : "week"}`;
  const toggleDay = (d: string) => setSel((s) => (s.includes(d) ? s.filter((x) => x !== d) : [...s, d]));
  return (
    <Stage hint="Weekly reveals weekday chips; the summary line follows every pick.">
      <div className="relative w-full max-w-[240px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={RepeatIcon} size={12} className="text-muted-foreground" />
          <span className="truncate">{summary}</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          {rules.map((r) => (
            <button key={r} onClick={() => setRule(r)} className={item}>
              <span>{r}</span>
              {rule === r && check}
            </button>
          ))}
          {rule === "Weekly" && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ duration: 0.2, ease: EASE_OUT }} className="overflow-hidden">
              <div className="flex flex-wrap gap-1 px-1.5 pb-1.5 pt-1">
                {days.map((d) => (
                  <button
                    key={d}
                    onClick={() => toggleDay(d)}
                    className={`rounded-md px-1.5 py-1 text-[10px] font-semibold transition-all active:scale-95 ${sel.includes(d) ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </Panel>
      </div>
    </Stage>
  );
}

/* 3. Live poll: voting animates the bars and marks your choice. */
export function VotePollMenu() {
  const opts = ["Tabs", "Drawers", "Accordions"];
  const [votes, setVotes] = useState([5, 3, 2]);
  const [mine, setMine] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const total = votes.reduce((a, b) => a + b, 0);
  const vote = (i: number) => {
    setVotes((p) => p.map((v, j) => (j === i ? v + 1 : j === mine ? Math.max(0, v - 1) : v)));
    setMine(i);
  };
  return (
    <Stage hint="Cast or change a vote: bars animate to the new percentages.">
      <div className="relative w-full max-w-[240px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={BarChartIcon} size={12} className="text-muted-foreground" />
          <span>Poll: best nav pattern</span>
          <span className="text-[10px] text-muted-foreground">{total} votes</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          {opts.map((o, i) => (
            <button key={o} onClick={() => vote(i)} className="group relative w-full overflow-hidden rounded-md px-2 py-1.5 text-left">
              <motion.div
                animate={{ width: `${Math.round((votes[i] / Math.max(total, 1)) * 100)}%` }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                className={`absolute inset-y-0 left-0 ${mine === i ? "bg-primary/15" : "bg-muted"}`}
              />
              <span className="relative flex items-center gap-2 text-[12px] text-popover-foreground">
                <span className="flex-1">{o}</span>
                <span className="text-[10px] text-muted-foreground">{Math.round((votes[i] / Math.max(total, 1)) * 100)}%</span>
                {mine === i && check}
              </span>
            </button>
          ))}
          <p className="px-2 pb-1 pt-1.5 text-[10px] text-muted-foreground">{mine === null ? "Tap an option to vote" : `You voted ${opts[mine]}`}</p>
        </Panel>
      </div>
    </Stage>
  );
}

/* 4. Meeting list with working Join toggles and a joined counter. */
export function MeetingJoinMenu() {
  const meets = [
    { t: "Design sync", at: "10:30" },
    { t: "Sprint review", at: "13:00" },
    { t: "1:1 with Asha", at: "16:15" },
  ];
  const [joined, setJoined] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const toggle = (t: string) => setJoined((j) => (j.includes(t) ? j.filter((x) => x !== t) : [...j, t]));
  return (
    <Stage hint="Join toggles into a Joined chip; the trigger counts your joins.">
      <div className="relative w-full max-w-[250px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={Video01Icon} size={12} className="text-muted-foreground" />
          <span>Today&apos;s meetings</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">{joined.length} joined</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          {meets.map((m) => (
            <div key={m.t} className="flex items-center gap-2 rounded-md px-2 py-1.5">
              <HugeiconsIcon icon={Clock01Icon} size={12} className="shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] text-popover-foreground">{m.t}</p>
                <p className="text-[10px] text-muted-foreground">{m.at}</p>
              </div>
              <button
                onClick={() => toggle(m.t)}
                className={`rounded-md px-2 py-1 text-[10px] font-semibold transition-all active:scale-95 ${joined.includes(m.t) ? "bg-primary/10 text-primary" : "bg-primary text-primary-foreground"}`}
              >
                {joined.includes(m.t) ? "Joined" : "Join"}
              </button>
            </div>
          ))}
        </Panel>
      </div>
    </Stage>
  );
}

/* 5. Focus timer: pick a length, start, pause, resume, reset. */
export function FocusTimerMenu() {
  const lens = [5, 15, 25];
  const [dur, setDur] = useState(5 * 60);
  const [left, setLeft] = useState(5 * 60);
  const [run, setRun] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setLeft((l) => (l <= 1 ? 0 : l - 1)), 1000);
    return () => clearInterval(id);
  }, [run]);
  useEffect(() => {
    if (left === 0) setRun(false);
  }, [left]);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const pick = (m: number) => {
    setDur(m * 60);
    setLeft(m * 60);
    setRun(false);
  };
  return (
    <Stage hint="A real countdown: pick a length, start, pause, resume and reset.">
      <div className="relative w-full max-w-[240px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={Timer01Icon} size={12} className="text-muted-foreground" />
          <span>Focus timer</span>
          <span className={`font-mono text-[11px] tabular-nums ${run ? "text-primary" : "text-muted-foreground"}`} data-testid="focus-clock">
            {mm}:{ss}
          </span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          <div className="flex gap-1 px-1.5 pb-1">
            {lens.map((m) => (
              <button
                key={m}
                onClick={() => pick(m)}
                className={`flex-1 rounded-md px-2 py-1 text-[10px] font-semibold transition-all active:scale-95 ${dur === m * 60 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
              >
                {m}m
              </button>
            ))}
          </div>
          <p className="py-1 text-center font-mono text-[22px] font-bold tabular-nums text-popover-foreground" data-testid="focus-big">
            {mm}:{ss}
          </p>
          <div className="flex gap-1 px-1.5 pb-1">
            <button
              onClick={() => setRun((r) => !r)}
              disabled={left === 0}
              className="flex flex-1 items-center justify-center gap-1 rounded-md bg-primary px-2 py-1.5 text-[10px] font-semibold text-primary-foreground transition-all active:scale-95 disabled:opacity-40"
            >
              <HugeiconsIcon icon={run ? PauseIcon : PlayIcon} size={10} /> {run ? "Pause" : left < dur ? "Resume" : "Start"}
            </button>
            <button
              onClick={() => { setLeft(dur); setRun(false); }}
              aria-label="Reset timer"
              className="rounded-md border border-border px-2 py-1.5 text-muted-foreground transition-all hover:bg-muted active:scale-95"
            >
              <HugeiconsIcon icon={RefreshIcon} size={11} />
            </button>
          </div>
        </Panel>
      </div>
    </Stage>
  );
}

/* 6. Promo code entry with valid and invalid states and a live total. */
export function CartPromoMenu() {
  const subtotal = 2400;
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(false);
  const [err, setErr] = useState(false);
  const [open, setOpen] = useState(false);
  const discount = applied ? Math.round(subtotal * 0.1) : 0;
  const apply = () => {
    const ok = code.trim().toUpperCase() === "GOAT10";
    setApplied(ok);
    setErr(!ok);
  };
  return (
    <Stage hint="Try GOAT10 for 10% off; any other code shakes an error. Total updates live.">
      <div className="relative w-full max-w-[250px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={Tag01Icon} size={12} className="text-muted-foreground" />
          <span>Cart total</span>
          <span className="font-bold text-foreground">₹{(subtotal - discount).toLocaleString("en-IN")}</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          <div className="flex gap-1 px-1 pb-1">
            <input
              value={code}
              onChange={(e) => { setCode(e.target.value); setErr(false); }}
              placeholder="Promo code"
              className="min-w-0 flex-1 rounded-md border border-border bg-background px-2 py-1.5 text-[11px] text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
            />
            <button onClick={apply} className="rounded-md bg-primary px-2.5 py-1.5 text-[10px] font-semibold text-primary-foreground transition-all active:scale-95">
              Apply
            </button>
          </div>
          {err && (
            <motion.p initial={{ x: 0 }} animate={{ x: [0, -4, 4, -2, 0] }} transition={{ duration: 0.25 }} className="px-2 pb-1 text-[10px] font-medium text-red-600">
              Invalid code - try GOAT10
            </motion.p>
          )}
          {applied && (
            <p className="flex items-center gap-1 px-2 pb-1 text-[10px] font-medium text-emerald-600">
              <HugeiconsIcon icon={PercentIcon} size={10} /> GOAT10 applied: -₹{discount.toLocaleString("en-IN")}
            </p>
          )}
          <div className="space-y-0.5 border-t border-border px-2 pb-1 pt-1.5 text-[11px] text-muted-foreground">
            <p className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toLocaleString("en-IN")}</span></p>
            {applied && <p className="flex justify-between text-emerald-600"><span>Discount</span><span>-₹{discount.toLocaleString("en-IN")}</span></p>}
            <p className="flex justify-between border-t border-border pt-1 text-[12px] font-bold text-foreground"><span>Total</span><span>₹{(subtotal - discount).toLocaleString("en-IN")}</span></p>
          </div>
        </Panel>
      </div>
    </Stage>
  );
}

/* 7. RSVP picker: your answer moves between counts live. */
export function EventRsvpMenu() {
  const opts = [
    { k: "going", label: "Going" },
    { k: "maybe", label: "Maybe" },
    { k: "no", label: "Can't go" },
  ];
  const [counts, setCounts] = useState<Record<string, number>>({ going: 8, maybe: 3, no: 1 });
  const [mine, setMine] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const pick = (k: string) => {
    setCounts((c) => ({ ...c, [k]: c[k] + 1, ...(mine ? { [mine]: Math.max(0, c[mine] - 1) } : {}) }));
    setMine(k);
  };
  return (
    <Stage hint="Pick an RSVP: the counts shift immediately, your choice is marked.">
      <div className="relative w-full max-w-[240px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={UserGroupIcon} size={12} className="text-muted-foreground" />
          <span>Launch dinner</span>
          <span className="text-[10px] text-muted-foreground">{mine ? `You: ${opts.find((o) => o.k === mine)?.label}` : "RSVP"}</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          {opts.map((o) => (
            <button key={o.k} onClick={() => pick(o.k)} className={item}>
              <span className="flex-1">{o.label}</span>
              <span className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-bold text-muted-foreground">{counts[o.k]}</span>
              {mine === o.k && check}
            </button>
          ))}
          <p className="px-2 pb-1 pt-1.5 text-[10px] text-muted-foreground">{counts.going} going to the launch dinner</p>
        </Panel>
      </div>
    </Stage>
  );
}

/* 8. Budget split sliders with a live remaining / over-budget readout. */
export function BudgetSplitMenu() {
  const total = 100;
  const [vals, setVals] = useState({ Design: 40, Eng: 30, Ads: 20 });
  const [open, setOpen] = useState(false);
  const used = vals.Design + vals.Eng + vals.Ads;
  const leftOver = total - used;
  const setV = (k: keyof typeof vals) => (e: React.ChangeEvent<HTMLInputElement>) => setVals((v) => ({ ...v, [k]: Number(e.target.value) }));
  return (
    <Stage hint="Drag the sliders; over 100% flips the readout to a red over-budget warning.">
      <div className="relative w-full max-w-[250px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={PieChartIcon} size={12} className="text-muted-foreground" />
          <span>Budget split</span>
          <span className={`text-[10px] font-semibold ${leftOver < 0 ? "text-red-600" : "text-muted-foreground"}`}>
            {leftOver < 0 ? `${-leftOver}% over` : `${leftOver}% left`}
          </span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          {(Object.keys(vals) as (keyof typeof vals)[]).map((k) => (
            <div key={k} className="px-2 py-1">
              <div className="flex justify-between text-[11px] text-popover-foreground">
                <span>{k}</span>
                <span className="tabular-nums text-muted-foreground">{vals[k]}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={vals[k]}
                onChange={setV(k)}
                aria-label={`${k} budget`}
                className="mt-0.5 w-full accent-primary"
              />
            </div>
          ))}
          <p className={`border-t border-border px-2 pb-1 pt-1.5 text-[10px] font-medium ${leftOver < 0 ? "text-red-600" : "text-muted-foreground"}`}>
            {leftOver < 0 ? `Over budget by ${-leftOver}% - trim a slider` : `${leftOver}% of the budget unallocated`}
          </p>
        </Panel>
      </div>
    </Stage>
  );
}
