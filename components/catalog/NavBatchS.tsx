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

/* 3 ----------------------------------------------------------------- */
/* ReadingProgressNavbar: article header with a scroll progress bar      */

/* 4 ----------------------------------------------------------------- */
/* TeamBreadcrumbSwitch: team / project switcher breadcrumb in a header  */

const TEAMS = ["Acme Inc", "Side Studio", "Personal"];
const PROJECTS = ["website", "mobile-app", "docs"];

/* 5 ----------------------------------------------------------------- */
/* RepoSubNav: repo header with underline tabs and live counters         */

const REPO_TABS = [
  { icon: CodeIcon, t: "Code", n: null as number | null },
  { icon: GitForkIcon, t: "Issues", n: 12 },
  { icon: Rocket01Icon, t: "PRs", n: 3 },
  { icon: DashboardSquare01Icon, t: "Actions", n: null },
  { icon: BookOpen02Icon, t: "Wiki", n: null },
];

/* 6 ----------------------------------------------------------------- */
/* CollapseDocsSidebar: docs sidebar with collapsible groups and marker  */

const DOC_GROUPS = [
  { t: "Getting started", items: ["Overview", "Installation", "Theming"] },
  { t: "Components", items: ["Navigation", "Menus", "Overlays", "Tabs"] },
  { t: "API", items: ["CLI", "Registry"] },
];

/* 7 ----------------------------------------------------------------- */
/* DualTierHeader: utility strip above the main nav, reflows at 360      */

/* 8 ----------------------------------------------------------------- */
/* StatusPageNav: status site header with live pill and subscribe        */

