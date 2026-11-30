"use client";

import * as React from "react";
import type { ReactElement } from "react";
import {
  Button,
  CountUp,
  CurtainTransition,
  CursorFollower,
  CursorSpotlight,
  CursorTrail,
  DotField,
  PageTransitionWorker as PageTransition,
  Parallax,
  Reveal,
  RevealGroup,
  RouteProgressBar,
  ScrollProgressBarWorker as ScrollProgressBar,
  ScrollSkew,
  ScrollSpyNav,
  StickyStack,
  TiltCard,
  useViewTransition,
} from "@goatui/react";

const Box = ({ children }: { children: React.ReactNode }) => <div className="rounded-xl border border-border bg-card p-4 text-sm text-card-foreground">{children}</div>;
const Text = () => (
  <p className="text-sm text-muted-foreground">Keep scrolling. The demo reacts to the scroll position inside this box.</p>
);

function ProgressDemo() {
  const ref = React.useRef<HTMLDivElement>(null);
  return (
    <div className="relative">
      <ScrollProgressBar container={ref} placement="absolute" />
      <div ref={ref} className="h-56 space-y-3 overflow-y-auto pt-3">
        {Array.from({ length: 8 }, (_, i) => (
          <Text key={i} />
        ))}
      </div>
    </div>
  );
}

function SpyDemo() {
  const ref = React.useRef<HTMLDivElement>(null);
  const items = [
    { id: "demo-intro", label: "Intro" },
    { id: "demo-features", label: "Features" },
    { id: "demo-pricing", label: "Pricing" },
  ];
  return (
    <div className="flex gap-4">
      <div ref={ref} className="h-56 flex-1 space-y-4 overflow-y-auto">
        {items.map((i) => (
          <section key={i.id} id={i.id} className="min-h-56 rounded-xl border border-border bg-card p-4 text-sm">
            {i.label}
          </section>
        ))}
      </div>
      <ScrollSpyNav items={items} root={ref} variant="list" />
    </div>
  );
}

function PageDemo() {
  const pages = ["Overview", "Billing", "Team"];
  const [i, setI] = React.useState(0);
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {pages.map((p, n) => (
          <Button key={p} size="sm" variant={n === i ? "default" : "outline"} onClick={() => setI(n)}>
            {p}
          </Button>
        ))}
      </div>
      <PageTransition transitionKey={pages[i]} index={i} variant="slide">
        <Box>{pages[i]} page</Box>
      </PageTransition>
    </div>
  );
}

function ViewDemo() {
  const { run } = useViewTransition();
  const [on, setOn] = React.useState(false);
  return (
    <div className="space-y-3">
      <Button size="sm" onClick={() => run(() => setOn((v) => !v))}>
        Toggle with view transition
      </Button>
      {on ? <Box>Second view</Box> : <Box>First view</Box>}
    </div>
  );
}

function RouteDemo() {
  const [l, setL] = React.useState(false);
  return (
    <div className="relative space-y-3">
      <RouteProgressBar loading={l} placement="absolute" />
      <Button size="sm" onClick={() => { setL(true); setTimeout(() => setL(false), 2000); }}>
        Simulate navigation
      </Button>
    </div>
  );
}

function CurtainDemo() {
  const [go, setGo] = React.useState(false);
  const [page, setPage] = React.useState(1);
  return (
    <div className="relative h-40 overflow-hidden rounded-xl border border-border">
      <div className="grid h-full place-items-center gap-2 text-sm">
        <span>Page {page}</span>
        <Button size="sm" onClick={() => setGo(true)}>
          Next page
        </Button>
      </div>
      <CurtainTransition active={go} placement="absolute" onCovered={() => setPage((p) => p + 1)} onDone={() => setGo(false)} />
    </div>
  );
}

export const MOTION_DEMOS: Record<string, () => ReactElement> = {
  "cursor-spotlight": () => <CursorSpotlight className="max-w-sm">Move your pointer. The light follows.</CursorSpotlight>,
  "cursor-trail": () => <CursorTrail className="h-40 max-w-sm p-4 text-sm text-muted-foreground">Sweep your pointer across this box</CursorTrail>,
  "dot-field": () => <DotField className="max-w-md"><span className="text-sm font-medium">Dot field</span></DotField>,
  "tilt-card": () => <TiltCard>Tilt me</TiltCard>,
  "cursor-follower": () => (
    <CursorFollower className="grid h-40 max-w-sm place-items-center rounded-xl border border-border">
      <a href="#" data-cursor="View" className="rounded-lg bg-muted px-4 py-2 text-sm">
        Project
      </a>
    </CursorFollower>
  ),
  "scroll-progress-bar": () => <ProgressDemo />,
  reveal: () => (
    <div className="h-56 overflow-y-auto">
      <div className="h-40" />
      <RevealGroup className="space-y-3" stagger={0.12}>
        <Box>One</Box>
        <Box>Two</Box>
        <Box>Three</Box>
      </RevealGroup>
      <Reveal direction="left">
        <Box>From the left</Box>
      </Reveal>
    </div>
  ),
  "count-up": () => (
    <div className="flex gap-8 text-3xl font-semibold">
      <CountUp to={12400} />
      <CountUp to={98.6} format={(n) => `${n.toFixed(1)}%`} />
    </div>
  ),
  parallax: () => (
    <div className="grid h-40 place-items-center overflow-hidden rounded-xl border border-border">
      <Parallax distance={40}>
        <Box>Layer</Box>
      </Parallax>
    </div>
  ),
  "scroll-skew": () => (
    <ScrollSkew className="max-w-sm space-y-2">
      {Array.from({ length: 8 }, (_, i) => (
        <Box key={i}>Card {i + 1}. Scroll fast.</Box>
      ))}
    </ScrollSkew>
  ),
  "scroll-spy-nav": () => <SpyDemo />,
  "sticky-stack": () => (
    <div className="h-64 overflow-y-auto">
      <StickyStack top={8} offset={12} gap={60}>
        {["Research", "Design", "Build"].map((t) => (
          <div key={t} className="rounded-xl border border-border bg-card p-4 text-sm shadow-sm">
            {t}
          </div>
        ))}
      </StickyStack>
      <div className="h-24" />
    </div>
  ),
  "page-transition": () => <PageDemo />,
  "use-view-transition": () => <ViewDemo />,
  "route-progress-bar": () => <RouteDemo />,
  "curtain-transition": () => <CurtainDemo />,
};
