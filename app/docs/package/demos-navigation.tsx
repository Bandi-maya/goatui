"use client";

import * as React from "react";
import {
  AlphaIndexRail,
  AnchorLinkHeadings,
  BackToTopProgress,
  BreadcrumbOverflow,
  DragReorderTabs,
  DrillDownMenu,
  FileTreeSidebar,
  FloatingPillSidebar,
  HideOnScrollNavbar,
  HoverExpandRail,
  PagerClassic,
  PagerCompact,
  PagerCursor,
  PagerDots,
  PagerLoadMore,
  PressPeekPreview,
  PrevNextArticleNav,
  PriorityPlusNav,
  QuantityNav,
  RailCollapseSidebar,
  ResponsiveNav,
  ScrollSpyTocNav,
  ScrollSyncTabs,
  StepTrailSidebar,
  WeekStripNav,
} from "@goatui/react";

const Dot = () => <span aria-hidden className="block h-2 w-2 rounded-full bg-current" />;

const LINKS = [
  { id: "overview", label: "Overview" },
  { id: "pricing", label: "Pricing" },
  { id: "docs", label: "Docs" },
  { id: "changelog", label: "Changelog" },
  { id: "support", label: "Support" },
  { id: "contact", label: "Contact" },
];
const SIDE = [
  { id: "home", label: "Home", icon: <Dot /> },
  { id: "projects", label: "Projects", icon: <Dot />, badge: 4 },
  { id: "inbox", label: "Inbox", icon: <Dot />, badge: 12 },
  { id: "settings", label: "Settings", icon: <Dot /> },
];

function Dots() {
  const [i, setI] = React.useState(1);
  return <PagerDots count={6} index={i} onIndexChange={setI} loop />;
}
function LoadMore() {
  const [n, setN] = React.useState(12);
  const [busy, setBusy] = React.useState(false);
  return (
    <PagerLoadMore
      loaded={n}
      total={40}
      loading={busy}
      onLoadMore={() => {
        setBusy(true);
        setTimeout(() => {
          setN((v) => Math.min(40, v + 12));
          setBusy(false);
        }, 700);
      }}
    />
  );
}
function Reorder() {
  const [tabs, setTabs] = React.useState([
    { id: "a", label: "index.tsx" },
    { id: "b", label: "nav.tsx" },
    { id: "c", label: "theme.css" },
  ]);
  const [n, setN] = React.useState(3);
  return (
    <DragReorderTabs
      tabs={tabs}
      onReorder={(ids) => setTabs(ids.map((id) => tabs.find((t) => t.id === id)!))}
      onClose={(id) => setTabs((t) => t.filter((x) => x.id !== id))}
      onAdd={() => {
        setTabs((t) => [...t, { id: `n${n}`, label: `file-${n}.tsx` }]);
        setN((v) => v + 1);
      }}
    />
  );
}
function Article() {
  const [last, setLast] = React.useState("");
  return (
    <div className="w-full space-y-2">
      <PrevNextArticleNav prev={{ title: "Installation" }} next={{ title: "Theming" }} keyboard onNavigate={(d, l) => setLast(`${d}: ${l.title}`)} />
      <p className="text-xs text-muted-foreground" aria-live="polite">{last || "Click a card or press an arrow key."}</p>
    </div>
  );
}
function HideDemo() {
  const ref = React.useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="h-64 w-full overflow-y-auto rounded-md border border-border bg-background">
      <HideOnScrollNavbar scrollRef={ref} brand="Goat" items={LINKS.slice(0, 3)} />
      <div className="space-y-3 p-4 text-sm text-muted-foreground">
        {Array.from({ length: 14 }, (_, i) => (
          <p key={i}>Scroll down to hide the bar, scroll up to bring it back. Paragraph {i + 1}.</p>
        ))}
      </div>
    </div>
  );
}
function BackTop() {
  const ref = React.useRef<HTMLDivElement>(null);
  return (
    <div className="relative w-full">
      <div ref={ref} className="h-64 w-full overflow-y-auto rounded-md border border-border bg-background p-4 text-sm text-muted-foreground">
        {Array.from({ length: 20 }, (_, i) => (
          <p key={i} className="mb-3">Scroll this panel. Line {i + 1}.</p>
        ))}
      </div>
      <BackToTopProgress scrollRef={ref} showAfter={80} className="absolute bottom-3 right-5" />
    </div>
  );
}
function Spy() {
  const ref = React.useRef<HTMLDivElement>(null);
  const items = [
    { id: "spy-intro", label: "Intro" },
    { id: "spy-usage", label: "Usage" },
    { id: "spy-props", label: "Props", level: 1 as const },
    { id: "spy-a11y", label: "Accessibility" },
  ];
  return (
    <div className="flex w-full gap-4">
      <div ref={ref} className="h-64 min-w-0 flex-1 overflow-y-auto rounded-md border border-border bg-background p-4 text-sm text-muted-foreground">
        {items.map((s) => (
          <section key={s.id} id={s.id} className="min-h-48">
            <h3 className="mb-2 font-semibold text-foreground">{s.label}</h3>
            <p>Section copy that gives this block some height to scroll through.</p>
          </section>
        ))}
      </div>
      <ScrollSpyTocNav items={items} root={ref} offset={8} className="hidden sm:block" />
    </div>
  );
}
function Week() {
  return <WeekStripNav marked={[new Date().toISOString().slice(0, 10)]} />;
}
function Alpha() {
  const [l, setL] = React.useState("C");
  return (
    <div className="flex items-start gap-4">
      <AlphaIndexRail available={["A", "B", "C", "D", "G", "M", "P", "S", "T", "W"]} value={l} onValueChange={setL} className="scale-90" />
      <p className="text-sm text-muted-foreground" aria-live="polite">Jumped to <span className="font-semibold text-foreground">{l}</span></p>
    </div>
  );
}
function Steps() {
  return <StepTrailSidebar steps={[{ id: "a", label: "Account", description: "Email and name" }, { id: "b", label: "Plan", description: "Pick a tier" }, { id: "c", label: "Review" }]} />;
}

export const NAV_DEMOS: Record<string, () => React.ReactElement> = {
  "pager-classic": () => <PagerClassic pageCount={24} defaultPage={9} />,
  "pager-compact": () => <div className="w-full max-w-sm"><PagerCompact pageCount={12} /></div>,
  "pager-dots": () => <Dots />,
  "pager-load-more": () => <LoadMore />,
  "pager-cursor": () => <div className="w-full max-w-md"><PagerCursor total={148} /></div>,
  "rail-collapse-sidebar": () => <div className="h-64"><RailCollapseSidebar heading="Goat" mark={<Dot />} items={SIDE} /></div>,
  "floating-pill-sidebar": () => <FloatingPillSidebar items={SIDE} />,
  "file-tree-sidebar": () => (
    <FileTreeSidebar
      defaultExpanded={["src"]}
      nodes={[
        { id: "src", label: "src", children: [{ id: "components", label: "components", children: [{ id: "button", label: "button.tsx" }, { id: "input", label: "input.tsx" }] }, { id: "index", label: "index.ts" }] },
        { id: "readme", label: "README.md" },
      ]}
    />
  ),
  "step-trail-sidebar": () => <Steps />,
  "hover-expand-rail": () => <div className="h-56"><HoverExpandRail items={SIDE} /></div>,
  "priority-plus-nav": () => <div className="w-full max-w-md"><PriorityPlusNav items={LINKS} /></div>,
  "drill-down-menu": () => (
    <DrillDownMenu
      items={[
        { id: "products", label: "Products", children: [{ id: "buttons", label: "Buttons" }, { id: "forms", label: "Forms", children: [{ id: "input", label: "Input" }, { id: "select", label: "Select" }] }] },
        { id: "docs", label: "Docs" },
        { id: "pricing", label: "Pricing" },
      ]}
    />
  ),
  "drag-reorder-tabs": () => <div className="w-full max-w-md"><Reorder /></div>,
  "scroll-sync-tabs": () => (
    <div className="w-full max-w-md">
      <ScrollSyncTabs
        tabs={[
          { id: "ov", label: "Overview", content: <p className="text-sm text-muted-foreground">Swipe sideways or tap a tab. The line follows your finger.</p> },
          { id: "act", label: "Activity", content: <p className="text-sm text-muted-foreground">Panels snap into place and the indicator stays in sync.</p> },
          { id: "set", label: "Settings", content: <p className="text-sm text-muted-foreground">Keyboard arrows also move between panels.</p> },
        ]}
      />
    </div>
  ),
  "press-peek-preview": () => (
    <div className="pb-48">
      <PressPeekPreview preview={<p>Invoice 204. Paid on 12 Nov. 3 line items.</p>} actions={[{ id: "open", label: "Open" }, { id: "copy", label: "Copy link" }, { id: "archive", label: "Archive" }]}>
        Invoice 204
      </PressPeekPreview>
    </div>
  ),
  "responsive-nav": () => <ResponsiveNav brand="Goat" items={LINKS.slice(0, 4)} drawer="chips" />,
  "quantity-nav": () => <QuantityNav items={[{ id: "soap", label: "Soap", unit: "bars", price: 4, step: 2 }, { id: "candle", label: "Candles", unit: "packs", price: 12 }, { id: "tiles", label: "Tiles", unit: "boxes", price: 30 }]} />,
  "scroll-spy-toc-nav": () => <Spy />,
  "hide-on-scroll-navbar": () => <HideDemo />,
  "breadcrumb-overflow": () => <BreadcrumbOverflow crumbs={["Home", "Library", "Components", "Navigation", "Breadcrumbs", "Overflow"].map((l) => ({ id: l, label: l }))} />,
  "back-to-top-progress": () => <BackTop />,
  "prev-next-article-nav": () => <Article />,
  "anchor-link-headings": () => <AnchorLinkHeadings headings={[{ id: "demo-intro", text: "Introduction", body: "Hover a heading, or look for the link button on touch screens." }, { id: "demo-install", text: "Installation", body: "Copying shows a short confirmation." }]} />,
  "week-strip-nav": () => <Week />,
  "alpha-index-rail": () => <Alpha />,
};
