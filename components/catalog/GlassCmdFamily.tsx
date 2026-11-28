"use client";

import { useCallback, useMemo, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass app surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap) UNMODIFIED: command palette, notification
   center, empty state. Panels are canvas glass; controls over the glass stay
   DOM. Theme-aware ink; responsive from the start; natural width, never
   stretched. Overlay content is always POSITIONED so it paints above the
   absolute canvas. */

const drawCap = (r: number) => ({ glass4, W, H }: any) => {
  const hw = W / 2 - 1, hh = H / 2 - 1;
  glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(r, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
};

/* ---------- command palette ---------- */

const ACTIONS = [
  { id: "new", label: "New component", hint: "N" },
  { id: "theme", label: "Change theme", hint: "T" },
  { id: "copy", label: "Copy install command", hint: "C" },
  { id: "docs", label: "Open docs", hint: "D" },
];

export function GlassCommandPalette() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const draw = useCallback(drawCap(18), []);
  const matches = useMemo(
    () => ACTIONS.filter((a) => a.label.toLowerCase().includes(q.toLowerCase())),
    [q]
  );
  return (
    <div className="gcm-palette-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 18 }} />
      <div className="gcm-palette" role="dialog" aria-label="Command palette">
        <div className="gcm-search">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="5" /><path d="m11 11 3.5 3.5" /></svg>
          <input
            value={q}
            onChange={(e) => { setQ(e.target.value); setActive(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, matches.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
            }}
            placeholder="Type a command..."
            aria-label="Search commands"
            role="combobox"
            aria-expanded="true"
            aria-activedescendant={matches[active] ? "gcm-item-" + matches[active].id : undefined}
          />
          <kbd>ESC</kbd>
        </div>
        <ul className="gcm-list" role="listbox" aria-label="Commands">
          {matches.length === 0 && <li className="gcm-none">No commands match.</li>}
          {matches.map((a, i) => (
            <li key={a.id}>
              <button
                id={"gcm-item-" + a.id}
                role="option"
                aria-selected={i === active}
                className={"gcm-item" + (i === active ? " active" : "")}
                onMouseEnter={() => setActive(i)}
              >
                {a.label}
                <kbd>{a.hint}</kbd>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- notification center ---------- */

const NOTES = [
  { id: 1, title: "Component copied", body: "GlassCard is on your clipboard.", time: "2m", unread: true },
  { id: 2, title: "Theme updated", body: "Leather Black is now live.", time: "1h", unread: true },
  { id: 3, title: "Welcome", body: "Your library is ready to browse.", time: "2d", unread: false },
];

export function GlassNotificationCenter() {
  const [items, setItems] = useState(NOTES);
  const draw = useCallback(drawCap(20), []);
  const readAll = () => setItems((cur) => cur.map((n) => ({ ...n, unread: false })));
  const unread = items.filter((n) => n.unread).length;
  return (
    <div className="gcm-notes-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 20 }} />
      <section className="gcm-notes" aria-label="Notifications">
        <header className="gcm-notes-head">
          <strong>Notifications</strong>
          <button className="gcm-readall" onClick={readAll} disabled={!unread}>
            Mark all read{unread ? ` (${unread})` : ""}
          </button>
        </header>
        <ul role="list">
          {items.map((n) => (
            <li key={n.id} className={"gcm-note" + (n.unread ? " unread" : "")}>
              <span className="gcm-dot" aria-hidden="true" />
              <div>
                <p className="gcm-note-title">{n.title}</p>
                <p className="gcm-note-body">{n.body}</p>
              </div>
              <time>{n.time}</time>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* ---------- empty state ---------- */

export function GlassEmptyState({ onReset }: { onReset?: () => void }) {
  const draw = useCallback(drawCap(20), []);
  return (
    <div className="gcm-empty-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 20 }} />
      <div className="gcm-empty">
        <span className="gcm-empty-icon" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none"><rect x="5" y="8" width="22" height="16" rx="4" /><path d="M11 16h10M16 11v10" /></svg>
        </span>
        <strong>No components match</strong>
        <p>Try a different search, or clear the filters to see everything.</p>
        <button className="gcm-empty-btn" onClick={onReset}>Clear filters</button>
      </div>
    </div>
  );
}
