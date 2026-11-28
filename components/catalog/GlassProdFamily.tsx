"use client";

import { useCallback, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass product surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap) UNMODIFIED: onboarding checklist, stats row,
   auth card. Panels are canvas glass; controls over the glass stay DOM.
   Theme-aware ink; responsive from the start; natural width, never
   stretched. Overlay content is always POSITIONED so it paints above the
   absolute canvas. */

const drawCap = (r: number) => ({ glass4, W, H }: any) => {
  const hw = W / 2 - 1, hh = H / 2 - 1;
  glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(r, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
};

/* ---------- onboarding checklist ---------- */

const TASKS = [
  { id: "install", label: "Install the CLI", done: true },
  { id: "theme", label: "Pick a theme", done: true },
  { id: "copy", label: "Copy your first component", done: true },
  { id: "ship", label: "Ship to production", done: false },
];

export function GlassChecklist() {
  const [items, setItems] = useState(TASKS);
  const done = items.filter((t) => t.done).length;
  const draw = useCallback(drawCap(20), []);
  const toggle = (id: string) =>
    setItems((cur) => cur.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  return (
    <div className="gpd-check-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 20 }} />
      <div className="gpd-check">
        <div className="gpd-check-head">
          <strong>Getting started</strong>
          <span aria-live="polite">{done}/{items.length}</span>
        </div>
        <div className="gpd-check-bar" role="progressbar" aria-valuenow={done} aria-valuemin={0} aria-valuemax={items.length} aria-label="Progress">
          <span style={{ width: (done / items.length) * 100 + "%" }} />
        </div>
        <ul role="list">
          {items.map((t) => (
            <li key={t.id}>
              <button className={"gpd-check-row" + (t.done ? " done" : "")} aria-pressed={t.done} onClick={() => toggle(t.id)}>
                <span className="gpd-check-box" aria-hidden="true">
                  {t.done && <svg viewBox="0 0 12 12" fill="none"><path d="M2.5 6.5 5 9l4.5-5" /></svg>}
                </span>
                {t.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- stats row ---------- */

const STATS = [
  { label: "Components", value: "622" },
  { label: "Themes", value: "18" },
  { label: "Downloads", value: "9.4k" },
  { label: "GitHub stars", value: "2.1k" },
];

function StatCard({ label, value }: { label: string; value: string }) {
  const draw = useCallback(drawCap(18), []);
  return (
    <div className="gpd-stat">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 18 }} />
      <div className="gpd-stat-body">
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    </div>
  );
}

export function GlassStatsRow() {
  return (
    <dl className="gpd-stats">
      {STATS.map((s) => (
        <StatCard key={s.label} label={s.label} value={s.value} />
      ))}
    </dl>
  );
}

/* ---------- auth card ---------- */

export function GlassAuthCard() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const draw = useCallback(drawCap(22), []);
  return (
    <div className="gpd-auth-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 22 }} />
      <div className="gpd-auth">
        <div className="gpd-auth-head">
          <img className="gpd-auth-logo" src="/goat-red/assets/goat-logo.png" alt="" aria-hidden="true" />
          <strong>Sign in to GOAT UI</strong>
          <p>Magic link, no password.</p>
        </div>
        {sent ? (
          <div className="gpd-auth-sent" role="status">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10.5 8.5 15 16 6" /></svg>
            Link sent to <strong>{email}</strong>
          </div>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); if (ok) setSent(true); }}
            className="gpd-auth-form"
          >
            <label htmlFor="gpd-email">Email</label>
            <input
              id="gpd-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@studio.com"
              autoComplete="email"
            />
            <button className="gpd-auth-btn" type="submit" disabled={!ok}>Send magic link</button>
          </form>
        )}
      </div>
    </div>
  );
}
