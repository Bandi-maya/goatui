"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlayIcon, PauseIcon, VolumeHighIcon, VolumeOffIcon, Link01Icon, Tick01Icon, SentIcon, File01Icon, Image01Icon, MusicNote01Icon, Cancel01Icon, Download01Icon } from "@hugeicons/core-free-icons";
import "./CardBatchC.css";

/* ================================================================
   CardBatchC - 4 more daily-use cards (batch 3 of new work).
   Theme variables only; phone-tight responsive; Hugeicons.
   ================================================================ */

/* ============ 01 Video player card ============ */

const CLIPS = [
  { title: "Morning commute, 8x speed", len: 92 },
  { title: "Desk setup tour", len: 147 },
];

function fmtT(s: number) {
  return Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
}

export function VideoPlayerCard() {
  const [clip, setClip] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [pos, setPos] = React.useState(12);
  const [muted, setMuted] = React.useState(false);
  const cur = CLIPS[clip];
  React.useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setPos((p) => (p + 1 >= cur.len ? 0 : p + 1)), 1000);
    return () => clearInterval(t);
  }, [playing, cur.len]);
  const barRef = React.useRef<HTMLDivElement>(null);
  const seek = (e: React.PointerEvent) => {
    const r = barRef.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.round(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * cur.len));
  };
  return (
    <div className="cc3-stage">
      <div className="cc3-card">
        <div className={"cc3-screen" + (playing ? " playing" : "")} role="img" aria-label="Video preview">
          <span className="cc3-scan" aria-hidden />
          <button type="button" className="cc3-bigplay" aria-label={playing ? "Pause" : "Play"}
            onClick={() => setPlaying((p) => !p)}>
            <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={26} />
          </button>
        </div>
        <div className="cc3-video-meta">
          <strong>{cur.title}</strong>
          <span>{fmtT(pos)} / {fmtT(cur.len)}</span>
        </div>
        <div className="cc3-seek" ref={barRef} onPointerDown={seek} role="slider" aria-label="Seek"
          aria-valuemin={0} aria-valuemax={cur.len} aria-valuenow={pos} tabIndex={0}
          onKeyDown={(e) => { if (e.key === "ArrowRight") setPos((p) => Math.min(cur.len, p + 5)); if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5)); }}>
          <i style={{ width: (pos / cur.len) * 100 + "%" }} />
        </div>
        <div className="cc3-video-controls">
          <button type="button" className="cc3-iconbtn" aria-label={muted ? "Unmute" : "Mute"} aria-pressed={muted}
            onClick={() => setMuted((m) => !m)}>
            <HugeiconsIcon icon={muted ? VolumeOffIcon : VolumeHighIcon} size={17} />
          </button>
          <div className="cc3-cliplist" role="tablist">
            {CLIPS.map((c, i) => (
              <button key={c.title} type="button" role="tab" aria-selected={clip === i} className={clip === i ? "on" : ""}
                onClick={() => { setClip(i); setPos(0); }}>{c.title.split(",")[0]}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============ 02 File attachment card ============ */

type Att = { id: number; name: string; size: string; kind: "doc" | "img" | "audio"; pct: number };

const ATT0: Att[] = [
  { id: 1, name: "Brand guide v3.pdf", size: "2.4 MB", kind: "doc", pct: 100 },
  { id: 2, name: "hero-shot.png", size: "812 KB", kind: "img", pct: 100 },
  { id: 3, name: "voice-note.m4a", size: "1.1 MB", kind: "audio", pct: 64 },
];

const ATT_ICON = { doc: File01Icon, img: Image01Icon, audio: MusicNote01Icon } as const;

export function FileAttachmentCard() {
  const [files, setFiles] = React.useState(ATT0);
  React.useEffect(() => {
    const t = setInterval(() => {
      setFiles((fs) => fs.map((f) => (f.pct < 100 ? { ...f, pct: Math.min(100, f.pct + 6) } : f)));
    }, 700);
    return () => clearInterval(t);
  }, []);
  const uploading = files.some((f) => f.pct < 100);
  return (
    <div className="cc3-stage">
      <div className="cc3-card">
        <header><h3>Attachments</h3><span className="cc3-muted">{files.length} files{uploading ? " · uploading" : ""}</span></header>
        <ul className="cc3-files">
          {files.map((f) => (
            <li key={f.id}>
              <span className={"cc3-ficon " + f.kind}><HugeiconsIcon icon={ATT_ICON[f.kind]} size={17} /></span>
              <div className="cc3-fmeta">
                <strong>{f.name}</strong>
                {f.pct < 100
                  ? <span className="cc3-fbar"><i style={{ width: f.pct + "%" }} /></span>
                  : <span className="cc3-muted">{f.size}</span>}
              </div>
              {f.pct < 100
                ? <span className="cc3-pct">{f.pct}%</span>
                : <>
                    <button type="button" className="cc3-iconbtn" aria-label={"Download " + f.name}><HugeiconsIcon icon={Download01Icon} size={15} /></button>
                    <button type="button" className="cc3-iconbtn" aria-label={"Remove " + f.name}
                      onClick={() => setFiles((fs) => fs.filter((x) => x.id !== f.id))}><HugeiconsIcon icon={Cancel01Icon} size={14} /></button>
                  </>}
            </li>
          ))}
          {!files.length && <li className="cc3-empty">No attachments.</li>}
        </ul>
        <button type="button" className="cc3-outline"
          onClick={() => setFiles((fs) => [...fs, { id: Date.now(), name: "notes.txt", size: "4 KB", kind: "doc", pct: 12 }])}>
          + Add file
        </button>
      </div>
    </div>
  );
}

/* ============ 03 QR share card ============ */

function qrMatrix(text: string, n = 21): boolean[][] {
  let h = 2166136261;
  const next = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
  for (const c of text) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  const m: boolean[][] = Array.from({ length: n }, () => Array.from({ length: n }, () => next() > 0.52));
  const finder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
      const edge = r === 0 || r === 6 || c === 0 || c === 6;
      const core = r >= 2 && r <= 4 && c >= 2 && c <= 4;
      m[r0 + r][c0 + c] = edge || core;
    }
  };
  finder(0, 0); finder(0, n - 7); finder(n - 7, 0);
  return m;
}

export function QRShareCard() {
  const url = "goatui.vercel.app/invite/kt8f2";
  const m = React.useMemo(() => qrMatrix(url), []);
  const [copied, setCopied] = React.useState(false);
  return (
    <div className="cc3-stage">
      <div className="cc3-card cc3-qr">
        <header><h3>Invite to workspace</h3></header>
        <div className="cc3-qrbox" role="img" aria-label={"QR code for " + url}>
          {m.flatMap((row, r) => row.map((on, c) => on ? <i key={r * 21 + c} style={{ gridRow: r + 1, gridColumn: c + 1 }} /> : null))}
        </div>
        <p className="cc3-muted">Scan to join, or share the link</p>
        <div className="cc3-linkrow">
          <span className="cc3-link"><HugeiconsIcon icon={Link01Icon} size={14} /> {url}</span>
          <button type="button" className={"cc3-copy" + (copied ? " ok" : "")}
            onClick={async () => { try { await navigator.clipboard.writeText("https://" + url); } catch {} setCopied(true); setTimeout(() => setCopied(false), 1300); }}>
            <HugeiconsIcon icon={copied ? Tick01Icon : Link01Icon} size={13} /> {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============ 04 Chat thread card ============ */

const CHAT0 = [
  { id: 1, me: false, text: "Did the new icons land?" },
  { id: 2, me: true, text: "Yes - swapped the whole set this morning." },
  { id: 3, me: false, text: "Nice. Send a screenshot when you can." },
];

export function ChatThreadCard() {
  const [msgs, setMsgs] = React.useState(CHAT0);
  const [draft, setDraft] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const listRef = React.useRef<HTMLUListElement>(null);
  const send = () => {
    const t = draft.trim();
    if (!t) return;
    setMsgs((m) => [...m, { id: Date.now(), me: true, text: t }]);
    setDraft("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { id: Date.now() + 1, me: false, text: "Got it, looks good!" }]);
    }, 1600);
  };
  React.useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [msgs, typing]);
  return (
    <div className="cc3-stage">
      <div className="cc3-card">
        <header>
          <span className="cc3-peer" aria-hidden>S</span>
          <div><strong>Sana</strong><span className="cc3-muted">{typing ? "typing…" : "online"}</span></div>
        </header>
        <ul className="cc3-chat" ref={listRef} aria-live="polite">
          {msgs.map((m) => <li key={m.id} className={m.me ? "me" : ""}>{m.text}</li>)}
          {typing && <li className="cc3-typing"><i /><i /><i /></li>}
        </ul>
        <div className="cc3-chatbar">
          <input value={draft} onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") send(); }}
            placeholder="Message Sana…" aria-label="Message" />
          <button type="button" className="cc3-send" aria-label="Send" disabled={!draft.trim()} onClick={send}>
            <HugeiconsIcon icon={SentIcon} size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
