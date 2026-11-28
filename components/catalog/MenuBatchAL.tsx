"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  ArrowUp01Icon,
  Cancel01Icon,
  ChartColumnIcon,
  CheckmarkCircle02Icon,
  CreditCardIcon,
  Delete02Icon,
  LockIcon,
  Mail01Icon,
  MoreVerticalIcon,
  MusicNote01Icon,
  PackageIcon,
  PlusSignIcon,
  SignalIcon,
  SortingAZ01Icon,
  Tag01Icon,
  Wifi01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 37 - Menus. Kowalski: origin-at-trigger scale+fade, ease-out.    */
/* Every menu item really does something. Chevrons for left/right only.   */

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
const menuBox = "absolute right-0 top-6 z-10 w-36 rounded-lg border border-border bg-popover p-1 shadow-lg";
const menuItem = "flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] text-foreground transition-colors hover:bg-muted";

function PopMenu({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.18, ease: EASE_OUT }} style={{ transformOrigin: "top right" }} className={menuBox} onMouseLeave={onClose}>
      {children}
    </motion.div>
  );
}

/* 1. Music queue: move tracks up/down or remove them. */
export function QueueMusicMenu() {
  const [tracks, setTracks] = useState(["Midnight Drive", "Coastal Road", "Neon Rain", "Slow Sunrise"]);
  const move = (i: number, d: number) =>
    setTracks((t) => {
      const j = i + d;
      if (j < 0 || j >= t.length) return t;
      const c = [...t];
      [c[i], c[j]] = [c[j], c[i]];
      return c;
    });
  const drop = (i: number) => setTracks((t) => t.filter((_, x) => x !== i));
  return (
    <Stage hint="Reorder the queue: arrows move a track, X removes it.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={MusicNote01Icon} size={13} className="text-muted-foreground" /> Queue
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{tracks.length} tracks</span>
        </div>
        <div className="space-y-1">
          {tracks.map((t, i) => (
            <div key={t} className="flex items-center gap-1 rounded-lg border border-border px-2 py-1">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11.5px] font-medium text-foreground">{t}</p>
                {i === 0 && <p className="text-[9px] font-semibold text-primary">Now playing</p>}
              </div>
              <button aria-label={`Move ${t} up`} onClick={() => move(i, -1)} disabled={i === 0} className="rounded p-0.5 text-muted-foreground transition-all hover:bg-muted active:scale-95 disabled:opacity-30">
                <HugeiconsIcon icon={ArrowUp01Icon} size={12} />
              </button>
              <button aria-label={`Move ${t} down`} onClick={() => move(i, 1)} disabled={i === tracks.length - 1} className="rounded p-0.5 text-muted-foreground transition-all hover:bg-muted active:scale-95 disabled:opacity-30">
                <HugeiconsIcon icon={ArrowDown01Icon} size={12} />
              </button>
              <button aria-label={`Remove ${t}`} onClick={() => drop(i)} className="rounded p-0.5 text-muted-foreground transition-all hover:bg-muted hover:text-red-600 active:scale-95">
                <HugeiconsIcon icon={Cancel01Icon} size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 2. Saved replies: picking one fills the reply box and counts chars. */
export function SavedReplyMenu() {
  const replies = [
    { n: "Refund policy", body: "Refunds land in 5-7 business days on the original payment method." },
    { n: "Shipping update", body: "Your order shipped this morning and tracking is now live." },
    { n: "Thanks note", body: "Thanks for the kind words - passing them to the whole team." },
  ];
  const [open, setOpen] = useState(false);
  const [body, setBody] = useState("");
  return (
    <Stage hint="Insert a saved reply: the box fills and the counter follows.">
      <div className={card}>
        <div className="relative mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Mail01Icon} size={13} className="text-muted-foreground" /> Reply to Priya
          </p>
          <button onClick={() => setOpen((o) => !o)} className={smallBtn}>
            <HugeiconsIcon icon={PlusSignIcon} size={10} /> Saved
          </button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {replies.map((r) => (
                  <button key={r.n} onClick={() => { setBody(r.body); setOpen(false); }} className={menuItem}>{r.n}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="min-h-16 rounded-lg border border-border bg-muted/30 p-2 text-[11px] leading-relaxed text-foreground">
          {body || <span className="text-muted-foreground">Type a reply or insert a saved one...</span>}
        </div>
        <p className="pt-1 text-right text-[9.5px] tabular-nums text-muted-foreground">{body.length} chars</p>
      </div>
    </Stage>
  );
}

/* 3. Habit picker: add preset habits, check them off, progress follows. */
export function HabitPickerMenu() {
  const presets = ["Read 20 min", "Walk 5k steps", "No sugar"];
  const [habits, setHabits] = useState([{ n: "Meditate", done: true }, { n: "Drink water", done: false }]);
  const [open, setOpen] = useState(false);
  const doneCount = habits.filter((h) => h.done).length;
  const toggle = (n: string) => setHabits((hs) => hs.map((h) => (h.n === n ? { ...h, done: !h.done } : h)));
  const add = (n: string) => { setHabits((hs) => (hs.some((h) => h.n === n) ? hs : [...hs, { n, done: false }])); setOpen(false); };
  return (
    <Stage hint="Add a habit from the menu, then check habits off as you go.">
      <div className={card}>
        <div className="relative mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} className="text-muted-foreground" /> Today
          </p>
          <button onClick={() => setOpen((o) => !o)} className={smallBtn}>
            <HugeiconsIcon icon={PlusSignIcon} size={10} /> Habit
          </button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {presets.map((p) => (
                  <button key={p} onClick={() => add(p)} className={menuItem}>{p}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="mb-2 h-1 overflow-hidden rounded-full bg-muted">
          <motion.div animate={{ width: `${habits.length ? (doneCount / habits.length) * 100 : 0}%` }} transition={{ duration: 0.3, ease: EASE_OUT }} className="h-full bg-primary" />
        </div>
        <div className="space-y-1">
          {habits.map((h) => (
            <button key={h.n} onClick={() => toggle(h.n)} className="flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[12px] transition-colors hover:bg-muted">
              <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${h.done ? "bg-emerald-500 text-white" : "border border-border"}`}>
                {h.done && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={9} />}
              </span>
              <span className={`flex-1 truncate ${h.done ? "text-muted-foreground line-through" : "text-foreground"}`}>{h.n}</span>
            </button>
          ))}
        </div>
        <p className="pt-1 text-right text-[9.5px] tabular-nums text-muted-foreground">{doneCount}/{habits.length} done</p>
      </div>
    </Stage>
  );
}

/* 4. Board column: add a card, sort A-Z, clear done cards. */
export function BoardColumnMenu() {
  const [cards, setCards] = useState([{ n: "Fix login bug", done: false }, { n: "Dark mode polish", done: true }, { n: "API retries", done: false }]);
  const [open, setOpen] = useState(false);
  const add = () => { setCards((c) => [...c, { n: `New card ${c.length + 1}`, done: false }]); setOpen(false); };
  const sort = () => { setCards((c) => [...c].sort((a, b) => a.n.localeCompare(b.n))); setOpen(false); };
  const clear = () => { setCards((c) => c.filter((x) => !x.done)); setOpen(false); };
  return (
    <Stage hint="The column menu really adds, sorts and clears cards.">
      <div className={card}>
        <div className="relative mb-2 flex items-center justify-between">
          <p className="text-[12px] font-semibold text-foreground">Sprint 14 <span className="ml-1 text-[10px] font-normal tabular-nums text-muted-foreground">{cards.length} cards</span></p>
          <button aria-label="Column menu" onClick={() => setOpen((o) => !o)} className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted">
            <HugeiconsIcon icon={MoreVerticalIcon} size={13} />
          </button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                <button onClick={add} className={menuItem}><HugeiconsIcon icon={PlusSignIcon} size={11} /> Add card</button>
                <button onClick={sort} className={menuItem}><HugeiconsIcon icon={SortingAZ01Icon} size={11} /> Sort A-Z</button>
                <button onClick={clear} className={`${menuItem} text-red-600`}><HugeiconsIcon icon={Delete02Icon} size={11} /> Clear done</button>
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="space-y-1">
          {cards.map((c) => (
            <div key={c.n} className={`flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-[11.5px] ${c.done ? "border-border text-muted-foreground line-through" : "border-border text-foreground"}`}>
              {c.done && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={11} className="text-emerald-600" />}
              <span className="flex-1 truncate">{c.n}</span>
            </div>
          ))}
          {cards.length === 0 && <p className="py-3 text-center text-[11px] text-muted-foreground">Column empty</p>}
        </div>
      </div>
    </Stage>
  );
}

/* 5. Wifi networks: connect and disconnect with a live status badge. */
export function WifiNetworkMenu() {
  const nets = [
    { n: "HomeWifi", s: 4, lock: true },
    { n: "Office_5G", s: 3, lock: true },
    { n: "Cafe Guest", s: 2, lock: false },
  ];
  const [conn, setConn] = useState<string | null>(null);
  return (
    <Stage hint="Join a network: the header badge follows your connection.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Wifi01Icon} size={13} className="text-muted-foreground" /> Wi-Fi
          </p>
          <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${conn ? "bg-emerald-500/10 text-emerald-600" : "bg-muted text-muted-foreground"}`}>{conn ? `On: ${conn}` : "Not connected"}</span>
        </div>
        <div className="space-y-1">
          {nets.map((x) => (
            <div key={x.n} className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${conn === x.n ? "border-primary" : "border-border"}`}>
              <HugeiconsIcon icon={SignalIcon} size={12} className={x.s > 2 ? "text-emerald-600" : "text-amber-600"} />
              <span className="flex-1 truncate text-[11.5px] text-foreground">{x.n}</span>
              {x.lock && <HugeiconsIcon icon={LockIcon} size={10} className="text-muted-foreground" />}
              <button onClick={() => setConn(conn === x.n ? null : x.n)} className={`${smallBtn} ${conn === x.n ? "border-primary text-primary" : ""}`}>{conn === x.n ? "Forget" : "Join"}</button>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 6. Package tracking: pick a shipment, mark it delivered. */
export function PackageTrackMenu() {
  const [pkgs, setPkgs] = useState([
    { n: "IK-4821", what: "Headphones", st: "Out for delivery" },
    { n: "IK-4790", what: "Desk lamp", st: "In transit" },
    { n: "IK-4712", what: "Notebook set", st: "Delivered" },
  ]);
  const [sel, setSel] = useState(0);
  const delivered = pkgs.filter((p) => p.st === "Delivered").length;
  const mark = () => setPkgs((ps) => ps.map((p, i) => (i === sel ? { ...p, st: "Delivered" } : p)));
  return (
    <Stage hint="Switch shipments and mark one delivered: the counter moves.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={PackageIcon} size={13} className="text-muted-foreground" /> Shipments
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{delivered}/{pkgs.length} delivered</span>
        </div>
        <div className="space-y-1">
          {pkgs.map((p, i) => (
            <button key={p.n} onClick={() => setSel(i)} className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors ${sel === i ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11.5px] font-medium text-foreground">{p.what}</span>
                <span className="block text-[9.5px] text-muted-foreground">{p.n}</span>
              </span>
              <span className={`rounded px-1 py-0.5 text-[9px] font-bold ${p.st === "Delivered" ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"}`}>{p.st}</span>
            </button>
          ))}
        </div>
        {pkgs[sel].st !== "Delivered" && (
          <button onClick={mark} className={`${smallBtn} mt-2 w-full justify-center`}>Mark {pkgs[sel].n} delivered</button>
        )}
      </div>
    </Stage>
  );
}

/* 7. Expense categories: assign one, the totals row updates. */
export function ExpenseCategoryMenu() {
  const cats = ["Food", "Travel", "Bills"];
  const [rows, setRows] = useState([
    { n: "Lunch bowl", amt: 240, cat: "Food" },
    { n: "Cab to airport", amt: 620, cat: "Travel" },
    { n: "Coffee beans", amt: 450, cat: "Food" },
  ]);
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const setCat = (n: string, c: string) => { setRows((rs) => rs.map((r) => (r.n === n ? { ...r, cat: c } : r))); setMenuFor(null); };
  const total = (c: string) => rows.filter((r) => r.cat === c).reduce((s, r) => s + r.amt, 0);
  return (
    <Stage hint="Recategorize an expense: totals at the bottom add up live.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Tag01Icon} size={13} className="text-muted-foreground" /> Expenses
        </p>
        <div className="space-y-1">
          {rows.map((r) => (
            <div key={r.n} className="relative flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
              <span className="flex-1 truncate text-[11.5px] text-foreground">{r.n}</span>
              <span className="text-[10px] tabular-nums text-muted-foreground">₹{r.amt}</span>
              <button onClick={() => setMenuFor(menuFor === r.n ? null : r.n)} className={smallBtn}>{r.cat}</button>
              <AnimatePresence>
                {menuFor === r.n && (
                  <PopMenu onClose={() => setMenuFor(null)}>
                    {cats.map((c) => (
                      <button key={c} onClick={() => setCat(r.n, c)} className={menuItem}>
                        {c} {r.cat === c && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={10} className="ml-auto text-emerald-600" />}
                      </button>
                    ))}
                  </PopMenu>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between rounded-lg bg-muted/50 px-2 py-1 text-[10px] font-semibold text-foreground">
          <span>Food ₹{total("Food")}</span><span>Travel ₹{total("Travel")}</span><span>Bills ₹{total("Bills")}</span>
        </div>
      </div>
    </Stage>
  );
}

/* 8. Subscriptions: pause or cancel, the monthly total recalculates. */
export function SubscriptionMenu() {
  const [subs, setSubs] = useState([
    { n: "Streamify", amt: 649, st: "active" },
    { n: "Cloudbox 200GB", amt: 130, st: "active" },
    { n: "News Daily", amt: 99, st: "paused" },
  ]);
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const act = (n: string, st: string) => { setSubs((ss) => (st === "canceled" ? ss.filter((x) => x.n !== n) : ss.map((x) => (x.n === n ? { ...x, st } : x)))); setMenuFor(null); };
  const total = subs.filter((s) => s.st === "active").reduce((t, s) => t + s.amt, 0);
  return (
    <Stage hint="Pause or cancel from the row menu: the monthly total follows.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={CreditCardIcon} size={13} className="text-muted-foreground" /> Subscriptions
          </p>
          <span className="text-[10px] font-bold tabular-nums text-primary">₹{total}/mo</span>
        </div>
        <div className="space-y-1">
          {subs.map((s) => (
            <div key={s.n} className="relative flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
              <span className="min-w-0 flex-1">
                <span className={`block truncate text-[11.5px] ${s.st === "active" ? "text-foreground" : "text-muted-foreground"}`}>{s.n}</span>
                <span className="block text-[9.5px] text-muted-foreground">₹{s.amt}/mo{s.st === "paused" ? " - Paused" : ""}</span>
              </span>
              <button aria-label={`Menu for ${s.n}`} onClick={() => setMenuFor(menuFor === s.n ? null : s.n)} className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted">
                <HugeiconsIcon icon={MoreVerticalIcon} size={12} />
              </button>
              <AnimatePresence>
                {menuFor === s.n && (
                  <PopMenu onClose={() => setMenuFor(null)}>
                    {s.st === "active" ? (
                      <button onClick={() => act(s.n, "paused")} className={menuItem}>Pause</button>
                    ) : (
                      <button onClick={() => act(s.n, "active")} className={menuItem}>Resume</button>
                    )}
                    <button onClick={() => act(s.n, "canceled")} className={`${menuItem} text-red-600`}>Cancel</button>
                  </PopMenu>
                )}
              </AnimatePresence>
            </div>
          ))}
          {subs.length === 0 && <p className="py-3 text-center text-[11px] text-muted-foreground">No subscriptions</p>}
        </div>
      </div>
    </Stage>
  );
}
