"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Analytics01Icon,
  ArrowDown01Icon,
  Calendar03Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CreditCardIcon,
  DashboardSquare01Icon,
  File01Icon,
  Folder01Icon,
  Home01Icon,
  InboxIcon,
  Logout03Icon,
  Mail01Icon,
  Message01Icon,
  Notification02Icon,
  PlusSignIcon,
  Search01Icon,
  Settings01Icon,
  SidebarLeftIcon,
  Task01Icon,
  UserGroupIcon,
  UserIcon,
  Wallet01Icon,
} from "@hugeicons/core-free-icons";

/* Shared bits ------------------------------------------------------- */

const spring = { type: "spring", stiffness: 480, damping: 34 } as const;

type NavItem = {
  id: string;
  label: string;
  icon: any;
  badge?: number | string;
  hint?: string;
};

const NAV: NavItem[] = [
  { id: "overview", label: "Overview", icon: Home01Icon },
  { id: "analytics", label: "Analytics", icon: Analytics01Icon, badge: 4 },
  { id: "projects", label: "Projects", icon: Folder01Icon, badge: 12 },
  { id: "tasks", label: "Tasks", icon: Task01Icon, hint: "⌘2" },
  { id: "inbox", label: "Inbox", icon: InboxIcon, badge: 9 },
  { id: "calendar", label: "Calendar", icon: Calendar03Icon },
  { id: "messages", label: "Messages", icon: Message01Icon, badge: 2 },
  { id: "settings", label: "Settings", icon: Settings01Icon, hint: "⌘," },
];

function useEscape(active: boolean, onEsc: () => void) {
  useEffect(() => {
    if (!active) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onEsc();
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [active, onEsc]);
}

function useClickOutside(active: boolean, ref: React.RefObject<HTMLElement | null>, out: () => void) {
  useEffect(() => {
    if (!active) return;
    const h = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) out();
    };
    document.addEventListener("pointerdown", h);
    return () => document.removeEventListener("pointerdown", h);
  }, [active, ref, out]);
}

const badgeCls =
  "ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-semibold text-primary-foreground";

function Badge({ v }: { v?: number | string }) {
  if (v === undefined) return null;
  return <span className={badgeCls}>{v}</span>;
}

/* 1 ---------------------------------------------------------------- */
/* RailCollapseSidebar: icon rail that expands into a labelled sidebar */

export function RailCollapseSidebar() {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState("overview");
  return (
    <div className="flex h-[420px] w-full max-w-full overflow-hidden rounded-xl border border-border bg-background text-foreground">
      <motion.aside
        animate={{ width: open ? 216 : 60 }}
        transition={spring}
        className="flex h-full flex-col border-r border-border bg-card"
      >
        <div className="flex h-12 items-center gap-2 border-b border-border px-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <HugeiconsIcon icon={DashboardSquare01Icon} size={17} strokeWidth={1.8} />
          </span>
          {open && <span className="truncate text-sm font-semibold">Acme Inc</span>}
          <button
            aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
            onClick={() => setOpen(!open)}
            className="ml-auto rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <HugeiconsIcon icon={SidebarLeftIcon} size={15} strokeWidth={1.8} />
          </button>
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto p-2">
          {NAV.map((it) => {
            const on = active === it.id;
            return (
              <button
                key={it.id}
                title={open ? undefined : it.label}
                onClick={() => setActive(it.id)}
                className={`relative flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium transition-colors ${
                  on ? "text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="rail-active"
                    transition={spring}
                    className="absolute inset-0 rounded-lg bg-accent"
                  />
                )}
                <span className="relative z-10 shrink-0">
                  <HugeiconsIcon icon={it.icon} size={16} strokeWidth={1.7} />
                </span>
                {open && <span className="relative z-10 truncate">{it.label}</span>}
                {open && <span className="relative z-10 ml-auto"><Badge v={it.badge} /></span>}
                {!open && typeof it.badge === "number" && (
                  <span className="absolute right-1 top-1 z-10 h-1.5 w-1.5 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </nav>
        <div className="border-t border-border p-2">
          <button className="flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
            <span className="shrink-0"><HugeiconsIcon icon={Logout03Icon} size={16} strokeWidth={1.7} /></span>
            {open && "Log out"}
          </button>
        </div>
      </motion.aside>
      <div className="hidden min-w-0 flex-1 flex-col items-center justify-center gap-1 p-4 text-center min-[500px]:flex">
        <span className="text-muted-foreground"><HugeiconsIcon icon={NAV.find((n) => n.id === active)!.icon} size={26} strokeWidth={1.5} /></span>
        <p className="text-sm font-semibold">{NAV.find((n) => n.id === active)!.label}</p>
        <p className="text-xs text-muted-foreground">Content for {active} renders here.</p>
      </div>
    </div>
  );
}

/* 2 ---------------------------------------------------------------- */
/* GroupedBadgeSidebar: section groups with animated disclosure        */

const GROUPS: { title: string; items: NavItem[] }[] = [
  { title: "Workspace", items: [NAV[0], NAV[1], NAV[2]] },
  { title: "Communication", items: [NAV[4], NAV[6], { id: "mail", label: "Mail", icon: Mail01Icon, badge: 3 }] },
  { title: "Account", items: [{ id: "billing", label: "Billing", icon: CreditCardIcon }, { id: "wallet", label: "Wallet", icon: Wallet01Icon }, NAV[7]] },
];

export function GroupedBadgeSidebar() {
  const [active, setActive] = useState("overview");
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  return (
    <div className="h-[400px] w-full max-w-[240px] overflow-y-auto rounded-xl border border-border bg-card p-3 text-foreground shadow-sm">
      <div className="mb-3 flex items-center gap-2 px-1.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <HugeiconsIcon icon={DashboardSquare01Icon} size={15} strokeWidth={1.8} />
        </span>
        <span className="text-sm font-semibold">GOAT UI</span>
      </div>
      {GROUPS.map((g) => {
        const isClosed = closed[g.title];
        return (
          <div key={g.title} className="mb-1">
            <button
              onClick={() => setClosed((c) => ({ ...c, [g.title]: !c[g.title] }))}
              className="flex w-full items-center justify-between rounded-md px-1.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground"
            >
              {g.title}
              <motion.span animate={{ rotate: isClosed ? -90 : 0 }} transition={{ duration: 0.18 }}>
                <HugeiconsIcon icon={ArrowDown01Icon} size={13} strokeWidth={2} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {!isClosed && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  {g.items.map((it) => {
                    const on = active === it.id;
                    return (
                      <button
                        key={it.id}
                        onClick={() => setActive(it.id)}
                        className={`flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium transition-colors ${
                          on ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        <HugeiconsIcon icon={it.icon} size={16} strokeWidth={1.7} />
                        <span className="truncate">{it.label}</span>
                        <Badge v={it.badge} />
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
      <p className="mt-3 border-t border-border px-1.5 pt-3 text-[11px] text-muted-foreground">
        Active: <span className="font-medium text-foreground">{active}</span>
      </p>
    </div>
  );
}

/* 3 ---------------------------------------------------------------- */
/* WorkspaceSwitchSidebar: account switcher dropdown + plan card       */

const SPACES = [
  { id: "acme", name: "Acme Inc", plan: "Pro" },
  { id: "side", name: "Side Project", plan: "Free" },
  { id: "labs", name: "Labs", plan: "Team" },
];

export function WorkspaceSwitchSidebar() {
  const [space, setSpace] = useState(SPACES[0]);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("overview");
  const menuRef = useRef<HTMLDivElement>(null);
  useEscape(menu, () => setMenu(false));
  useClickOutside(menu, menuRef, () => setMenu(false));
  return (
    <div className="flex h-[400px] w-full max-w-[250px] flex-col rounded-xl border border-border bg-card p-3 text-foreground shadow-sm">
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setMenu(!menu)}
          className="flex w-full items-center gap-2 rounded-lg border border-border bg-background p-2 text-left transition-colors hover:bg-muted"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
            {space.name.slice(0, 1)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-semibold">{space.name}</span>
            <span className="block text-[11px] text-muted-foreground">{space.plan} plan</span>
          </span>
          <motion.span animate={{ rotate: menu ? 180 : 0 }}>
            <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={2} className="text-muted-foreground" />
          </motion.span>
        </button>
        <AnimatePresence>
          {menu && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={spring}
              className="absolute left-0 right-0 top-full z-20 mt-1.5 overflow-hidden rounded-lg border border-border bg-popover p-1 shadow-lg"
            >
              {SPACES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setSpace(s); setMenu(false); }}
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-[13px] transition-colors hover:bg-muted"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded bg-secondary text-[10px] font-bold text-secondary-foreground">{s.name.slice(0, 1)}</span>
                  <span className="flex-1 text-left font-medium">{s.name}</span>
                  {s.id === space.id && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={15} className="text-primary" />}
                </button>
              ))}
              <button className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                <HugeiconsIcon icon={PlusSignIcon} size={14} strokeWidth={2} /> New workspace
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <nav className="mt-3 flex-1 space-y-0.5 overflow-y-auto">
        {NAV.slice(0, 6).map((it) => {
          const on = active === it.id;
          return (
            <button
              key={it.id}
              onClick={() => setActive(it.id)}
              className={`relative flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium transition-colors ${
                on ? "text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {on && <motion.span layoutId="ws-active" transition={spring} className="absolute inset-0 rounded-lg bg-accent" />}
              <span className="relative z-10"><HugeiconsIcon icon={it.icon} size={16} strokeWidth={1.7} /></span>
              <span className="relative z-10 truncate">{it.label}</span>
              <span className="relative z-10 ml-auto"><Badge v={it.badge} /></span>
            </button>
          );
        })}
      </nav>
      <div className="rounded-lg border border-border bg-background p-2.5">
        <p className="text-[11px] font-semibold">Storage</p>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
          <motion.div initial={{ width: 0 }} animate={{ width: "68%" }} transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }} className="h-full rounded-full bg-primary" />
        </div>
        <p className="mt-1 text-[10px] text-muted-foreground">6.8 GB of 10 GB used</p>
      </div>
    </div>
  );
}

/* 4 ---------------------------------------------------------------- */
/* FloatingPillSidebar: floating rounded nav with spring pill          */

export function FloatingPillSidebar() {
  const [active, setActive] = useState("overview");
  const items = NAV.slice(0, 5);
  return (
    <div className="flex h-[400px] w-full items-center justify-center rounded-xl border border-border bg-muted/40 p-4">
      <nav className="w-full max-w-[210px] space-y-1 rounded-2xl border border-border bg-card p-2 shadow-lg">
        {items.map((it) => {
          const on = active === it.id;
          return (
            <button
              key={it.id}
              onClick={() => setActive(it.id)}
              className={`relative flex h-10 w-full items-center gap-2.5 rounded-xl px-3 text-[13px] font-medium transition-colors ${
                on ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {on && <motion.span layoutId="pill-active" transition={spring} className="absolute inset-0 rounded-xl bg-primary shadow-md" />}
              <span className="relative z-10"><HugeiconsIcon icon={it.icon} size={16} strokeWidth={1.8} /></span>
              <span className="relative z-10 truncate">{it.label}</span>
              {on && it.badge !== undefined && (
                <span className="relative z-10 ml-auto rounded-full bg-white/25 px-1.5 text-[10px] font-semibold">{it.badge}</span>
              )}
            </button>
          );
        })}
        <div className="mx-1 my-1.5 border-t border-border" />
        <button className="flex h-9 w-full items-center gap-2.5 rounded-xl px-3 text-[12px] text-muted-foreground transition-colors hover:text-foreground">
          <HugeiconsIcon icon={Settings01Icon} size={15} strokeWidth={1.7} /> Preferences
        </button>
      </nav>
    </div>
  );
}

/* 5 ---------------------------------------------------------------- */
/* SearchFilterSidebar: live ⌘K-style filter over the nav              */

export function SearchFilterSidebar() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState("overview");
  const flat = GROUPS.flatMap((g) => g.items);
  const results = q.trim()
    ? flat.filter((i) => i.label.toLowerCase().includes(q.trim().toLowerCase()))
    : flat;
  return (
    <div className="flex h-[400px] w-full max-w-[240px] flex-col rounded-xl border border-border bg-card p-3 text-foreground shadow-sm">
      <div className="relative">
        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground">
          <HugeiconsIcon icon={Search01Icon} size={14} strokeWidth={1.8} />
        </span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter pages..."
          className="h-9 w-full rounded-lg border border-border bg-background pl-8 pr-8 text-[13px] outline-none transition-shadow focus:ring-2 focus:ring-ring/40"
        />
        {q ? (
          <button aria-label="Clear filter" onClick={() => setQ("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
            <HugeiconsIcon icon={Cancel01Icon} size={13} strokeWidth={2} />
          </button>
        ) : (
          <kbd className="absolute right-2 top-1/2 -translate-y-1/2 rounded border border-border bg-muted px-1 text-[10px] text-muted-foreground">⌘K</kbd>
        )}
      </div>
      <nav className="mt-2 flex-1 space-y-0.5 overflow-y-auto">
        <AnimatePresence initial={false}>
          {results.map((it) => {
            const on = active === it.id;
            return (
              <motion.button
                layout
                key={it.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                onClick={() => setActive(it.id)}
                className={`flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium transition-colors ${
                  on ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <HugeiconsIcon icon={it.icon} size={16} strokeWidth={1.7} />
                <span className="truncate">{it.label}</span>
                <Badge v={it.badge} />
              </motion.button>
            );
          })}
        </AnimatePresence>
        {results.length === 0 && (
          <p className="px-2.5 py-6 text-center text-xs text-muted-foreground">No pages match "{q}".</p>
        )}
      </nav>
      <p className="border-t border-border pt-2 text-center text-[10px] text-muted-foreground">{results.length} of {flat.length} pages</p>
    </div>
  );
}

/* 6 ---------------------------------------------------------------- */
/* FileTreeSidebar: multi-level tree with animated expand              */

type TreeNode = { id: string; label: string; icon?: any; children?: TreeNode[] };
const TREE: TreeNode[] = [
  { id: "src", label: "src", icon: Folder01Icon, children: [
    { id: "components", label: "components", icon: Folder01Icon, children: [
      { id: "button", label: "Button.tsx", icon: File01Icon },
      { id: "input", label: "Input.tsx", icon: File01Icon },
      { id: "modal", label: "Modal.tsx", icon: File01Icon },
    ]},
    { id: "hooks", label: "hooks", icon: Folder01Icon, children: [
      { id: "use-theme", label: "useTheme.ts", icon: File01Icon },
      { id: "use-media", label: "useMedia.ts", icon: File01Icon },
    ]},
    { id: "app-tsx", label: "App.tsx", icon: File01Icon },
  ]},
  { id: "public", label: "public", icon: Folder01Icon, children: [
    { id: "logo", label: "logo.svg", icon: File01Icon },
  ]},
  { id: "pkg", label: "package.json", icon: File01Icon },
];

function TreeLevel({ nodes, depth, open, setOpen, active, setActive }: {
  nodes: TreeNode[]; depth: number;
  open: Record<string, boolean>; setOpen: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  active: string; setActive: (id: string) => void;
}) {
  return (
    <div style={depth ? { marginLeft: 14 } : undefined}>
      {nodes.map((n) => {
        const hasKids = !!n.children?.length;
        const isOpen = open[n.id] ?? depth === 0;
        const on = active === n.id;
        return (
          <div key={n.id}>
            <button
              onClick={() => { if (hasKids) setOpen((o) => ({ ...o, [n.id]: !isOpen })); setActive(n.id); }}
              className={`flex h-8 w-full items-center gap-1.5 rounded-md px-1.5 text-[12.5px] transition-colors ${
                on ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {hasKids ? (
                <motion.span animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.15 }} className="shrink-0">
                  <HugeiconsIcon icon={ChevronRightIcon} size={12} strokeWidth={2} />
                </motion.span>
              ) : (
                <span className="w-3 shrink-0" />
              )}
              <HugeiconsIcon icon={n.icon ?? File01Icon} size={14} strokeWidth={1.7} className={hasKids ? "text-primary" : ""} />
              <span className="truncate font-medium">{n.label}</span>
            </button>
            <AnimatePresence initial={false}>
              {hasKids && isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="overflow-hidden border-l border-border ml-[9px]"
                >
                  <TreeLevel nodes={n.children!} depth={depth + 1} open={open} setOpen={setOpen} active={active} setActive={setActive} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function FileTreeSidebar() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [active, setActive] = useState("button");
  return (
    <div className="h-[400px] w-full max-w-[250px] overflow-y-auto rounded-xl border border-border bg-card p-3 text-foreground shadow-sm">
      <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Explorer</p>
      <TreeLevel nodes={TREE} depth={0} open={open} setOpen={setOpen} active={active} setActive={setActive} />
      <p className="mt-3 border-t border-border px-1 pt-2 text-[11px] text-muted-foreground">Selected: <span className="font-medium text-foreground">{active}</span></p>
    </div>
  );
}

/* 7 ---------------------------------------------------------------- */
/* StepTrailSidebar: vertical stepper nav with working back/continue   */

const STEPS = [
  { id: "account", label: "Account", desc: "Name and email" },
  { id: "profile", label: "Profile", desc: "Photo and bio" },
  { id: "team", label: "Team", desc: "Invite people" },
  { id: "billing", label: "Billing", desc: "Plan and payment" },
  { id: "done", label: "Finish", desc: "Review and launch" },
];

export function StepTrailSidebar() {
  const [step, setStep] = useState(1);
  return (
    <div className="flex h-[420px] w-full max-w-[260px] flex-col rounded-xl border border-border bg-card p-4 text-foreground shadow-sm">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Setup · step {step + 1} of {STEPS.length}</p>
      <div className="mt-3 flex-1">
        {STEPS.map((s, i) => {
          const state = i < step ? "done" : i === step ? "now" : "next";
          return (
            <div key={s.id} className="flex gap-3">
              <div className="flex flex-col items-center">
                <motion.span
                  animate={state === "now" ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold ${
                    state === "done"
                      ? "border-primary bg-primary text-primary-foreground"
                      : state === "now"
                        ? "border-primary bg-background text-primary ring-4 ring-primary/15"
                        : "border-border bg-background text-muted-foreground"
                  }`}
                >
                  {state === "done" ? <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} /> : i + 1}
                </motion.span>
                {i < STEPS.length - 1 && (
                  <span className={`w-px flex-1 ${i < step ? "bg-primary" : "bg-border"}`} style={{ minHeight: 18 }} />
                )}
              </div>
              <button onClick={() => setStep(i)} className="mb-4 text-left">
                <span className={`block text-[13px] font-semibold ${state === "next" ? "text-muted-foreground" : ""}`}>{s.label}</span>
                <span className="block text-[11px] text-muted-foreground">{s.desc}</span>
              </button>
            </div>
          );
        })}
      </div>
      <div className="flex gap-2">
        <button
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="flex h-9 flex-1 items-center justify-center gap-1 rounded-lg border border-border text-[13px] font-medium transition-colors hover:bg-muted disabled:opacity-40"
        >
          <HugeiconsIcon icon={ChevronLeftIcon} size={14} strokeWidth={2} /> Back
        </button>
        <button
          disabled={step === STEPS.length - 1}
          onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
          className="flex h-9 flex-1 items-center justify-center gap-1 rounded-lg bg-primary text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          Continue <HugeiconsIcon icon={ChevronRightIcon} size={14} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

/* 8 ---------------------------------------------------------------- */
/* HoverExpandRail: slim rail that expands on hover, tooltip labels    */

export function HoverExpandRail() {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState("overview");
  const items = [NAV[0], NAV[1], NAV[4], NAV[6], NAV[7]];
  return (
    <div className="relative flex h-[400px] w-full overflow-hidden rounded-xl border border-border bg-background">
      <div className="flex flex-1 flex-col items-center justify-center gap-1 p-6 text-center">
        <span className="text-muted-foreground"><HugeiconsIcon icon={SidebarLeftIcon} size={22} strokeWidth={1.5} /></span>
        <p className="text-sm font-semibold text-foreground">Hover the rail</p>
        <p className="max-w-[200px] text-xs text-muted-foreground">It expands over the content and collapses when you leave.</p>
      </div>
      <motion.nav
        onHoverStart={() => setHover(true)}
        onHoverEnd={() => setHover(false)}
        animate={{ width: hover ? 200 : 56 }}
        transition={spring}
        className="absolute right-0 top-0 z-10 flex h-full flex-col border-l border-border bg-card/95 py-3 shadow-xl backdrop-blur"
      >
        <div className="mb-2 flex h-8 items-center px-3.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <HugeiconsIcon icon={DashboardSquare01Icon} size={15} strokeWidth={1.8} />
          </span>
          {hover && <span className="ml-2 whitespace-nowrap text-sm font-semibold text-foreground">Console</span>}
        </div>
        {items.map((it) => {
          const on = active === it.id;
          return (
            <button
              key={it.id}
              onClick={() => setActive(it.id)}
              className={`relative mx-2 flex h-10 items-center gap-2.5 rounded-lg px-2 transition-colors ${
                on ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <span className="shrink-0"><HugeiconsIcon icon={it.icon} size={16} strokeWidth={1.7} /></span>
              {hover && <span className="whitespace-nowrap text-[13px] font-medium">{it.label}</span>}
              {!hover && (
                <span className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-md border border-border bg-popover px-2 py-1 text-[11px] font-medium text-popover-foreground opacity-0 shadow-md transition-opacity group-hover:opacity-100" />
              )}
              {it.badge !== undefined && (
                <span className={`${hover ? "ml-auto" : "absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-primary p-0 text-[0px]"}`}>
                  {hover ? <span className={badgeCls}>{it.badge}</span> : null}
                </span>
              )}
            </button>
          );
        })}
        <div className="mt-auto px-2">
          <div className={`flex items-center gap-2.5 rounded-lg px-2 py-2 ${hover ? "" : "justify-center"}`}>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-secondary-foreground">BM</span>
            {hover && (
              <span className="min-w-0">
                <span className="block truncate text-[12px] font-semibold text-foreground">Bandi</span>
                <span className="block text-[10px] text-muted-foreground">Admin</span>
              </span>
            )}
          </div>
        </div>
      </motion.nav>
    </div>
  );
}
