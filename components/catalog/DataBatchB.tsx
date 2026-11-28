"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon, Copy01Icon, Tick01Icon, ViewIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons";
import "./DataBatchB.css";

/* ================================================================
   DataBatchB - 10 data-display components for GOAT UI.
   All colours from the site theme variables; every control works.
   ================================================================ */

/* ============ 01 Activity timeline ============ */

const EVENTS = [
  { id: 1, kind: "comment", who: "Meera", what: "commented on Q4 budget draft", when: "09:12" },
  { id: 2, kind: "mention", who: "Kabir", what: "mentioned you in Launch plan", when: "08:47" },
  { id: 3, kind: "comment", who: "Rhea", what: "replied to your comment", when: "Yesterday" },
  { id: 4, kind: "system", who: "System", what: "Weekly report is ready", when: "Yesterday" },
  { id: 5, kind: "mention", who: "Dev", what: "assigned you Review pricing page", when: "Mon" },
];

export function ActivityTimeline() {
  const [filter, setFilter] = React.useState("all");
  const kinds = ["all", "comment", "mention", "system"];
  const rows = EVENTS.filter((e) => filter === "all" || e.kind === filter);
  return (
    <div className="dd2-stage">
      <div className="dd2-card">
        <header><h3>Activity</h3></header>
        <div className="dd2-chips" role="tablist">
          {kinds.map((k) => (
            <button key={k} type="button" role="tab" aria-selected={filter === k}
              className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>
              {k[0].toUpperCase() + k.slice(1)}
            </button>
          ))}
        </div>
        <ol className="dd2-timeline">
          {rows.map((e) => (
            <li key={e.id}>
              <span className={"dd2-node " + e.kind} aria-hidden />
              <div>
                <p><strong>{e.who}</strong> {e.what}</p>
                <time>{e.when}</time>
              </div>
            </li>
          ))}
          {!rows.length && <li className="dd2-empty">Nothing in this filter.</li>}
        </ol>
      </div>
    </div>
  );
}

/* ============ 02 Steps stepper ============ */

const STEPS = ["Account", "Profile", "Team", "Done"];

export function StepsStepper() {
  const [step, setStep] = React.useState(1);
  return (
    <div className="dd2-stage">
      <div className="dd2-card">
        <header><h3>Set up workspace</h3><span className="dd2-muted">Step {step + 1} of {STEPS.length}</span></header>
        <ol className="dd2-steps">
          {STEPS.map((s, i) => (
            <li key={s} className={i < step ? "done" : i === step ? "now" : ""}>
              <button type="button" onClick={() => setStep(i)} aria-current={i === step ? "step" : undefined}>
                <span className="n">{i < step ? "✓" : i + 1}</span>
                <span className="t">{s}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="dd2-stepnav">
          <button type="button" className="dd2-outline" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>Back</button>
          <button type="button" className="dd2-primary" onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}>
            {step === STEPS.length - 1 ? "Finish" : "Continue"}
          </button>
        </div>
        <p className="dd2-readout" aria-live="polite">{step === STEPS.length - 1 ? "Last step - review and finish." : `Now editing: ${STEPS[step]}.`}</p>
      </div>
    </div>
  );
}

/* ============ 03 Description grid ============ */

const DESCR = [
  ["Order", "#GH-88214"], ["Placed", "24 Nov 2026, 11:42"], ["Payment", "UPI · paid"],
  ["Delivery", "28–30 Nov"], ["Address", "Flat 4B, Lake View Rd, Pune 411001"], ["Contact", "+91 98•• •••843"],
];

export function DescriptionGrid() {
  const [copied, setCopied] = React.useState<string | null>(null);
  return (
    <div className="dd2-stage">
      <div className="dd2-card">
        <header><h3>Order details</h3><span className="dd2-muted">tap a value to copy</span></header>
        <dl className="dd2-descr">
          {DESCR.map(([k, v]) => (
            <button key={k} type="button" className="dd2-descr-row"
              onClick={async () => { try { await navigator.clipboard.writeText(v); } catch {} setCopied(k); setTimeout(() => setCopied(null), 1200); }}>
              <dt>{k}</dt>
              <dd>{v} {copied === k && <span className="dd2-copied"><HugeiconsIcon icon={Tick01Icon} size={12} /> Copied</span>}</dd>
            </button>
          ))}
        </dl>
      </div>
    </div>
  );
}

/* ============ 04 Mini calendar ============ */

const EVENT_DAYS = [3, 7, 14, 21, 27];

export function MiniCalendar() {
  const [offset, setOffset] = React.useState(0);
  const base = new Date();
  const view = new Date(base.getFullYear(), base.getMonth() + offset, 1);
  const [sel, setSel] = React.useState<number | null>(base.getDate());
  const year = view.getFullYear(), month = view.getMonth();
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const isThisMonth = offset === 0;
  const label = view.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  return (
    <div className="dd2-stage">
      <div className="dd2-card">
        <header>
          <h3>{label}</h3>
          <div className="dd2-calnav">
            <button type="button" aria-label="Previous month" onClick={() => setOffset((o) => o - 1)}><HugeiconsIcon icon={ArrowLeft01Icon} size={15} /></button>
            <button type="button" aria-label="Next month" onClick={() => setOffset((o) => o + 1)}><HugeiconsIcon icon={ArrowRight01Icon} size={15} /></button>
          </div>
        </header>
        <div className="dd2-cal" role="grid" aria-label={label}>
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <span key={i} className="h">{d}</span>)}
          {Array.from({ length: first }).map((_, i) => <span key={"x" + i} />)}
          {Array.from({ length: days }).map((_, i) => {
            const d = i + 1;
            const hasEvent = isThisMonth && EVENT_DAYS.includes(d);
            const isToday = isThisMonth && d === base.getDate();
            return (
              <button key={d} type="button" role="gridcell" aria-selected={sel === d}
                className={(sel === d ? "sel " : "") + (isToday ? "today " : "") + (hasEvent ? "ev" : "")}
                onClick={() => setSel(d)}>{d}</button>
            );
          })}
        </div>
        <p className="dd2-readout" aria-live="polite">
          {sel === null ? "Pick a day." : isThisMonth && EVENT_DAYS.includes(sel)
            ? `${sel} ${label.split(" ")[0]}: 2 events - design review, team lunch.`
            : `${sel} ${label.split(" ")[0]}: nothing planned.`}
        </p>
      </div>
    </div>
  );
}

/* ============ 05 Content carousel ============ */

const SLIDES = [
  { t: "Getting started", d: "Create your first project in under a minute.", h: 217 },
  { t: "Invite the team", d: "Share a link; no accounts needed to view.", h: 160 },
  { t: "Automate", d: "Rules run while you sleep. Check the log anytime.", h: 38 },
];

export function ContentCarousel() {
  const [i, setI] = React.useState(0);
  const drag = React.useRef<number | null>(null);
  const go = (d: number) => setI((x) => Math.max(0, Math.min(SLIDES.length - 1, x + d)));
  return (
    <div className="dd2-stage">
      <div className="dd2-card">
        <header><h3>What is new</h3><span className="dd2-muted">{i + 1} / {SLIDES.length}</span></header>
        <div className="dd2-carousel"
          onPointerDown={(e) => { drag.current = e.clientX; }}
          onPointerUp={(e) => { if (drag.current === null) return; const dx = e.clientX - drag.current; drag.current = null; if (dx < -40) go(1); if (dx > 40) go(-1); }}>
          <div className="dd2-track">
            {SLIDES.map((s) => (
              <div key={s.t} className={"dd2-slide" + (SLIDES.indexOf(s) === i ? " on" : "")} style={{ ["--h" as string]: s.h }} aria-hidden={SLIDES.indexOf(s) !== i}>
                <b>{s.t}</b>
                <span>{s.d}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="dd2-carnav">
          <button type="button" aria-label="Previous" disabled={i === 0} onClick={() => go(-1)}><HugeiconsIcon icon={ArrowLeft01Icon} size={15} /></button>
          <span className="dd2-dots" aria-hidden>{SLIDES.map((_, d) => <i key={d} className={d === i ? "on" : ""} onClick={() => setI(d)} />)}</span>
          <button type="button" aria-label="Next" disabled={i === SLIDES.length - 1} onClick={() => go(1)}><HugeiconsIcon icon={ArrowRight01Icon} size={15} /></button>
        </div>
      </div>
    </div>
  );
}

/* ============ 06 Chip filter group ============ */

const TAGS = ["Design", "Code", "Docs", "Research"];
const RESOURCES = [
  { name: "Button audit notes", tag: "Design" },
  { name: "API rate limiting", tag: "Code" },
  { name: "Onboarding rewrite", tag: "Docs" },
  { name: "Competitor teardown", tag: "Research" },
  { name: "Dark mode tokens", tag: "Design" },
  { name: "Search indexing", tag: "Code" },
];

export function ChipFilterGroup() {
  const [on, setOn] = React.useState<string[]>([]);
  const rows = RESOURCES.filter((r) => !on.length || on.includes(r.tag));
  const flip = (t: string) => setOn((o) => (o.includes(t) ? o.filter((x) => x !== t) : [...o, t]));
  return (
    <div className="dd2-stage">
      <div className="dd2-card">
        <header><h3>Library</h3><span className="dd2-muted">{rows.length} of {RESOURCES.length}</span></header>
        <div className="dd2-chips">
          {TAGS.map((t) => (
            <button key={t} type="button" aria-pressed={on.includes(t)} className={on.includes(t) ? "on" : ""}
              onClick={() => flip(t)}>{t}</button>
          ))}
        </div>
        <ul className="dd2-reslist">
          {rows.map((r) => (
            <li key={r.name}><strong>{r.name}</strong><span className="dd2-tag">{r.tag}</span></li>
          ))}
          {!rows.length && <li className="dd2-empty">No matches. Clear a filter.</li>}
        </ul>
      </div>
    </div>
  );
}

/* ============ 07 Order tracker ============ */

const PHASES = ["Placed", "Packed", "Shipped", "Out for delivery", "Delivered"];

export function OrderTracker() {
  const [phase, setPhase] = React.useState(2);
  return (
    <div className="dd2-stage">
      <div className="dd2-card">
        <header><h3>Order #GH-88214</h3><span className="dd2-muted">{PHASES[phase]}</span></header>
        <div className="dd2-trackbar" role="img" aria-label={`Order status: ${PHASES[phase]}`}>
          <div className="dd2-trackfill" style={{ width: (phase / (PHASES.length - 1)) * 100 + "%" }} />
          {PHASES.map((p, i) => (
            <button key={p} type="button" className={"dd2-stop " + (i < phase ? "past" : i === phase ? "now" : "")}
              aria-label={"Set status: " + p} onClick={() => setPhase(i)} style={{ left: (i / (PHASES.length - 1)) * 100 + "%" }} />
          ))}
        </div>
        <div className="dd2-tracklabels">
          <span>{PHASES[0]}</span><span>{PHASES[PHASES.length - 1]}</span>
        </div>
        <p className="dd2-readout" aria-live="polite">
          {phase < PHASES.length - 1 ? `Currently: ${PHASES[phase]}. Expected delivery 30 Nov.` : "Delivered. Enjoy!"}
        </p>
      </div>
    </div>
  );
}

/* ============ 08 Segmented storage ============ */

const STORAGE = [
  { name: "Photos", gb: 42, h: 217 },
  { name: "Docs", gb: 18, h: 160 },
  { name: "Backups", gb: 27, h: 38 },
  { name: "Other", gb: 6, h: 200 },
];

export function SegmentedStorage() {
  const [hov, setHov] = React.useState<string | null>(null);
  const total = 128;
  const used = STORAGE.reduce((s, x) => s + x.gb, 0);
  return (
    <div className="dd2-stage">
      <div className="dd2-card">
        <header><h3>Storage</h3><b className="dd2-pct">{used} / {total} GB</b></header>
        <div className="dd2-storagebar" role="img" aria-label={`${used} of ${total} GB used`}>
          {STORAGE.map((s) => (
            <i key={s.name} className={hov === s.name ? "hov" : ""} style={{ width: (s.gb / total) * 100 + "%", ["--h" as string]: s.h }} />
          ))}
        </div>
        <ul className="dd2-storagelist">
          {STORAGE.map((s) => (
            <li key={s.name} onPointerEnter={() => setHov(s.name)} onPointerLeave={() => setHov(null)}>
              <i style={{ ["--h" as string]: s.h }} />{s.name}<b>{s.gb} GB</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ============ 09 Copy field list ============ */

const FIELDS = [
  { k: "Publishable key", v: "pk_live_51N8Kd2eZvKYlo2C0" },
  { k: "Secret key", v: "sk_live_••••••••••••••••••••••••", secret: true },
  { k: "Webhook URL", v: "https://api.example.com/hooks/pay" },
];

export function CopyFieldList() {
  const [revealed, setRevealed] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState<string | null>(null);
  return (
    <div className="dd2-stage">
      <div className="dd2-card">
        <header><h3>API credentials</h3></header>
        <ul className="dd2-fields">
          {FIELDS.map((f) => (
            <li key={f.k}>
              <div className="dd2-fieldmeta">
                <strong>{f.k}</strong>
                <code>{f.secret && revealed !== f.k ? "•".repeat(18) : f.v}</code>
              </div>
              {f.secret && (
                <button type="button" className="dd2-iconbtn" aria-label={revealed === f.k ? "Hide " + f.k : "Reveal " + f.k}
                  onClick={() => setRevealed((r) => (r === f.k ? null : f.k))}>
                  <HugeiconsIcon icon={revealed === f.k ? ViewOffSlashIcon : ViewIcon} size={15} />
                </button>
              )}
              <button type="button" className={"dd2-iconbtn" + (copied === f.k ? " ok" : "")} aria-label={"Copy " + f.k}
                onClick={async () => { try { await navigator.clipboard.writeText(f.v); } catch {} setCopied(f.k); setTimeout(() => setCopied(null), 1200); }}>
                <HugeiconsIcon icon={copied === f.k ? Tick01Icon : Copy01Icon} size={15} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ============ 10 Member roster ============ */

const MEMBERS = [
  { name: "Anita Krishnan", role: "Owner", online: true },
  { name: "Rohit Sen", role: "Editor", online: true },
  { name: "Tara Verma", role: "Editor", online: false },
  { name: "Manav Joshi", role: "Viewer", online: false },
];
const ROLES = ["Owner", "Editor", "Viewer"];

export function MemberRoster() {
  const [list, setList] = React.useState(MEMBERS);
  return (
    <div className="dd2-stage">
      <div className="dd2-card">
        <header><h3>Team</h3><span className="dd2-muted">{list.filter((m) => m.online).length} online</span></header>
        <ul className="dd2-roster">
          {list.map((m) => (
            <li key={m.name}>
              <span className={"dd2-face" + (m.online ? " online" : "")} aria-hidden>{m.name.split(" ").map((w) => w[0]).join("")}</span>
              <div><strong>{m.name}</strong><span>{m.online ? "Active now" : "Away"}</span></div>
              <select aria-label={"Role for " + m.name} value={m.role}
                onChange={(e) => setList((l) => l.map((x) => (x.name === m.name ? { ...x, role: e.target.value } : x)))}>
                {ROLES.map((r) => <option key={r}>{r}</option>)}
              </select>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
