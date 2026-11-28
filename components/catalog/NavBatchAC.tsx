"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  ChevronRightIcon,
  ComputerIcon,
  File01Icon,
  Folder01Icon,
  HeadphonesIcon,
  HistoryIcon,
  Home01Icon,
  InboxIcon,
  Notification01Icon,
  SmartPhone01Icon,
  StarIcon,
  Tag01Icon,
  Tick01Icon,
  UserGroupIcon,
  ViewIcon,
} from "@hugeicons/core-free-icons";

/* Batch 28 - Navigation. Kowalski: layoutId, ease-out, press states.    */
/* Chevrons only for directional controls. Every control works.           */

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

/* 1. Breadcrumb where every segment carries a live status dot. */
export function BreadcrumbStatusNav() {
  const [segs, setSegs] = useState([
    { n: "Org", s: "ok" }, { n: "Payments", s: "ok" }, { n: "us-east", s: "warn" }, { n: "api-4", s: "ok" },
  ]);
  const cycle = (i: number) => setSegs((ss) => ss.map((x, j) => (j === i ? { ...x, s: x.s === "ok" ? "warn" : x.s === "warn" ? "down" : "ok" } : x)));
  const dot: Record<string, string> = { ok: "bg-green-500", warn: "bg-amber-500", down: "bg-red-500" };
  return (
    <Stage hint="Tap any segment to cycle its health dot: green, amber, red.">
      <div className={card}>
        <nav className="flex flex-wrap items-center gap-1 text-[12px]">
          {segs.map((x, i) => (
            <React.Fragment key={x.n}>
              {i > 0 && <HugeiconsIcon icon={ChevronRightIcon} size={11} className="text-muted-foreground" />}
              <button onClick={() => cycle(i)} className={`flex items-center gap-1 rounded-md px-1.5 py-0.5 transition-colors hover:bg-muted active:scale-95 ${i === segs.length - 1 ? "font-semibold" : "text-muted-foreground"}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${dot[x.s]}`} />
                {x.n}
              </button>
            </React.Fragment>
          ))}
        </nav>
        <p className="mt-2.5 rounded-lg border border-dashed border-border bg-background p-2 text-[10.5px] text-muted-foreground">
          Health rollup: {segs.every((x) => x.s === "ok") ? "all systems normal" : segs.some((x) => x.s === "down") ? "one segment is down" : "one segment degraded"}
        </p>
      </div>
    </Stage>
  );
}

/* 2. Sidebar favorites: starring moves items between sections. */
export function SidebarFavoritesNav() {
  const [items, setItems] = useState([
    { n: "Overview", fav: true }, { n: "Reports", fav: true }, { n: "Campaigns", fav: false }, { n: "Audience", fav: false }, { n: "Billing", fav: false },
  ]);
  const [sel, setSel] = useState("Overview");
  const star = (n: string) => setItems((ls) => ls.map((x) => (x.n === n ? { ...x, fav: !x.fav } : x)));
  const Row = ({ x }: { x: { n: string; fav: boolean } }) => (
    <div className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[11.5px] transition-colors ${sel === x.n ? "bg-primary/10 font-semibold" : "hover:bg-muted"}`}>
      <button onClick={() => setSel(x.n)} className="flex flex-1 items-center gap-2 text-left">
        <HugeiconsIcon icon={File01Icon} size={12} className={sel === x.n ? "text-primary" : "text-muted-foreground"} />
        {x.n}
      </button>
      <button aria-label={`Star ${x.n}`} onClick={() => star(x.n)} className="rounded p-0.5 transition-colors hover:bg-background active:scale-90">
        <HugeiconsIcon icon={StarIcon} size={11} className={x.fav ? "fill-amber-400 text-amber-400" : "text-muted-foreground"} />
      </button>
    </div>
  );
  const favs = items.filter((x) => x.fav);
  const rest = items.filter((x) => !x.fav);
  return (
    <Stage hint="Star or unstar: items hop between Favorites and Pages with layout motion.">
      <div className={`${card} flex h-[190px] flex-col gap-0.5 overflow-y-auto`}>
        {favs.length > 0 && (
          <>
            <p className="px-2 pb-0.5 pt-1 text-[9.5px] font-semibold uppercase tracking-wider text-muted-foreground">Favorites</p>
            {favs.map((x) => <Row key={x.n} x={x} />)}
          </>
        )}
        <p className="px-2 pb-0.5 pt-1.5 text-[9.5px] font-semibold uppercase tracking-wider text-muted-foreground">Pages</p>
        {rest.length === 0 && <p className="px-2 py-1 text-[10px] text-muted-foreground">Everything is starred</p>}
        {rest.map((x) => <Row key={x.n} x={x} />)}
      </div>
    </Stage>
  );
}

/* 3. Active sessions list with real sign-out. */
export function SessionDevicesNav() {
  const [devs, setDevs] = useState([
    { n: "MacBook Pro - Hyderabad", i: ComputerIcon, cur: true },
    { n: "iPhone 16 - Hyderabad", i: SmartPhone01Icon, cur: false },
    { n: "Office TV", i: ComputerIcon, cur: false },
  ]);
  const kill = (n: string) => setDevs((ds) => ds.filter((d) => d.n !== n));
  return (
    <Stage hint="Sign out really removes a device; the current one is pinned and labelled.">
      <div className={card}>
        <p className="flex items-center gap-1.5 px-1 pb-1.5 text-[11.5px] font-semibold">
          <HugeiconsIcon icon={UserGroupIcon} size={12} className="text-muted-foreground" /> Active sessions ({devs.length})
        </p>
        <div className="h-[130px] space-y-1 overflow-y-auto">
          {devs.map((d) => (
            <motion.div key={d.n} layout exit={{ opacity: 0, x: -12 }} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
              <HugeiconsIcon icon={d.i} size={12} className="text-muted-foreground" />
              <span className="flex-1 text-[11px] font-medium">{d.n}</span>
              {d.cur ? (
                <span className="rounded-full bg-green-500/10 px-1.5 py-0.5 text-[9px] font-bold text-green-600">this device</span>
              ) : (
                <button onClick={() => kill(d.n)} className={`${smallBtn} text-red-600`}>Sign out</button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 4. Changelog nav with unread dots that clear on read. */
export function ChangelogUnreadNav() {
  const [rels, setRels] = useState([
    { v: "v2.4", n: "Realtime cursors", unread: true },
    { v: "v2.3", n: "Dark sidebar", unread: true },
    { v: "v2.2", n: "Export API", unread: false },
  ]);
  const [open, setOpen] = useState<string | null>(null);
  const read = (v: string) => { setOpen(v); setRels((rs) => rs.map((r) => (r.v === v ? { ...r, unread: false } : r))); };
  return (
    <Stage hint="Opening a release clears its dot; the header count follows.">
      <div className={card}>
        <p className="flex items-center gap-1.5 px-1 pb-1.5 text-[11.5px] font-semibold">
          <HugeiconsIcon icon={HistoryIcon} size={12} className="text-muted-foreground" />
          Changelog {rels.some((r) => r.unread) && <span className="rounded-full bg-primary px-1.5 text-[9px] font-bold text-primary-foreground">{rels.filter((r) => r.unread).length} new</span>}
        </p>
        <div className="h-[130px] space-y-1 overflow-y-auto">
          {rels.map((r) => (
            <button key={r.v} onClick={() => read(r.v)} className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors ${open === r.v ? "border-primary bg-primary/5" : "border-border hover:bg-muted"}`}>
              <span className="text-[10.5px] font-bold tabular-nums">{r.v}</span>
              <span className="flex-1 text-[11px]">{r.n}</span>
              {r.unread ? <span className="h-1.5 w-1.5 rounded-full bg-primary" /> : <HugeiconsIcon icon={Tick01Icon} size={11} className="text-muted-foreground" />}
            </button>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 5. Support queue with a claim action. */
export function SupportQueueNav() {
  const [tickets, setTickets] = useState([
    { id: "#4821", t: "Cannot export CSV", who: null as string | null },
    { id: "#4822", t: "SSO loop on login", who: null },
    { id: "#4823", t: "Billing question", who: null },
  ]);
  const claim = (id: string) => setTickets((ts) => ts.map((t) => (t.id === id ? { ...t, who: t.who ? null : "You" } : t)));
  return (
    <Stage hint="Claim assigns a ticket to you; the Mine count updates in the header.">
      <div className={card}>
        <p className="flex items-center gap-1.5 px-1 pb-1.5 text-[11.5px] font-semibold">
          <HugeiconsIcon icon={HeadphonesIcon} size={12} className="text-muted-foreground" />
          Queue <span className="text-[10px] font-normal text-muted-foreground">Mine: {tickets.filter((t) => t.who).length}</span>
        </p>
        <div className="h-[130px] space-y-1 overflow-y-auto">
          {tickets.map((t) => (
            <div key={t.id} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
              <span className="text-[10px] font-bold tabular-nums text-muted-foreground">{t.id}</span>
              <span className="flex-1 text-[11px]">{t.t}</span>
              {t.who ? (
                <button onClick={() => claim(t.id)} className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary transition-transform active:scale-95">{t.who} ✕</button>
              ) : (
                <button onClick={() => claim(t.id)} className={smallBtn}>Claim</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 6. Presence bar with a follow-mode toggle. */
export function DocumentPresenceNav() {
  const [viewers, setViewers] = useState([
    { n: "Asha", c: "bg-teal-500" }, { n: "Dev", c: "bg-amber-500" }, { n: "Meera", c: "bg-sky-500" },
  ]);
  const [follow, setFollow] = useState<string | null>(null);
  const leave = (n: string) => { setViewers((vs) => vs.filter((v) => v.n !== n)); if (follow === n) setFollow(null); };
  return (
    <Stage hint="Tap an avatar to follow their cursor; X removes them from the doc.">
      <div className={card}>
        <div className="flex items-center justify-between">
          <div className="flex -space-x-1.5">
            {viewers.map((v) => (
              <button
                key={v.n}
                aria-label={`Follow ${v.n}`}
                onClick={() => setFollow(follow === v.n ? null : v.n)}
                className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-card text-[10px] font-bold text-white transition-transform hover:scale-110 active:scale-95 ${v.c} ${follow === v.n ? "ring-2 ring-primary" : ""}`}
              >
                {v.n[0]}
              </button>
            ))}
          </div>
          <span className="text-[10px] text-muted-foreground">{viewers.length} viewing</span>
        </div>
        <p className="mt-2 rounded-lg border border-dashed border-border bg-background p-2 text-[10.5px] text-muted-foreground">
          {follow ? `Following ${follow}'s cursor - tap again to stop` : "Tap an avatar to follow that person"}
        </p>
        <div className="mt-1.5 space-y-1">
          {viewers.map((v) => (
            <div key={v.n} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1 text-[11px]">
              <span className={`h-2 w-2 rounded-full ${v.c}`} />
              <span className="flex-1">{v.n}</span>
              <button aria-label={`Remove ${v.n}`} onClick={() => leave(v.n)} className="rounded p-0.5 text-muted-foreground transition-colors hover:bg-muted active:scale-90">✕</button>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 7. Approval pipeline that advances on approve/reject. */
export function ApprovalPipelineNav() {
  const steps = ["Design", "Eng", "Legal", "Ship"];
  const [at, setAt] = useState(1);
  const [rejected, setRejected] = useState<number[]>([]);
  const approve = () => setAt((a) => Math.min(steps.length - 1, a + 1));
  const reject = () => { setRejected((r) => [...new Set([...r, at])]); };
  const done = at === steps.length - 1 && !rejected.includes(at);
  return (
    <Stage hint="Approve walks the rail forward; Reject marks the current step and flags it.">
      <div className={card}>
        <div className="flex items-center">
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              {i > 0 && <span className={`h-px w-4 ${i <= at ? "bg-primary" : "bg-border"}`} />}
              <div className="flex flex-col items-center gap-0.5">
                <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold ${rejected.includes(i) ? "bg-red-500 text-white" : i < at || done ? "bg-primary text-primary-foreground" : i === at ? "border-2 border-primary text-primary" : "border border-border text-muted-foreground"}`}>
                  {rejected.includes(i) ? "✕" : i < at || done ? "✓" : i + 1}
                </span>
                <span className="text-[8.5px] text-muted-foreground">{s}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
        <div className="mt-3 flex justify-center gap-1.5">
          <button onClick={reject} disabled={done} className={`${smallBtn} text-red-600 disabled:opacity-40`}>Reject</button>
          <button onClick={approve} disabled={done} className="flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-[10px] font-semibold text-primary-foreground transition-all enabled:active:scale-95 disabled:opacity-40">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={10} /> Approve
          </button>
        </div>
        <p className="pt-2 text-center text-[10px] text-muted-foreground">{done ? "All approvals in - ready to ship" : `Waiting on ${steps[at]}`}</p>
      </div>
    </Stage>
  );
}

/* 8. Topic follow rail with live counts. */
export function TopicFollowNav() {
  const [topics, setTopics] = useState([
    { n: "Motion design", f: 1280, on: true }, { n: "Design tokens", f: 864, on: true }, { n: "Accessibility", f: 2300, on: false }, { n: "Prototyping", f: 540, on: false },
  ]);
  const flip = (n: string) => setTopics((ts) => ts.map((t) => (t.n === n ? { ...t, on: !t.on, f: t.f + (t.on ? -1 : 1) } : t)));
  return (
    <Stage hint="Follow toggles really change each topic's follower count and your feed size.">
      <div className={card}>
        <p className="flex items-center gap-1.5 px-1 pb-1.5 text-[11.5px] font-semibold">
          <HugeiconsIcon icon={Tag01Icon} size={12} className="text-muted-foreground" />
          Topics <span className="text-[10px] font-normal text-muted-foreground">following {topics.filter((t) => t.on).length}</span>
        </p>
        <div className="h-[135px] space-y-1 overflow-y-auto">
          {topics.map((t) => (
            <div key={t.n} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
              <span className="flex-1 text-[11px] font-medium">{t.n} <span className="text-[9px] font-normal tabular-nums text-muted-foreground">{t.f}</span></span>
              <button
                onClick={() => flip(t.n)}
                className={`rounded-full px-2 py-0.5 text-[9.5px] font-semibold transition-all active:scale-95 ${t.on ? "bg-primary/10 text-primary" : "border border-border text-muted-foreground hover:bg-muted"}`}
              >
                {t.on ? "Following" : "Follow"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}
