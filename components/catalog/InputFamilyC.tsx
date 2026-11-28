"use client";
import "./NewBatch.css";
import "./NewBatchC.css";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon, Copy01Icon, ArrowLeft01Icon, Location01Icon } from "@hugeicons/core-free-icons";
const Ic = ({ i, s = 16 }: { i: any; s?: number }) => <HugeiconsIcon icon={i} size={s} strokeWidth={2} aria-hidden="true" />;

export function PinKeypad() {
  const [v, setV] = useState("");
  const [state, setState] = useState<"" | "ok" | "bad">("");
  const press = (d: string) => { if (v.length >= 4 || state === "ok") return; const n = v + d; setV(n); setState(""); if (n.length === 4) setState(n === "1234" ? "ok" : "bad"); };
  useEffect(() => { if (state === "bad") { const t = setTimeout(() => { setV(""); setState(""); }, 700); return () => clearTimeout(t); } }, [state]);
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];
  return (
    <div className="nb nb-card" style={{ textAlign: "center" }}>
      <span className="nb-label">Enter passcode</span>
      <div className={"nb-dots" + (state === "bad" ? " shake" : "")} aria-live="polite" aria-label={`${v.length} of 4 digits`}>
        {[0, 1, 2, 3].map((i) => (<i key={i} data-on={i < v.length} data-s={state} />))}
      </div>
      <div className="nb-keypad">
        {keys.map((k, i) => k === "" ? <span key={i} /> : k === "⌫"
          ? <button key={i} aria-label="Delete" onClick={() => { setV(v.slice(0, -1)); setState(""); }}><Ic i={ArrowLeft01Icon} s={22} /></button>
          : <button key={i} onClick={() => press(k)}>{k}</button>)}
      </div>
      <div className={"nb-hint " + state} style={{ textAlign: "center" }}>{state === "ok" ? "Unlocked" : state === "bad" ? "Wrong passcode" : "Demo passcode is 1234"}</div>
    </div>
  );
}

export function FormattedIdInput() {
  const [raw, setRaw] = useState("");
  const fmt = (r: string) => r.replace(/(.{4})(?=.)/g, "$1-");
  const on = (e: ChangeEvent<HTMLInputElement>) => setRaw(e.target.value.replace(/[^a-z0-9]/gi, "").toUpperCase().slice(0, 12));
  const done = raw.length === 12;
  return (
    <div className="nb nb-card">
      <label className="nb-label" htmlFor="nbc-id">License key</label>
      <div style={{ position: "relative" }}>
        <input id="nbc-id" className={"nb-field" + (raw && !done ? "" : "")} style={{ fontVariantNumeric: "tabular-nums", letterSpacing: ".08em", paddingRight: 40 }} value={fmt(raw)} onChange={on} placeholder="XXXX-XXXX-XXXX" autoComplete="off" spellCheck={false} inputMode="text" />
        {done && <span style={{ position: "absolute", right: 12, top: 14, color: "hsl(142 60% 38%)" }}><Ic i={Tick02Icon} s={18} /></span>}
      </div>
      <div className={"nb-hint" + (done ? " ok" : "")} aria-live="polite">{done ? "Key accepted" : `${raw.length}/12 characters, dashes added for you`}</div>
    </div>
  );
}

const PLACES = ["12 Market Street, San Francisco", "12 Market Road, Oakland", "48 Mission Street, San Francisco", "9 Valencia Street, San Francisco", "301 Howard Street, San Francisco"];
export function AddressAutocomplete() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState("");
  const list = q.length < 2 ? [] : PLACES.filter((p) => p.toLowerCase().includes(q.toLowerCase()));
  const choose = (p: string) => { setQ(p); setPick(p); setOpen(false); };
  return (
    <div className="nb nb-card" style={{ position: "relative" }}>
      <label className="nb-label" htmlFor="nbc-ad">Delivery address</label>
      <input id="nbc-ad" className="nb-field" role="combobox" aria-expanded={open && list.length > 0} aria-controls="nbc-ad-l" autoComplete="off" value={q} placeholder="Start typing a street"
        onChange={(e) => { setQ(e.target.value); setOpen(true); setI(0); setPick(""); }}
        onKeyDown={(e) => { if (!list.length) return; if (e.key === "ArrowDown") { e.preventDefault(); setI((i + 1) % list.length); } if (e.key === "ArrowUp") { e.preventDefault(); setI((i + list.length - 1) % list.length); } if (e.key === "Enter") { e.preventDefault(); choose(list[i]); } if (e.key === "Escape") setOpen(false); }} />
      {open && list.length > 0 && (
        <div id="nbc-ad-l" className="nb-menu" role="listbox" style={{ left: 16, right: 16 }}>
          {list.map((p, n) => (<button key={p} role="option" aria-selected={n === i} style={n === i ? { background: "hsl(var(--accent))" } : undefined} onMouseDown={(e) => e.preventDefault()} onClick={() => choose(p)}><Ic i={Location01Icon} s={16} /><span style={{ flex: 1 }}>{p}</span></button>))}
        </div>
      )}
      <div className={"nb-hint" + (pick ? " ok" : "")} aria-live="polite">{pick ? "Address selected" : "Try: 12 Market"}</div>
    </div>
  );
}

export function CopyCodeField() {
  const code = "GOAT-7K2M-9XQ4";
  const [done, setDone] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallback = () => { const a = document.createElement("textarea"); a.value = code; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch {} a.remove(); };
  const copy = () => {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(code).catch(fallback); else fallback();
    setDone(true); if (t.current) clearTimeout(t.current); t.current = setTimeout(() => setDone(false), 1800);
  };
  return (
    <div className="nb nb-card">
      <span className="nb-label">Your invite code</span>
      <div className="nb-copy">
        <input readOnly value={code} aria-label="Invite code" onFocus={(e) => e.target.select()} />
        <button className="nb-btn" onClick={copy} aria-label="Copy code">{done ? <Ic i={Tick02Icon} /> : <Ic i={Copy01Icon} />}{done ? "Copied" : "Copy"}</button>
      </div>
      <div className={"nb-hint" + (done ? " ok" : "")} aria-live="polite">{done ? "Copied to clipboard" : "Share it with a teammate"}</div>
    </div>
  );
}

export function TimeRangePicker() {
  const [a, setA] = useState("09:00");
  const [b, setB] = useState("17:30");
  const mins = (s: string) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  const diff = mins(b) - mins(a);
  const bad = diff <= 0;
  return (
    <div className="nb nb-card">
      <span className="nb-label">Working hours</span>
      <div className="nb-row" style={{ alignItems: "stretch" }}>
        <input className={"nb-field" + (bad ? " bad" : "")} style={{ minWidth: 0, flex: 1 }} type="time" aria-label="Start time" value={a} onChange={(e) => setA(e.target.value)} />
        <span className="nb-hint" style={{ margin: 0, alignSelf: "center" }}>to</span>
        <input className={"nb-field" + (bad ? " bad" : "")} style={{ minWidth: 0, flex: 1 }} type="time" aria-label="End time" value={b} onChange={(e) => setB(e.target.value)} />
      </div>
      <div className={"nb-hint " + (bad ? "bad" : "ok")} aria-live="polite">{bad ? "End must be after start" : `${Math.floor(diff / 60)}h ${diff % 60}m per day`}</div>
    </div>
  );
}
