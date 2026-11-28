"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass workflow surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap) UNMODIFIED: kanban column, tag input, avatar
   group. Panels are canvas glass; chips, cards and buttons layered over the
   glass stay DOM-translucent. Theme-aware ink; responsive from the start.
   Panel heights come from hidden measure nodes (the measure rule must stay
   AFTER the overlay rule in the CSS file). */

function useMeasuredHeight(fallback: number): [React.RefObject<HTMLDivElement | null>, number] {
  const ref = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(fallback);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => {
      const next = el.offsetHeight || fallback;
      setH((prev) => (prev === next ? prev : next));
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fallback]);
  return [ref, h];
}

const drawCap = (r: number) => ({ glass4, W, H }: any) => {
  const hw = W / 2 - 1, hh = H / 2 - 1;
  glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(r, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
};

/* ---------- kanban column ---------- */

const CARDS = [
  { id: "c1", title: "Polish theme switcher", tag: "Design" },
  { id: "c2", title: "Ship catalog search", tag: "Feature" },
  { id: "c3", title: "Fix mobile overflow", tag: "Bug" },
];

function KanbanBody({ done, onToggle, measure }: { done: string[]; onToggle?: (id: string) => void; measure?: boolean }) {
  return (
    <>
      <header className="gfl-kanban-head">
        <strong>In progress</strong>
        <span className="gfl-kanban-count" aria-label={measure ? undefined : `${CARDS.length} cards`}>{CARDS.length}</span>
      </header>
      <div className="gfl-kanban-list">
        {CARDS.map((c) => (
          <article key={c.id} className={"gfl-card" + (done.includes(c.id) ? " done" : "")}>
            <span className="gfl-card-tag">{c.tag}</span>
            <p>{c.title}</p>
            <button
              className="gfl-card-done"
              aria-pressed={measure ? undefined : done.includes(c.id)}
              aria-label={measure ? undefined : done.includes(c.id) ? "Mark not done: " + c.title : "Mark done: " + c.title}
              onClick={() => onToggle?.(c.id)}
              tabIndex={measure ? -1 : 0}
            >
              <svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 6.5 5 9l4.5-5" /></svg>
            </button>
          </article>
        ))}
      </div>
      <button className="gfl-kanban-add" tabIndex={measure ? -1 : 0}>+ Add card</button>
    </>
  );
}

export function GlassKanbanColumn() {
  const [done, setDone] = useState<string[]>([]);
  const toggle = (id: string) =>
    setDone((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  const [mref, h] = useMeasuredHeight(280);
  const draw = useCallback(drawCap(20), []);
  return (
    <div className="gfl-kanban-wrap">
      <GlassStage height={h} draw={draw} ariaLabel="Kanban column" style={{ borderRadius: 20 }}>
        <section className="gfl-kanban" aria-label="Kanban column">
          <KanbanBody done={done} onToggle={toggle} />
        </section>
        <section className="gfl-kanban gfl-measure" aria-hidden="true" ref={mref}>
          <KanbanBody done={done} measure />
        </section>
      </GlassStage>
    </div>
  );
}

/* ---------- tag input ---------- */

function TagBox({ tags, value, onValue, onAdd, onRemove, measure }: {
  tags: string[]; value: string;
  onValue?: (v: string) => void; onAdd?: () => void; onRemove?: (t: string) => void;
  measure?: boolean;
}) {
  return (
    <div className={"gfl-tags-box" + (measure ? " gfl-measure" : "")} aria-hidden={measure || undefined}>
      {tags.map((t) => (
        <span key={t} className="gfl-tag">
          {t}
          <button aria-label={measure ? undefined : "Remove tag " + t} onClick={() => onRemove?.(t)} tabIndex={measure ? -1 : 0}>
            <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2 2l6 6M8 2 2 8" /></svg>
          </button>
        </span>
      ))}
      <input
        id={measure ? undefined : "gfl-tag-input"}
        value={value}
        readOnly={measure}
        tabIndex={measure ? -1 : 0}
        onChange={(e) => onValue?.(e.target.value)}
        onKeyDown={(e) => {
          if (measure) return;
          if (e.key === "Enter") { e.preventDefault(); onAdd?.(); }
          if (e.key === "Backspace" && !value && tags.length) onRemove?.(tags[tags.length - 1]);
        }}
        placeholder={tags.length ? "" : "Add a tag..."}
        aria-label={measure ? undefined : "New tag"}
      />
    </div>
  );
}

export function GlassTagInput() {
  const [tags, setTags] = useState(["glass", "themes"]);
  const [value, setValue] = useState("");
  const add = () => {
    const v = value.trim();
    if (v && !tags.includes(v)) setTags([...tags, v]);
    setValue("");
  };
  const remove = (t: string) => setTags(tags.filter((x) => x !== t));
  const boxWrapRef = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(44);
  useLayoutEffect(() => {
    const read = () => {
      const el = boxWrapRef.current?.querySelector<HTMLElement>(".gfl-tags-box.gfl-measure");
      if (!el) return;
      const next = el.offsetHeight || 44;
      setH((prev) => (prev === next ? prev : next));
    };
    read();
    const ro = new ResizeObserver(read);
    if (boxWrapRef.current) ro.observe(boxWrapRef.current);
    return () => ro.disconnect();
  }, [tags]);
  const draw = useCallback(drawCap(13), []);
  return (
    <div className="gfl-tags">
      <label htmlFor="gfl-tag-input">Tags</label>
      <div className="gfl-tags-stage" ref={boxWrapRef}>
        <GlassStage height={h} draw={draw} ariaLabel="Tags" style={{ borderRadius: 13 }}>
          <TagBox tags={tags} value={value} onValue={setValue} onAdd={add} onRemove={remove} />
          <TagBox tags={tags} value={value} measure />
        </GlassStage>
      </div>
      <p className="gfl-tags-hint">Enter adds, Backspace removes the last tag.</p>
    </div>
  );
}

/* ---------- avatar group ---------- */

const PEOPLE = [
  { initials: "BM", name: "Bandi Maya", online: true },
  { initials: "AK", name: "Asha K", online: true },
  { initials: "RS", name: "Ravi S", online: false },
  { initials: "NT", name: "Nina T", online: true },
];

function AvatarRow({ measure }: { measure?: boolean }) {
  return (
    <div className={"gfl-avatars" + (measure ? " gfl-avatars-size" : "")} role={measure ? undefined : "group"} aria-label={measure ? undefined : "Team members"} aria-hidden={measure || undefined}>
      {PEOPLE.map((p) => (
        <span key={p.initials} className={"gfl-avatar" + (p.online ? " online" : "")} title={measure ? undefined : p.name} role={measure ? undefined : "img"} aria-label={measure ? undefined : p.name + (p.online ? " (online)" : " (offline)")}>
          {p.initials}
          <i className="gfl-presence" aria-hidden="true" />
        </span>
      ))}
      <span className="gfl-avatar gfl-avatar-more" aria-label={measure ? undefined : "3 more members"}>+3</span>
    </div>
  );
}

export function GlassAvatarGroup() {
  const draw = useCallback(drawCap(999), []);
  return (
    <div className="gfl-avatars-wrap">
      {/* static hidden copy sizes the wrap so the pill keeps its natural width */}
      <AvatarRow measure />
      <GlassStage height={0} draw={draw} ariaLabel="Team members" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 999 }}>
        <AvatarRow />
      </GlassStage>
    </div>
  );
}
