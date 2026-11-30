"use client";

import * as React from "react";
import {
  CenterOrbNavbar,
  CommandBarNavbar,
  DockExpando,
  DockMagnify,
  DockOrbit,
  DockRail,
  GlassPillNavbar,
  MegaMenuCards,
  MegaMenuColumns,
  MegaMenuMorph,
  MegaMenuSpotlight,
  MegaMenuTabbed,
  MobileDrawerBlur,
  MobileOrbReveal,
  MobileSheetNav,
  MobileTabBar,
  MonoLineNavbar,
  NeubrutalNavbar,
  PillChainBreadcrumb,
  SearchChipSuggest,
  SearchCommandHeader,
  SearchMorphIcon,
  SegmentedTabsNavbar,
  ShrinkLedgerNavbar,
  TerminalBreadcrumb,
  TickerStripNavbar,
} from "@goatui/react";

const Ic = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
const home = <Ic d="M3 11l9-8 9 8M5 10v10h14V10" />;
const chart = <Ic d="M4 20V10M10 20V4M16 20v-7M22 20H2" />;
const mail = <Ic d="M3 6h18v12H3zM3 7l9 6 9-6" />;
const user = <Ic d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6" />;
const gear = <Ic d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-2-4-2 1-2-1-1-2h-4l-1 2-2 1-2-1-2 4 2 1v2l-2 1 2 4 2-1 2 1 1 2h4l1-2 2-1 2 1 2-4-2-1z" />;

const LINKS = [
  { id: "product", label: "Product" },
  { id: "docs", label: "Docs" },
  { id: "pricing", label: "Pricing" },
  { id: "blog", label: "Blog" },
];

const MENUS = [
  {
    id: "product",
    label: "Product",
    columns: [
      { id: "build", title: "Build", links: [
        { id: "ui", label: "Components", description: "Prop-driven and typed.", icon: home },
        { id: "theme", label: "Theming", description: "Tokens and modes.", icon: gear },
        { id: "forms", label: "Forms", description: "Inputs and fields.", icon: mail },
      ] },
      { id: "ship", title: "Ship", links: [
        { id: "ci", label: "Releases", description: "Versioned builds.", icon: chart },
        { id: "docs", label: "Docs site", description: "Props tables.", icon: user },
      ] },
    ],
  },
  {
    id: "company",
    label: "Company",
    columns: [
      { id: "about", title: "About", links: [
        { id: "team", label: "Team", description: "Who builds this." },
        { id: "jobs", label: "Careers", description: "Open roles." },
      ] },
    ],
  },
  {
    id: "help",
    label: "Help",
    columns: [
      { id: "support", title: "Support", links: [
        { id: "faq", label: "FAQ", description: "Common answers." },
        { id: "contact", label: "Contact", description: "Write to us." },
        { id: "status", label: "Status", description: "Uptime." },
      ] },
    ],
  },
];

const DOCK = [
  { id: "home", label: "Home", icon: home },
  { id: "stats", label: "Stats", icon: chart },
  { id: "mail", label: "Mail", icon: mail, badge: 3 },
  { id: "me", label: "Profile", icon: user },
  { id: "set", label: "Settings", icon: gear },
];

const TABS = [
  { id: "home", label: "Home", icon: home },
  { id: "stats", label: "Stats", icon: chart },
  { id: "mail", label: "Inbox", icon: mail, badge: 4 },
  { id: "me", label: "Profile", icon: user },
];

const PAGE = <p>Page content sits under the bar. Open the menu to try it.</p>;
const Frame = ({ children }: { children: React.ReactNode }) => <div className="h-72 w-full max-w-sm overflow-hidden rounded-md border border-border">{children}</div>;

const CRUMBS = [
  { id: "home", label: "Home" },
  { id: "docs", label: "Docs" },
  { id: "pkg", label: "Package" },
  { id: "nav", label: "Navbars" },
];

const SEARCH = [
  { id: "btn", label: "Button", hint: "Component" },
  { id: "nav", label: "Navbars", hint: "Section" },
  { id: "dock", label: "Dock", hint: "Component" },
  { id: "theme", label: "Theming", hint: "Guide" },
  { id: "tabs", label: "Tabs", hint: "Component" },
];

export const NAVBAR_DEMOS: Record<string, () => React.ReactElement> = {
  "glass-pill-navbar": () => <GlassPillNavbar brand="Goat" items={LINKS} actions={<button type="button" className="h-9 rounded-full bg-primary px-3.5 text-sm font-medium text-primary-foreground">Start</button>} />,
  "shrink-ledger-navbar": () => (
    <div className="h-64 w-full overflow-auto rounded-md border border-border">
      <ShrinkLedgerNavbar brand="The Ledger" items={LINKS} threshold={20} />
      <div className="space-y-3 p-4 text-sm text-muted-foreground">
        {Array.from({ length: 14 }, (_, i) => <p key={i}>Scroll this panel. Line {i + 1}.</p>)}
      </div>
    </div>
  ),
  "ticker-strip-navbar": () => <TickerStripNavbar brand="Goat" items={LINKS} ticker={["Free shipping over $50", "New: dock components", "Docs updated today"]} />,
  "mono-line-navbar": () => <MonoLineNavbar brand="GOAT/UI" items={LINKS} />,
  "neubrutal-navbar": () => <NeubrutalNavbar brand="Goat" items={LINKS} />,
  "center-orb-navbar": () => <CenterOrbNavbar orb="G" items={LINKS} />,
  "segmented-tabs-navbar": () => <SegmentedTabsNavbar brand="Goat" items={LINKS.slice(0, 3)} actions={<button type="button" className="h-9 rounded-md border border-border px-3 text-sm">Sign in</button>} />,
  "command-bar-navbar": () => <CommandBarNavbar brand="Goat" items={LINKS} commandLabel="Search docs" />,
  "mega-menu-columns": () => <div className="h-80 w-full"><MegaMenuColumns brand="Goat" menus={MENUS} /></div>,
  "mega-menu-cards": () => <div className="h-80 w-full"><MegaMenuCards brand="Goat" menus={MENUS} /></div>,
  "mega-menu-tabbed": () => <div className="h-80 w-full"><MegaMenuTabbed brand="Goat" menus={MENUS} /></div>,
  "mega-menu-morph": () => <div className="h-80 w-full"><MegaMenuMorph brand="Goat" menus={MENUS} /></div>,
  "mega-menu-spotlight": () => <div className="h-80 w-full"><MegaMenuSpotlight brand="Goat" menus={MENUS} /></div>,
  "dock-magnify": () => <DockMagnify items={DOCK} />,
  "dock-orbit": () => <div className="flex h-36 items-end justify-center"><DockOrbit items={DOCK.slice(0, 4)} defaultOpen /></div>,
  "dock-rail": () => <DockRail items={DOCK} value="home" />,
  "dock-expando": () => <DockExpando items={DOCK.slice(0, 3)} />,
  "mobile-sheet-nav": () => <Frame><MobileSheetNav brand="Goat" items={TABS}>{PAGE}</MobileSheetNav></Frame>,
  "mobile-orb-reveal": () => <Frame><MobileOrbReveal brand="Goat" items={TABS}>{PAGE}</MobileOrbReveal></Frame>,
  "mobile-tab-bar": () => <div className="w-full max-w-sm overflow-hidden rounded-md border border-border"><MobileTabBar items={TABS} /></div>,
  "mobile-drawer-blur": () => <Frame><MobileDrawerBlur brand="Goat" items={TABS}>{PAGE}</MobileDrawerBlur></Frame>,
  "pill-chain-breadcrumb": () => <PillChainBreadcrumb items={CRUMBS} />,
  "terminal-breadcrumb": () => <TerminalBreadcrumb items={CRUMBS} />,
  "search-command-header": () => <div className="h-72 w-full"><SearchCommandHeader brand="Goat" entries={SEARCH} /></div>,
  "search-morph-icon": () => <SearchMorphIcon />,
  "search-chip-suggest": () => <SearchChipSuggest className="w-full max-w-sm" suggestions={SEARCH} />,
};
