"use client";
import "./NewBatch.css";
import "./NewBatchD.css";
import { useState, useRef } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { UserAdd01Icon, ThumbsUpIcon, ThumbsDownIcon, LockPasswordIcon, Download01Icon, Tick02Icon, Cancel01Icon, ViewIcon, ViewOffIcon, Mail01Icon } from "@hugeicons/core-free-icons";
const Ic = ({ i, s = 16 }: { i: any; s?: number }) => <HugeiconsIcon icon={i} size={s} strokeWidth={2} aria-hidden="true" />;

export function LoginRememberForm() {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [rem, setRem] = useState(true);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  if (ok) return (<div className="nb nb-card" style={{ textAlign: "center" }}><b>Signed in</b><div className="nb-hint ok">{u}{rem ? " · remembered" : ""}</div><button className="nb-btn ghost" onClick={() => { setOk(false); setP(""); }}>Sign out</button></div>);
  return (
    <form className="nb nb-card" noValidate onSubmit={(e) => {
      e.preventDefault();
      if (!u.trim() || p.length < 6) { setErr(!u.trim() ? "Enter your email or username." : "Password must be at least 6 characters."); return; }
      setErr(""); setBusy(true); setTimeout(() => { setBusy(false); setOk(true); }, 700);
    }}>
      <b style={{ display: "block", marginBottom: 10 }}>Sign in</b>
      <label className="nb-label" htmlFor="nb-lu">Email or username</label>
      <input id="nb-lu" className="nb-field" value={u} onChange={(e) => setU(e.target.value)} autoComplete="username" />
      <label className="nb-label" htmlFor="nb-lp" style={{ marginTop: 10 }}>Password</label>
      <input id="nb-lp" className="nb-field" type="password" value={p} onChange={(e) => setP(e.target.value)} autoComplete="current-password" />
      <label className="nb-remember"><input type="checkbox" checked={rem} onChange={(e) => setRem(e.target.checked)} />Remember me</label>
      {err && <div className="nb-hint bad" role="alert">{err}</div>}
      <button className="nb-btn" type="submit" disabled={busy} style={{ width: "100%", marginTop: 12, justifyContent: "center" }}><Ic i={LockPasswordIcon} />{busy ? "Signing in" : "Sign in"}</button>
    </form>
  );
}

export function ThumbsFeedbackForm() {
  const [v, setV] = useState<"up" | "down" | null>(null);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  if (sent) return (<div className="nb nb-card" style={{ textAlign: "center" }}><b>Thanks for the feedback</b><button className="nb-btn ghost" style={{ marginTop: 10 }} onClick={() => { setSent(false); setV(null); setNote(""); }}>Reset</button></div>);
  return (
    <div className="nb nb-card">
      <b style={{ display: "block", marginBottom: 10 }}>Was this page helpful?</b>
      <div className="nb-row" role="group" aria-label="Helpful">
        <button className="nb-btn ghost nb-thumb" aria-pressed={v === "up"} onClick={() => setV("up")}><Ic i={ThumbsUpIcon} />Yes</button>
        <button className="nb-btn ghost nb-thumb" aria-pressed={v === "down"} onClick={() => setV("down")}><Ic i={ThumbsDownIcon} />No</button>
      </div>
      {v && (
        <div style={{ marginTop: 12 }}>
          <label className="nb-label" htmlFor="nb-tn">{v === "up" ? "What worked well?" : "What was missing?"}</label>
          <textarea id="nb-tn" className="nb-field" style={{ height: 80, padding: 12, resize: "none" }} value={note} onChange={(e) => setNote(e.target.value)} />
          <button className="nb-btn" style={{ marginTop: 10 }} onClick={() => setSent(true)}>Send</button>
        </div>
      )}
    </div>
  );
}

export function InviteTeammatesForm() {
  const [list, setList] = useState<string[]>([]);
  const [v, setV] = useState("");
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);
  const add = () => {
    const x = v.trim().toLowerCase();
    if (!x) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x)) { setErr("That email does not look right."); return; }
    if (list.includes(x)) { setErr("Already added."); return; }
    setList([...list, x]); setV(""); setErr("");
  };
  if (sent) return (<div className="nb nb-card" style={{ textAlign: "center" }}><b>{list.length} invite{list.length > 1 ? "s" : ""} sent</b><button className="nb-btn ghost" style={{ marginTop: 10 }} onClick={() => { setSent(false); setList([]); }}>Invite more</button></div>);
  return (
    <div className="nb nb-card">
      <b style={{ display: "block", marginBottom: 10 }}>Invite teammates</b>
      <div className="nb-inline nb-inline-row">
        <input className={"nb-field" + (err ? " bad" : "")} aria-label="Teammate email" aria-invalid={!!err} placeholder="name@work.com" value={v} onChange={(e) => { setV(e.target.value); setErr(""); }} onKeyDown={(e) => e.key === "Enter" && add()} />
        <button className="nb-btn ghost" onClick={add}>Add</button>
      </div>
      {err && <div className="nb-hint bad" role="alert">{err}</div>}
      <ul className="nb-results">{list.map((x) => (<li key={x} className="nb-inv"><span>{x}</span><button aria-label={`Remove ${x}`} onClick={() => setList(list.filter((y) => y !== x))}><Ic i={Cancel01Icon} s={14} /></button></li>))}</ul>
      <button className="nb-btn" style={{ width: "100%", marginTop: 12, justifyContent: "center" }} disabled={!list.length} onClick={() => setSent(true)}><Ic i={UserAdd01Icon} />Send invites</button>
    </div>
  );
}

export function ShippingAddressForm() {
  const [f, setF] = useState({ name: "", street: "", zip: "", city: "" });
  const [t, setT] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState(false);
  const e = { name: f.name.trim() ? "" : "Name is required.", street: f.street.trim() ? "" : "Street is required.", zip: /^\d{5,6}$/.test(f.zip) ? "" : "Enter a 5 or 6 digit code.", city: f.city.trim() ? "" : "City is required." } as Record<string, string>;
  const bad = (k: string) => t[k] && e[k];
  const label: Record<string, string> = { name: "Full name", street: "Street address", zip: "Postal code", city: "City" };
  if (done) return (<div className="nb nb-card" style={{ textAlign: "center" }}><b>Address saved</b><div className="nb-hint ok">{f.street}, {f.city} {f.zip}</div><button className="nb-btn ghost" style={{ marginTop: 10 }} onClick={() => { setDone(false); setF({ name: "", street: "", zip: "", city: "" }); setT({}); }}>Edit</button></div>);
  return (
    <form className="nb nb-card" noValidate onSubmit={(ev) => { ev.preventDefault(); setT({ name: true, street: true, zip: true, city: true }); if (!Object.values(e).some(Boolean)) setDone(true); }}>
      <b style={{ display: "block", marginBottom: 6 }}>Shipping address</b>
      {(["name", "street", "zip", "city"] as const).map((k) => (
        <div key={k} style={{ marginTop: 8 }}>
          <label className="nb-label" htmlFor={`nb-sa-${k}`}>{label[k]}</label>
          <input id={`nb-sa-${k}`} className={"nb-field" + (bad(k) ? " bad" : "")} aria-invalid={!!bad(k)} value={f[k]} inputMode={k === "zip" ? "numeric" : undefined} onChange={(x) => setF({ ...f, [k]: x.target.value })} onBlur={() => setT({ ...t, [k]: true })} />
          {bad(k) && <div className="nb-hint bad" role="alert">{e[k]}</div>}
        </div>
      ))}
      <button className="nb-btn" type="submit" style={{ width: "100%", marginTop: 14, justifyContent: "center" }}>Save address</button>
    </form>
  );
}

export function PasswordChangeForm() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [ok, setOk] = useState(false);
  const rules = [["8+ characters", a.length >= 8], ["A number", /\d/.test(a)], ["Passwords match", !!a && a === b]] as [string, boolean][];
  const all = rules.every((r) => r[1]);
  if (ok) return (<div className="nb nb-card" style={{ textAlign: "center" }}><b>Password updated</b><button className="nb-btn ghost" style={{ marginTop: 10 }} onClick={() => { setOk(false); setA(""); setB(""); }}>Change again</button></div>);
  return (
    <form className="nb nb-card" onSubmit={(e) => { e.preventDefault(); if (all) setOk(true); }}>
      <b style={{ display: "block", marginBottom: 8 }}>Change password</b>
      <label className="nb-label" htmlFor="nb-n1">New password</label>
      <input id="nb-n1" className="nb-field" type="password" autoComplete="new-password" value={a} onChange={(e) => setA(e.target.value)} />
      <label className="nb-label" htmlFor="nb-n2" style={{ marginTop: 10 }}>Confirm password</label>
      <input id="nb-n2" className="nb-field" type="password" autoComplete="new-password" value={b} onChange={(e) => setB(e.target.value)} />
      <ul className="nb-rules" aria-live="polite">{rules.map(([t, p]) => (<li key={t} data-ok={p ? "1" : "0"}><Ic i={p ? Tick02Icon : Cancel01Icon} s={14} />{t}</li>))}</ul>
      <button className="nb-btn" type="submit" disabled={!all} style={{ width: "100%", justifyContent: "center" }}>Update password</button>
    </form>
  );
}
