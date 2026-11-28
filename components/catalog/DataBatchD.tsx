"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon, ArrowRight01Icon, CopyIcon, Tick02Icon, Clock01Icon } from "@hugeicons/core-free-icons";
import "./DataBatchD.css";

/* ================================================================
   DataBatchD - 3 more data-display components (batch 4).
   Theme variables only; phone-tight responsive; Hugeicons.
   ================================================================ */

/* ============ 01 Changelog list ============ */

type LogEntry = { v: string; date: string; tag: "New" | "Fix" | "Tune"; text: string };

const CHANGELOG: { month: string; entries: LogEntry[] }[] = [
  { month: "November", entries: [
    { v: "2.4.0", date: "Nov 24", tag: "New", text: "Catalog search now matches aliases and tags." },
    { v: "2.3.2", date: "Nov 12", tag: "Fix", text: "Charts no longer clip labels at 360px." },
    { v: "2.3.1", date: "Nov 04", tag: "Tune", text: "Faster first paint on component pages." },
  ] },
  { month: "October", entries: [
    { v: "2.3.0", date: "Oct 27", tag: "New", text: "Data-display batch shipped with 30 components." },
    { v: "2.2.1", date: "Oct 09", tag: "Fix", text: "Dark mode contrast on muted rows." },
  ] },
];

const TAG_CLASS: Record<LogEntry["tag"], string> = { New: "new", Fix: "fix", Tune: "tune" };

export function ChangelogList() {
  const [filter, setFilter] = React.useState("All");
  const tags = ["All", "New", "Fix", "Tune"];
  return (
    <div className="dd4-stage">
      <div className="dd4-card">
        <header><h3>Changelog</h3><span className="dd4-muted">{CHANGELOG.reduce((n, m) => n + m.entries.length, 0)} entries</span></header>
        <div className="dd4-chips" role="tablist" aria-label="Filter by type">
          {tags.map((t) => (
            <button key={t} type="button" role="tab" aria-selected={filter === t}
              className={filter === t ? "on" : ""} onClick={() => setFilter(t)}>{t}</button>
          ))}
        </div>
        {CHANGELOG.map((m) => {
          const shown = m.entries.filter((e) => filter === "All" || e.tag === filter);
          if (!shown.length) return null;
          return (
            <section key={m.month}>
              <h4>{m.month}</h4>
              <ul className="dd4-log">
                {shown.map((e) => (
                  <li key={e.v}>
                    <span className={"dd4-tag " + TAG_CLASS[e.tag]}>{e.tag}</span>
                    <span className="dd4-log-body">
                      <strong>{e.v}</strong>
                      <span className="dd4-muted">{e.date}</span>
                      <p>{e.text}</p>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <p className="dd4-readout" aria-live="polite">Showing {filter === "All" ? "everything" : "only " + filter.toLowerCase() + " entries"}.</p>
      </div>
    </div>
  );
}

/* ============ 02 Color swatch grid ============ */

const SWATCHES = [
  { name: "Background", hex: "#FFFFFF", css: "hsl(var(--background))" },
  { name: "Card", hex: "#FFFFFF", css: "hsl(var(--card))" },
  { name: "Primary", hex: "#2563EB", css: "hsl(var(--primary))" },
  { name: "Secondary", hex: "#F1F5F9", css: "hsl(var(--secondary))" },
  { name: "Muted text", hex: "#64748B", css: "hsl(var(--muted-foreground))" },
  { name: "Border", hex: "#E2E8F0", css: "hsl(var(--border))" },
  { name: "Destructive", hex: "#DC2626", css: "hsl(var(--destructive))" },
  { name: "Accent", hex: "#F8FAFC", css: "hsl(var(--accent))" },
];

export function ColorSwatchGrid() {
  const [copied, setCopied] = React.useState<string | null>(null);
  const copy = (s: (typeof SWATCHES)[number]) => {
    try { navigator.clipboard?.writeText(s.css); } catch { /* clipboard optional */ }
    setCopied(s.name);
    window.setTimeout(() => setCopied((c) => (c === s.name ? null : c)), 1400);
  };
  return (
    <div className="dd4-stage">
      <div className="dd4-card">
        <header><h3>Theme tokens</h3><span className="dd4-muted">tap to copy</span></header>
        <div className="dd4-swatches">
          {SWATCHES.map((s) => (
            <button key={s.name} type="button" className="dd4-swatch" onClick={() => copy(s)}
              aria-label={"Copy " + s.name + " token " + s.css}>
              <span className="dd4-chip" style={{ background: s.css }} />
              <span className="dd4-sw-info">
                <strong>{s.name}</strong>
                <code>{s.css}</code>
              </span>
              <span className="dd4-sw-act">
                <HugeiconsIcon icon={copied === s.name ? Tick02Icon : CopyIcon} size={14} />
              </span>
            </button>
          ))}
        </div>
        <p className="dd4-readout" aria-live="polite">{copied ? "Copied " + copied + "." : "Eight tokens in this theme."}</p>
      </div>
    </div>
  );
}

/* ============ 03 Version history list ============ */

const VERSIONS = [
  { id: "v9", who: "You", when: "10:42", note: "Tightened mobile spacing", size: "18 KB", current: true },
  { id: "v8", who: "Meera", when: "09:15", note: "Added dark palette pass", size: "18 KB", current: false },
  { id: "v7", who: "You", when: "Yesterday", note: "New chart batch merged", size: "17 KB", current: false },
  { id: "v6", who: "Kabir", when: "Yesterday", note: "Copy review on empty states", size: "16 KB", current: false },
];

export function VersionHistoryList() {
  const [open, setOpen] = React.useState(true);
  const [restored, setRestored] = React.useState<string | null>(null);
  return (
    <div className="dd4-stage">
      <div className="dd4-card">
        <header>
          <h3>Version history</h3>
          <button type="button" className="dd4-mini" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <HugeiconsIcon icon={open ? ArrowDown01Icon : ArrowRight01Icon} size={12} /> {open ? "Hide" : "Show"}
          </button>
        </header>
        {open && (
          <ul className="dd4-versions">
            {VERSIONS.map((v) => (
              <li key={v.id} className={restored === v.id ? "restored" : ""}>
                <span className="dd4-ver-dot" aria-hidden />
                <span className="dd4-ver-body">
                  <strong>{v.id}{v.current ? " - current" : ""}</strong>
                  <span className="dd4-muted"><HugeiconsIcon icon={Clock01Icon} size={11} /> {v.who} - {v.when} - {v.size}</span>
                  <span className="dd4-ver-note">{v.note}</span>
                </span>
                {!v.current && (
                  <button type="button" className="dd4-mini" disabled={restored === v.id}
                    onClick={() => setRestored(v.id)}>{restored === v.id ? "Restored" : "Restore"}</button>
                )}
              </li>
            ))}
          </ul>
        )}
        <p className="dd4-readout" aria-live="polite">
          {restored ? "Restored " + restored + " as the working copy." : VERSIONS.length + " versions kept."}
        </p>
      </div>
    </div>
  );
}
