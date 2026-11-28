"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AiMagicIcon,
  ArrowDown01Icon,
  ArrowUpRight01Icon,
  BookOpen02Icon,
  CheckmarkCircle02Icon,
  CodeIcon,
  CreditCardIcon,
  DashboardSquare01Icon,
  DatabaseIcon,
  GitForkIcon,
  Globe02Icon,
  GridIcon,
  HelpCircleIcon,
  Home01Icon,
  Layers01Icon,
  Menu01Icon,
  Cancel01Icon,
  Rocket01Icon,
  Search01Icon,
  SecurityCheckIcon,
  StarIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";

/* Batch 19 - Navigation. Kowalski: layoutId indicators, ease-out        */
/* entries, transform-only motion, press states. Panels are w-full max-w */
/* (FitStage-safe), dropdowns anchor to the card, lists window/truncate  */
/* instead of scrolling offscreen.                                       */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint, top }: { children: React.ReactNode; hint: string; top?: boolean }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-4">
      <div className={`relative flex flex-1 ${top ? "items-start pt-2" : "items-center"} justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30`}>
        {children}
      </div>
      <p className="pt-2.5 text-center text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

const iconBtn = "flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90";
const navLink = "rounded-md px-2 py-1 text-[12px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

/* 1 ----------------------------------------------------------------- */
/* ScrollSpyTocNav: docs rail whose marker follows the scrolled section  */

const TOC = [
  { id: "s1", t: "Introduction" },
  { id: "s2", t: "Installation" },
  { id: "s3", t: "Theming" },
  { id: "s4", t: "Components" },
  { id: "s5", t: "Deployment" },
];

export function ScrollSpyTocNav() {
  const [active, setActive] = useState("s1");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const top = el.scrollTop;
      let cur = TOC[0].id;
      for (const s of TOC) {
        const node = el.querySelector<HTMLElement>(`[data-sec="${s.id}"]`);
        if (node && node.offsetTop - el.offsetTop - 12 <= top) cur = s.id;
      }
      setActive(cur);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const jump = (id: string) => {
    const el = scrollRef.current;
    const node = el?.querySelector<HTMLElement>(`[data-sec="${id}"]`);
    if (el && node) el.scrollTo({ top: node.offsetTop - el.offsetTop - 8, behavior: "smooth" });
  };

  return (
    <Stage hint="Scroll the article; the rail marker tracks the section. Click a rail item to jump.">
      <div className="flex h-[300px] w-full max-w-[420px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div ref={scrollRef} className="min-w-0 flex-1 space-y-4 overflow-y-auto p-3">
          {TOC.map((s) => (
            <section key={s.id} data-sec={s.id}>
              <h3 className="text-[13px] font-semibold text-foreground">{s.t}</h3>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                Everything in the {s.t.toLowerCase()} section renders from theme tokens, so light and dark stay in sync. Resize the preview and the layout reflows instead of stretching.
              </p>
              <div className="mt-2 h-10 rounded-lg bg-muted/60" />
            </section>
          ))}
        </div>
        <nav aria-label="On this page" className="w-[96px] flex-none border-l border-border p-2">
          <p className="mb-2 text-[9.5px] font-semibold uppercase tracking-wider text-muted-foreground">On this page</p>
          <ul className="space-y-0.5">
            {TOC.map((s) => (
              <li key={s.id} className="relative">
                {active === s.id && (
                  <motion.span layoutId="toc-bar" transition={{ duration: 0.2, ease: EASE_OUT }} className="absolute -left-3 top-0 h-full w-0.5 rounded-full bg-primary" />
                )}
                <button onClick={() => jump(s.id)} className={`block w-full truncate rounded px-1.5 py-1 text-left text-[11px] transition-colors ${active === s.id ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                  {s.t}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* MegaMenuNav: top navbar with a full-width column mega panel           */

const MEGA = [
  { icon: GridIcon, t: "Components", d: "824 copy-ready blocks" },
  { icon: AiMagicIcon, t: "AI prompts", d: "Generate variants" },
  { icon: Layers01Icon, t: "Templates", d: "Full page starters" },
  { icon: CodeIcon, t: "CLI", d: "Add from the terminal" },
  { icon: DatabaseIcon, t: "Data kits", d: "Tables and forms" },
  { icon: SecurityCheckIcon, t: "Auth flows", d: "Sign-in patterns" },
];

export function MegaMenuNav() {
  const [open, setOpen] = useState(false);
  return (
    <Stage top hint="Open Platform; the panel anchors to the bar and reflows to two columns at 360.">
      <div className="relative w-full max-w-[460px]">
        <div className="flex items-center gap-1 rounded-xl border border-border bg-card p-1.5 shadow-sm">
          <span className="flex items-center gap-1.5 pl-1.5 pr-1">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary text-primary-foreground"><HugeiconsIcon icon={Home01Icon} size={11} /></span>
            <span className="text-[12px] font-bold">goat</span>
          </span>
          <button onClick={() => setOpen(!open)} aria-expanded={open} className={`flex items-center gap-1 ${navLink} ${open ? "bg-muted text-foreground" : ""}`}>
            Platform <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }}><HugeiconsIcon icon={ArrowDown01Icon} size={11} /></motion.span>
          </button>
          <button className={`${navLink} max-[419px]:hidden`}>Pricing</button>
          <button className={`${navLink} max-[419px]:hidden`}>Docs</button>
          <span className="ml-auto" />
          <button aria-label="Search" className={iconBtn}><HugeiconsIcon icon={Search01Icon} size={13} /></button>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className={`${iconBtn} min-[420px]:hidden`}>
            <HugeiconsIcon icon={open ? Cancel01Icon : Menu01Icon} size={14} />
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <>
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="fixed inset-0 z-10 cursor-default" />
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                style={{ transformOrigin: "top left" }}
                className="absolute left-0 right-0 top-full z-20 mt-1.5 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-xl"
              >
                <div className="grid grid-cols-2 gap-0.5 sm:grid-cols-3">
                  {MEGA.map((m) => (
                    <button key={m.t} onClick={() => setOpen(false)} className="flex items-start gap-2 rounded-lg p-2 text-left transition-colors hover:bg-muted">
                      <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-md bg-primary/10 text-primary"><HugeiconsIcon icon={m.icon} size={13} /></span>
                      <span className="min-w-0">
                        <span className="block truncate text-[11.5px] font-semibold">{m.t}</span>
                        <span className="block truncate text-[10px] text-muted-foreground">{m.d}</span>
                      </span>
                    </button>
                  ))}
                </div>
                <div className="mt-1 flex gap-0.5 min-[420px]:hidden">
                  <button onClick={() => setOpen(false)} className="flex-1 rounded-lg px-2 py-2 text-center text-[11.5px] font-semibold transition-colors hover:bg-muted">Pricing</button>
                  <button onClick={() => setOpen(false)} className="flex-1 rounded-lg px-2 py-2 text-center text-[11.5px] font-semibold transition-colors hover:bg-muted">Docs</button>
                </div>
                <button onClick={() => setOpen(false)} className="mt-1.5 flex w-full items-center justify-between rounded-lg bg-muted/70 px-2.5 py-2 text-left transition-colors hover:bg-muted">
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold">New: Pro blocks</span>
                    <span className="block truncate text-[10px] text-muted-foreground">40 dashboard sections added this week</span>
                  </span>
                  <HugeiconsIcon icon={ArrowUpRight01Icon} size={13} className="ml-2 flex-none text-muted-foreground" />
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3 ----------------------------------------------------------------- */
/* ReadingProgressNavbar: article header with a scroll progress bar      */

export function ReadingProgressNavbar() {
  const [pct, setPct] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setPct(max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 0);
  };
  return (
    <Stage top hint="Scroll the article; the bar under the header fills with progress.">
      <div className="flex h-[300px] w-full max-w-[400px] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="relative flex-none">
          <div className="flex items-center gap-2 px-3 py-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary text-primary-foreground"><HugeiconsIcon icon={BookOpen02Icon} size={11} /></span>
            <span className="truncate text-[12px] font-semibold">Design tokens, explained</span>
            <span className="ml-auto flex-none rounded-full bg-muted px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">{pct}%</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-0.5 bg-muted">
            <div className="h-full bg-primary transition-[width] duration-150 ease-out" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div ref={scrollRef} onScroll={onScroll} className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
          {["Why tokens", "Naming", "Scales", "Dark mode", "Shipping"].map((t) => (
            <section key={t}>
              <h3 className="text-[12.5px] font-semibold text-foreground">{t}</h3>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                Tokens keep every surface reading from one source. Change the primary ramp once and each button, link and focus ring follows, in both themes.
              </p>
              <div className="mt-2 h-9 rounded-lg bg-muted/60" />
            </section>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 4 ----------------------------------------------------------------- */
/* TeamBreadcrumbSwitch: team / project switcher breadcrumb in a header  */

const TEAMS = ["Acme Inc", "Side Studio", "Personal"];
const PROJECTS = ["website", "mobile-app", "docs"];

export function TeamBreadcrumbSwitch() {
  const [team, setTeam] = useState(TEAMS[0]);
  const [project, setProject] = useState(PROJECTS[0]);
  const [menu, setMenu] = useState<"team" | "project" | null>(null);
  const pick = (kind: "team" | "project", v: string) => {
    if (kind === "team") setTeam(v); else setProject(v);
    setMenu(null);
  };
  const list = menu === "team" ? TEAMS : PROJECTS;
  const cur = menu === "team" ? team : project;
  return (
    <Stage top hint="Each breadcrumb segment opens a switcher. Pick to switch team or project.">
      <div className="relative w-full max-w-[400px]">
        <div className="flex items-center gap-1 rounded-xl border border-border bg-card px-2.5 py-2 shadow-sm">
          <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">A</span>
          <button onClick={() => setMenu(menu === "team" ? null : "team")} aria-expanded={menu === "team"} className="flex min-w-0 items-center gap-0.5 rounded-md px-1 py-0.5 transition-colors hover:bg-muted">
            <span className="truncate text-[12px] font-semibold">{team}</span>
            <HugeiconsIcon icon={ArrowDown01Icon} size={11} className="flex-none text-muted-foreground" />
          </button>
          <span className="text-muted-foreground/50">/</span>
          <button onClick={() => setMenu(menu === "project" ? null : "project")} aria-expanded={menu === "project"} className="flex min-w-0 items-center gap-0.5 rounded-md px-1 py-0.5 transition-colors hover:bg-muted">
            <span className="truncate text-[12px] font-medium text-muted-foreground">{project}</span>
            <HugeiconsIcon icon={ArrowDown01Icon} size={11} className="flex-none text-muted-foreground" />
          </button>
          <span className="ml-auto flex-none rounded-full border border-border px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground max-[419px]:hidden">Production</span>
        </div>
        <AnimatePresence>
          {menu && (
            <>
              <button aria-label="Close switcher" onClick={() => setMenu(null)} className="fixed inset-0 z-10 cursor-default" />
              <motion.ul
                initial={{ opacity: 0, y: -4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
                style={{ transformOrigin: "top left" }}
                className="absolute left-1 top-full z-20 mt-1.5 w-[180px] max-w-full rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl"
              >
                {list.map((v) => (
                  <li key={v}>
                    <button onClick={() => pick(menu, v)} className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[12px] transition-colors hover:bg-muted">
                      <span className="w-3.5 flex-none text-primary">{v === cur && <HugeiconsIcon icon={Tick02Icon} size={12} />}</span>
                      <span className="truncate">{v}</span>
                    </button>
                  </li>
                ))}
              </motion.ul>
            </>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 5 ----------------------------------------------------------------- */
/* RepoSubNav: repo header with underline tabs and live counters         */

const REPO_TABS = [
  { icon: CodeIcon, t: "Code", n: null as number | null },
  { icon: GitForkIcon, t: "Issues", n: 12 },
  { icon: Rocket01Icon, t: "PRs", n: 3 },
  { icon: DashboardSquare01Icon, t: "Actions", n: null },
  { icon: BookOpen02Icon, t: "Wiki", n: null },
];

export function RepoSubNav() {
  const [tab, setTab] = useState("Code");
  const [starred, setStarred] = useState(false);
  const [stars, setStars] = useState(248);
  return (
    <Stage top hint="Tabs switch with a sliding underline; starring bumps the count. Labels truncate at 360 instead of scrolling offscreen.">
      <div className="w-full max-w-[440px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-1.5 px-3 pt-3">
          <span className="flex h-6 w-6 flex-none items-center justify-center rounded-md bg-muted"><HugeiconsIcon icon={CodeIcon} size={13} className="text-muted-foreground" /></span>
          <p className="min-w-0 truncate text-[13px]"><span className="text-muted-foreground">bandi-maya /</span> <span className="font-semibold">goatui</span></p>
          <span className="ml-auto flex-none" />
          <button onClick={() => { setStarred(!starred); setStars((s) => (starred ? s - 1 : s + 1)); }} aria-pressed={starred} className={`flex flex-none items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-all active:scale-95 ${starred ? "border-primary/40 bg-primary/10 text-primary" : "border-border text-foreground hover:bg-muted"}`}>
            <HugeiconsIcon icon={StarIcon} size={11} /> {stars}
          </button>
        </div>
        <div className="mt-2.5 flex border-b border-border px-1.5" role="tablist" aria-label="Repository">
          {REPO_TABS.map((t) => (
            <button key={t.t} role="tab" aria-selected={tab === t.t} onClick={() => setTab(t.t)} className={`relative flex min-w-0 items-center gap-1 px-1.5 pb-2 pt-1.5 text-[11.5px] max-[419px]:gap-0.5 max-[419px]:px-1 max-[419px]:text-[10.5px] transition-colors ${tab === t.t ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              <HugeiconsIcon icon={t.icon} size={12} className="flex-none max-[419px]:hidden" />
              <span className="truncate">{t.t}</span>
              {t.n !== null && <span className="flex-none rounded-full bg-muted px-1 py-px text-[9px] font-medium text-muted-foreground max-[419px]:px-0.5 max-[419px]:text-[8.5px]">{t.n}</span>}
              {tab === t.t && <motion.span layoutId="repo-tab" transition={{ duration: 0.2, ease: EASE_OUT }} className="absolute inset-x-1 -bottom-px h-0.5 rounded-full bg-primary" />}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 p-3">
          <AnimatePresence mode="wait">
            <motion.p key={tab} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }} className="truncate text-[11.5px] text-muted-foreground">
              {tab === "Code" && "main branch - 214 commits - 8 contributors"}
              {tab === "Issues" && "12 open - 3 labelled bug - 2 assigned to you"}
              {tab === "PRs" && "3 open - oldest waiting 2 days for review"}
              {tab === "Actions" && "Last run passed - deploy #88, 4m 12s"}
              {tab === "Wiki" && "14 pages - updated yesterday"}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </Stage>
  );
}

/* 6 ----------------------------------------------------------------- */
/* CollapseDocsSidebar: docs sidebar with collapsible groups and marker  */

const DOC_GROUPS = [
  { t: "Getting started", items: ["Overview", "Installation", "Theming"] },
  { t: "Components", items: ["Navigation", "Menus", "Overlays", "Tabs"] },
  { t: "API", items: ["CLI", "Registry"] },
];

export function CollapseDocsSidebar() {
  const [openGroups, setOpenGroups] = useState<string[]>(["Components"]);
  const [page, setPage] = useState("Navigation");
  const toggle = (g: string) => setOpenGroups((o) => (o.includes(g) ? o.filter((x) => x !== g) : [...o, g]));
  return (
    <Stage hint="Groups collapse with a chevron; the active page keeps a sliding marker.">
      <div className="h-[300px] w-full max-w-[230px] overflow-y-auto rounded-xl border border-border bg-card p-2 shadow-sm">
        <div className="mb-1 flex items-center gap-1.5 rounded-lg bg-muted px-2 py-1.5">
          <HugeiconsIcon icon={Search01Icon} size={12} className="flex-none text-muted-foreground" />
          <span className="text-[11px] text-muted-foreground">Search docs</span>
          <kbd className="ml-auto rounded border border-border bg-background px-1 text-[9px] text-muted-foreground">/</kbd>
        </div>
        {DOC_GROUPS.map((g) => {
          const open = openGroups.includes(g.t);
          return (
            <div key={g.t} className="mt-1">
              <button onClick={() => toggle(g.t)} aria-expanded={open} className="flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11.5px] font-semibold text-foreground transition-colors hover:bg-muted">
                <motion.span animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.16 }} className="flex-none text-muted-foreground">
                  <HugeiconsIcon icon={ArrowDown01Icon} size={11} style={{ transform: "rotate(-90deg)" }} />
                </motion.span>
                {g.t}
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="overflow-hidden">
                    {g.items.map((it) => (
                      <li key={it} className="relative">
                        {page === it && <motion.span layoutId="doc-bar" transition={{ duration: 0.2, ease: EASE_OUT }} className="absolute left-0 top-1 h-[calc(100%-8px)] w-0.5 rounded-full bg-primary" />}
                        <button onClick={() => setPage(it)} className={`w-full truncate rounded-md py-1 pl-5 pr-2 text-left text-[11.5px] transition-colors ${page === it ? "font-medium text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                          {it}
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Stage>
  );
}

/* 7 ----------------------------------------------------------------- */
/* DualTierHeader: utility strip above the main nav, reflows at 360      */

export function DualTierHeader() {
  const [locale, setLocale] = useState("EN");
  return (
    <Stage top hint="Utility strip iconifies at 360; the main row keeps logo, menu and CTA.">
      <div className="w-full max-w-[440px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-3 py-1.5 text-[10.5px] text-muted-foreground">
          <button className="flex items-center gap-1 rounded transition-colors hover:text-foreground"><HugeiconsIcon icon={BookOpen02Icon} size={11} /><span className="hidden min-[420px]:inline">Docs</span></button>
          <button className="flex items-center gap-1 rounded transition-colors hover:text-foreground"><HugeiconsIcon icon={HelpCircleIcon} size={11} /><span className="hidden min-[420px]:inline">Support</span></button>
          <button className="flex items-center gap-1 rounded transition-colors hover:text-foreground"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /><span className="hidden min-[420px]:inline">Status</span></button>
          <button onClick={() => setLocale(locale === "EN" ? "HI" : "EN")} className="ml-auto flex items-center gap-1 rounded px-1 py-0.5 font-medium transition-colors hover:bg-muted hover:text-foreground active:scale-95">
            <HugeiconsIcon icon={Globe02Icon} size={11} /> {locale} <HugeiconsIcon icon={ArrowDown01Icon} size={10} />
          </button>
        </div>
        <div className="flex items-center gap-1 px-3 py-2">
          <span className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary text-primary-foreground"><HugeiconsIcon icon={Home01Icon} size={11} /></span>
            <span className="text-[12.5px] font-bold">goat</span>
          </span>
          <nav className="ml-2 hidden items-center gap-0.5 min-[420px]:flex">
            <button className={navLink}>Components</button>
            <button className={navLink}>Templates</button>
            <button className={navLink}>Pricing</button>
          </nav>
          <span className="ml-auto" />
          <button className="rounded-lg bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95">Get started</button>
          <button aria-label="Menu" className={`${iconBtn} min-[420px]:hidden`}><HugeiconsIcon icon={Menu01Icon} size={14} /></button>
        </div>
      </div>
    </Stage>
  );
}

/* 8 ----------------------------------------------------------------- */
/* StatusPageNav: status site header with live pill and subscribe        */

export function StatusPageNav() {
  const [subbed, setSubbed] = useState(false);
  return (
    <Stage top hint="Subscribe toggles with a confirm; the pill keeps a soft pulse.">
      <div className="w-full max-w-[400px] rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-2 px-3 py-2.5">
          <span className="flex h-5 w-5 flex-none items-center justify-center rounded-md bg-primary text-primary-foreground"><HugeiconsIcon icon={DashboardSquare01Icon} size={11} /></span>
          <span className="truncate text-[12.5px] font-bold">Acme <span className="font-normal text-muted-foreground">status</span></span>
          <span className="ml-auto" />
          <button onClick={() => setSubbed(!subbed)} aria-pressed={subbed} className={`flex flex-none items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition-all active:scale-95 ${subbed ? "bg-muted text-foreground" : "bg-primary text-primary-foreground hover:opacity-90"}`}>
            {subbed ? <><HugeiconsIcon icon={Tick02Icon} size={11} /> Subscribed</> : "Subscribe"}
          </button>
        </div>
        <div className="flex items-center gap-2 border-t border-border px-3 py-2">
          <span className="relative flex h-2 w-2 flex-none">
            <motion.span animate={{ scale: [1, 1.9], opacity: [0.6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }} className="absolute inset-0 rounded-full bg-emerald-500" />
            <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <p className="min-w-0 truncate text-[11.5px] font-medium text-foreground">All systems operational</p>
          <span className="ml-auto flex-none text-[10px] text-muted-foreground max-[419px]:hidden">Updated 2m ago</span>
        </div>
        <div className="flex items-center gap-1.5 border-t border-border px-3 py-2 text-[10.5px] text-muted-foreground">
          <button className="rounded px-1 py-0.5 transition-colors hover:bg-muted hover:text-foreground">History</button>
          <button className="rounded px-1 py-0.5 transition-colors hover:bg-muted hover:text-foreground">Incidents</button>
          <button className="rounded px-1 py-0.5 transition-colors hover:bg-muted hover:text-foreground">Uptime</button>
        </div>
      </div>
    </Stage>
  );
}
