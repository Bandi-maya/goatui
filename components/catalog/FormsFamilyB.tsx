"use client";
import "./NewBatch.css";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon, Cancel01Icon, DragDropVerticalIcon, Attachment01Icon } from "@hugeicons/core-free-icons";
const Ic = ({ i, s = 16 }: { i: any; s?: number }) => <HugeiconsIcon icon={i} size={s} strokeWidth={2} aria-hidden="true" />;
import { useRef, useState, type FormEvent } from "react";

export function DragSortChecklistForm() {
  const [items, setItems] = useState([{ id: 1, t: "Book venue", d: true }, { id: 2, t: "Send invites", d: false }, { id: 3, t: "Order catering", d: false }]);
  const [draft, setDraft] = useState("");
  const [drag, setDrag] = useState<{ id: number; y: number } | null>(null);
  const start = useRef(0);
  const nid = useRef(10);
  const H = 48;
  const move = (id: number, y: number) => {
    const from = items.findIndex((x) => x.id === id);
    const to = Math.max(0, Math.min(items.length - 1, from + Math.round((y - start.current) / H)));
    if (to !== from) { const n = [...items]; const [m] = n.splice(from, 1); n.splice(to, 0, m); setItems(n); start.current += (to - from) * H; }
    setDrag({ id, y: y - start.current });
  };
  const add = (e: FormEvent) => { e.preventDefault(); if (!draft.trim()) return; setItems([...items, { id: nid.current++, t: draft.trim(), d: false }]); setDraft(""); };
  const left = items.filter((i) => !i.d).length;
  return (
    <form className="nb nb-card" onSubmit={add}>
      <span className="nb-label">Party checklist · {left} left</span>
      {items.map((it) => (
        <div key={it.id} className={"nb-li" + (it.d ? " done" : "") + (drag?.id === it.id ? " drag" : "")} style={drag?.id === it.id ? { transform: `translateY(${drag.y}px)` } : undefined}>
          <button type="button" className="grip" aria-label={`Drag ${it.t}`}
            onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture(e.pointerId); start.current = e.clientY; setDrag({ id: it.id, y: 0 }); }}
            onPointerMove={(e) => drag?.id === it.id && move(it.id, e.clientY)} onPointerUp={() => setDrag(null)} onPointerCancel={() => setDrag(null)}
            onKeyDown={(e) => { const i = items.findIndex((x) => x.id === it.id); const j = e.key === "ArrowUp" ? i - 1 : e.key === "ArrowDown" ? i + 1 : i; if (j !== i && j >= 0 && j < items.length) { e.preventDefault(); const n = [...items]; [n[i], n[j]] = [n[j], n[i]]; setItems(n); } }}><Ic i={DragDropVerticalIcon} s={18} /></button>
          <button type="button" className="nb-chk" role="checkbox" aria-checked={it.d} aria-label={`Done ${it.t}`} onClick={() => setItems(items.map((x) => (x.id === it.id ? { ...x, d: !x.d } : x)))}>{it.d && <Ic i={Tick02Icon} s={14} />}</button>
          <input type="text" aria-label="Task" value={it.t} onChange={(e) => setItems(items.map((x) => (x.id === it.id ? { ...x, t: e.target.value } : x)))} />
          <button type="button" className="x" aria-label={`Remove ${it.t}`} onClick={() => setItems(items.filter((x) => x.id !== it.id))}><Ic i={Cancel01Icon} s={16} /></button>
        </div>
      ))}
      <div className="nb-row" style={{ marginTop: 10 }}>
        <input className="nb-field" placeholder="Add a task" value={draft} onChange={(e) => setDraft(e.target.value)} />
        <button className="nb-btn" disabled={!draft.trim()}>Add</button>
      </div>
    </form>
  );
}

export function SignupLiveCheckForm() {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const taken = ["admin", "goat", "alex"].includes(u.toLowerCase());
  const uOk = /^[a-z0-9_]{3,16}$/i.test(u) && !taken;
  const rules = [[p.length >= 8, "8+ characters"], [/\d/.test(p), "A number"], [/[A-Z]/.test(p), "An uppercase letter"]] as const;
  const pOk = rules.every((r) => r[0]);
  const submit = (e: FormEvent) => { e.preventDefault(); if (!uOk || !pOk) return; setBusy(true); setTimeout(() => { setBusy(false); setSent(true); }, 1100); };
  if (sent) return (<div className="nb nb-card" style={{ textAlign: "center" }}><b>Welcome, {u}</b><div className="nb-hint ok">Account created</div><button className="nb-btn ghost" onClick={() => { setSent(false); setU(""); setP(""); }}>Start over</button></div>);
  return (
    <form className="nb nb-card" onSubmit={submit} noValidate>
      <label className="nb-label" htmlFor="nbs-u">Username</label>
      <input id="nbs-u" className={"nb-field" + (u && !uOk ? " bad" : "")} value={u} onChange={(e) => setU(e.target.value)} autoComplete="off" />
      <div className={"nb-hint " + (!u ? "" : uOk ? "ok" : "bad")} aria-live="polite">{!u ? "3 to 16 letters, numbers or _" : taken ? "That name is taken" : uOk ? "Available" : "3 to 16 letters, numbers or _"}</div>
      <label className="nb-label" htmlFor="nbs-p" style={{ marginTop: 10 }}>Password</label>
      <input id="nbs-p" type="password" className="nb-field" value={p} onChange={(e) => setP(e.target.value)} autoComplete="new-password" />
      <div className="nb-chips nb-col" style={{ marginTop: 8 }}>{rules.map(([ok, l]) => (<span key={l} className="nb-chip" aria-pressed={ok} style={{ padding: "4px 10px", fontSize: 12 }}>{ok && <Ic i={Tick02Icon} s={12} />} {l}</span>))}</div>
      <button className="nb-btn" style={{ width: "100%", marginTop: 14 }} disabled={!uOk || !pOk || busy}>{busy ? "Creating..." : "Create account"}</button>
    </form>
  );
}

export function CookiePreferencesForm() {
  const rows = [["Essential", "Needed for the site to work", true], ["Analytics", "Helps us improve pages", false], ["Marketing", "Personalised offers", false]] as const;
  const [on, setOn] = useState<boolean[]>(rows.map((r) => r[2]));
  const [saved, setSaved] = useState("");
  return (
    <div className="nb nb-card">
      {rows.map((r, i) => (
        <div className="nb-sw-row" key={r[0]}>
          <div><b>{r[0]}</b><small>{r[1]}</small></div>
          <button className="nb-sw" role="switch" aria-checked={on[i]} aria-label={r[0]} disabled={r[2]} style={r[2] ? { opacity: .6 } : undefined} onClick={() => { setOn(on.map((v, j) => (j === i ? !v : v))); setSaved(""); }} />
        </div>
      ))}
      <div className="nb-row" style={{ marginTop: 12 }}>
        <button className="nb-btn ghost" style={{ flex: 1 }} onClick={() => { setOn([true, false, false]); setSaved("Only essential kept"); }}>Reject all</button>
        <button className="nb-btn" style={{ flex: 1 }} onClick={() => setSaved("Preferences saved")}>Save</button>
      </div>
      {saved && <div className="nb-toast" role="status">{saved}</div>}
    </div>
  );
}

export function SupportTicketForm() {
  const [cat, setCat] = useState("Billing");
  const [msg, setMsg] = useState("");
  const [file, setFile] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const inp = useRef<HTMLInputElement>(null);
  const cats = ["Billing", "Bug", "Account", "Other"];
  const max = 300;
  if (sent) return (<div className="nb nb-card" style={{ textAlign: "center" }}><b>Ticket #4821 opened</b><div className="nb-hint">We reply within a day.</div><button className="nb-btn ghost" onClick={() => { setSent(false); setMsg(""); setFile(null); }}>New ticket</button></div>);
  return (
    <form className="nb nb-card" onSubmit={(e) => { e.preventDefault(); if (msg.trim().length >= 10) setSent(true); }}>
      <span className="nb-label">Topic</span>
      <div className="nb-chips nb-grid2" role="group">{cats.map((c) => (<button type="button" key={c} className="nb-chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>))}</div>
      <span className="nb-label" style={{ marginTop: 14 }}>What happened?</span>
      <textarea className="nb-ta" value={msg} maxLength={max} onChange={(e) => setMsg(e.target.value)} placeholder="At least 10 characters" />
      <div className="nb-hint" style={{ textAlign: "right" }}>{msg.length}/{max}</div>
      <input ref={inp} type="file" hidden onChange={(e) => setFile(e.target.files?.[0]?.name ?? null)} />
      <div className="nb-row" style={{ marginBottom: 12 }}>
        <button type="button" className="nb-btn ghost" onClick={() => inp.current?.click()}><Ic i={Attachment01Icon} s={16} />Attach file</button>
        <span className="nb-hint" style={{ margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>{file ?? "No file"}</span>
        {file && <button type="button" className="nb-btn ghost" style={{ width: 36, padding: 0 }} aria-label="Remove file" onClick={() => setFile(null)}><Ic i={Cancel01Icon} s={16} /></button>}
      </div>
      <button className="nb-btn" style={{ width: "100%" }} disabled={msg.trim().length < 10}>Send ticket</button>
    </form>
  );
}
