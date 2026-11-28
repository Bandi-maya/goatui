"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUp01Icon, ArrowDown01Icon, StarIcon, FavouriteIcon, BedDoubleIcon,
  Bathtub01Icon, RulerIcon, Location01Icon, CreditCardIcon, Clock01Icon,
  RefreshIcon, SentIcon,
} from "@hugeicons/core-free-icons";
import "./CardBatchD.css";

/* ================================================================
   CardBatchD - 4 more card components (batch 4).
   Theme variables only; phone-tight responsive; Hugeicons.
   ================================================================ */

/* ============ 01 Stock quote card ============ */

const STOCK_SERIES: Record<string, number[]> = {
  "1D": [182.1, 181.4, 182.8, 183.6, 182.2, 183.9, 184.4, 183.1, 184.8, 185.2, 184.6, 185.9],
  "1W": [178.4, 180.2, 176.9, 181.5, 183.2, 180.8, 185.9],
  "1M": [169.2, 172.5, 170.1, 175.8, 171.9, 178.4, 181.2, 179.6, 183.4, 185.9],
};
const STOCK_META: Record<string, { chg: number; lo: number; hi: number }> = {
  "1D": { chg: 2.1, lo: 181.2, hi: 186.1 },
  "1W": { chg: 4.2, lo: 176.4, hi: 186.1 },
  "1M": { chg: 9.9, lo: 168.8, hi: 187.3 },
};

export function StockQuoteCard() {
  const [period, setPeriod] = React.useState("1D");
  const [watching, setWatching] = React.useState(false);
  const vals = STOCK_SERIES[period];
  const meta = STOCK_META[period];
  const price = vals[vals.length - 1];
  const min = Math.min(...vals), max = Math.max(...vals);
  const pts = vals.map((v, i) => `${(i / (vals.length - 1)) * 100},${36 - ((v - min) / (max - min || 1)) * 30}`).join(" ");
  const up = meta.chg >= 0;
  const pos = ((price - meta.lo) / (meta.hi - meta.lo)) * 100;
  return (
    <div className="cb4-stage">
      <div className="cb4-card">
        <header className="cb4-stock-head">
          <div>
            <h3>ACME</h3>
            <span className="cb4-muted">Acme Corp - NSE</span>
          </div>
          <button type="button" className={"cb4-iconbtn" + (watching ? " on" : "")} aria-pressed={watching}
            aria-label={watching ? "Remove from watchlist" : "Add to watchlist"} onClick={() => setWatching((w) => !w)}>
            <HugeiconsIcon icon={StarIcon} size={17} fill={watching ? "currentColor" : "none"} />
          </button>
        </header>
        <div className="cb4-price-row">
          <strong className="cb4-price">₹{price.toFixed(2)}</strong>
          <span className={"cb4-chg " + (up ? "up" : "down")}>
            <HugeiconsIcon icon={up ? ArrowUp01Icon : ArrowDown01Icon} size={13} />
            {Math.abs(meta.chg).toFixed(1)}%
          </span>
        </div>
        <svg viewBox="0 0 100 40" className="cb4-spark" preserveAspectRatio="none" aria-hidden>
          <polyline points={pts} />
        </svg>
        <div className="cb4-range" role="img" aria-label={`Day range ${meta.lo} to ${meta.hi}, now ${price.toFixed(2)}`}>
          <span className="cb4-range-track"><span className="cb4-range-dot" style={{ left: pos + "%" }} /></span>
          <span className="cb4-range-lbl"><span>{meta.lo}</span><span>{meta.hi}</span></span>
        </div>
        <div className="cb4-seg" role="tablist" aria-label="Period">
          {Object.keys(STOCK_SERIES).map((p) => (
            <button key={p} type="button" role="tab" aria-selected={period === p}
              className={period === p ? "on" : ""} onClick={() => setPeriod(p)}>{p}</button>
          ))}
        </div>
        <p className="cb4-readout" aria-live="polite">{watching ? "On your watchlist." : "Not on your watchlist."} Showing {period}.</p>
      </div>
    </div>
  );
}

/* ============ 02 Property listing card ============ */

const PHOTOS = ["Front view", "Living room", "Kitchen"];

export function PropertyListingCard() {
  const [saved, setSaved] = React.useState(false);
  const [photo, setPhoto] = React.useState(0);
  const [sent, setSent] = React.useState(false);
  return (
    <div className="cb4-stage">
      <div className="cb4-card">
        <div className="cb4-photo" role="img" aria-label={PHOTOS[photo]}>
          <span className="cb4-photo-art"><HugeiconsIcon icon={Location01Icon} size={26} /></span>
          <span className="cb4-photo-tag">{PHOTOS[photo]}</span>
          <button type="button" className={"cb4-iconbtn floating" + (saved ? " on" : "")} aria-pressed={saved}
            aria-label={saved ? "Unsave listing" : "Save listing"} onClick={() => setSaved((s) => !s)}>
            <HugeiconsIcon icon={FavouriteIcon} size={16} fill={saved ? "currentColor" : "none"} />
          </button>
          <div className="cb4-dots">
            {PHOTOS.map((p, i) => (
              <button key={p} type="button" aria-label={"Show " + p} aria-current={i === photo}
                className={i === photo ? "on" : ""} onClick={() => setPhoto(i)} />
            ))}
          </div>
        </div>
        <div className="cb4-prop-body">
          <div className="cb4-prop-head">
            <strong className="cb4-prop-price">₹1.35 Cr</strong>
            <span className="cb4-muted">Indiranagar, Bengaluru</span>
          </div>
          <h3>Sunlit 2BHK corner flat</h3>
          <ul className="cb4-facts">
            <li><HugeiconsIcon icon={BedDoubleIcon} size={15} /> 2 beds</li>
            <li><HugeiconsIcon icon={Bathtub01Icon} size={15} /> 2 baths</li>
            <li><HugeiconsIcon icon={RulerIcon} size={15} /> 1,120 sqft</li>
          </ul>
          <button type="button" className="cb4-primary" disabled={sent} onClick={() => setSent(true)}>
            {sent ? "Enquiry sent" : "Contact agent"}
          </button>
          <p className="cb4-readout" aria-live="polite">
            {sent ? "The agent will reach out today." : saved ? "Saved to your shortlist." : "Viewing " + PHOTOS[photo].toLowerCase() + "."}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============ 03 Subscription manager card ============ */

const SUBS0 = [
  { id: "music", name: "Music Plus", price: 119, cycle: "month", on: true },
  { id: "cloud", name: "Cloud 200GB", price: 219, cycle: "month", on: true },
  { id: "news", name: "Daily News", price: 999, cycle: "year", on: false },
];

export function SubscriptionManagerCard() {
  const [subs, setSubs] = React.useState(SUBS0);
  const monthly = subs.filter((s) => s.on).reduce((t, s) => t + (s.cycle === "year" ? s.price / 12 : s.price), 0);
  const toggle = (id: string) => setSubs((list) => list.map((s) => (s.id === id ? { ...s, on: !s.on } : s)));
  return (
    <div className="cb4-stage">
      <div className="cb4-card">
        <header>
          <h3>Subscriptions</h3>
          <span className="cb4-muted">₹{Math.round(monthly)}/mo</span>
        </header>
        <ul className="cb4-subs">
          {subs.map((s) => (
            <li key={s.id}>
              <span className="cb4-subicon"><HugeiconsIcon icon={CreditCardIcon} size={16} /></span>
              <span className="cb4-subinfo">
                <strong>{s.name}</strong>
                <span className="cb4-muted">₹{s.price}/{s.cycle === "year" ? "yr" : "mo"}</span>
              </span>
              <button type="button" role="switch" aria-checked={s.on} aria-label={"Pause " + s.name}
                className={"cb4-switch" + (s.on ? " on" : "")} onClick={() => toggle(s.id)}>
                <span />
              </button>
            </li>
          ))}
        </ul>
        <div className="cb4-sub-total">
          <span>Active monthly cost</span>
          <strong>₹{Math.round(monthly)}</strong>
        </div>
        <p className="cb4-readout" aria-live="polite">{subs.filter((s) => s.on).length} of {subs.length} active. Paused ones renew nothing.</p>
      </div>
    </div>
  );
}

/* ============ 04 Event agenda card ============ */

const AGENDA: Record<string, { time: string; title: string; where: string }[]> = {
  Mon: [
    { time: "09:30", title: "Design standup", where: "Studio room" },
    { time: "11:00", title: "Vendor call", where: "Meet link" },
    { time: "15:00", title: "Review: catalog QA", where: "Studio room" },
  ],
  Tue: [
    { time: "10:00", title: "Prototype walkthrough", where: "Hall B" },
    { time: "14:30", title: "Icon audit", where: "Desk" },
  ],
  Wed: [
    { time: "09:00", title: "Release window", where: "Remote" },
    { time: "13:00", title: "Team lunch", where: "Cafe Terra" },
    { time: "16:00", title: "1:1 with Meera", where: "Cabin 2" },
  ],
};

export function EventAgendaCard() {
  const days = Object.keys(AGENDA);
  const [day, setDay] = React.useState(days[0]);
  const [done, setDone] = React.useState<string[]>([]);
  const toggleDone = (key: string) => setDone((d) => (d.includes(key) ? d.filter((k) => k !== key) : [...d, key]));
  return (
    <div className="cb4-stage">
      <div className="cb4-card">
        <header>
          <h3>Agenda</h3>
          <button type="button" className="cb4-iconbtn" aria-label="Refresh agenda" onClick={() => setDone([])}>
            <HugeiconsIcon icon={RefreshIcon} size={15} />
          </button>
        </header>
        <div className="cb4-seg" role="tablist" aria-label="Day">
          {days.map((d) => (
            <button key={d} type="button" role="tab" aria-selected={day === d}
              className={day === d ? "on" : ""} onClick={() => setDay(d)}>{d}</button>
          ))}
        </div>
        <ul className="cb4-agenda">
          {AGENDA[day].map((e) => {
            const key = day + e.time;
            const isDone = done.includes(key);
            return (
              <li key={key} className={isDone ? "done" : ""}>
                <time>{e.time}</time>
                <span className="cb4-ag-info">
                  <strong>{e.title}</strong>
                  <span className="cb4-muted"><HugeiconsIcon icon={Clock01Icon} size={11} /> {e.where}</span>
                </span>
                <button type="button" className="cb4-mini" aria-pressed={isDone}
                  onClick={() => toggleDone(key)}>{isDone ? "Undo" : "Done"}</button>
              </li>
            );
          })}
        </ul>
        <p className="cb4-readout" aria-live="polite">{done.length ? done.length + " item(s) marked done." : AGENDA[day].length + " items on " + day + "."}</p>
      </div>
    </div>
  );
}
