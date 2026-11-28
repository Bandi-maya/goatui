"use client";
import "./NewBatch.css";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon, Cancel01Icon, ViewIcon, ViewOffIcon } from "@hugeicons/core-free-icons";
const Ic = ({ i, s = 16 }: { i: any; s?: number }) => <HugeiconsIcon icon={i} size={s} strokeWidth={2} aria-hidden="true" />;
import { useEffect, useRef, useState, type ChangeEvent, type ClipboardEvent, type KeyboardEvent } from "react";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function DateRangePicker() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [view, setView] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [a, setA] = useState<Date | null>(null);
  const [b, setB] = useState<Date | null>(null);
  const pick = (d: Date) => { if (!a || (a && b)) { setA(d); setB(null); } else if (d < a) { setA(d); } else setB(d); };
  const first = view.getDay();
  const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells: (Date | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1))];
  const fmt = (d: Date | null) => (d ? d.toLocaleDateString("en", { month: "short", day: "numeric" }) : "-");
  const nights = a && b ? Math.round((+b - +a) / 864e5) : 0;
  return (
    <div className="nb nb-card">
      <div className="nb-cal-h">
        <button aria-label="Previous month" onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}><Ic i={ArrowLeft01Icon} s={18} /></button>
        <span aria-live="polite">{MONTHS[view.getMonth()]} {view.getFullYear()}</span>
        <button aria-label="Next month" onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}><Ic i={ArrowRight01Icon} s={18} /></button>
      </div>
      <div className="nb-cal-g">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div className="dow" key={i}>{d}</div>)}
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const s = a && +d === +a, e = b && +d === +b;
          const inr = a && b && d > a && d < b;
          return (<button key={i} disabled={d < today} onClick={() => pick(d)} aria-pressed={!!(s || e)}
            className={["nb-day", inr && "in", (s || e) && "edge", s && "s", (e || (s && !b)) && "e", +d === +today && "today"].filter(Boolean).join(" ")}>{d.getDate()}</button>);
        })}
      </div>
      <div className="nb-hint" style={{ marginTop: 10 }}>{fmt(a)} to {fmt(b)}{nights ? ` · ${nights} night${nights > 1 ? "s" : ""}` : ""}</div>
    </div>
  );
}

export function MaskedPinInput() {
  const [v, setV] = useState<string[]>(Array(6).fill(""));
  const [show, setShow] = useState(false);
  const [state, setState] = useState<"" | "bad" | "ok">("");
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const set = (next: string[]) => {
    setV(next); setState("");
    if (next.every(Boolean)) setState(next.join("") === "246810" ? "ok" : "bad");
  };
  const change = (i: number, e: ChangeEvent<HTMLInputElement>) => {
    const c = e.target.value.replace(/\D/g, "").slice(-1);
    const n = [...v]; n[i] = c; set(n);
    if (c && i < 5) refs.current[i + 1]?.focus();
  };
  const key = (i: number, e: KeyboardEvent<HTMLInputElement>) => { if (e.key === "Backspace" && !v[i] && i > 0) refs.current[i - 1]?.focus(); };
  const paste = (e: ClipboardEvent) => { const t = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6); if (t) { e.preventDefault(); set(Array.from({ length: 6 }, (_, i) => t[i] || "")); refs.current[Math.min(t.length, 5)]?.focus(); } };
  useEffect(() => { if (state === "bad") { const id = setTimeout(() => { setV(Array(6).fill("")); setState(""); refs.current[0]?.focus(); }, 900); return () => clearTimeout(id); } }, [state]);
  return (
    <div className="nb nb-card">
      <span className="nb-label">Enter your 6 digit PIN</span>
      <div className={"nb-pin" + (state === "bad" ? " shake" : "")} onPaste={paste}>
        {v.map((c, i) => (<input key={i} ref={(el) => { refs.current[i] = el; }} inputMode="numeric" autoComplete="off" aria-label={`Digit ${i + 1}`} type={show ? "text" : "password"} value={c} onChange={(e) => change(i, e)} onKeyDown={(e) => key(i, e)} onFocus={(e) => e.target.select()} />))}
      </div>
      <div className="nb-row" style={{ justifyContent: "space-between", marginTop: 8 }}>
        <div className={"nb-hint " + state} style={{ margin: 0 }} aria-live="polite">{state === "ok" ? "PIN accepted" : state === "bad" ? "Wrong PIN, try again" : "Demo PIN is 246810"}</div>
        <button className="nb-btn ghost" style={{ height: 34, padding: "0 12px", gap: 6 }} onClick={() => setShow(!show)} aria-pressed={show}><Ic i={show ? ViewOffIcon : ViewIcon} s={16} />{show ? "Hide" : "Show"}</button>
      </div>
    </div>
  );
}

export function SignaturePad() {
  const cv = useRef<HTMLCanvasElement>(null);
  const [has, setHas] = useState(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const ctx = () => {
    const c = cv.current!; const r = c.getBoundingClientRect(); const d = window.devicePixelRatio || 1;
    if (c.width !== Math.round(r.width * d)) { c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); }
    const g = c.getContext("2d")!; g.setTransform(d, 0, 0, d, 0, 0); g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = 2.4;
    g.strokeStyle = getComputedStyle(c).color; return g;
  };
  const pt = (e: React.PointerEvent) => { const r = cv.current!.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  return (
    <div className="nb nb-card">
      <span className="nb-label">Sign below</span>
      <div className="nb-sig" style={{ color: "hsl(var(--foreground))" }}>
        <div className="line" />
        <canvas ref={cv} aria-label="Signature area"
          onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture(e.pointerId); last.current = pt(e); setHas(true); const g = ctx(); g.beginPath(); g.arc(last.current.x, last.current.y, 1.2, 0, 7); g.fill(); }}
          onPointerMove={(e) => { if (!last.current) return; const p = pt(e); const g = ctx(); g.beginPath(); g.moveTo(last.current.x, last.current.y); g.lineTo(p.x, p.y); g.stroke(); last.current = p; }}
          onPointerUp={() => (last.current = null)} onPointerCancel={() => (last.current = null)} />
        {!has && <div className="ph">Draw your signature here</div>}
      </div>
      <div className="nb-row" style={{ marginTop: 10, justifyContent: "space-between" }}>
        <button className="nb-btn ghost" onClick={() => { const c = cv.current!; c.getContext("2d")!.clearRect(0, 0, c.width, c.height); setHas(false); }}>Clear</button>
        <button className="nb-btn" disabled={!has} onClick={() => setHas(true)}>Accept</button>
      </div>
    </div>
  );
}

const PEOPLE = ["Ava Patel", "Ben Ortiz", "Chen Wei", "Dana Cole", "Eli Brooks"];
export function MentionTextarea() {
  const [t, setT] = useState("Looping in ");
  const [q, setQ] = useState<string | null>(null);
  const [sel, setSel] = useState(0);
  const ta = useRef<HTMLTextAreaElement>(null);
  const list = q === null ? [] : PEOPLE.filter((p) => p.toLowerCase().includes(q.toLowerCase()));
  const on = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const v = e.target.value; setT(v);
    const m = v.slice(0, e.target.selectionStart).match(/@(\w*)$/);
    setQ(m ? m[1] : null); setSel(0);
  };
  const insert = (p: string) => {
    const el = ta.current!; const pos = el.selectionStart;
    const before = t.slice(0, pos).replace(/@(\w*)$/, "@" + p.split(" ")[0] + " ");
    setT(before + t.slice(pos)); setQ(null); setTimeout(() => { el.focus(); el.setSelectionRange(before.length, before.length); }, 0);
  };
  const key = (e: KeyboardEvent) => {
    if (!list.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((sel + 1) % list.length); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSel((sel + list.length - 1) % list.length); }
    if (e.key === "Enter" || e.key === "Tab") { e.preventDefault(); insert(list[sel]); }
    if (e.key === "Escape") setQ(null);
  };
  return (
    <div className="nb nb-card nb-mention">
      <span className="nb-label">Comment</span>
      <textarea ref={ta} value={t} onChange={on} onKeyDown={key} placeholder="Type @ to mention someone" />
      {list.length > 0 && (
        <div className="nb-menu" role="listbox" style={{ left: 16, right: 16 }}>
          {list.map((p, i) => (<button key={p} role="option" aria-selected={i === sel} style={i === sel ? { background: "hsl(var(--accent))" } : undefined} onMouseDown={(e) => e.preventDefault()} onClick={() => insert(p)}><span className="nb-av">{p[0]}</span>{p}</button>))}
        </div>
      )}
      <div className="nb-hint">Tip: type @ then a name</div>
    </div>
  );
}

export function FloatingLabelFields() {
  const [f, setF] = useState({ name: "", email: "", site: "" });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const err = { name: f.name.trim().length < 2 ? "Enter at least 2 characters" : "", email: /^\S+@\S+\.\S+$/.test(f.email) ? "" : "Enter a valid email", site: f.site && !/^https?:\/\/\S+\.\S+/.test(f.site) ? "Start with https://" : "" } as Record<string, string>;
  const row = (k: "name" | "email" | "site", label: string, type = "text") => (
    <div>
      <div className={"nb-float" + (f[k] ? " has" : "") + (touched[k] && err[k] ? " bad" : "")}>
        <input id={"nbf-" + k} type={type} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} onBlur={() => setTouched({ ...touched, [k]: true })} aria-invalid={!!(touched[k] && err[k])} />
        <label htmlFor={"nbf-" + k}>{label}</label>
      </div>
      {touched[k] && err[k] && <div className="nb-hint bad" style={{ marginTop: -8, marginBottom: 8 }}>{err[k]}</div>}
    </div>
  );
  return (<div className="nb nb-card">{row("name", "Full name")}{row("email", "Email address", "email")}{row("site", "Website (optional)", "url")}</div>);
}

export function ImagePickerPreviews() {
  const [imgs, setImgs] = useState<{ id: number; url: string }[]>([]);
  const [over, setOver] = useState(false);
  const inp = useRef<HTMLInputElement>(null);
  const id = useRef(0);
  const add = (files: FileList | null) => {
    if (!files) return;
    const ok = Array.from(files).filter((f) => f.type.startsWith("image/")).slice(0, 6 - imgs.length);
    setImgs((p) => [...p, ...ok.map((f) => ({ id: id.current++, url: URL.createObjectURL(f) }))]);
  };
  useEffect(() => () => imgs.forEach((i) => URL.revokeObjectURL(i.url)), []); // eslint-disable-line
  return (
    <div className="nb nb-card">
      <input ref={inp} type="file" accept="image/*" multiple hidden onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
      <button className={"nb-drop" + (over ? " over" : "")} onClick={() => inp.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}>
        <b style={{ color: "hsl(var(--foreground))", display: "block", fontSize: 14 }}>Add photos</b>
        Tap to choose images ({imgs.length}/6)
      </button>
      {imgs.length > 0 && (
        <div className="nb-thumbs">
          {imgs.map((i) => (<div className="nb-thumb" key={i.id}><img src={i.url} alt="" /><button aria-label="Remove photo" onClick={() => { URL.revokeObjectURL(i.url); setImgs(imgs.filter((x) => x.id !== i.id)); }}><Ic i={Cancel01Icon} s={14} /></button></div>))}
        </div>
      )}
    </div>
  );
}
