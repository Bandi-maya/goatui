"use client";
import "./NewBatch.css";
import "./NewBatchD.css";
import { useState, useRef } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Upload01Icon, File01Icon, PencilEdit01Icon, StarIcon, Add01Icon, MinusSignIcon, Search01Icon, Download01Icon, Tick02Icon, Cancel01Icon, ViewIcon, ViewOffIcon, Mail01Icon } from "@hugeicons/core-free-icons";
const Ic = ({ i, s = 16 }: { i: any; s?: number }) => <HugeiconsIcon icon={i} size={s} strokeWidth={2} aria-hidden="true" />;

export function TagInput() {
  const [tags, setTags] = useState<string[]>(["design", "ui"]);
  const [v, setV] = useState("");
  const add = () => { const x = v.trim().toLowerCase(); if (x && !tags.includes(x) && tags.length < 8) setTags([...tags, x]); setV(""); };
  return (
    <div className="nb nb-card">
      <label className="nb-label" htmlFor="nb-tags">Tags</label>
      <div className="nb-tagbox">
        {tags.map((x) => (<span key={x} className="nb-tag">{x}<button aria-label={`Remove ${x}`} onClick={() => setTags(tags.filter((y) => y !== x))}><Ic i={Cancel01Icon} s={12} /></button></span>))}
        <input id="nb-tags" value={v} placeholder={tags.length ? "" : "Add a tag"} onChange={(e) => setV(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(); } else if (e.key === "Backspace" && !v && tags.length) setTags(tags.slice(0, -1)); }} />
      </div>
      <div className="nb-hint">{tags.length}/8 · Enter to add</div>
    </div>
  );
}

export function PasswordStrengthInput() {
  const [v, setV] = useState("");
  const [show, setShow] = useState(false);
  const score = [v.length >= 8, /[A-Z]/.test(v), /\d/.test(v), /[^A-Za-z0-9]/.test(v)].filter(Boolean).length;
  const label = ["Too short", "Weak", "Fair", "Good", "Strong"][v ? score : 0];
  return (
    <div className="nb nb-card">
      <label className="nb-label" htmlFor="nb-pw">Password</label>
      <div className="nb-pwrow">
        <input id="nb-pw" className="nb-field" type={show ? "text" : "password"} value={v} onChange={(e) => setV(e.target.value)} placeholder="At least 8 characters" />
        <button className="nb-eye" aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} onClick={() => setShow(!show)}><Ic i={show ? ViewOffIcon : ViewIcon} s={18} /></button>
      </div>
      <div className="nb-meter" data-score={v ? score : 0}>{[0, 1, 2, 3].map((i) => <i key={i} data-on={v && i < score ? "1" : "0"} />)}</div>
      <div className="nb-hint" data-testid="pw-label">{label}</div>
    </div>
  );
}

export function QuantityStepper() {
  const [q, setQ] = useState(1);
  const clamp = (x: number) => Math.min(10, Math.max(1, x));
  return (
    <div className="nb nb-card">
      <span className="nb-label">Quantity</span>
      <div className="nb-step" role="group" aria-label="Quantity">
        <button aria-label="Decrease" disabled={q <= 1} onClick={() => setQ(clamp(q - 1))}><Ic i={MinusSignIcon} s={18} /></button>
        <input aria-label="Quantity value" inputMode="numeric" value={q} onChange={(e) => { const n = parseInt(e.target.value.replace(/\D/g, ""), 10); setQ(isNaN(n) ? 1 : clamp(n)); }} />
        <button aria-label="Increase" disabled={q >= 10} onClick={() => setQ(clamp(q + 1))}><Ic i={Add01Icon} s={18} /></button>
      </div>
      <div className="nb-hint">Min 1, max 10</div>
    </div>
  );
}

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

export function StarRatingInput() {
  const [r, setR] = useState(0);
  const [h, setH] = useState(0);
  const shown = h || r;
  const words = ["Tap a star", "Poor", "Fair", "Good", "Great", "Excellent"];
  return (
    <div className="nb nb-card">
      <span className="nb-label">Rate your experience</span>
      <div className="nb-stars" role="radiogroup" aria-label="Rating" onMouseLeave={() => setH(0)}>
        {[1, 2, 3, 4, 5].map((i) => (
          <button key={i} role="radio" aria-checked={r === i} aria-label={`${i} star${i > 1 ? "s" : ""}`} data-on={i <= shown ? "1" : "0"} onMouseEnter={() => setH(i)} onClick={() => setR(r === i ? 0 : i)}
            onKeyDown={(e) => { if (e.key === "ArrowRight") setR(Math.min(5, r + 1)); if (e.key === "ArrowLeft") setR(Math.max(0, r - 1)); }}><Ic i={StarIcon} s={26} /></button>
        ))}
      </div>
      <div className="nb-hint" data-testid="rate-word">{words[shown]}</div>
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

export function OtpCodeInput() {
  const N = 6;
  const [d, setD] = useState<string[]>(Array(N).fill(""));
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const code = d.join("");
  const put = (i: number, raw: string) => {
    const s = raw.replace(/\D/g, "");
    if (!s) { const n = [...d]; n[i] = ""; setD(n); return; }
    const n = [...d];
    s.slice(0, N - i).split("").forEach((c, k) => (n[i + k] = c));
    setD(n);
    refs.current[Math.min(N - 1, i + s.length)]?.focus();
  };
  return (
    <div className="nb nb-card">
      <span className="nb-label">Verification code</span>
      <div className="nb-otp" role="group" aria-label="6 digit code">
        {d.map((c, i) => (
          <input key={i} ref={(el) => { refs.current[i] = el; }} inputMode="numeric" autoComplete="one-time-code" aria-label={`Digit ${i + 1}`} value={c} data-filled={c ? "1" : "0"}
            onChange={(e) => put(i, e.target.value)}
            onKeyDown={(e) => { if (e.key === "Backspace" && !d[i] && i > 0) { refs.current[i - 1]?.focus(); } if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus(); if (e.key === "ArrowRight" && i < N - 1) refs.current[i + 1]?.focus(); }}
            onPaste={(e) => { e.preventDefault(); put(i, e.clipboardData.getData("text")); }} />
        ))}
      </div>
      <div className={"nb-hint" + (code.length === N ? " ok" : "")} data-testid="otp-state" aria-live="polite">{code.length === N ? "Code entered" : `${N - code.length} digits to go`}</div>
    </div>
  );
}

export function ColorSwatchPicker() {
  const sw = [["Blue", "217 91% 55%"], ["Green", "152 60% 40%"], ["Amber", "38 92% 50%"], ["Red", "0 72% 52%"], ["Slate", "215 16% 47%"]];
  const [i, setI] = useState(0);
  return (
    <div className="nb nb-card">
      <span className="nb-label">Accent colour</span>
      <div className="nb-swatches" role="radiogroup" aria-label="Accent colour">
        {sw.map(([n, c], k) => (
          <button key={n} role="radio" aria-checked={i === k} aria-label={n} style={{ ["--sw" as any]: `hsl(${c})` }} onClick={() => setI(k)}>{i === k && <Ic i={Tick02Icon} s={16} />}</button>
        ))}
      </div>
      <div className="nb-preview" style={{ ["--sw" as any]: `hsl(${sw[i][1]})` }}><i />Selected: <b data-testid="sw-name">{sw[i][0]}</b></div>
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

export function PriceRangeSlider() {
  const [v, setV] = useState(60);
  return (
    <div className="nb nb-card">
      <div className="nb-row" style={{ justifyContent: "space-between" }}><label className="nb-label" htmlFor="nb-pr-s">Max price</label><b data-testid="price">${v}</b></div>
      <input id="nb-pr-s" className="nb-range" type="range" min={10} max={200} step={5} value={v} onChange={(e) => setV(+e.target.value)} style={{ ["--p" as any]: `${((v - 10) / 190) * 100}%` }} />
      <div className="nb-row" style={{ justifyContent: "space-between" }}><span className="nb-hint">$10</span><span className="nb-hint">$200</span></div>
    </div>
  );
}

export function FileDropzone() {
  const [files, setFiles] = useState<{ n: string; s: number }[]>([]);
  const [over, setOver] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const add = (l: FileList | null) => { if (!l) return; setFiles((f) => [...f, ...Array.from(l).map((x) => ({ n: x.name, s: x.size }))].slice(0, 5)); };
  const size = (b: number) => (b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB");
  return (
    <div className="nb nb-card">
      <div className="nb-drop" data-over={over ? "1" : "0"} role="button" tabIndex={0} aria-label="Upload files" onClick={() => ref.current?.click()} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && ref.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}>
        <Ic i={Upload01Icon} s={22} /><b>Drop files or tap to browse</b><span className="nb-hint">Up to 5 files</span>
        <input ref={ref} type="file" multiple hidden data-testid="file" onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
      </div>
      <ul className="nb-results">{files.map((f, i) => (<li key={f.n + i} className="nb-inv"><span><Ic i={File01Icon} s={14} /> {f.n} · {size(f.s)}</span><button aria-label={`Remove ${f.n}`} onClick={() => setFiles(files.filter((_, k) => k !== i))}><Ic i={Cancel01Icon} s={14} /></button></li>))}</ul>
    </div>
  );
}
