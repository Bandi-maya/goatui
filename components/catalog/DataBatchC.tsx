"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon, ArrowRight01Icon, SentIcon } from "@hugeicons/core-free-icons";
import "./DataBatchC.css";

/* ================================================================
   DataBatchC - 3 more data-display components (batch 3).
   Theme variables only; phone-tight responsive; Hugeicons.
   ================================================================ */

/* ============ 01 Avatar group with overflow ============ */

const PEOPLE = ["Anita K", "Rohit S", "Tara V", "Manav J", "Sana P", "Irfan M", "Lena D", "Kunal B"];

export function AvatarGroup() {
  const [open, setOpen] = React.useState(false);
  const shown = PEOPLE.slice(0, 4);
  const rest = PEOPLE.slice(4);
  const initials = (n: string) => n.split(" ").map((w) => w[0]).join("");
  return (
    <div className="dd3-stage">
      <div className="dd3-card">
        <header><h3>Shared with</h3><span className="dd3-muted">{PEOPLE.length} people</span></header>
        <div className="dd3-avgwrap">
          <div className="dd3-avg" role="button" tabIndex={0} aria-expanded={open}
            onClick={() => setOpen((o) => !o)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setOpen((o) => !o); }}>
            {shown.map((p, i) => (
              <span key={p} className="dd3-face" style={{ ["--h" as string]: 200 + i * 18 }} title={p}>{initials(p)}</span>
            ))}
            <span className="dd3-face more">+{rest.length}</span>
          </div>
          {open && (
            <ul className="dd3-avgpop">
              {rest.map((p) => (
                <li key={p}><span className="dd3-face sm" style={{ ["--h" as string]: 260 }}>{initials(p)}</span>{p}</li>
              ))}
            </ul>
          )}
        </div>
        <p className="dd3-readout" aria-live="polite">{open ? "Everyone beyond the first four." : "Tap the stack to see everyone."}</p>
      </div>
    </div>
  );
}

/* ============ 02 Comment thread ============ */

type Cmt = { id: number; who: string; when: string; text: string; kids?: Cmt[] };

const THREAD0: Cmt[] = [
  { id: 1, who: "Meera", when: "2h", text: "The new grid feels much calmer. Ship it.", kids: [
    { id: 11, who: "Dev", when: "1h", text: "Agreed - only the empty state needs copy." },
  ] },
  { id: 2, who: "Kabir", when: "1h", text: "Can we bump the sidebar width at 1280?", kids: [] },
];

function Comment({ c, onReply }: { c: Cmt; onReply: (id: number, text: string) => void }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [replying, setReplying] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  return (
    <li className="dd3-cmt">
      <div className="dd3-cmt-head">
        <span className="dd3-face sm" aria-hidden>{c.who[0]}</span>
        <strong>{c.who}</strong>
        <time>{c.when}</time>
        {!!c.kids?.length && (
          <button type="button" className="dd3-mini" aria-expanded={!collapsed} onClick={() => setCollapsed((v) => !v)}>
            <HugeiconsIcon icon={collapsed ? ArrowRight01Icon : ArrowDown01Icon} size={12} /> {c.kids.length}
          </button>
        )}
      </div>
      <p>{c.text}</p>
      <div className="dd3-cmt-actions">
        <button type="button" className="dd3-mini" onClick={() => setReplying((r) => !r)}>{replying ? "Cancel" : "Reply"}</button>
      </div>
      {replying && (
        <div className="dd3-replybox">
          <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={"Reply to " + c.who}
            aria-label={"Reply to " + c.who} onKeyDown={(e) => { if (e.key === "Enter" && draft.trim()) { onReply(c.id, draft.trim()); setDraft(""); setReplying(false); } }} />
          <button type="button" className="dd3-send" aria-label="Send reply" disabled={!draft.trim()}
            onClick={() => { onReply(c.id, draft.trim()); setDraft(""); setReplying(false); }}>
            <HugeiconsIcon icon={SentIcon} size={14} />
          </button>
        </div>
      )}
      {!collapsed && !!c.kids?.length && (
        <ul>{c.kids.map((k) => <Comment key={k.id} c={k} onReply={onReply} />)}</ul>
      )}
    </li>
  );
}

export function CommentThread() {
  const [thread, setThread] = React.useState(THREAD0);
  const [count, setCount] = React.useState(3);
  const reply = (id: number, text: string) => {
    const add = (list: Cmt[]): Cmt[] => list.map((c) => c.id === id
      ? { ...c, kids: [...(c.kids || []), { id: Date.now(), who: "You", when: "now", text }] }
      : { ...c, kids: c.kids ? add(c.kids) : c.kids });
    setThread((t) => add(t));
    setCount((n) => n + 1);
  };
  return (
    <div className="dd3-stage">
      <div className="dd3-card">
        <header><h3>Comments</h3><span className="dd3-muted">{count}</span></header>
        <ul className="dd3-thread">
          {thread.map((c) => <Comment key={c.id} c={c} onReply={reply} />)}
        </ul>
      </div>
    </div>
  );
}

/* ============ 03 Checkbox tree view ============ */

type Node = { id: string; label: string; kids?: Node[] };

const TREE: Node[] = [
  { id: "src", label: "src", kids: [
    { id: "src/comp", label: "components", kids: [
      { id: "src/comp/btn", label: "Button.tsx" },
      { id: "src/comp/card", label: "Card.tsx" },
    ] },
    { id: "src/lib", label: "lib", kids: [
      { id: "src/lib/util", label: "utils.ts" },
    ] },
  ] },
  { id: "pub", label: "public", kids: [
    { id: "pub/icons", label: "icons", kids: [{ id: "pub/icons/logo", label: "logo.svg" }] },
  ] },
];

function allIds(n: Node): string[] {
  return [n.id, ...(n.kids || []).flatMap(allIds)];
}

export function TreeViewCheck() {
  const [open, setOpen] = React.useState<string[]>(["src", "src/comp"]);
  const [checked, setChecked] = React.useState<string[]>([]);
  const toggleOpen = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const toggleCheck = (n: Node) => {
    const ids = allIds(n);
    setChecked((c) => {
      const allOn = ids.every((i) => c.includes(i));
      return allOn ? c.filter((i) => !ids.includes(i)) : [...new Set([...c, ...ids])];
    });
  };
  const state = (n: Node): "on" | "off" | "part" => {
    const ids = allIds(n);
    const on = ids.filter((i) => checked.includes(i)).length;
    return on === 0 ? "off" : on === ids.length ? "on" : "part";
  };
  const renderNode = (n: Node, depth: number) => {
    const st = state(n);
    const isOpen = open.includes(n.id);
    return (
      <li key={n.id} role="treeitem" aria-expanded={n.kids ? isOpen : undefined}>
        <div className="dd3-treerow" style={{ paddingLeft: depth * 18 + "px" }}>
          {n.kids
            ? <button type="button" className="dd3-treetoggle" aria-label={(isOpen ? "Collapse " : "Expand ") + n.label} onClick={() => toggleOpen(n.id)}>
                <HugeiconsIcon icon={isOpen ? ArrowDown01Icon : ArrowRight01Icon} size={13} />
              </button>
            : <span className="dd3-treespacer" />}
          <label>
            <input type="checkbox" checked={st === "on"} ref={(el) => { if (el) el.indeterminate = st === "part"; }}
              onChange={() => toggleCheck(n)} />
            <span>{n.label}</span>
          </label>
        </div>
        {n.kids && isOpen && <ul role="group">{n.kids.map((k) => renderNode(k, depth + 1))}</ul>}
      </li>
    );
  };
  return (
    <div className="dd3-stage">
      <div className="dd3-card">
        <header><h3>Select files</h3><span className="dd3-muted">{checked.length} selected</span></header>
        <ul className="dd3-tree" role="tree">
          {TREE.map((n) => renderNode(n, 0))}
        </ul>
        <div className="dd3-treecta">
          <button type="button" className="dd3-ghost" onClick={() => setChecked([])} disabled={!checked.length}>Clear</button>
          <button type="button" className="dd3-primary" disabled={!checked.length}>Use {checked.length} files</button>
        </div>
      </div>
    </div>
  );
}
