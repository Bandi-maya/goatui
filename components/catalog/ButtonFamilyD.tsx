"use client";
import "./NewBatch.css";
import "./NewBatchD.css";
import { useState, useRef } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { UserAdd01Icon, UserCheck01Icon, GridViewIcon, LeftToRightListBulletIcon, Link01Icon, Notification01Icon, FavouriteIcon, Download01Icon, Tick02Icon, Cancel01Icon, ViewIcon, ViewOffIcon, Mail01Icon } from "@hugeicons/core-free-icons";
const Ic = ({ i, s = 16 }: { i: any; s?: number }) => <HugeiconsIcon icon={i} size={s} strokeWidth={2} aria-hidden="true" />;

export function StatefulSubmitButton() {
  const [st, setSt] = useState<"idle" | "loading" | "done">("idle");
  const t = useRef<any>(null);
  const go = () => {
    if (st !== "idle") return;
    setSt("loading");
    t.current = setTimeout(() => { setSt("done"); t.current = setTimeout(() => setSt("idle"), 1800); }, 1200);
  };
  return (
    <div className="nb" style={{ display: "grid", placeItems: "center" }}>
      <button className="nb-btn nb-stateful" data-state={st} onClick={go} aria-live="polite" aria-busy={st === "loading"}>
        {st === "idle" && <><Ic i={Download01Icon} />Download report</>}
        {st === "loading" && <><span className="nb-spin" aria-hidden="true" />Preparing</>}
        {st === "done" && <><Ic i={Tick02Icon} />Ready</>}
      </button>
    </div>
  );
}

export function LikeCountButton() {
  const [on, setOn] = useState(false);
  const [n, setN] = useState(128);
  return (
    <div className="nb" style={{ display: "grid", placeItems: "center" }}>
      <button className="nb-btn ghost nb-like" aria-pressed={on} aria-label={on ? "Unlike" : "Like"} data-on={on ? "1" : "0"} onClick={() => { setOn(!on); setN(n + (on ? -1 : 1)); }}>
        <Ic i={FavouriteIcon} s={18} /><span data-testid="like-n">{n}</span>
      </button>
    </div>
  );
}

export function NotificationBellButton() {
  const [n, setN] = useState(3);
  return (
    <div className="nb" style={{ display: "grid", placeItems: "center", gap: 8 }}>
      <button className="nb-btn ghost nb-bell" aria-label={n ? `Notifications, ${n} unread` : "Notifications, none unread"} onClick={() => setN(0)}>
        <Ic i={Notification01Icon} s={20} />
        {n > 0 && <span className="nb-badge" data-testid="bell-n">{n}</span>}
      </button>
      <button className="nb-btn ghost" onClick={() => setN(n + 1)}>Simulate new</button>
    </div>
  );
}

export function ShareLinkButton() {
  const [done, setDone] = useState(false);
  const t = useRef<any>(null);
  const url = "https://goatui.dev/share/design-review";
  const copy = () => {
    const fb = () => { const a = document.createElement("textarea"); a.value = url; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch {} a.remove(); };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).catch(fb); else fb();
    setDone(true); if (t.current) clearTimeout(t.current); t.current = setTimeout(() => setDone(false), 1800);
  };
  return (
    <div className="nb" style={{ display: "grid", placeItems: "center", gap: 8 }}>
      <button className="nb-btn ghost nb-share" onClick={copy} aria-live="polite"><Ic i={done ? Tick02Icon : Link01Icon} />{done ? "Link copied" : "Copy share link"}</button>
      <span className="nb-hint" style={{ wordBreak: "break-all", textAlign: "center" }}>{url}</span>
    </div>
  );
}

export function ViewSwitchButtons() {
  const [m, setM] = useState<"list" | "grid">("list");
  const items = ["Alpha", "Beta", "Gamma", "Delta"];
  return (
    <div className="nb nb-card">
      <div className="nb-vseg" role="radiogroup" aria-label="View" data-i={m === "list" ? 0 : 1}>
        <i aria-hidden="true" />
        <button role="radio" aria-checked={m === "list"} onClick={() => setM("list")}><Ic i={LeftToRightListBulletIcon} />List</button>
        <button role="radio" aria-checked={m === "grid"} onClick={() => setM("grid")}><Ic i={GridViewIcon} />Grid</button>
      </div>
      <div className="nb-items" data-mode={m} data-testid="items">{items.map((x) => <div key={x}>{x}</div>)}</div>
    </div>
  );
}

export function FollowToggleButton() {
  const [on, setOn] = useState(false);
  const [hov, setHov] = useState(false);
  return (
    <div className="nb" style={{ display: "grid", placeItems: "center" }}>
      <button className={"nb-btn nb-follow" + (on ? " ghost" : "")} aria-pressed={on} onClick={() => setOn(!on)} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} data-unf={on && hov ? "1" : "0"}>
        <Ic i={on ? UserCheck01Icon : UserAdd01Icon} />{on ? (hov ? "Unfollow" : "Following") : "Follow"}
      </button>
    </div>
  );
}
