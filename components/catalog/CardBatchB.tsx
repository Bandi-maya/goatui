"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon, FavouriteIcon, Comment01Icon, Share08Icon, Bookmark01Icon, Copy01Icon, Tick01Icon,
  ArrowLeft01Icon, ArrowRight01Icon, ViewIcon, ViewOffSlashIcon, PlayIcon, PauseIcon, PreviousIcon, NextIcon, StarIcon,
} from "@hugeicons/core-free-icons";
import "./CardBatchB.css";

/* ================================================================
   CardBatchB - 10 daily-use interactive cards for GOAT UI.
   Every colour reads from the site theme variables, so each card
   follows light and dark automatically. Motion is CSS springs.
   ================================================================ */

/* ---------------- shared bits ---------------- */

function useNow(active: boolean, ms = 1000): number {
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(t);
  }, [active, ms]);
  return now;
}

const H = ({ icon, size = 16 }: { icon: any; size?: number }) => <HugeiconsIcon icon={icon} size={size} strokeWidth={1.8} />;
const IconX = () => <H icon={Cancel01Icon} />;
const IconHeart = () => <H icon={FavouriteIcon} size={17} />;
const IconComment = () => <H icon={Comment01Icon} size={17} />;
const IconShare = () => <H icon={Share08Icon} size={17} />;
const IconBookmark = () => <H icon={Bookmark01Icon} />;
const IconCopy = () => <H icon={Copy01Icon} size={13} />;
const IconCheck = () => <H icon={Tick01Icon} size={13} />;
const IconChevron = () => <H icon={ArrowRight01Icon} />;
const Star = ({ filled, size = 14 }: { filled: boolean; size?: number }) => (
  <HugeiconsIcon icon={StarIcon} size={size} strokeWidth={1.8}
    style={filled ? { fill: "currentColor", stroke: "none" } : undefined} />
);

function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label}
      className={"cb2-switch" + (on ? " on" : "")} onClick={() => onChange(!on)}>
      <i />
    </button>
  );
}

/* ============ 01 Notification inbox card ============ */

type Note = { id: number; title: string; body: string; time: string; unread: boolean; kind: "comment" | "like" | "system" };

const NOTES: Note[] = [
  { id: 1, title: "Meera commented", body: "This layout is exactly what I needed.", time: "2m", unread: true, kind: "comment" },
  { id: 2, title: "Arjun liked your post", body: "Component audit, week 47", time: "26m", unread: true, kind: "like" },
  { id: 3, title: "Scheduled backup done", body: "42 items synced to your drive.", time: "1h", unread: false, kind: "system" },
  { id: 4, title: "Kabir mentioned you", body: "@you can you review the new table?", time: "3h", unread: true, kind: "comment" },
];

export function InboxNotificationCard() {
  const [notes, setNotes] = React.useState(NOTES);
  const unread = notes.filter((n) => n.unread).length;
  return (
    <div className="cb2-stage">
      <div className="cb2-card cb2-inbox">
        <header>
          <div>
            <h3>Inbox</h3>
            <p>{unread ? `${unread} unread` : "All caught up"}</p>
          </div>
          <button type="button" className="cb2-ghost" disabled={!unread}
            onClick={() => setNotes((ns) => ns.map((n) => ({ ...n, unread: false })))}>
            Mark all read
          </button>
        </header>
        <ul>
          {notes.map((n) => (
            <li key={n.id} className={n.unread ? "unread" : ""}>
              <span className={"cb2-dot " + n.kind} aria-hidden />
              <div className="cb2-inbox-body">
                <strong>{n.title}</strong>
                <span>{n.body}</span>
              </div>
              <time>{n.time}</time>
              <button type="button" className="cb2-iconbtn" aria-label={"Dismiss " + n.title}
                onClick={() => setNotes((ns) => ns.filter((x) => x.id !== n.id))}>
                <IconX />
              </button>
            </li>
          ))}
          {!notes.length && <li className="cb2-empty">Nothing left. Enjoy the quiet.</li>}
        </ul>
      </div>
    </div>
  );
}

/* ============ 02 Social post card ============ */

export function SocialPostCard() {
  const [liked, setLiked] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [likes, setLikes] = React.useState(128);
  return (
    <div className="cb2-stage">
      <article className="cb2-card cb2-post">
        <header>
          <span className="cb2-avatar" aria-hidden>NM</span>
          <div>
            <strong>Nila Menon</strong>
            <span>@nila · 4h</span>
          </div>
          <button type="button" className={"cb2-iconbtn cb2-save" + (saved ? " on" : "")}
            aria-label={saved ? "Remove bookmark" : "Bookmark"} aria-pressed={saved}
            onClick={() => setSaved((s) => !s)}>
            <IconBookmark />
          </button>
        </header>
        <p className="cb2-post-text">Shipped the new settings screen today. Every toggle now saves instantly, no apply button.</p>
        <div className="cb2-post-media" role="img" aria-label="Interface preview illustration">
          <svg viewBox="0 0 320 150" preserveAspectRatio="none">
            <rect width="320" height="150" className="m-sky" />
            <circle cx="258" cy="34" r="16" className="m-sun" />
            <path d="M0 118 L70 62 L130 108 L196 48 L252 100 L320 60 V150 H0 Z" className="m-hills" />
            <path d="M0 132 L96 88 L180 126 L262 84 L320 116 V150 H0 Z" className="m-front" />
          </svg>
        </div>
        <footer>
          <button type="button" className={"cb2-action" + (liked ? " loved" : "")} aria-pressed={liked}
            onClick={() => { setLiked((l) => !l); setLikes((c) => (liked ? c - 1 : c + 1)); }}>
            <IconHeart /> <span key={likes} className="cb2-pop">{likes}</span>
          </button>
          <button type="button" className="cb2-action"><IconComment /> 34</button>
          <button type="button" className="cb2-action"><IconShare /> Share</button>
        </footer>
      </article>
    </div>
  );
}

/* ============ 03 Music player card ============ */

const TRACKS = [
  { title: "Monsoon Drive", artist: "Kochi Static", len: 214, hue: 217 },
  { title: "Night Market", artist: "Analog Saffron", len: 187, hue: 160 },
  { title: "Window Seat", artist: "Paper Planes", len: 243, hue: 32 },
];

function fmt(s: number) {
  return Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
}

export function MusicPlayerCard() {
  const [ti, setTi] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [pos, setPos] = React.useState(38);
  const track = TRACKS[ti];
  const now = useNow(playing, 500);
  const lastRef = React.useRef(now);
  React.useEffect(() => {
    const dt = (now - lastRef.current) / 1000;
    lastRef.current = now;
    if (playing) setPos((p) => (p + dt >= track.len ? 0 : p + dt));
  }, [now, playing, track.len]);
  const barRef = React.useRef<HTMLDivElement>(null);
  const seek = (e: React.PointerEvent) => {
    const r = barRef.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * track.len);
  };
  return (
    <div className="cb2-stage">
      <div className="cb2-card cb2-music">
        <div className={"cb2-disc" + (playing ? " spin" : "")} style={{ ["--h" as string]: track.hue }} aria-hidden>
          <i />
        </div>
        <div className="cb2-music-meta">
          <strong key={track.title}>{track.title}</strong>
          <span>{track.artist}</span>
        </div>
        <div className="cb2-seek" ref={barRef} onPointerDown={seek} role="slider" aria-label="Seek"
          aria-valuemin={0} aria-valuemax={track.len} aria-valuenow={Math.round(pos)} tabIndex={0}
          onKeyDown={(e) => { if (e.key === "ArrowRight") setPos((p) => Math.min(track.len, p + 5)); if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5)); }}>
          <div className="cb2-seek-fill" style={{ width: (pos / track.len) * 100 + "%" }} />
        </div>
        <div className="cb2-music-times"><span>{fmt(pos)}</span><span>{fmt(track.len)}</span></div>
        <div className="cb2-music-controls">
          <button type="button" className="cb2-iconbtn" aria-label="Previous track"
            onClick={() => { setTi((i) => (i + TRACKS.length - 1) % TRACKS.length); setPos(0); }}>
            <H icon={PreviousIcon} size={20} />
          </button>
          <button type="button" className="cb2-play" aria-label={playing ? "Pause" : "Play"}
            onClick={() => setPlaying((p) => !p)}>
            {playing ? <H icon={PauseIcon} size={22} /> : <H icon={PlayIcon} size={22} />}
          </button>
          <button type="button" className="cb2-iconbtn" aria-label="Next track"
            onClick={() => { setTi((i) => (i + 1) % TRACKS.length); setPos(0); }}>
            <H icon={NextIcon} size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============ 04 Cart summary card ============ */

const CART0 = [
  { id: "a", name: "Linen overshirt", price: 2499, qty: 1, tint: 30 },
  { id: "b", name: "Canvas tote", price: 899, qty: 2, tint: 150 },
  { id: "c", name: "Steel bottle", price: 1199, qty: 1, tint: 205 },
];

export function CartSummaryCard() {
  const [items, setItems] = React.useState(CART0);
  const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
  const sub = items.reduce((s, i) => s + i.price * i.qty, 0);
  const ship = sub === 0 ? 0 : sub > 4000 ? 0 : 149;
  const setQty = (id: string, d: number) =>
    setItems((list) => list.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(9, i.qty + d)) } : i)));
  return (
    <div className="cb2-stage">
      <div className="cb2-card cb2-cart">
        <header><h3>Your cart</h3><span>{items.length} items</span></header>
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <span className="cb2-thumb" style={{ ["--h" as string]: i.tint }} aria-hidden />
              <div className="cb2-cart-meta">
                <strong>{i.name}</strong>
                <span>{inr(i.price)}</span>
              </div>
              <div className="cb2-qty">
                <button type="button" aria-label={"Less " + i.name} disabled={i.qty <= 1} onClick={() => setQty(i.id, -1)}>−</button>
                <b>{i.qty}</b>
                <button type="button" aria-label={"More " + i.name} disabled={i.qty >= 9} onClick={() => setQty(i.id, 1)}>+</button>
              </div>
              <button type="button" className="cb2-iconbtn" aria-label={"Remove " + i.name}
                onClick={() => setItems((l) => l.filter((x) => x.id !== i.id))}><IconX /></button>
            </li>
          ))}
          {!items.length && <li className="cb2-empty">Cart is empty.</li>}
        </ul>
        <footer>
          <div><span>Subtotal</span><b>{inr(sub)}</b></div>
          <div><span>Shipping</span><b>{ship === 0 ? (sub ? "Free" : "—") : inr(ship)}</b></div>
          <div className="cb2-total"><span>Total</span><b key={sub + ship} className="cb2-pop">{inr(sub + ship)}</b></div>
          <button type="button" className="cb2-primary" disabled={!items.length}>Checkout</button>
        </footer>
      </div>
    </div>
  );
}

/* ============ 05 Event RSVP card ============ */

const RSVP = ["Going", "Maybe", "Can't go"] as const;

export function EventRsvpCard() {
  const [pick, setPick] = React.useState<number>(-1);
  const going = 18 + (pick === 0 ? 1 : 0);
  return (
    <div className="cb2-stage">
      <div className="cb2-card cb2-event">
        <div className="cb2-event-top">
          <div className="cb2-date" aria-hidden><b>14</b><span>Dec</span></div>
          <div>
            <h3>Design systems meetup</h3>
            <p>Sun 14 Dec · 6:00 PM · Boat Club, Pune</p>
          </div>
        </div>
        <div className="cb2-event-people">
          <span className="cb2-stack" aria-hidden>
            {["AK", "RS", "TV", "MJ"].map((x) => <i key={x}>{x}</i>)}
          </span>
          <span key={going} className="cb2-pop">{going} going</span>
        </div>
        <div className="cb2-rsvp" role="group" aria-label="Your RSVP">
          {RSVP.map((r, i) => (
            <button key={r} type="button" className={pick === i ? "on" : ""} aria-pressed={pick === i}
              onClick={() => setPick((p) => (p === i ? -1 : i))}>{r}</button>
          ))}
        </div>
        <p className="cb2-hint" aria-live="polite">
          {pick === 0 ? "You're on the list. A reminder lands an hour before." : pick === 1 ? "Marked maybe. The host can see it." : pick === 2 ? "No problem. We'll tell the host." : "Tap an option to RSVP."}
        </p>
      </div>
    </div>
  );
}

/* ============ 06 Review and rating card ============ */

const DIST = [62, 24, 8, 4, 2];

export function ReviewRatingCard() {
  const [mine, setMine] = React.useState(0);
  const [hover, setHover] = React.useState(0);
  const [helpful, setHelpful] = React.useState<null | boolean>(null);
  return (
    <div className="cb2-stage">
      <div className="cb2-card cb2-review">
        <div className="cb2-review-score">
          <b>4.6</b>
          <div>
            <span className="cb2-stars static" aria-hidden>{[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= 4.6 ? "f" : ""}><Star filled={i <= 4.6} /></i>)}</span>
            <span className="cb2-muted">312 reviews</span>
          </div>
        </div>
        <div className="cb2-dist">
          {DIST.map((v, i) => (
            <div key={i} className="cb2-dist-row">
              <span>{5 - i}★</span>
              <div className="cb2-dist-bar"><i style={{ width: v + "%" }} /></div>
              <span className="cb2-muted">{v}%</span>
            </div>
          ))}
        </div>
        <hr />
        <p className="cb2-muted">Rate this product</p>
        <div className="cb2-stars input" role="radiogroup" aria-label="Your rating" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((i) => (
            <button key={i} type="button" role="radio" aria-checked={mine === i} aria-label={i + " star"}
              className={i <= (hover || mine) ? "f" : ""}
              onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)}
              onClick={() => setMine((m) => (m === i ? 0 : i))}><Star filled={i <= (hover || mine)} size={24} /></button>
          ))}
        </div>
        <p className="cb2-hint" aria-live="polite">{mine ? `You rated ${mine} star${mine > 1 ? "s" : ""}. Thanks!` : "Tap a star."}</p>
        <div className="cb2-helpful">
          <span className="cb2-muted">Was this summary helpful?</span>
          <button type="button" className={helpful === true ? "on" : ""} onClick={() => setHelpful(true)}>Yes {helpful === true ? "· 41" : ""}</button>
          <button type="button" className={helpful === false ? "on" : ""} onClick={() => setHelpful(false)}>No {helpful === false ? "· 6" : ""}</button>
        </div>
      </div>
    </div>
  );
}

/* ============ 07 Settings list card ============ */

const SETTINGS0 = [
  { id: "push", title: "Push notifications", desc: "Order updates and alerts", on: true, kind: "switch" as const },
  { id: "sound", title: "Sounds", desc: "Play a chime on new messages", on: false, kind: "switch" as const },
  { id: "digest", title: "Weekly digest", desc: "A summary every Sunday", on: true, kind: "switch" as const },
];

export function SettingsListCard() {
  const [rows, setRows] = React.useState(SETTINGS0);
  const [saved, setSaved] = React.useState("");
  const flip = (id: string, v: boolean) => {
    setRows((r) => r.map((x) => (x.id === id ? { ...x, on: v } : x)));
    const row = rows.find((x) => x.id === id);
    setSaved(`${row?.title ?? "Setting"} ${v ? "on" : "off"}`);
  };
  React.useEffect(() => {
    if (!saved) return;
    const t = setTimeout(() => setSaved(""), 1800);
    return () => clearTimeout(t);
  }, [saved]);
  return (
    <div className="cb2-stage">
      <div className="cb2-card cb2-settings">
        <header><h3>Notifications</h3><span className="cb2-saved" aria-live="polite">{saved}</span></header>
        <ul>
          {rows.map((r) => (
            <li key={r.id}>
              <div>
                <strong>{r.title}</strong>
                <span>{r.desc}</span>
              </div>
              <Switch on={r.on} onChange={(v) => flip(r.id, v)} label={r.title} />
            </li>
          ))}
          <li className="cb2-linkrow">
            <div>
              <strong>Quiet hours</strong>
              <span>10:00 PM – 7:00 AM</span>
            </div>
            <button type="button" className="cb2-iconbtn" aria-label="Edit quiet hours"><IconChevron /></button>
          </li>
        </ul>
      </div>
    </div>
  );
}

/* ============ 08 Code snippet card ============ */

const SNIPPETS: Record<string, string[]> = {
  TSX: [
    'import { Button } from "@/ui/button"',
    "",
    "export function SaveBar() {",
    "  return (",
    '    <Button variant="primary">',
    "      Save changes",
    "    </Button>",
    "  )",
    "}",
  ],
  JSX: [
    'import { Button } from "@/ui/button"',
    "",
    "export function SaveBar() {",
    "  return (",
    '    <Button variant="primary">',
    "      Save changes",
    "    </Button>",
    "  )",
    "}",
  ],
};

export function CodeSnippetCard() {
  const [lang, setLang] = React.useState<"TSX" | "JSX">("TSX");
  const [copied, setCopied] = React.useState(false);
  const lines = SNIPPETS[lang];
  const copy = async () => {
    try { await navigator.clipboard.writeText(lines.join("\n")); } catch { /* clipboard may be blocked */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return (
    <div className="cb2-stage">
      <div className="cb2-card cb2-code">
        <header>
          <span className="cb2-lights" aria-hidden><i /><i /><i /></span>
          <div className="cb2-code-tabs" role="tablist">
            {(["TSX", "JSX"] as const).map((l) => (
              <button key={l} type="button" role="tab" aria-selected={lang === l}
                className={lang === l ? "on" : ""} onClick={() => setLang(l)}>{l}</button>
            ))}
          </div>
          <button type="button" className={"cb2-copy" + (copied ? " ok" : "")} onClick={copy}>
            {copied ? <IconCheck /> : <IconCopy />} {copied ? "Copied" : "Copy"}
          </button>
        </header>
        <pre aria-label={lang + " code sample"}>
          {lines.map((ln, i) => (
            <div key={i} className="cb2-cl"><span>{i + 1}</span><code>{ln || " "}</code></div>
          ))}
        </pre>
      </div>
    </div>
  );
}

/* ============ 09 Testimonial carousel card ============ */

const QUOTES = [
  { q: "The audit found issues our own reviews missed for months.", name: "Rhea Kapoor", role: "Design lead, Northwind", stars: 5 },
  { q: "Setup took an afternoon. The team never looked back.", name: "Dev Sharma", role: "Founder, Kiln", stars: 5 },
  { q: "Solid, predictable, and the support replies are fast.", name: "Aisha Khan", role: "PM, Fieldnote", stars: 4 },
];

export function TestimonialCard() {
  const [i, setI] = React.useState(0);
  const go = (d: number) => setI((x) => (x + QUOTES.length + d) % QUOTES.length);
  const t = QUOTES[i];
  return (
    <div className="cb2-stage">
      <figure className="cb2-card cb2-quote">
        <span className="cb2-stars static" aria-label={t.stars + " out of 5 stars"}>
          {[1, 2, 3, 4, 5].map((s) => <i key={s} className={s <= t.stars ? "f" : ""}><Star filled={s <= t.stars} /></i>)}
        </span>
        <blockquote key={i}>“{t.q}”</blockquote>
        <figcaption>
          <span className="cb2-avatar" aria-hidden>{t.name.split(" ").map((w) => w[0]).join("")}</span>
          <div><strong>{t.name}</strong><span>{t.role}</span></div>
        </figcaption>
        <div className="cb2-quote-nav">
          <button type="button" className="cb2-iconbtn" aria-label="Previous testimonial" onClick={() => go(-1)}>
            <H icon={ArrowLeft01Icon} />
          </button>
          <span className="cb2-dots" aria-hidden>
            {QUOTES.map((_, d) => <i key={d} className={d === i ? "on" : ""} />)}
          </span>
          <button type="button" className="cb2-iconbtn" aria-label="Next testimonial" onClick={() => go(1)}>
            <H icon={ArrowRight01Icon} />
          </button>
        </div>
      </figure>
    </div>
  );
}

/* ============ 10 Wallet card ============ */

const TXNS = [
  { id: 1, what: "Metro card top-up", when: "Today", amt: -200 },
  { id: 2, what: "Refund: book order", when: "Yesterday", amt: 499 },
  { id: 3, what: "Chai Point", when: "Yesterday", amt: -60 },
  { id: 4, what: "Salary advance", when: "Mon", amt: 5000 },
];

export function WalletCard() {
  const [hidden, setHidden] = React.useState(false);
  const inr = (n: number) => (n < 0 ? "−" : "+") + " ₹" + Math.abs(n).toLocaleString("en-IN");
  const balance = 8218;
  return (
    <div className="cb2-stage">
      <div className="cb2-card cb2-wallet">
        <header>
          <div>
            <span className="cb2-muted">Wallet balance</span>
            <h3>{hidden ? "₹ •••••" : "₹" + balance.toLocaleString("en-IN")}</h3>
          </div>
          <button type="button" className="cb2-iconbtn" aria-label={hidden ? "Show balance" : "Hide balance"}
            aria-pressed={hidden} onClick={() => setHidden((h) => !h)}>
            {hidden ? <H icon={ViewOffSlashIcon} /> : <H icon={ViewIcon} />}
          </button>
        </header>
        <div className="cb2-wallet-actions">
          <button type="button" className="cb2-primary">Add money</button>
          <button type="button" className="cb2-outline">Send</button>
        </div>
        <ul>
          {TXNS.map((t) => (
            <li key={t.id}>
              <span className={"cb2-txn " + (t.amt < 0 ? "out" : "in")} aria-hidden>{t.amt < 0 ? "↑" : "↓"}</span>
              <div><strong>{t.what}</strong><span>{t.when}</span></div>
              <b className={t.amt < 0 ? "" : "pos"}>{hidden ? "•••" : inr(t.amt)}</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
