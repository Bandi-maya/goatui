"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book01Icon,
  Calendar01Icon,
  CheckmarkCircle02Icon,
  ChefHatIcon,
  Clock01Icon,
  Delete02Icon,
  Download01Icon,
  DropletIcon,
  GameController01Icon,
  Leaf01Icon,
  PackageIcon,
  PauseIcon,
  PlayIcon,
  PodcastIcon,
  RefreshIcon,
  StarIcon,
  TruckIcon,
} from "@hugeicons/core-free-icons";

/* Batch 27 - Tabs. Kowalski: layoutId indicator, ease-out, press states.*/
/* Real state moves between tabs; every control works.                    */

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

function TabBar({ uid, tabs, sel, setSel, counts }: { uid: string; tabs: string[]; sel: number; setSel: (i: number) => void; counts?: (number | null)[] }) {
  return (
    <div className="flex gap-0.5 rounded-lg border border-border bg-muted/50 p-0.5">
      {tabs.map((t, i) => (
        <button key={t} onClick={() => setSel(i)} className={`relative flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${sel === i ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
          {sel === i && <motion.span layoutId={`${uid}-pill`} transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }} className="absolute inset-0 rounded-md bg-background shadow-sm" />}
          <span className="relative">{t}</span>
          {counts && counts[i] !== null && counts[i] !== undefined && (
            <span className={`relative rounded-full px-1 text-[9px] font-semibold ${sel === i ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>{counts[i]}</span>
          )}
        </button>
      ))}
    </div>
  );
}

const card = "w-full max-w-[270px] rounded-xl border border-border bg-card p-3";
const smallBtn = "flex items-center gap-1 rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium transition-all hover:bg-muted active:scale-95";

/* 1. Subscriptions that pause and resume for real. */
export function SubscriptionTabs() {
  const [subs, setSubs] = useState([
    { n: "Music stream", p: "$9/mo", s: "active" }, { n: "Cloud storage", p: "$3/mo", s: "active" }, { n: "News daily", p: "$5/mo", s: "paused" },
  ]);
  const [tab, setTab] = useState(0);
  const flip = (n: string) => setSubs((ss) => ss.map((x) => (x.n === n ? { ...x, s: x.s === "active" ? "paused" : "active" } : x)));
  const list = subs.filter((x) => (tab === 0 ? x.s === "active" : x.s === "paused"));
  return (
    <Stage hint="Pause and resume move subscriptions between tabs; monthly total only counts active.">
      <div className={card}>
        <div className="flex items-center justify-between">
          <TabBar uid="sub" tabs={["Active", "Paused"]} sel={tab} setSel={setTab} counts={[subs.filter((x) => x.s === "active").length, subs.filter((x) => x.s === "paused").length]} />
        </div>
        <p className="px-1 pt-1.5 text-[10px] text-muted-foreground">
          Monthly total: <span className="font-semibold tabular-nums text-foreground">${subs.filter((x) => x.s === "active").reduce((a, x) => a + parseInt(x.p.slice(1)), 0)}</span>
        </p>
        <div className="mt-1.5 h-[120px] space-y-1 overflow-y-auto">
          {list.map((x) => (
            <div key={x.n} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
              <span className="flex-1 text-[11.5px] font-medium">{x.n} <span className="text-[9.5px] font-normal text-muted-foreground">{x.p}</span></span>
              <button onClick={() => flip(x.n)} className={smallBtn}>
                <HugeiconsIcon icon={x.s === "active" ? PauseIcon : PlayIcon} size={10} />
                {x.s === "active" ? "Pause" : "Resume"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 2. Download manager with ticking progress. */
export function DownloadManagerTabs() {
  const [items, setItems] = useState([
    { n: "design-kit.zip", pct: 64, s: "downloading" },
    { n: "release-notes.pdf", pct: 12, s: "downloading" },
    { n: "icons.tar", pct: 100, s: "done" },
  ]);
  const [tab, setTab] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => {
      setItems((ls) => ls.map((x) => (x.s === "downloading" ? { ...x, pct: Math.min(100, x.pct + 3), s: x.pct + 3 >= 100 ? "done" : x.s } : x)));
    }, 700);
    return () => window.clearInterval(t);
  }, []);
  const flip = (n: string) => setItems((ls) => ls.map((x) => (x.n === n ? { ...x, s: x.s === "paused" ? "downloading" : "paused" } : x)));
  const remove = (n: string) => setItems((ls) => ls.filter((x) => x.n !== n));
  const keys = ["downloading", "done"];
  const list = items.filter((x) => (tab === 0 ? x.s !== "done" : x.s === "done"));
  return (
    <Stage hint="Bars really tick; pause freezes a file, cancel removes it, finished files land in Done.">
      <div className={card}>
        <TabBar uid="dl" tabs={["Active", "Done"]} sel={tab} setSel={setTab} counts={[items.filter((x) => x.s !== "done").length, items.filter((x) => x.s === "done").length]} />
        <div className="mt-2 h-[130px] space-y-1.5 overflow-y-auto">
          {list.length === 0 && <p className="px-2 py-4 text-center text-[11px] text-muted-foreground">Nothing here</p>}
          {list.map((x) => (
            <div key={x.n} className="rounded-lg border border-border px-2 py-1.5">
              <div className="flex items-center gap-1.5">
                <HugeiconsIcon icon={Download01Icon} size={11} className="text-muted-foreground" />
                <span className="flex-1 truncate text-[11px] font-medium">{x.n}</span>
                {x.s !== "done" ? (
                  <>
                    <button aria-label={`Pause ${x.n}`} onClick={() => flip(x.n)} className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted active:scale-90">
                      <HugeiconsIcon icon={x.s === "paused" ? PlayIcon : PauseIcon} size={10} />
                    </button>
                    <button aria-label={`Cancel ${x.n}`} onClick={() => remove(x.n)} className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted active:scale-90">
                      <HugeiconsIcon icon={Delete02Icon} size={10} />
                    </button>
                  </>
                ) : (
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="text-green-600" />
                )}
              </div>
              <div className="mt-1 h-1 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${x.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 3. Game library: install moves games with progress. */
export function GameLibraryTabs() {
  const [games, setGames] = useState([
    { n: "Starfall Drift", s: "installed" }, { n: "Orchard Town", s: "installed" }, { n: "Hex Arena", s: "store" }, { n: "Paper Knights", s: "store" },
  ]);
  const [tab, setTab] = useState(0);
  const move = (n: string, s: string) => setGames((gs) => gs.map((g) => (g.n === n ? { ...g, s } : g)));
  const list = games.filter((g) => (tab === 0 ? g.s === "installed" : g.s === "store"));
  return (
    <Stage hint="Install and uninstall really move games between the library and the store.">
      <div className={card}>
        <TabBar uid="game" tabs={["Library", "Store"]} sel={tab} setSel={setTab} counts={[games.filter((g) => g.s === "installed").length, games.filter((g) => g.s === "store").length]} />
        <div className="mt-2 h-[130px] space-y-1 overflow-y-auto">
          {list.map((g) => (
            <div key={g.n} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10">
                <HugeiconsIcon icon={GameController01Icon} size={12} className="text-primary" />
              </span>
              <span className="flex-1 text-[11.5px] font-medium">{g.n}</span>
              {g.s === "store" ? (
                <button onClick={() => move(g.n, "installed")} className={smallBtn}><HugeiconsIcon icon={Download01Icon} size={10} /> Install</button>
              ) : (
                <button onClick={() => move(g.n, "store")} className={smallBtn}>Uninstall</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 4. Podcast shelf with working downloads. */
export function PodcastShelfTabs() {
  const [eps, setEps] = useState([
    { t: "Ep 41: Motion myths", s: "new" }, { t: "Ep 40: Type scale", s: "new" }, { t: "Ep 39: Tokens", s: "saved" },
  ]);
  const [tab, setTab] = useState(0);
  const act = (t: string, s: string) => setEps((es) => es.map((e) => (e.t === t ? { ...e, s } : e)));
  const list = eps.filter((e) => (tab === 0 ? e.s === "new" : e.s === "saved"));
  return (
    <Stage hint="Save downloads an episode into the Saved tab; Remove sends it back to New.">
      <div className={card}>
        <TabBar uid="pod" tabs={["New", "Saved"]} sel={tab} setSel={setTab} counts={[eps.filter((e) => e.s === "new").length, eps.filter((e) => e.s === "saved").length]} />
        <div className="mt-2 h-[130px] space-y-1 overflow-y-auto">
          {list.map((e) => (
            <div key={e.t} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
              <HugeiconsIcon icon={PodcastIcon} size={12} className="text-muted-foreground" />
              <span className="flex-1 text-[11.5px]">{e.t}</span>
              {e.s === "new" ? (
                <button onClick={() => act(e.t, "saved")} className={smallBtn}><HugeiconsIcon icon={Download01Icon} size={10} /> Save</button>
              ) : (
                <button onClick={() => act(e.t, "new")} className={smallBtn}>Remove</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 5. Order tracking with an advancing courier step. */
export function OrderTrackingTabs() {
  const steps = ["Ordered", "Packed", "Out for delivery", "Delivered"];
  const [orders, setOrders] = useState([
    { id: "A-1042", step: 1 }, { id: "A-1043", step: 2 }, { id: "A-1040", step: 3 },
  ]);
  const [tab, setTab] = useState(0);
  const advance = (id: string) => setOrders((os) => os.map((o) => (o.id === id ? { ...o, step: Math.min(3, o.step + 1) } : o)));
  const list = orders.filter((o) => (tab === 0 ? o.step < 3 : o.step === 3));
  return (
    <Stage hint="Advance the courier: each tap moves the order one step; delivered orders switch tabs.">
      <div className={card}>
        <TabBar uid="ord" tabs={["Active", "Delivered"]} sel={tab} setSel={setTab} counts={[orders.filter((o) => o.step < 3).length, orders.filter((o) => o.step === 3).length]} />
        <div className="mt-2 h-[135px] space-y-1.5 overflow-y-auto">
          {list.length === 0 && <p className="px-2 py-4 text-center text-[11px] text-muted-foreground">Nothing here</p>}
          {list.map((o) => (
            <div key={o.id} className="rounded-lg border border-border px-2 py-1.5">
              <div className="flex items-center gap-2">
                <HugeiconsIcon icon={o.step === 3 ? CheckmarkCircle02Icon : TruckIcon} size={12} className={o.step === 3 ? "text-green-600" : "text-muted-foreground"} />
                <span className="flex-1 text-[11.5px] font-medium">{o.id}</span>
                <span className="text-[9.5px] text-muted-foreground">{steps[o.step]}</span>
                {o.step < 3 && <button onClick={() => advance(o.id)} className={smallBtn}>Advance</button>}
              </div>
              <div className="mt-1.5 flex gap-1">
                {steps.map((s, i) => (
                  <span key={s} className={`h-1 flex-1 rounded-full ${i <= o.step ? "bg-primary" : "bg-muted"}`} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 6. Meal planner with a mark-cooked action. */
export function MealPlannerTabs() {
  const days = ["Mon", "Tue", "Wed"];
  const [meals, setMeals] = useState<Record<string, { m: string; done: boolean }[]>>({
    Mon: [{ m: "Dal + rice", done: false }, { m: "Curd bowl", done: false }],
    Tue: [{ m: "Paneer wrap", done: false }],
    Wed: [{ m: "Lemon pasta", done: false }],
  });
  const [tab, setTab] = useState(0);
  const cook = (d: string, i: number) => setMeals((ms) => ({ ...ms, [d]: ms[d].map((x, j) => (j === i ? { ...x, done: !x.done } : x)) }));
  return (
    <Stage hint="Per-day tabs; tapping the pan marks the meal cooked and it strikes through.">
      <div className={card}>
        <TabBar uid="meal" tabs={days} sel={tab} setSel={setTab} />
        <div className="mt-2 h-[130px] space-y-1">
          {meals[days[tab]].map((x, i) => (
            <div key={x.m} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
              <span className={`flex-1 text-[11.5px] ${x.done ? "text-muted-foreground line-through" : ""}`}>{x.m}</span>
              <button onClick={() => cook(days[tab], i)} aria-label={`Mark ${x.m}`} className={smallBtn}>
                <HugeiconsIcon icon={ChefHatIcon} size={10} /> {x.done ? "Undo" : "Cooked"}
              </button>
            </div>
          ))}
        </div>
        <p className="border-t border-border pt-1.5 text-[10px] text-muted-foreground">
          {Object.values(meals).flat().filter((x) => x.done).length} of {Object.values(meals).flat().length} meals cooked this week
        </p>
      </div>
    </Stage>
  );
}

/* 7. Plant care: watering moves plants to done. */
export function PlantCareTabs() {
  const [plants, setPlants] = useState([
    { n: "Fern", due: "today", s: "due" }, { n: "Snake plant", due: "today", s: "due" }, { n: "Pothos", due: "Thu", s: "later" },
  ]);
  const [tab, setTab] = useState(0);
  const water = (n: string) => setPlants((ps) => ps.map((p) => (p.n === n ? { ...p, s: "watered" } : p)));
  const keys = ["due", "watered", "later"];
  const list = plants.filter((p) => p.s === keys[tab]);
  return (
    <Stage hint="Water moves a plant to Watered with a live badge recount.">
      <div className={card}>
        <TabBar uid="plant" tabs={["Due", "Watered", "Later"]} sel={tab} setSel={setTab} counts={[plants.filter((p) => p.s === "due").length, plants.filter((p) => p.s === "watered").length, plants.filter((p) => p.s === "later").length]} />
        <div className="mt-2 h-[130px] space-y-1 overflow-y-auto">
          {list.length === 0 && <p className="px-2 py-4 text-center text-[11px] text-muted-foreground">All caught up</p>}
          {list.map((p) => (
            <div key={p.n} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
              <HugeiconsIcon icon={Leaf01Icon} size={12} className="text-green-600" />
              <span className="flex-1 text-[11.5px]">{p.n} <span className="text-[9.5px] text-muted-foreground">{p.due}</span></span>
              {p.s === "due" && <button onClick={() => water(p.n)} className={smallBtn}><HugeiconsIcon icon={DropletIcon} size={10} /> Water</button>}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 8. Reading list with progress and a finish action. */
export function ReadingListTabs() {
  const [books, setBooks] = useState([
    { t: "Design of Everyday Things", pct: 62 }, { t: "Thinking in Systems", pct: 18 }, { t: "The Creative Act", pct: 100 },
  ]);
  const [tab, setTab] = useState(0);
  const bump = (t: string) => setBooks((bs) => bs.map((b) => (b.t === t ? { ...b, pct: Math.min(100, b.pct + 19) } : b)));
  const list = books.filter((b) => (tab === 0 ? b.pct < 100 : b.pct === 100));
  return (
    <Stage hint="Read +19% really advances the bar; at 100% the book moves to Finished.">
      <div className={card}>
        <TabBar uid="read" tabs={["Reading", "Finished"]} sel={tab} setSel={setTab} counts={[books.filter((b) => b.pct < 100).length, books.filter((b) => b.pct === 100).length]} />
        <div className="mt-2 h-[130px] space-y-1.5 overflow-y-auto">
          {list.length === 0 && <p className="px-2 py-4 text-center text-[11px] text-muted-foreground">Nothing here</p>}
          {list.map((b) => (
            <div key={b.t} className="rounded-lg border border-border px-2 py-1.5">
              <div className="flex items-center gap-2">
                <HugeiconsIcon icon={Book01Icon} size={12} className="text-muted-foreground" />
                <span className="flex-1 text-[11px] font-medium">{b.t}</span>
                {b.pct < 100 ? (
                  <button onClick={() => bump(b.t)} className={smallBtn}>Read +19%</button>
                ) : (
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="text-green-600" />
                )}
              </div>
              <div className="mt-1 flex items-center gap-1.5">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-primary transition-[width] duration-300" style={{ width: `${b.pct}%` }} />
                </div>
                <span className="text-[9px] tabular-nums text-muted-foreground">{b.pct}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}
