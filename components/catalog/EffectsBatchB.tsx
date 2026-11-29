"use client";

import * as React from "react";
import { useRef, useState } from "react";
import "./EffectsBatchB.css";

/* =========================================================
   SwipeActionsRow — drag a row left to reveal its actions
   ========================================================= */
const SWIPE_OPEN = -128;

type SwipeItem = { title: string; meta: string };

function SwipeRow({
  row,
  onArchive,
  onDelete,
}: {
  row: SwipeItem;
  onArchive: () => void;
  onDelete: () => void;
}) {
  const [dx, setDx] = useState(0);
  const [open, setOpen] = useState(false);
  const [live, setLive] = useState(false);
  const [archived, setArchived] = useState(false);
  const startX = useRef(0);
  const baseDx = useRef(0);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setLive(true);
    startX.current = e.clientX;
    baseDx.current = open ? SWIPE_OPEN : 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!live) return;
    const v = baseDx.current + (e.clientX - startX.current);
    setDx(Math.min(24, Math.max(SWIPE_OPEN - 24, v)));
  };
  const onUp = () => {
    if (!live) return;
    setLive(false);
    const shouldOpen = dx < SWIPE_OPEN / 2;
    setOpen(shouldOpen);
    setDx(shouldOpen ? SWIPE_OPEN : 0);
  };
  const close = () => {
    setOpen(false);
    setDx(0);
  };

  return (
    <div className={`gu-fxb-swipe ${archived ? "is-archived" : ""}`}>
      <div className="gu-fxb-swipe-actions" aria-hidden={!open}>
        <button
          type="button"
          className="gu-fxb-swipe-btn gu-fxb-swipe-archive"
          tabIndex={open ? 0 : -1}
          onClick={() => {
            setArchived((v) => !v);
            close();
          }}
        >
          {archived ? "Unarchive" : "Archive"}
        </button>
        <button
          type="button"
          className="gu-fxb-swipe-btn gu-fxb-swipe-delete"
          tabIndex={open ? 0 : -1}
          onClick={onDelete}
        >
          Delete
        </button>
      </div>
      <div
        className={`gu-fxb-swipe-row ${live ? "is-live" : ""}`}
        style={{ transform: dx ? `translateX(${dx}px)` : undefined }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <span className="gu-fxb-swipe-title">{row.title}</span>
        <span className="gu-fxb-swipe-meta">{archived ? "Archived" : row.meta}</span>
      </div>
    </div>
  );
}

export function SwipeActionsRow({
  rows = [
    { title: "Launch checklist", meta: "6 tasks left" },
    { title: "Design review notes", meta: "Updated 2h ago" },
    { title: "Beta invites", meta: "42 pending" },
  ],
}: {
  rows?: SwipeItem[];
}) {
  const [items, setItems] = useState(rows);
  return (
    <div className="gu-fxb-swipe-list">
      {items.map((r) => (
        <SwipeRow
          key={r.title}
          row={r}
          onDelete={() => setItems((prev) => prev.filter((p) => p.title !== r.title))}
          onArchive={() => {}}
        />
      ))}
      {items.length === 0 && <p className="gu-fxb-swipe-empty">All clear. Nothing left to swipe.</p>}
    </div>
  );
}

/* =========================================================
   FlipRevealCard — tap the card to flip it over in 3D
   ========================================================= */
export function FlipRevealCard({
  title = "Atlas dashboard",
  meta = "Analytics shell · 24 sections",
  back = "Token themed, responsive at 360 and up, and yours in one paste.",
}: {
  title?: string;
  meta?: string;
  back?: string;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="gu-fxb-flip-wrap">
      <button
        type="button"
        className={`gu-fxb-flip ${flipped ? "is-flip" : ""}`}
        onClick={() => setFlipped((v) => !v)}
        aria-pressed={flipped}
      >
        <span className="gu-fxb-flip-inner">
          <span className="gu-fxb-flip-face gu-fxb-flip-front">
            <span className="gu-fxb-flip-title">{title}</span>
            <span className="gu-fxb-flip-meta">{meta}</span>
            <span className="gu-fxb-flip-hint">Tap to flip</span>
          </span>
          <span className="gu-fxb-flip-face gu-fxb-flip-back">
            <span className="gu-fxb-flip-backcopy">{back}</span>
            <span className="gu-fxb-flip-link">
              Open preview
              <svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true">
                <path d="M4.5 2.5l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}
