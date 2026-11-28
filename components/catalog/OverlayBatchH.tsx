"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Cancel01Icon,
  ChevronRightIcon,
  CloudUploadIcon,
  ComputerIcon,
  CookieIcon,
  File02Icon,
  Globe02Icon,
  Location01Icon,
  Mail01Icon,
  Megaphone01Icon,
  Moon02Icon,
  SparklesIcon,
  Sun03Icon,
  Tick01Icon,
  Upload04Icon,
  UserMultiple02Icon,
  Video01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 10 - Overlays. Kowalski: modals rise from the trigger with      */
/* ease-out + slight scale; backdrop fades; press states on buttons.     */
/* Panels use w-[NNNpx] max-w-full inside a flex wrapper for 360 cells.  */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint }: { children: React.ReactNode; hint: string }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-4">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30">
        {children}
      </div>
      <p className="pt-2.5 text-center text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

function Backdrop({ children, onClose, center = true }: { children: React.ReactNode; onClose: () => void; center?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prev = document.activeElement as HTMLElement | null;
    const t = setTimeout(() => {
      const first = root.querySelector<HTMLElement>("input, textarea") ?? focusablesIn(root)[0];
      if (first) first.focus();
      else { root.tabIndex = -1; root.focus(); }
    }, 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); closeRef.current(); return; }
      trapTab(e, root);
    };
    document.addEventListener("keydown", onKey, true);
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey, true); prev?.focus?.(); };
  }, []);
  return (
    <motion.div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      className={`absolute inset-0 z-20 flex bg-black/45 p-3 backdrop-blur-[2px] ${center ? "items-center justify-center" : "items-end justify-center"}`}
    >
      {children}
    </motion.div>
  );
}


/* A11y (tester findings C/D): focus moves into the panel on open, Tab  */
/* cycles inside it, Esc closes, focus returns to the trigger.          */
const FOCUSABLE = 'button, input, textarea, select, [href], [tabindex]:not([tabindex="-1"])';
function focusablesIn(root: HTMLElement | null) {
  return Array.from(root?.querySelectorAll<HTMLElement>(FOCUSABLE) || []).filter(
    (n) => !n.hasAttribute("disabled") && (n.offsetWidth > 0 || n.offsetHeight > 0)
  );
}
function trapTab(e: KeyboardEvent, root: HTMLElement | null) {
  if (e.key !== "Tab") return;
  const f = focusablesIn(root);
  if (!f.length) { e.preventDefault(); return; }
  const i = f.indexOf(document.activeElement as HTMLElement);
  if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
  else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  else if (i === -1) { e.preventDefault(); f[0].focus(); }
}

const panelIn = {
  initial: { opacity: 0, y: 24, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -14, scale: 0.98 },
  transition: { duration: 0.22, ease: EASE_OUT },
};

const primaryBtn =
  "rounded-lg bg-primary px-3 py-1.5 text-[12px] font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95";
const ghostBtn =
  "rounded-lg border border-border px-3 py-1.5 text-[12px] font-medium text-foreground transition-all hover:bg-muted active:scale-95";

/* 1 ----------------------------------------------------------------- */
/* WhatsNewModal: release highlights modal                               */

const WHATS_NEW = [
  { icon: SparklesIcon, title: "Smart summaries", desc: "Long threads now collapse into a short digest." },
  { icon: UserMultiple02Icon, title: "Guest access", desc: "Invite clients to a single project, free." },
  { icon: Video01Icon, title: "Clip sharing", desc: "Record and attach 30-second screen clips." },
];

export function WhatsNewModal() {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  return (
    <Stage hint="Open the release notes modal; Got it dismisses and marks seen.">
      <div className="text-center">
        <button onClick={() => setOpen(true)} className={primaryBtn}>
          {seen ? "Show again" : "Open v2.4 notes"}
        </button>
        {seen && <p className="mt-2 text-[11px] text-muted-foreground">Marked as seen.</p>}
      </div>
      <AnimatePresence>
        {open && (
          <Backdrop onClose={() => setOpen(false)}>
            <motion.div {...panelIn} onClick={(e) => e.stopPropagation()} className="w-[300px] max-w-full rounded-xl border border-border bg-card p-4 shadow-2xl">
              <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <HugeiconsIcon icon={Megaphone01Icon} size={16} />
              </span>
              <h3 className="text-[14px] font-bold text-foreground">What is new in 2.4</h3>
              <p className="mb-3 text-[11px] text-muted-foreground">Shipped this week</p>
              <div className="space-y-2.5">
                {WHATS_NEW.map((f) => (
                  <div key={f.title} className="flex gap-2.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-muted">
                      <HugeiconsIcon icon={f.icon} size={12} className="text-foreground" />
                    </span>
                    <span>
                      <span className="block text-[12px] font-semibold leading-4 text-foreground">{f.title}</span>
                      <span className="block text-[11px] leading-4 text-muted-foreground">{f.desc}</span>
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <button className="text-[11.5px] font-medium text-primary transition-opacity hover:opacity-80">Full changelog</button>
                <button onClick={() => { setOpen(false); setSeen(true); }} className={primaryBtn}>Got it</button>
              </div>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* CookiePreferencesModal: granular consent toggles                      */

const COOKIE_GROUPS = [
  { id: "necessary", label: "Strictly necessary", desc: "Required for sign-in and security.", locked: true },
  { id: "analytics", label: "Analytics", desc: "Anonymous usage statistics.", locked: false },
  { id: "functional", label: "Functional", desc: "Remembers your preferences.", locked: false },
  { id: "marketing", label: "Marketing", desc: "Personalised ads and tracking.", locked: false },
];

export function CookiePreferencesModal() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<Record<string, boolean>>({ necessary: true, analytics: true, functional: false, marketing: false });
  const [saved, setSaved] = useState<string | null>(null);
  const save = (p: Record<string, boolean>, label: string) => {
    setPrefs(p);
    setSaved(label);
    setOpen(false);
  };
  return (
    <Stage hint="Manage consent granularly; both actions close with a state note.">
      <div className="text-center">
        <button onClick={() => setOpen(true)} className={ghostBtn}>
          <span className="flex items-center gap-1.5"><HugeiconsIcon icon={CookieIcon} size={13} /> Cookie settings</span>
        </button>
        {saved && <p className="mt-2 text-[11px] text-muted-foreground">{saved}</p>}
      </div>
      <AnimatePresence>
        {open && (
          <Backdrop onClose={() => setOpen(false)}>
            <motion.div {...panelIn} onClick={(e) => e.stopPropagation()} className="max-h-[330px] w-[310px] max-w-full overflow-y-auto rounded-xl border border-border bg-card p-4 shadow-2xl">
              <h3 className="mb-1 text-[14px] font-bold text-foreground">Cookie preferences</h3>
              <p className="mb-3 text-[11px] leading-4 text-muted-foreground">Choose which cookies we can use.</p>
              <div className="space-y-2">
                {COOKIE_GROUPS.map((g) => (
                  <div key={g.id} className="flex items-center gap-2.5 rounded-lg border border-border px-2.5 py-2">
                    <span className="flex-1">
                      <span className="block text-[12px] font-semibold leading-4 text-foreground">{g.label}</span>
                      <span className="block text-[10.5px] leading-3.5 text-muted-foreground">{g.desc}</span>
                    </span>
                    <button
                      role="switch"
                      aria-checked={prefs[g.id]}
                      disabled={g.locked}
                      onClick={() => setPrefs((p) => ({ ...p, [g.id]: !p[g.id] }))}
                      className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${prefs[g.id] ? "bg-primary" : "bg-muted"} ${g.locked ? "cursor-not-allowed opacity-50" : ""}`}
                    >
                      <motion.span layout transition={{ duration: 0.18, ease: EASE_OUT }} className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow ${prefs[g.id] ? "right-0.5" : "left-0.5"}`} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="mt-3.5 flex gap-2">
                <button onClick={() => save(prefs, `Saved: ${COOKIE_GROUPS.filter((g) => prefs[g.id]).map((g) => g.label.toLowerCase()).join(", ")}`)} className={`${ghostBtn} flex-1`}>Save choices</button>
                <button onClick={() => save({ necessary: true, analytics: true, functional: true, marketing: true }, "Accepted all cookies")} className={`${primaryBtn} flex-1`}>Accept all</button>
              </div>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3 ----------------------------------------------------------------- */
/* InviteTeamModal: email chips + role select + send                     */

const ROLES = ["Member", "Admin", "Viewer"];

export function InviteTeamModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Member");
  const [roleOpen, setRoleOpen] = useState(false);
  const [list, setList] = useState<string[]>(["asha@studio.co"]);
  const [sent, setSent] = useState(0);
  const valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const add = () => {
    if (valid && !list.includes(email)) setList((l) => [...l, email]);
    setEmail("");
  };
  return (
    <Stage hint="Add emails, pick a role, then send the invites.">
      <div className="text-center">
        <button onClick={() => setOpen(true)} className={primaryBtn}>
          <span className="flex items-center gap-1.5"><HugeiconsIcon icon={Add01Icon} size={13} /> Invite teammates</span>
        </button>
        {sent > 0 && <p className="mt-2 text-[11px] text-muted-foreground">{sent} invite{sent > 1 ? "s" : ""} sent as {role}.</p>}
      </div>
      <AnimatePresence>
        {open && (
          <Backdrop onClose={() => setOpen(false)}>
            <motion.div {...panelIn} onClick={(e) => e.stopPropagation()} className="w-[310px] max-w-full rounded-xl border border-border bg-card p-4 shadow-2xl">
              <h3 className="mb-1 text-[14px] font-bold text-foreground">Invite to workspace</h3>
              <p className="mb-3 text-[11px] text-muted-foreground">They will get an email with a join link.</p>
              {list.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {list.map((e) => (
                    <span key={e} className="flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-[11px] font-medium text-foreground">
                      {e}
                      <button aria-label={`Remove ${e}`} onClick={() => setList((l) => l.filter((x) => x !== e))} className="text-muted-foreground transition-colors hover:text-foreground">
                        <HugeiconsIcon icon={Cancel01Icon} size={10} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
              <div className="flex gap-1.5">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") add(); }}
                  placeholder="name@company.com"
                  className="h-8 min-w-0 flex-1 rounded-lg border border-input bg-background px-2 text-[12px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
                />
                <button onClick={add} disabled={!valid} className={`${ghostBtn} disabled:opacity-40`}>Add</button>
              </div>
              <div className="relative mt-2">
                <button onClick={() => setRoleOpen(!roleOpen)} aria-expanded={roleOpen} className={`${ghostBtn} flex w-full items-center justify-between`}>
                  Role: {role}
                  <HugeiconsIcon icon={ChevronRightIcon} size={12} className={`transition-transform duration-200 ${roleOpen ? "rotate-90" : ""}`} />
                </button>
                <AnimatePresence>
                  {roleOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96, y: -3 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96, y: -3 }}
                      transition={{ duration: 0.15, ease: EASE_OUT }}
                      style={{ transformOrigin: "50% 0%" }}
                      className="absolute inset-x-0 top-full z-10 mt-1 rounded-lg border border-border bg-popover p-1 shadow-xl"
                    >
                      {ROLES.map((r) => (
                        <button key={r} onClick={() => { setRole(r); setRoleOpen(false); }} className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-[12px] text-popover-foreground transition-colors hover:bg-muted">
                          {r} {role === r && <HugeiconsIcon icon={Tick01Icon} size={12} className="text-primary" />}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <button
                onClick={() => { setSent(list.length); setList([]); setOpen(false); }}
                disabled={list.length === 0}
                className={`${primaryBtn} mt-3 w-full disabled:opacity-40`}
              >
                Send {list.length || ""} invite{list.length === 1 ? "" : "s"}
              </button>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4 ----------------------------------------------------------------- */
/* LanguageRegionModal: searchable language radio list                   */

const LANGS = [
  { id: "en", name: "English", native: "English" },
  { id: "hi", name: "Hindi", native: "हिन्दी" },
  { id: "te", name: "Telugu", native: "తెలుగు" },
  { id: "ta", name: "Tamil", native: "தமிழ்" },
  { id: "es", name: "Spanish", native: "Español" },
  { id: "fr", name: "French", native: "Français" },
  { id: "ja", name: "Japanese", native: "日本語" },
];

export function LanguageRegionModal() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("en");
  const [q, setQ] = useState("");
  const [applied, setApplied] = useState("en");
  const matches = LANGS.filter((l) => (l.name + l.native).toLowerCase().includes(q.toLowerCase()));
  return (
    <Stage hint="Search and pick a language; Save applies it to the trigger.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <span className="flex items-center gap-1.5">
          <HugeiconsIcon icon={Globe02Icon} size={13} /> {LANGS.find((l) => l.id === applied)!.name}
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <Backdrop onClose={() => setOpen(false)}>
            <motion.div {...panelIn} onClick={(e) => e.stopPropagation()} className="w-[290px] max-w-full rounded-xl border border-border bg-card p-4 shadow-2xl">
              <h3 className="mb-2.5 text-[14px] font-bold text-foreground">Display language</h3>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search languages"
                className="mb-2 h-8 w-full rounded-lg border border-input bg-background px-2.5 text-[12px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
              />
              <div className="max-h-36 space-y-0.5 overflow-y-auto">
                {matches.map((l) => (
                  <button key={l.id} onClick={() => setLang(l.id)} className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors ${lang === l.id ? "bg-primary/10" : "hover:bg-muted"}`}>
                    <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border ${lang === l.id ? "border-primary" : "border-input"}`}>
                      {lang === l.id && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                    </span>
                    <span className="flex-1 text-[12px] font-medium text-foreground">{l.name}</span>
                    <span className="text-[11px] text-muted-foreground">{l.native}</span>
                  </button>
                ))}
                {matches.length === 0 && <p className="py-3 text-center text-[11.5px] text-muted-foreground">No languages match "{q}".</p>}
              </div>
              <div className="mt-3 flex gap-2">
                <button onClick={() => setOpen(false)} className={`${ghostBtn} flex-1`}>Cancel</button>
                <button onClick={() => { setApplied(lang); setOpen(false); setQ(""); }} className={`${primaryBtn} flex-1`}>Save</button>
              </div>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 5 ----------------------------------------------------------------- */
/* ThemeAppearanceModal: mode cards + accent dots applied to a preview   */

const ACCENTS = ["bg-blue-500", "bg-emerald-500", "bg-amber-500", "bg-rose-500"];

export function ThemeAppearanceModal() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"light" | "dark" | "system">("system");
  const [accent, setAccent] = useState(0);
  const dark = mode === "dark";
  const modes = [
    { id: "light" as const, icon: Sun03Icon, label: "Light" },
    { id: "dark" as const, icon: Moon02Icon, label: "Dark" },
    { id: "system" as const, icon: ComputerIcon, label: "System" },
  ];
  return (
    <Stage hint="Pick a mode and accent; the mini preview updates instantly.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>Appearance</button>
      <AnimatePresence>
        {open && (
          <Backdrop onClose={() => setOpen(false)}>
            <motion.div {...panelIn} onClick={(e) => e.stopPropagation()} className="w-[310px] max-w-full rounded-xl border border-border bg-card p-4 shadow-2xl">
              <h3 className="mb-2.5 text-[14px] font-bold text-foreground">Appearance</h3>
              <div className="grid grid-cols-3 gap-1.5">
                {modes.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMode(m.id)}
                    className={`flex flex-col items-center gap-1 rounded-lg border py-2 transition-all active:scale-95 ${mode === m.id ? "border-primary bg-primary/5" : "border-border hover:bg-muted"}`}
                  >
                    <HugeiconsIcon icon={m.icon} size={15} className={mode === m.id ? "text-primary" : "text-muted-foreground"} />
                    <span className="text-[11px] font-medium text-foreground">{m.label}</span>
                  </button>
                ))}
              </div>
              <p className="mb-1.5 mt-3 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Accent</p>
              <div className="flex gap-2">
                {ACCENTS.map((a, i) => (
                  <button
                    key={a}
                    aria-label={`Accent ${i + 1}`}
                    onClick={() => setAccent(i)}
                    className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform active:scale-90 ${a} ${accent === i ? "ring-2 ring-foreground/40 ring-offset-2 ring-offset-card" : ""}`}
                  >
                    {accent === i && <HugeiconsIcon icon={Tick01Icon} size={12} className="text-white" strokeWidth={3} />}
                  </button>
                ))}
              </div>
              <div className={`mt-3.5 rounded-lg border p-3 transition-colors ${dark ? "border-neutral-700 bg-neutral-900" : "border-border bg-muted/60"}`}>
                <p className={`text-[12px] font-semibold ${dark ? "text-white" : "text-foreground"}`}>Preview</p>
                <p className={`text-[11px] ${dark ? "text-neutral-400" : "text-muted-foreground"}`}>
                  {mode[0].toUpperCase() + mode.slice(1)} mode, accent {accent + 1}.
                </p>
                <span className={`mt-1.5 inline-block rounded px-2 py-0.5 text-[10px] font-bold text-white ${ACCENTS[accent]}`}>Button</span>
              </div>
              <button onClick={() => setOpen(false)} className={`${primaryBtn} mt-3 w-full`}>Done</button>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 6 ----------------------------------------------------------------- */
/* UploadDropzoneModal: staged file list with progress + retry           */

interface UploadFile { name: string; size: string; progress: number; failed?: boolean }

export function UploadDropzoneModal() {
  const [open, setOpen] = useState(false);
  const [files, setFiles] = useState<UploadFile[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const start = () => {
    setFiles([
      { name: "brand-guide.pdf", size: "2.4 MB", progress: 0 },
      { name: "hero-final.png", size: "840 KB", progress: 0, failed: true },
    ]);
    timer.current = setInterval(() => {
      setFiles((fs) => fs.map((f) => (f.failed || f.progress >= 100 ? f : { ...f, progress: Math.min(100, f.progress + 17) })));
    }, 240);
  };
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);
  const retry = (name: string) => setFiles((fs) => fs.map((f) => (f.name === name ? { ...f, failed: false, progress: 34 } : f)));
  return (
    <Stage hint="Add files to see live progress; the failed one can retry.">
      <div className="text-center">
        <button onClick={() => setOpen(true)} className={ghostBtn}>
          <span className="flex items-center gap-1.5"><HugeiconsIcon icon={Upload04Icon} size={13} /> Upload assets</span>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <Backdrop onClose={() => setOpen(false)}>
            <motion.div {...panelIn} onClick={(e) => e.stopPropagation()} className="w-[300px] max-w-full rounded-xl border border-border bg-card p-4 shadow-2xl">
              <h3 className="mb-2.5 text-[14px] font-bold text-foreground">Upload assets</h3>
              <button
                onClick={start}
                className="flex w-full flex-col items-center gap-1.5 rounded-lg border-2 border-dashed border-border py-5 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              >
                <HugeiconsIcon icon={CloudUploadIcon} size={20} />
                <span className="text-[11.5px] font-medium">{files.length ? "Add more files" : "Drop files or click to browse"}</span>
                <span className="text-[10px]">PNG, PDF up to 25 MB</span>
              </button>
              <div className="mt-2.5 space-y-2">
                {files.map((f) => (
                  <div key={f.name} className="rounded-lg border border-border px-2.5 py-2">
                    <div className="flex items-center gap-2">
                      <HugeiconsIcon icon={File02Icon} size={13} className="shrink-0 text-muted-foreground" />
                      <span className="flex-1 truncate text-[11.5px] font-medium text-foreground">{f.name}</span>
                      <span className="text-[10px] text-muted-foreground">{f.size}</span>
                      {f.failed ? (
                        <button onClick={() => retry(f.name)} className="rounded bg-destructive/10 px-1.5 py-0.5 text-[10px] font-semibold text-destructive transition-opacity hover:opacity-80">Retry</button>
                      ) : f.progress >= 100 ? (
                        <HugeiconsIcon icon={Tick01Icon} size={13} className="text-emerald-500" strokeWidth={2.5} />
                      ) : null}
                    </div>
                    {!f.failed && (
                      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-muted">
                        <motion.div className="h-full rounded-full bg-primary" animate={{ width: `${f.progress}%` }} transition={{ duration: 0.2, ease: EASE_OUT }} />
                      </div>
                    )}
                    {f.failed && <p className="mt-1 text-[10px] text-destructive">Upload failed - check the file and retry.</p>}
                  </div>
                ))}
              </div>
              <button onClick={() => setOpen(false)} className={`${primaryBtn} mt-3 w-full`}>Done</button>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 7 ----------------------------------------------------------------- */
/* EventDetailPopover: calendar-style event popover anchored to trigger  */

export function EventDetailPopover() {
  const [open, setOpen] = useState(false);
  const [rsvp, setRsvp] = useState<string | null>(null);
  return (
    <Stage hint="Click the event chip; RSVP buttons update the popover live.">
      <span className="relative inline-block">
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-left shadow-sm transition-all hover:bg-muted active:scale-95"
        >
          <span className="h-7 w-1 rounded-full bg-emerald-500" />
          <span>
            <span className="block text-[12px] font-semibold leading-4 text-foreground">Design sync</span>
            <span className="block text-[10.5px] text-muted-foreground">Today, 3:00 - 3:30 PM</span>
          </span>
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              style={{ transformOrigin: "50% 100%" }}
              className="absolute bottom-full left-1/2 z-20 mb-2 w-[260px] max-w-[86vw] -translate-x-1/2 rounded-xl border border-border bg-popover p-3.5 shadow-2xl"
            >
              <div className="mb-2 flex items-start justify-between">
                <span>
                  <span className="block text-[13px] font-bold text-popover-foreground">Design sync</span>
                  <span className="block text-[11px] text-muted-foreground">Today, 3:00 - 3:30 PM IST</span>
                </span>
                <button aria-label="Close" onClick={() => setOpen(false)} className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                  <HugeiconsIcon icon={Cancel01Icon} size={12} />
                </button>
              </div>
              <p className="mb-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <HugeiconsIcon icon={Location01Icon} size={11} /> Studio room 2 + video call
              </p>
              <div className="mb-3 flex items-center gap-1.5">
                {["AR", "AM", "BS", "+4"].map((a, i) => (
                  <span key={a} className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-popover text-[9px] font-bold ${i === 3 ? "bg-muted text-muted-foreground" : "bg-primary/15 text-primary"}`}>{a}</span>
                ))}
                <span className="ml-1 text-[10.5px] text-muted-foreground">7 attending</span>
              </div>
              <div className="flex gap-1.5">
                {["Going", "Maybe", "No"].map((r) => (
                  <button
                    key={r}
                    onClick={() => setRsvp(r)}
                    className={`flex-1 rounded-md px-2 py-1.5 text-[11px] font-medium transition-all active:scale-95 ${rsvp === r ? "bg-primary text-primary-foreground" : "border border-border text-popover-foreground hover:bg-muted"}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              {rsvp && <p className="mt-2 text-center text-[10.5px] text-muted-foreground">RSVP saved: {rsvp}</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </span>
    </Stage>
  );
}

/* 8 ----------------------------------------------------------------- */
/* MobileFilterOverlay: full-sheet filter panel with live result count   */

const F_PRICES = ["Under $50", "$50-100", "$100+"] as const;
const F_CATS = ["Audio", "Wearables", "Home"] as const;
const F_SORTS = ["Popular", "Newest", "Price: low to high"] as const;

export function MobileFilterOverlay() {
  const [open, setOpen] = useState(false);
  const [price, setPrice] = useState<string | null>(null);
  const [cats, setCats] = useState<string[]>([]);
  const [sort, setSort] = useState("Popular");
  const [applied, setApplied] = useState(0);
  const activeCount = (price ? 1 : 0) + cats.length + (sort !== "Popular" ? 1 : 0);
  const results = 24 - activeCount * 3;
  return (
    <Stage hint="Open the filter sheet; the result count reacts to filters.">
      <button onClick={() => setOpen(true)} className={primaryBtn}>
        Filters{applied > 0 ? ` (${applied})` : ""}
      </button>
      <AnimatePresence>
        {open && (
          <Backdrop onClose={() => setOpen(false)} center={false}>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[330px] w-[320px] max-w-full overflow-y-auto rounded-t-2xl border border-border bg-card p-4 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-[14px] font-bold text-foreground">Filters</h3>
                <button onClick={() => { setPrice(null); setCats([]); setSort("Popular"); }} className="text-[11px] font-medium text-primary transition-opacity hover:opacity-80">
                  Clear all
                </button>
              </div>
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Price</p>
              <div className="mb-3 flex flex-wrap gap-1.5">
                {F_PRICES.map((p) => (
                  <button
                    key={p}
                    onClick={() => setPrice(price === p ? null : p)}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all active:scale-95 ${price === p ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Category</p>
              <div className="mb-3 space-y-1">
                {F_CATS.map((c) => (
                  <button key={c} onClick={() => setCats((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]))} className="flex w-full items-center gap-2 rounded-md px-1 py-1 text-left text-[12px] text-foreground transition-colors hover:bg-muted">
                    <span className={`flex h-4 w-4 items-center justify-center rounded border transition-colors ${cats.includes(c) ? "border-primary bg-primary text-primary-foreground" : "border-input"}`}>
                      {cats.includes(c) && <HugeiconsIcon icon={Tick01Icon} size={10} strokeWidth={3} />}
                    </span>
                    {c}
                  </button>
                ))}
              </div>
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Sort by</p>
              <div className="mb-3 space-y-1">
                {F_SORTS.map((s) => (
                  <button key={s} onClick={() => setSort(s)} className="flex w-full items-center gap-2 rounded-md px-1 py-1 text-left text-[12px] text-foreground transition-colors hover:bg-muted">
                    <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border ${sort === s ? "border-primary" : "border-input"}`}>
                      {sort === s && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                    </span>
                    {s}
                  </button>
                ))}
              </div>
              <button
                onClick={() => { setApplied(activeCount); setOpen(false); }}
                className={`${primaryBtn} w-full py-2`}
              >
                Show {results} results
              </button>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
    </Stage>
  );
}
