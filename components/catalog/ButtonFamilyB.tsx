"use client";
import "./NewBatch.css";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon, ArrowRight01Icon, Tick02Icon, FavouriteIcon, Share08Icon, Bookmark02Icon, Search01Icon } from "@hugeicons/core-free-icons";
const Ic = ({ i, s = 16 }: { i: any; s?: number }) => <HugeiconsIcon icon={i} size={s} strokeWidth={2} aria-hidden="true" />;
import { useEffect, useRef, useState, type PointerEvent as RPE } from "react";

const Caret = () => <Ic i={ArrowDown01Icon} s={16} />;
const Arrow = () => <span className="arrow" style={{ display: "inline-flex" }}><Ic i={ArrowRight01Icon} s={18} /></span>;

export function SplitDropdownButton() {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const opts = ["Publish now", "Schedule for later", "Save as draft"];
  const [done, setDone] = useState("");
  const [q, setQ] = useState("");
  const shown = opts.map((o, n) => ({ o, n })).filter(({ o }) => o.toLowerCase().includes(q.trim().toLowerCase()));
  useEffect(() => {
    const h = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", h); document.addEventListener("keydown", k);
    return () => { document.removeEventListener("pointerdown", h); document.removeEventListener("keydown", k); };
  }, []);
  return (
    <div className="nb" style={{ display: "grid", placeItems: "center", alignContent: "start", minHeight: open ? 250 : 44, transition: "min-height 200ms cubic-bezier(0.23,1,0.32,1)" }}>
      <div className="nb-split" ref={ref}>
        <button className="nb-btn main" onClick={() => setDone(opts[i] + " done")}>{opts[i]}</button>
        <button className="nb-btn caret" aria-label="More publish options" aria-haspopup="menu" aria-expanded={open} onClick={() => { setOpen(!open); setQ(""); }}><Caret /></button>
        {open && (
          <div className="nb-menu" role="menu">
            <div className="nb-menu-search"><Ic i={Search01Icon} s={16} /><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search actions…" aria-label="Search actions" onKeyDown={(e) => { if (e.key === "Enter" && shown[0]) { setI(shown[0].n); setOpen(false); setDone(""); } }} /></div>
            {shown.length === 0 && <div className="nb-menu-empty">No action matches</div>}
            {shown.map(({ o, n }) => (<button key={o} role="menuitemradio" aria-checked={n === i} onClick={() => { setI(n); setOpen(false); setDone(""); }}><span style={{ flex: 1 }}>{o}</span>{n === i && <Ic i={Tick02Icon} s={16} />}</button>))}
          </div>
        )}
      </div>
      <div className="nb-hint ok" aria-live="polite" style={{ marginTop: 10 }}>{done}</div>
    </div>
  );
}

export function ToggleButtonGroup() {
  const opts = ["Day", "Week", "Month", "Year"];
  const [i, setI] = useState(1);
  return (
    <div className="nb">
      <div className="nb-seg" role="group" aria-label="Range">
        <span className="thumb" style={{ width: "calc((100% - 8px) / 4)", transform: `translateX(${i * 100}%)` }} />
        {opts.map((o, n) => (<button key={o} aria-pressed={n === i} onClick={() => setI(n)}>{o}</button>))}
      </div>
      <div className="nb-hint" style={{ textAlign: "center", marginTop: 12 }}>Showing: {opts[i]}</div>
    </div>
  );
}

export function SlideToConfirm() {
  const track = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(0);
  const [done, setDone] = useState(false);
  const drag = useRef<{ sx: number; ox: number } | null>(null);
  const max = () => (track.current ? track.current.clientWidth - 52 : 200);
  const down = (e: RPE<HTMLButtonElement>) => { if (done) return; (e.target as HTMLElement).setPointerCapture(e.pointerId); drag.current = { sx: e.clientX, ox: x }; };
  const move = (e: RPE<HTMLButtonElement>) => { if (!drag.current) return; setX(Math.max(0, Math.min(max(), drag.current.ox + e.clientX - drag.current.sx))); };
  const up = () => { if (!drag.current) return; drag.current = null; if (x > max() * 0.85) { setX(max()); setDone(true); } else setX(0); };
  const reset = () => { setDone(false); setX(0); };
  return (
    <div className="nb">
      <div ref={track} className={"nb-slide" + (done ? " done" : "")}>
        <div className="fill" style={{ width: x + 48, transition: drag.current ? "none" : "width 240ms cubic-bezier(0.23, 1, 0.32, 1)" }} />
        <div className="txt">{done ? "Payment sent" : "Slide to pay $48.00"}</div>
        <button className="knob" aria-label={done ? "Confirmed" : "Slide to confirm"} style={{ transform: `translateX(${x}px)`, transition: drag.current ? "none" : "transform 280ms cubic-bezier(0.34, 1.2, 0.64, 1)" }}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { setX(max()); setDone(true); } }}>
          {done ? <Ic i={Tick02Icon} s={20} /> : <Arrow />}
        </button>
      </div>
      <div style={{ textAlign: "center", marginTop: 12 }}>{done && <button className="nb-btn ghost" onClick={reset}>Reset</button>}</div>
    </div>
  );
}

export function MagneticCtaButton() {
  const ref = useRef<HTMLButtonElement>(null);
  const [t, setT] = useState({ x: 0, y: 0 });
  const [n, setN] = useState(0);
  const move = (e: RPE<HTMLButtonElement>) => {
    const r = ref.current!.getBoundingClientRect();
    setT({ x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.3 });
  };
  return (
    <div className="nb" style={{ display: "grid", placeItems: "center", minHeight: 150 }}>
      <button ref={ref} className="nb-btn nb-mag" style={{ transform: `translate(${t.x}px,${t.y}px)` }} onPointerMove={move} onPointerLeave={() => setT({ x: 0, y: 0 })} onClick={() => setN(n + 1)}>
        {n ? `Started ${n}x` : "Start free trial"} <Arrow />
      </button>
    </div>
  );
}

export function CountdownUndoButton() {
  const [p, setP] = useState<number | null>(null);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (p === null) return;
    if (p >= 1) { setGone(true); setP(null); return; }
    const id = setTimeout(() => setP(p + 0.02), 100);
    return () => clearTimeout(id);
  }, [p]);
  const C = 2 * Math.PI * 9;
  return (
    <div className="nb" style={{ display: "grid", placeItems: "center", minHeight: 120 }}>
      {gone ? (
        <div style={{ textAlign: "center" }}><div className="nb-hint ok">Message deleted</div><button className="nb-btn ghost" onClick={() => setGone(false)}>Restore demo</button></div>
      ) : p === null ? (
        <button className="nb-btn nb-undo" style={{ background: "hsl(var(--destructive))", color: "hsl(var(--destructive-foreground))" }} onClick={() => setP(0)}>Delete message</button>
      ) : (
        <button className="nb-btn nb-undo ghost" onClick={() => setP(null)} aria-label="Undo delete">
          <svg className="ring" width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="11" r="9" fill="none" stroke="hsl(var(--border))" strokeWidth="2.5" /><circle cx="11" cy="11" r="9" fill="none" stroke="hsl(var(--primary))" strokeWidth="2.5" strokeDasharray={C} strokeDashoffset={C * p} strokeLinecap="round" /></svg>
          Undo ({Math.ceil((1 - p) * 5)}s)
        </button>
      )}
    </div>
  );
}

export function IconExpandButton() {
  const [on, setOn] = useState<string | null>(null);
  const items = [
    { k: "Like", i: FavouriteIcon },
    { k: "Share", i: Share08Icon },
    { k: "Save", i: Bookmark02Icon },
  ];
  return (
    <div className="nb" style={{ display: "flex", justifyContent: "center", gap: 6, flexWrap: "nowrap" }}>
      {items.map((it) => (
        <button key={it.k} className={"nb-ix" + (on === it.k ? " open" : "")} aria-pressed={on === it.k} onClick={() => setOn(on === it.k ? null : it.k)}>
          <Ic i={it.i} s={20} />
          <span>{on === it.k ? it.k + "d" : it.k}</span>
        </button>
      ))}
    </div>
  );
}
