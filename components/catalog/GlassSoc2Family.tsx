"use client";

import { useCallback, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass social surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap) UNMODIFIED: activity timeline, profile card,
   filter chips. Panels are canvas glass; controls over the glass stay DOM.
   Theme-aware ink; responsive from the start; natural width, never
   stretched. Overlay content is always POSITIONED so it paints above the
   absolute canvas. */

const drawCap = (r: number) => ({ glass4, W, H }: any) => {
  const hw = W / 2 - 1, hh = H / 2 - 1;
  glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(r, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
};

/* ---------- activity timeline ---------- */

const EVENTS = [
  { id: 1, what: "Pushed 3 new glass components", when: "Today, 4:12 PM" },
  { id: 2, what: "Leather Black theme published", when: "Yesterday" },
  { id: 3, what: "Catalog passed 600 items", when: "Nov 24" },
];

export function GlassTimeline() {
  const draw = useCallback(drawCap(20), []);
  return (
    <div className="gs2-timeline-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 20 }} />
      <ol className="gs2-timeline" aria-label="Activity">
        {EVENTS.map((e, i) => (
          <li key={e.id} className={i === 0 ? "first" : ""}>
            <span className="gs2-tl-dot" aria-hidden="true" />
            <div>
              <p className="gs2-tl-what">{e.what}</p>
              <time>{e.when}</time>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- profile card ---------- */

export function GlassProfileCard() {
  const [following, setFollowing] = useState(false);
  const draw = useCallback(drawCap(22), []);
  return (
    <div className="gs2-profile-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 22 }} />
      <article className="gs2-profile">
        <div className="gs2-profile-top">
          <span className="gs2-profile-avatar" role="img" aria-label="Bandi Maya">BM</span>
          <div>
            <strong>Bandi Maya</strong>
            <p>@bandi builds GOAT UI</p>
          </div>
        </div>
        <dl className="gs2-profile-stats">
          <div><dt>Components</dt><dd>86</dd></div>
          <div><dt>Themes</dt><dd>18</dd></div>
          <div><dt>Followers</dt><dd>1.2k</dd></div>
        </dl>
        <button
          className={"gs2-follow" + (following ? " on" : "")}
          aria-pressed={following}
          onClick={() => setFollowing((f) => !f)}
        >
          {following ? "Following" : "Follow"}
        </button>
      </article>
    </div>
  );
}

/* ---------- filter chips ---------- */

const FILTERS = ["All", "Buttons", "Cards", "Nav", "Forms", "Feedback"];

export function GlassFilterChips() {
  const [active, setActive] = useState("Cards");
  const draw = useCallback(drawCap(16), []);
  return (
    <div className="gs2-chips-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 16 }} />
      <div className="gs2-chips" role="group" aria-label="Filter components">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={"gs2-chip" + (f === active ? " now" : "")}
            aria-pressed={f === active}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
}
