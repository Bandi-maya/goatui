"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CrownIcon, GiftIcon, CopyIcon, Tick02Icon, PiggyBankIcon, Add01Icon, User02Icon } from "@hugeicons/core-free-icons";
import "./CardBatchE.css";

/* ================================================================
   CardBatchE - 4 more card components (batch 5).
   Theme variables only; phone-tight responsive; Hugeicons.
   ================================================================ */

/* ============ 01 Loyalty points card ============ */

const TIERS = ["Silver", "Gold", "Platinum"];

export function LoyaltyPointsCard() {
  const [pts, setPts] = React.useState(620);
  const [redeemed, setRedeemed] = React.useState(false);
  const tier = pts >= 900 ? 2 : pts >= 500 ? 1 : 0;
  const next = tier === 2 ? 1500 : tier === 1 ? 900 : 500;
  const pct = Math.min(100, (pts / next) * 100);
  const redeem = () => {
    if (pts < 200 || redeemed) return;
    setPts((p) => p - 200);
    setRedeemed(true);
  };
  return (
    <div className="cb5-stage">
      <div className="cb5-card">
        <header>
          <h3>Rewards</h3>
          <span className="cb5-tier"><HugeiconsIcon icon={CrownIcon} size={13} /> {TIERS[tier]}</span>
        </header>
        <div className="cb5-pts">
          <strong>{pts.toLocaleString("en-IN")}</strong>
          <span className="cb5-muted">points</span>
        </div>
        <div className="cb5-barwrap" role="img" aria-label={`${Math.round(pct)} percent to ${tier === 2 ? "top reward" : TIERS[tier + 1]}`}>
          <span className="cb5-bar"><span style={{ width: pct + "%" }} /></span>
          <span className="cb5-bar-lbl"><span>{tier === 2 ? "Top tier" : "Next: " + TIERS[tier + 1]}</span><span>{next.toLocaleString("en-IN")}</span></span>
        </div>
        <div className="cb5-row">
          <button type="button" className="cb5-outline" onClick={() => { setPts((p) => p + 40); setRedeemed(false); }}>
            <HugeiconsIcon icon={GiftIcon} size={14} /> Earn 40
          </button>
          <button type="button" className="cb5-primary" disabled={pts < 200 || redeemed} onClick={redeem}>
            {redeemed ? "Voucher sent" : "Redeem 200"}
          </button>
        </div>
        <p className="cb5-readout" aria-live="polite">
          {redeemed ? "₹200 voucher is in your inbox." : pts >= 200 ? "You can redeem a ₹200 voucher." : "Earn " + (200 - pts) + " more to redeem."}
        </p>
      </div>
    </div>
  );
}

/* ============ 02 Referral card ============ */

export function ReferralCard() {
  const link = "goatui.app/r/MAYA24";
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const copy = () => {
    try { navigator.clipboard?.writeText(link); } catch { /* optional */ }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };
  return (
    <div className="cb5-stage">
      <div className="cb5-card">
        <div className="cb5-ref-head">
          <span className="cb5-ref-icon"><HugeiconsIcon icon={GiftIcon} size={20} /></span>
          <div>
            <h3>Give ₹150, get ₹150</h3>
            <span className="cb5-muted">For every friend who joins</span>
          </div>
        </div>
        <div className="cb5-ref-link">
          <code>{link}</code>
          <button type="button" className="cb5-iconbtn" aria-label={copied ? "Copied" : "Copy referral link"} onClick={copy}>
            <HugeiconsIcon icon={copied ? Tick02Icon : CopyIcon} size={15} />
          </button>
        </div>
        <button type="button" className="cb5-primary" disabled={shared} onClick={() => setShared(true)}>
          {shared ? "Invite sent" : "Send invite"}
        </button>
        <p className="cb5-readout" aria-live="polite">
          {shared ? "Your invite is on its way." : copied ? "Link copied." : "3 friends joined with your link so far."}
        </p>
      </div>
    </div>
  );
}

/* ============ 03 Savings goal card ============ */

export function SavingsGoalCard() {
  const goal = 50000;
  const [saved, setSaved] = React.useState(32750);
  const [justAdded, setJustAdded] = React.useState(0);
  const pct = Math.min(100, (saved / goal) * 100);
  const add = (amt: number) => {
    setSaved((s) => Math.min(goal, s + amt));
    setJustAdded(amt);
  };
  const C = 2 * Math.PI * 52;
  return (
    <div className="cb5-stage">
      <div className="cb5-card">
        <header>
          <h3>New bike fund</h3>
          <span className="cb5-muted"><HugeiconsIcon icon={PiggyBankIcon} size={13} /> Goal ₹{goal.toLocaleString("en-IN")}</span>
        </header>
        <div className="cb5-ringwrap">
          <svg viewBox="0 0 120 120" className="cb5-ring" role="img" aria-label={Math.round(pct) + " percent saved"}>
            <circle cx="60" cy="60" r="52" className="cb5-ring-bg" />
            <circle cx="60" cy="60" r="52" className="cb5-ring-fg" strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} />
          </svg>
          <div className="cb5-ring-c">
            <strong>{Math.round(pct)}%</strong>
            <span className="cb5-muted">₹{saved.toLocaleString("en-IN")}</span>
          </div>
        </div>
        <div className="cb5-row">
          {[500, 1000, 2000].map((a) => (
            <button key={a} type="button" className="cb5-outline" disabled={saved >= goal} onClick={() => add(a)}>
              <HugeiconsIcon icon={Add01Icon} size={13} /> ₹{a.toLocaleString("en-IN")}
            </button>
          ))}
        </div>
        <p className="cb5-readout" aria-live="polite">
          {saved >= goal ? "Goal reached. Time to pick the bike." : justAdded ? "Added ₹" + justAdded.toLocaleString("en-IN") + ". " : ""}{"₹" + (goal - saved).toLocaleString("en-IN") + " to go."}
        </p>
      </div>
    </div>
  );
}

/* ============ 04 Expense split card ============ */

const MATES0 = [
  { id: "you", name: "You", share: 450, paid: true },
  { id: "dev", name: "Dev", share: 450, paid: true },
  { id: "sana", name: "Sana", share: 450, paid: false },
  { id: "kabir", name: "Kabir", share: 450, paid: false },
];

export function ExpenseSplitCard() {
  const [mates, setMates] = React.useState(MATES0);
  const total = mates.reduce((t, m) => t + m.share, 0);
  const left = mates.filter((m) => !m.paid);
  const settle = (id: string) => setMates((list) => list.map((m) => (m.id === id ? { ...m, paid: true } : m)));
  return (
    <div className="cb5-stage">
      <div className="cb5-card">
        <header>
          <h3>Dinner at Casa</h3>
          <span className="cb5-muted">₹{total.toLocaleString("en-IN")} - {mates.length} ways</span>
        </header>
        <ul className="cb5-split">
          {mates.map((m) => (
            <li key={m.id} className={m.paid ? "paid" : ""}>
              <span className="cb5-face"><HugeiconsIcon icon={User02Icon} size={14} /></span>
              <span className="cb5-split-info">
                <strong>{m.name}</strong>
                <span className="cb5-muted">₹{m.share}</span>
              </span>
              {m.paid
                ? <span className="cb5-paidtag"><HugeiconsIcon icon={Tick02Icon} size={12} /> Settled</span>
                : <button type="button" className="cb5-mini" onClick={() => settle(m.id)}>Settle up</button>}
            </li>
          ))}
        </ul>
        <p className="cb5-readout" aria-live="polite">
          {left.length ? left.length + " left to settle: " + left.map((m) => m.name).join(", ") + "." : "Everyone has settled. All square."}
        </p>
      </div>
    </div>
  );
}
