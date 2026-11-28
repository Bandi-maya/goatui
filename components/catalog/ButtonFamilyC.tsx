"use client";
import "./NewBatch.css";
import "./NewBatchC.css";
import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon, Tick02Icon, Delete02Icon, FilterHorizontalIcon, Search01Icon } from "@hugeicons/core-free-icons";
const Ic = ({ i, s = 16 }: { i: any; s?: number }) => <HugeiconsIcon icon={i} size={s} strokeWidth={2} aria-hidden="true" />;

export function MultiSelectFilterButton() {
  const all = ["Design", "Engineering", "Marketing", "Support"];
  const [sel, setSel] = useState<string[]>(["Design"]);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const shown = all.filter((t) => t.toLowerCase().includes(q.trim().toLowerCase()));
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", h); document.addEventListener("keydown", k);
    return () => { document.removeEventListener("pointerdown", h); document.removeEventListener("keydown", k); };
  }, []);
  const toggle = (t: string) => setSel(sel.includes(t) ? sel.filter((x) => x !== t) : [...sel, t]);
  return (
    <div className="nb" style={{ minHeight: open ? 320 : 0, transition: "min-height 200ms cubic-bezier(0.23,1,0.32,1)", display: "grid", justifyItems: "center", alignContent: "start" }}>
      <div ref={ref} style={{ position: "relative" }}>
        <button className="nb-btn ghost" aria-haspopup="listbox" aria-expanded={open} onClick={() => { setOpen(!open); setQ(""); }}>
          <Ic i={FilterHorizontalIcon} />Teams
          {sel.length > 0 && <span className="nb-badge" key={sel.length}>{sel.length}</span>}
          <Ic i={ArrowDown01Icon} s={14} />
        </button>
        {open && (
          <div className="nb-menu" role="listbox" aria-multiselectable="true">
            <div className="nb-menu-search"><Ic i={Search01Icon} s={16} /><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search teams…" aria-label="Search teams" onKeyDown={(e) => { if (e.key === "Enter" && shown[0]) toggle(shown[0]); }} /></div>
            {shown.length === 0 && <div className="nb-menu-empty">No team matches</div>}
            {shown.map((t) => (
              <button key={t} role="option" aria-selected={sel.includes(t)} onClick={() => toggle(t)}>
                <span className="nb-chk" aria-hidden="true" data-on={sel.includes(t)}>{sel.includes(t) && <Ic i={Tick02Icon} s={14} />}</span>
                <span style={{ flex: 1 }}>{t}</span>
              </button>
            ))}
            <button onClick={() => setSel([])} style={{ color: "hsl(var(--muted-foreground))" }}>Clear all</button>
          </div>
        )}
      </div>
      <div className="nb-hint" aria-live="polite" style={{ marginTop: 12 }}>{sel.length ? sel.join(", ") : "No teams selected"}</div>
    </div>
  );
}

export function InlineConfirmButton() {
  const [armed, setArmed] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(false), 3500); return () => clearTimeout(t); }, [armed]);
  if (gone) return (<div className="nb" style={{ textAlign: "center" }}><div className="nb-hint ok">Project deleted</div><button className="nb-btn ghost" onClick={() => { setGone(false); setArmed(false); }}>Restore demo</button></div>);
  return (
    <div className="nb" style={{ display: "grid", placeItems: "center", minHeight: 100 }}>
      <div className="nb-inline-confirm" data-armed={armed}>
        <button className="nb-btn ghost del" onClick={() => !armed && setArmed(true)} aria-label={armed ? "Delete project, confirm" : "Delete project"}>
          <Ic i={Delete02Icon} />{armed ? "Sure?" : "Delete project"}
        </button>
        <span className="nb-ic-actions" aria-hidden={!armed}>
          <button className="nb-btn" tabIndex={armed ? 0 : -1} style={{ background: "hsl(var(--destructive))", color: "hsl(var(--destructive-foreground, 0 0% 100%))" }} onClick={() => setGone(true)}>Yes</button>
          <button className="nb-btn ghost" tabIndex={armed ? 0 : -1} onClick={() => setArmed(false)}>No</button>
        </span>
      </div>
    </div>
  );
}
