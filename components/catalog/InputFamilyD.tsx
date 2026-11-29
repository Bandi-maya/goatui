"use client";
import "./NewBatch.css";
import "./NewBatchD.css";
import { useState, useRef } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Upload01Icon, File01Icon, PencilEdit01Icon, StarIcon, Add01Icon, MinusSignIcon, Search01Icon, Download01Icon, Tick02Icon, Cancel01Icon, ViewIcon, ViewOffIcon, Mail01Icon } from "@hugeicons/core-free-icons";
const Ic = ({ i, s = 16 }: { i: any; s?: number }) => <HugeiconsIcon icon={i} size={s} strokeWidth={2} aria-hidden="true" />;

export function ClearableSearchInput() {
  const [v, setV] = useState("");
  const items = ["Dashboard", "Billing", "Team members", "API keys", "Notifications", "Security"];
  const r = items.filter((x) => x.toLowerCase().includes(v.trim().toLowerCase()));
  return (
    <div className="nb nb-card">
      <div className="nb-pwrow nb-sr">
        <span className="nb-inl-ic"><Ic i={Search01Icon} /></span>
        <input className="nb-field" style={{ paddingLeft: 38 }} aria-label="Search settings" placeholder="Search settings" value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => e.key === "Escape" && setV("")} />
        {v && <button className="nb-eye" aria-label="Clear search" onClick={() => setV("")}><Ic i={Cancel01Icon} s={16} /></button>}
      </div>
      <ul className="nb-results" aria-live="polite">{r.length ? r.map((x) => <li key={x}>{x}</li>) : <li className="nb-hint">No matches</li>}</ul>
    </div>
  );
}

export function CharCountTextarea() {
  const max = 140;
  const [v, setV] = useState("");
  const left = max - v.length;
  return (
    <div className="nb nb-card">
      <label className="nb-label" htmlFor="nb-cc">Short bio</label>
      <textarea id="nb-cc" className="nb-field" style={{ height: 96, padding: 12, resize: "none" }} value={v} maxLength={max} onChange={(e) => setV(e.target.value)} placeholder="Tell us a little about you" />
      <div className={"nb-hint" + (left <= 20 ? " bad" : "")} data-testid="cc" aria-live="polite">{left} characters left</div>
    </div>
  );
}

export function InlineEditText() {
  const [val, setVal] = useState("Quarterly design review");
  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState(val);
  const commit = () => { const x = draft.trim(); if (x) setVal(x); else setDraft(val); setEdit(false); };
  return (
    <div className="nb nb-card">
      <span className="nb-label">Project title</span>
      {edit ? (
        <input className="nb-field" autoFocus aria-label="Project title" value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={commit}
          onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") { setDraft(val); setEdit(false); } }} />
      ) : (
        <button className="nb-inline-edit" onClick={() => { setDraft(val); setEdit(true); }} aria-label={`Edit title: ${val}`}><span>{val}</span><Ic i={PencilEdit01Icon} s={16} /></button>
      )}
      <div className="nb-hint">Enter saves, Esc cancels</div>
    </div>
  );
}

