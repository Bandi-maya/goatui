"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArchiveIcon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Comment01Icon,
  CreditCardIcon,
  FavouriteIcon,
  File01Icon,
  HistoryIcon,
  MusicNote01Icon,
  NextIcon,
  NoteIcon,
  PauseIcon,
  PinIcon,
  PlayIcon,
  PlayListIcon,
  PlusSignIcon,
  PreviousIcon,
  RefreshIcon,
  ServerIcon,
  ShoppingCart01Icon,
  UserGroupIcon,
  Wallet01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 23 - Tabs. Kowalski: layoutId indicators, ease-out, press        */
/* states. Every control works: real state moves between tabs.            */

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
        <button
          key={t}
          onClick={() => setSel(i)}
          className={`relative flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${sel === i ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
        >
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

const card = "w-full max-w-[260px] rounded-xl border border-border bg-card p-3";
const smallBtn = "flex items-center gap-1 rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium transition-all hover:bg-muted active:scale-95";

/* 1. Music player: queue/lyrics/info + working transport. */
export function MusicPlayerTabs() {
  const tracks = [
    ["Midnight Circuit", "Neon Rivers", "3:24"],
    ["Paper Skies", "Alone Together", "2:58"],
    ["Slow Bloom", "Field Notes", "4:11"],
  ] as const;
  const lyrics = [
    "Streetlight halo on the wet asphalt,", "we drive until the city forgets our names.",
    "Every mile marker a metronome,", "counting us back home.",
  ];
  const [tab, setTab] = useState(0);
  const [cur, setCur] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [prog, setProg] = useState(30);
  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setProg((p) => (p >= 100 ? 0 : p + 1)), 300);
    return () => window.clearInterval(t);
  }, [playing]);
  return (
    <Stage hint="Play really advances the bar; Previous/Next change tracks; the queue tab highlights the current song.">
      <div className={card}>
        <TabBar uid="mus" tabs={["Queue", "Lyrics", "Info"]} sel={tab} setSel={setTab} />
        <div className="mt-2.5 flex h-[104px] flex-col justify-center">
          {tab === 0 && tracks.map((t, i) => (
            <button key={t[0]} onClick={() => { setCur(i); setProg(0); }} className={`flex items-center gap-2 rounded-md px-2 py-1 text-left text-[11.5px] transition-colors ${i === cur ? "bg-primary/10 font-semibold" : "hover:bg-muted"}`}>
              <HugeiconsIcon icon={MusicNote01Icon} size={12} className={i === cur ? "text-primary" : "text-muted-foreground"} />
              <span className="flex-1">{t[0]}</span>
              <span className="text-[10px] text-muted-foreground">{t[2]}</span>
            </button>
          ))}
          {tab === 1 && <div className="space-y-1 px-2">{lyrics.map((l) => <p key={l} className="text-[11px] italic text-muted-foreground">{l}</p>)}</div>}
          {tab === 2 && (
            <div className="space-y-1 px-2 text-[11px]">
              <p className="font-semibold">{tracks[cur][0]}</p>
              <p className="text-muted-foreground">from the album {tracks[cur][1]}</p>
              <p className="text-muted-foreground">Length {tracks[cur][2]} - 320 kbps</p>
            </div>
          )}
        </div>
        <div className="mt-1 border-t border-border pt-2">
          <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary transition-[width] duration-300" style={{ width: `${prog}%` }} />
          </div>
          <div className="mt-2 flex items-center justify-center gap-3">
            <button aria-label="Previous track" onClick={() => { setCur((c) => (c + tracks.length - 1) % tracks.length); setProg(0); }} className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted active:scale-90">
              <HugeiconsIcon icon={PreviousIcon} size={13} />
            </button>
            <button aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)} className="rounded-full bg-primary p-2 text-primary-foreground transition-transform hover:scale-105 active:scale-90">
              <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={14} />
            </button>
            <button aria-label="Next track" onClick={() => { setCur((c) => (c + 1) % tracks.length); setProg(0); }} className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted active:scale-90">
              <HugeiconsIcon icon={NextIcon} size={13} />
            </button>
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* 2. Document outline with working comment posting. */
export function DocumentOutlineTabs() {
  const outline = ["1. Introduction", "2. Market context", "3. Proposal", "4. Timeline"];
  const history = ["Asha edited 2. Market context", "You added the timeline", "Dev commented on the proposal"];
  const [tab, setTab] = useState(0);
  const [comments, setComments] = useState(["Looks good, one question on scope."]);
  const [draft, setDraft] = useState("");
  const post = () => { if (!draft.trim()) return; setComments((c) => [...c, draft.trim()]); setDraft(""); };
  return (
    <Stage hint="The Comments tab posts for real; outline and history round out the document side panel.">
      <div className={card}>
        <TabBar uid="doc" tabs={["Outline", "Comments", "History"]} sel={tab} setSel={setTab} counts={[null, comments.length, null]} />
        <div className="mt-2.5 flex h-[150px] flex-col">
          {tab === 0 && outline.map((o) => (
            <button key={o} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11.5px] transition-colors hover:bg-muted">
              <HugeiconsIcon icon={File01Icon} size={12} className="text-muted-foreground" /> {o}
            </button>
          ))}
          {tab === 1 && (
            <>
              <div className="flex-1 space-y-1 overflow-y-auto">
                {comments.map((c, i) => (
                  <p key={i} className="rounded-lg bg-muted/60 px-2 py-1.5 text-[11px]">{c}</p>
                ))}
              </div>
              <div className="mt-1.5 flex gap-1.5">
                <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && post()} placeholder="Write a comment" className="w-full rounded-md border border-border bg-transparent px-2 py-1 text-[11px] outline-none placeholder:text-muted-foreground" />
                <button onClick={post} className="rounded-md bg-primary px-2 py-1 text-[10.5px] font-semibold text-primary-foreground transition-all enabled:active:scale-95 disabled:opacity-40" disabled={!draft.trim()}>Post</button>
              </div>
            </>
          )}
          {tab === 2 && history.map((h) => (
            <p key={h} className="flex items-center gap-2 px-2 py-1.5 text-[11px] text-muted-foreground">
              <HugeiconsIcon icon={HistoryIcon} size={12} /> {h}
            </p>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 3. Server status with a working refresh. */
export function ServerStatusTabs() {
  const envs = ["Production", "Staging", "Dev"] as const;
  const base: Record<string, [string, string][]> = {
    Production: [["api-gateway", "42ms"], ["auth", "31ms"], ["billing", "58ms"]],
    Staging: [["api-gateway", "67ms"], ["auth", "49ms"]],
    Dev: [["sandbox", "12ms"], ["seed-runner", "19ms"]],
  };
  const [tab, setTab] = useState(0);
  const [lat, setLat] = useState(base);
  const [stamp, setStamp] = useState("just now");
  const refresh = () => {
    const next: typeof base = { Production: [], Staging: [], Dev: [] };
    (Object.keys(base) as (keyof typeof base)[]).forEach((k) => {
      next[k] = base[k].map(([n, ms]) => [n, `${Math.max(8, parseInt(ms) + Math.round(Math.random() * 24 - 12))}ms`]);
    });
    setLat(next);
    setStamp(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
  };
  return (
    <Stage hint="Refresh recomputes every latency for real; the stamp shows when.">
      <div className={card}>
        <div className="flex items-center justify-between">
          <TabBar uid="srv" tabs={[...envs]} sel={tab} setSel={setTab} />
          <button aria-label="Refresh status" onClick={refresh} className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted active:scale-90">
            <HugeiconsIcon icon={RefreshIcon} size={13} />
          </button>
        </div>
        <div className="mt-2.5 h-[140px]">
          {lat[envs[tab]].map(([name, ms]) => (
            <div key={name} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[11.5px]">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              <HugeiconsIcon icon={ServerIcon} size={12} className="text-muted-foreground" />
              <span className="flex-1 font-medium">{name}</span>
              <span className="tabular-nums text-muted-foreground">{ms}</span>
            </div>
          ))}
        </div>
        <p className="border-t border-border px-2 pt-1.5 text-[10px] text-muted-foreground">Checked {stamp}</p>
      </div>
    </Stage>
  );
}

/* 4. Cart with save-for-later moving items between tabs. */
export function ShoppingCartTabs() {
  const [cart, setCart] = useState(["Canvas tote", "Desk lamp", "Notebook set"]);
  const [saved, setSaved] = useState(["Ceramic mug"]);
  const [tab, setTab] = useState(0);
  const move = (name: string, toSaved: boolean) => {
    if (toSaved) { setCart((c) => c.filter((x) => x !== name)); setSaved((s) => [...s, name]); }
    else { setSaved((s) => s.filter((x) => x !== name)); setCart((c) => [...c, name]); }
  };
  const list = tab === 0 ? cart : saved;
  return (
    <Stage hint="Save for later / Move to cart really shifts items; the tab badges keep count.">
      <div className={card}>
        <TabBar uid="cart" tabs={["Cart", "Saved"]} sel={tab} setSel={setTab} counts={[cart.length, saved.length]} />
        <div className="mt-2.5 h-[150px] space-y-1 overflow-y-auto">
          {list.length === 0 && <p className="px-2 py-4 text-center text-[11px] text-muted-foreground">Nothing here yet</p>}
          {list.map((n) => (
            <div key={n} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
              <HugeiconsIcon icon={ShoppingCart01Icon} size={12} className="text-muted-foreground" />
              <span className="flex-1 text-[11.5px] font-medium">{n}</span>
              <button onClick={() => move(n, tab === 0)} className={smallBtn}>
                {tab === 0 ? "Save for later" : "Move to cart"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 5. Wallet with a working add-funds button. */
export function WalletTabs() {
  const [tab, setTab] = useState(0);
  const [balance, setBalance] = useState(240);
  const [activity, setActivity] = useState(["- $18 at Metro Coffee", "- $42 at City Market"]);
  const add = () => {
    setBalance((b) => b + 50);
    setActivity((a) => ["+ $50 top up", ...a]);
  };
  return (
    <Stage hint="Add funds increments the balance and prepends a real activity row.">
      <div className={card}>
        <TabBar uid="wal" tabs={["Overview", "Cards", "Activity"]} sel={tab} setSel={setTab} />
        <div className="mt-2.5 h-[150px]">
          {tab === 0 && (
            <div className="flex h-full flex-col items-center justify-center gap-2">
              <HugeiconsIcon icon={Wallet01Icon} size={18} className="text-primary" />
              <p className="text-[20px] font-bold tabular-nums">${balance}</p>
              <button onClick={add} className={smallBtn}><HugeiconsIcon icon={PlusSignIcon} size={11} /> Add $50</button>
            </div>
          )}
          {tab === 1 && ["Visa ·· 4242", "RuPay ·· 6001"].map((c) => (
            <p key={c} className="flex items-center gap-2 px-2 py-1.5 text-[11.5px]">
              <HugeiconsIcon icon={CreditCardIcon} size={12} className="text-muted-foreground" /> {c}
            </p>
          ))}
          {tab === 2 && activity.map((a, i) => (
            <p key={i} className={`px-2 py-1 text-[11px] ${a.startsWith("+") ? "font-medium text-green-600" : "text-muted-foreground"}`}>{a}</p>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 6. Notes that really move between pin and archive. */
export function NotesTabs() {
  const [notes, setNotes] = useState([
    { t: "Ship batch 23", s: "all" }, { t: "Review tester diffs", s: "all" }, { t: "Water the fern", s: "all" },
  ]);
  const [tab, setTab] = useState(0);
  const set = (note: string, s: string) => setNotes((ns) => ns.map((n) => (n.t === note ? { ...n, s } : n)));
  const list = notes.filter((n) => (tab === 0 ? n.s === "all" : tab === 1 ? n.s === "pin" : n.s === "arc"));
  return (
    <Stage hint="Pin and archive buttons actually move notes between tabs; counts follow.">
      <div className={card}>
        <TabBar uid="note" tabs={["All", "Pinned", "Archived"]} sel={tab} setSel={setTab} counts={[notes.filter((n) => n.s === "all").length, notes.filter((n) => n.s === "pin").length, notes.filter((n) => n.s === "arc").length]} />
        <div className="mt-2.5 h-[150px] space-y-1 overflow-y-auto">
          {list.length === 0 && <p className="px-2 py-4 text-center text-[11px] text-muted-foreground">No notes here</p>}
          {list.map((n) => (
            <div key={n.t} className="flex items-center gap-1.5 rounded-lg border border-border px-2 py-1.5">
              <HugeiconsIcon icon={NoteIcon} size={12} className="text-muted-foreground" />
              <span className="flex-1 text-[11.5px]">{n.t}</span>
              {n.s !== "pin" && (
                <button aria-label={`Pin ${n.t}`} onClick={() => set(n.t, "pin")} className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted active:scale-90">
                  <HugeiconsIcon icon={PinIcon} size={11} />
                </button>
              )}
              {n.s !== "arc" ? (
                <button aria-label={`Archive ${n.t}`} onClick={() => set(n.t, "arc")} className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted active:scale-90">
                  <HugeiconsIcon icon={ArchiveIcon} size={11} />
                </button>
              ) : (
                <button aria-label={`Restore ${n.t}`} onClick={() => set(n.t, "all")} className={smallBtn}>Restore</button>
              )}
              {n.s === "pin" && (
                <button aria-label={`Unpin ${n.t}`} onClick={() => set(n.t, "all")} className={smallBtn}>Unpin</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 7. Gallery where hearts fill the Favorites tab. */
export function PhotoGalleryTabs() {
  const tones = ["bg-teal-200", "bg-amber-200", "bg-sky-200", "bg-emerald-200", "bg-rose-200", "bg-slate-300"];
  const [favs, setFavs] = useState<number[]>([2]);
  const [tab, setTab] = useState(0);
  const toggle = (i: number) => setFavs((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]));
  const shown = tab === 0 ? tones.map((_, i) => i) : favs;
  return (
    <Stage hint="Hearts toggle live; Favorites only shows hearted tiles and its badge counts them.">
      <div className={card}>
        <TabBar uid="gal" tabs={["Photos", "Favorites"]} sel={tab} setSel={setTab} counts={[null, favs.length]} />
        <div className="mt-2.5 grid h-[150px] grid-cols-3 content-start gap-1.5 overflow-y-auto">
          {shown.length === 0 && <p className="col-span-3 px-2 py-4 text-center text-[11px] text-muted-foreground">Heart something first</p>}
          {shown.map((i) => (
            <button key={i} onClick={() => toggle(i)} aria-label={`Toggle favorite ${i + 1}`} className={`relative h-14 rounded-lg ${tones[i]} transition-transform hover:scale-[1.03] active:scale-95`}>
              <span className="absolute right-1 top-1">
                <HugeiconsIcon icon={FavouriteIcon} size={11} className={favs.includes(i) ? "fill-red-500 text-red-500" : "text-black/30"} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 8. RSVP lists where answers move guests. */
export function EventRsvpTabs() {
  const [guests, setGuests] = useState([
    { n: "Asha", s: "invited" }, { n: "Dev", s: "invited" }, { n: "Meera", s: "going" }, { n: "Ravi", s: "maybe" },
  ]);
  const [tab, setTab] = useState(0);
  const answer = (n: string, s: string) => setGuests((gs) => gs.map((g) => (g.n === n ? { ...g, s } : g)));
  const keys = ["invited", "going", "maybe"];
  const list = guests.filter((g) => g.s === keys[tab]);
  return (
    <Stage hint="Going / Maybe buttons move guests between lists; badges recount instantly.">
      <div className={card}>
        <TabBar uid="rsvp" tabs={["Invited", "Going", "Maybe"]} sel={tab} setSel={setTab} counts={[guests.filter((g) => g.s === "invited").length, guests.filter((g) => g.s === "going").length, guests.filter((g) => g.s === "maybe").length]} />
        <div className="mt-2.5 h-[150px] space-y-1 overflow-y-auto">
          {list.length === 0 && <p className="px-2 py-4 text-center text-[11px] text-muted-foreground">Nobody here yet</p>}
          {list.map((g) => (
            <div key={g.n} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[9px] font-bold text-primary">{g.n[0]}</span>
              <span className="flex-1 text-[11.5px] font-medium">{g.n}</span>
              {g.s !== "going" && <button onClick={() => answer(g.n, "going")} className={smallBtn}><HugeiconsIcon icon={CheckmarkCircle02Icon} size={10} /> Going</button>}
              {g.s !== "maybe" && <button onClick={() => answer(g.n, "maybe")} className={smallBtn}>Maybe</button>}
              {g.s !== "invited" && <button onClick={() => answer(g.n, "invited")} className={smallBtn}>Reset</button>}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}
