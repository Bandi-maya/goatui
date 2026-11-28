"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass conversation blocks drawn with the real glass4 engine and the
   approved Drive recipes (cap, capPair, capSel, strip) UNMODIFIED: chat
   bubbles, comment thread, notification feed. Ink is theme-aware; visuals
   live in GlassChatFamily.css. */

const MSGS = [
  { me: false, t: "The glass modal ships today?" },
  { me: true, t: "Yes - registry entry and all. Check the catalog." },
  { me: false, t: "Beautiful. Dark mode reads perfectly." },
];

type Rect = { left: number; top: number; width: number; height: number };

function useCapPanel(radius: number, margin: number) {
  return useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - margin, hh = H / 2 - margin;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, radius), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, [radius, margin]);
}

/* Measures the stage height from a hidden static copy of the content. */
function useMeasuredHeight(start: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(start);
  useLayoutEffect(() => {
    const measure = () => { const m = ref.current; if (m) setH(m.offsetHeight); };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  return [ref, h] as const;
}

export function GlassChatBubbles() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [measureRef, h] = useMeasuredHeight(170);
  const [rects, setRects] = useState<Rect[]>([]);
  useLayoutEffect(() => {
    const measure = () => {
      const box = boxRef.current;
      if (!box) return;
      const br = box.getBoundingClientRect();
      setRects(Array.from(box.querySelectorAll<HTMLElement>(".gc-lens")).map((el) => {
        const r = el.getBoundingClientRect();
        return { left: r.left - br.left, top: r.top - br.top, width: r.width, height: r.height };
      }));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [h]);
  const draw = useCallback(({ glass4 }: any) => {
    rects.forEach((r) => {
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2, hw = r.width / 2, hh = r.height / 2;
      glass4({ sdf: sdfRR(cx, cy, hw, hh, Math.min(16, hh)), x0: cx - hw - 30, y0: cy - hh - 30, x1: cx + hw + 30, y1: cy + hh + 30, ...RECIPES.cap });
    });
  }, [rects]);
  const content = (
    <>
      {MSGS.map((m, i) => (
        <div className={"gc-bubble" + (m.me ? " me" : " gc-lens")} key={i}>{m.t}</div>
      ))}
      <div className="gc-typing gc-lens" aria-label="Typing">
        <span /><span /><span />
      </div>
    </>
  );
  return (
    <GlassStage height={h} draw={draw} className="gc-stage gc-stage-chat" style={{ borderRadius: 20 }} ariaLabel="Conversation">
      <div className="gc-chat" ref={boxRef}>{content}</div>
      <div className="gc-chat gc-measure" ref={measureRef} aria-hidden="true">{content}</div>
    </GlassStage>
  );
}

const COMMENTS = [
  { n: "Meera Iyer", i: "MI", t: "2h", b: "The tooltip delay feels right at 150ms. Ship it." },
  { n: "Vikram Shah", i: "VS", t: "1h", b: "Agreed. Also verified the focus ring on every control." },
];

export function GlassCommentThread() {
  const draw = useCapPanel(20, 6);
  const [measureRef, h] = useMeasuredHeight(230);
  const content = (
    <>
      {COMMENTS.map((c) => (
        <article className="gc-comment" key={c.n}>
          <span className="gc-comment-av" aria-hidden="true">{c.i}</span>
          <div>
            <header><strong>{c.n}</strong><time>{c.t} ago</time></header>
            <p>{c.b}</p>
          </div>
        </article>
      ))}
      <form className="gc-reply" onSubmit={(e) => e.preventDefault()}>
        <input placeholder="Add a comment" aria-label="Add a comment" />
        <button type="submit">Post</button>
      </form>
    </>
  );
  return (
    <GlassStage height={h} draw={draw} className="gc-stage gc-stage-comments" style={{ borderRadius: 20 }} ariaLabel="Comment thread">
      <div className="gc-comments">{content}</div>
      <div className="gc-comments gc-measure" ref={measureRef} aria-hidden="true">{content}</div>
    </GlassStage>
  );
}

const FEED = [
  { i: "up", t: "glass-navbar merged", s: "Fixer applied batch 3", time: "9m" },
  { i: "star", t: "Catalog hit 595 components", s: "11 glass families", time: "1h" },
  { i: "msg", t: "New comment on glass-modal", s: "Meera: tooltip delay feels right", time: "2h" },
];

export function GlassNotificationFeed() {
  const [read, setRead] = useState<number[]>([]);
  const draw = useCapPanel(18, 6);
  return (
    <GlassStage height={188} draw={draw} className="gc-stage gc-stage-feed" style={{ borderRadius: 18 }} ariaLabel="Notifications">
      <div className="gc-feed" role="feed">
        {FEED.map((f, i) => (
          <button
            type="button"
            className={"gc-note" + (read.includes(i) ? " read" : "")}
            key={f.t}
            onClick={() => setRead(read.includes(i) ? read : [...read, i])}
          >
            <span className={"gc-note-ic " + f.i} aria-hidden="true">
              {f.i === "up" && <svg viewBox="0 0 16 16" fill="none"><path d="M8 12V4m0 0L4.5 7.5M8 4l3.5 3.5" /></svg>}
              {f.i === "star" && <svg viewBox="0 0 16 16" fill="currentColor"><path d="m8 1.8 1.9 3.9 4.3.6-3.1 3 .7 4.2L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6Z" /></svg>}
              {f.i === "msg" && <svg viewBox="0 0 16 16" fill="none"><path d="M14 10a1.5 1.5 0 0 1-1.5 1.5H5L2 13.5v-10A1.5 1.5 0 0 1 3.5 2h9A1.5 1.5 0 0 1 14 3.5Z" /></svg>}
            </span>
            <span className="gc-note-copy">
              <strong>{f.t}</strong>
              <span>{f.s}</span>
            </span>
            <time>{f.time}</time>
            {!read.includes(i) && <span className="gc-unread" aria-label="Unread" />}
          </button>
        ))}
      </div>
    </GlassStage>
  );
}
