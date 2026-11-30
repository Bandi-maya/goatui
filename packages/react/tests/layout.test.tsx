import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import * as React from "react";
import { parseRatio, GAP_CLASS, SHOW_FROM, HIDE_FROM } from "../src/lib/layout";
import { AppShell } from "../src/components/app-shell";
import { StickySectionHeader } from "../src/components/sticky-section-header";
import { MasonryColumns } from "../src/components/masonry-columns";
import { BentoGrid, BentoItem } from "../src/components/bento-grid";
import { PageContainer } from "../src/components/page-container";
import { AspectRatioBox } from "../src/components/aspect-ratio-box";
import { Stack, Cluster } from "../src/components/stack-cluster";
import { EdgeFadeScroll } from "../src/components/edge-fade-scroll";
import { ResponsiveVisibility } from "../src/components/responsive-visibility";
import { PageHeader } from "../src/components/page-header";
import { EmptyPageCanvas } from "../src/components/empty-page-canvas";

afterEach(() => vi.unstubAllGlobals());

describe("layout helpers", () => {
  it("parseRatio", () => {
    expect(parseRatio(2)).toBe(2); expect(parseRatio("16/9")).toBeCloseTo(1.7778, 3); expect(parseRatio("4:3")).toBeCloseTo(1.3333, 3);
    expect(parseRatio(" 3 / 2 ")).toBe(1.5); expect(parseRatio("1.5")).toBe(1.5);
    for (const bad of [0, -1, NaN, "x", "1/0", "", undefined]) expect(parseRatio(bad as never)).toBeUndefined();
  });
  it("class maps are complete", () => {
    expect(Object.keys(GAP_CLASS)).toHaveLength(10);
    for (const bp of ["sm", "md", "lg", "xl"] as const) { expect(Object.keys(SHOW_FROM[bp])).toHaveLength(5); expect(HIDE_FROM[bp].flex).toBe(`flex ${bp}:hidden`); expect(SHOW_FROM[bp].grid).toBe(`hidden ${bp}:grid`); }
  });
});

describe("AppShell", () => {
  it("renders landmarks, skip link and toggles the sidebar", () => {
    const change = vi.fn();
    render(<AppShell sidebar={({ collapsed }) => <nav aria-label="Main">{collapsed ? "icons" : "full menu"}</nav>} topbar={<span>Top</span>} onCollapsedChange={change}><p>Page</p></AppShell>);
    expect(screen.getByRole("complementary", { name: "Sidebar" })).toBeInTheDocument();
    expect(screen.getByRole("banner")).toHaveTextContent("Top");
    const main = screen.getByRole("main");
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute("href", `#${main.id}`);
    expect(screen.getByText("full menu")).toBeInTheDocument();
    const t = screen.getByRole("button", { name: "Collapse sidebar" });
    expect(t).toHaveAttribute("aria-expanded", "true");
    expect(t.getAttribute("aria-controls")).toBe(screen.getByRole("complementary").id);
    fireEvent.click(t);
    expect(change).toHaveBeenCalledWith(true);
    expect(screen.getByText("icons")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Expand sidebar" })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("complementary").style.width).toBe("64px");
  });
  it("widths, full hide, controlled and hidden toggle", () => {
    const { rerender } = render(<AppShell sidebar="S" collapsed sidebarWidth={300} collapsedWidth={0} hideToggle>c</AppShell>);
    const aside = document.querySelector("aside")!;
    expect(aside.style.width).toBe("0px"); expect(aside.style.visibility).toBe("hidden");
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<AppShell sidebar="S" collapsed={false} sidebarWidth={300} hideToggle>c</AppShell>);
    expect(aside.style.width).toBe("300px"); expect(aside.style.visibility).toBe("");
  });
});

describe("StickySectionHeader", () => {
  it("adds shadow while stuck and reports changes", () => {
    let cb: (e: unknown[]) => void = () => {};
    class IO { constructor(f: (e: unknown[]) => void) { cb = f; } observe() {} disconnect() {} }
    vi.stubGlobal("IntersectionObserver", IO);
    const on = vi.fn();
    render(<StickySectionHeader offset={8} onStuckChange={on}>Section</StickySectionHeader>);
    const h = screen.getByText("Section");
    expect(h).not.toHaveAttribute("data-stuck"); expect(h.style.top).toBe("8px");
    act(() => cb([{ isIntersecting: false, boundingClientRect: { top: -10 }, rootBounds: { top: 0 } }]));
    expect(h).toHaveAttribute("data-stuck", "true"); expect(h.className).toContain("shadow-md"); expect(on).toHaveBeenCalledWith(true);
    act(() => cb([{ isIntersecting: true, boundingClientRect: { top: 50 }, rootBounds: { top: 0 } }]));
    expect(h).not.toHaveAttribute("data-stuck"); expect(on).toHaveBeenLastCalledWith(false);
    act(() => cb([{ isIntersecting: false, boundingClientRect: { top: 900 }, rootBounds: { top: 0 } }]));
    expect(h).not.toHaveAttribute("data-stuck");
  });
  it("stays flat without IntersectionObserver", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    render(<StickySectionHeader>Flat</StickySectionHeader>);
    expect(screen.getByText("Flat")).not.toHaveAttribute("data-stuck");
  });
});

describe("MasonryColumns", () => {
  it("uses column width or count and the gap token", () => {
    const { container, rerender } = render(<MasonryColumns gap={6}><div>a</div></MasonryColumns>);
    const el = container.firstChild as HTMLElement;
    expect(el.style.columnWidth).toBe("240px"); expect(el.style.columnGap).toBe("24px");
    rerender(<MasonryColumns columns={3} columnWidth={100}><div>a</div></MasonryColumns>);
    expect((container.firstChild as HTMLElement).style.columnCount).toBe("3");
    expect((container.firstChild as HTMLElement).style.columnWidth).toBe("");
    expect(el.className).toContain("break-inside-avoid");
  });
});

describe("BentoGrid", () => {
  it("sets columns, row height and spans", () => {
    const { container } = render(<BentoGrid cols={6} rowHeight={100} gap={2}><BentoItem colSpan={2} rowSpan={3}>A</BentoItem><BentoItem colSpan={0} rowSpan={-4}>B</BentoItem></BentoGrid>);
    const g = container.firstChild as HTMLElement;
    expect(g.style.getPropertyValue("--bento-cols")).toBe("6"); expect(g.style.gridAutoRows).toBe("100px"); expect(g.className).toContain("gap-2");
    const a = screen.getByText("A"); expect(a).toHaveAttribute("data-col-span", "2"); expect(a.style.gridRow).toBe("span 3");
    expect(screen.getByText("B")).toHaveAttribute("data-col-span", "1"); expect(screen.getByText("B")).toHaveAttribute("data-row-span", "1");
  });
  it("cols is at least 1", () => {
    const { container } = render(<BentoGrid cols={0} />);
    expect((container.firstChild as HTMLElement).style.getPropertyValue("--bento-cols")).toBe("1");
  });
});

describe("PageContainer, AspectRatioBox, Stack, Cluster", () => {
  it("container presets and tag", () => {
    const { container, rerender } = render(<PageContainer size="prose" as="section">x</PageContainer>);
    expect(container.firstChild!.nodeName).toBe("SECTION"); expect((container.firstChild as HTMLElement).className).toContain("max-w-[65ch]");
    rerender(<PageContainer size="lg" padding="none">x</PageContainer>);
    const c = (container.firstChild as HTMLElement).className; expect(c).toContain("max-w-screen-lg"); expect(c).not.toContain("px-");
  });
  it("aspect ratio and fallback", () => {
    const { container, rerender } = render(<AspectRatioBox ratio="4:3" cover>x</AspectRatioBox>);
    expect(parseFloat((container.firstChild as HTMLElement).style.aspectRatio)).toBeCloseTo(1.3333, 3);
    rerender(<AspectRatioBox ratio="nope" />);
    expect(parseFloat((container.firstChild as HTMLElement).style.aspectRatio)).toBeCloseTo(1.7778, 3);
    rerender(<AspectRatioBox ratio={1} />);
    expect((container.firstChild as HTMLElement).style.aspectRatio).toBe("1");
  });
  it("stack and cluster classes and tags", () => {
    const { container, rerender } = render(<Stack gap={8} align="center" as="ul"><li>a</li></Stack>);
    let el = container.firstChild as HTMLElement;
    expect(el.nodeName).toBe("UL"); expect(el.className).toContain("flex-col"); expect(el.className).toContain("gap-8"); expect(el.className).toContain("items-center");
    rerender(<Cluster gap={3} justify="between" align="baseline">a</Cluster>);
    el = container.firstChild as HTMLElement;
    expect(el.className).toContain("flex-wrap"); expect(el.className).toContain("justify-between"); expect(el.className).toContain("items-baseline"); expect(el.className).toContain("gap-3");
    rerender(<Cluster wrap={false}>a</Cluster>);
    expect((container.firstChild as HTMLElement).className).not.toContain("flex-wrap");
  });
});

describe("EdgeFadeScroll", () => {
  function dims(el: HTMLElement, d: { sh: number; ch: number; st: number }) {
    Object.defineProperty(el, "scrollHeight", { value: d.sh, configurable: true });
    Object.defineProperty(el, "clientHeight", { value: d.ch, configurable: true });
    Object.defineProperty(el, "scrollTop", { value: d.st, configurable: true, writable: true });
  }
  it("is a labelled focusable region and shows fades by position", () => {
    class RO { constructor(public f: () => void) {} observe() {} disconnect() {} }
    vi.stubGlobal("ResizeObserver", RO);
    const { container } = render(<EdgeFadeScroll label="Log" className="h-20">content</EdgeFadeScroll>);
    const region = screen.getByRole("region", { name: "Log" });
    expect(region).toHaveAttribute("tabindex", "0");
    const fade = (s: string) => container.querySelector(`[data-fade=${s}]`) as HTMLElement;
    dims(region, { sh: 300, ch: 100, st: 0 }); fireEvent.scroll(region);
    expect(fade("start").className).toContain("opacity-0"); expect(fade("end").className).toContain("opacity-100");
    dims(region, { sh: 300, ch: 100, st: 100 }); fireEvent.scroll(region);
    expect(fade("start").className).toContain("opacity-100"); expect(fade("end").className).toContain("opacity-100");
    dims(region, { sh: 300, ch: 100, st: 200 }); fireEvent.scroll(region);
    expect(fade("end").className).toContain("opacity-0");
    dims(region, { sh: 100, ch: 100, st: 0 }); fireEvent.scroll(region);
    expect(fade("start").className).toContain("opacity-0"); expect(fade("end").className).toContain("opacity-0");
    expect(fade("start")).toHaveAttribute("aria-hidden", "true");
  });
  it("x axis scrolls horizontally with a width fade", () => {
    const { container } = render(<EdgeFadeScroll axis="x" label="Row" fadeSize={40}>c</EdgeFadeScroll>);
    expect(screen.getByRole("region").className).toContain("overflow-x-auto");
    expect((container.querySelector("[data-fade=start]") as HTMLElement).style.width).toBe("40px");
  });
});

describe("ResponsiveVisibility", () => {
  it("builds show and hide classes", () => {
    const { container, rerender } = render(<ResponsiveVisibility showFrom="md" display="flex">x</ResponsiveVisibility>);
    expect((container.firstChild as HTMLElement).className).toContain("hidden md:flex");
    rerender(<ResponsiveVisibility hideFrom="lg" as="span" display="inline">x</ResponsiveVisibility>);
    expect(container.firstChild!.nodeName).toBe("SPAN"); expect((container.firstChild as HTMLElement).className).toContain("inline lg:hidden");
    rerender(<ResponsiveVisibility>x</ResponsiveVisibility>);
    expect((container.firstChild as HTMLElement).className).toBe("");
  });
});

describe("PageHeader", () => {
  it("title, trail, actions and meta", () => {
    render(<PageHeader title="Orders" description="All orders" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Shop" }, { label: "Orders", href: "/o" }]} actions={<button>New</button>} meta={<p>tabs</p>} />);
    expect(screen.getByRole("heading", { level: 1, name: "Orders" })).toBeInTheDocument();
    const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(nav).toHaveTextContent("Shop");
    expect(screen.queryByRole("link", { name: "Shop" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Orders" })).toBeNull();
    expect(nav.querySelector("[aria-current=page]")).toHaveTextContent("Orders");
    expect(screen.getByRole("button", { name: "New" })).toBeInTheDocument(); expect(screen.getByText("tabs")).toBeInTheDocument();
  });
  it("no trail when empty, custom heading level", () => {
    render(<PageHeader title="T" breadcrumbs={[]} headingLevel={2} />);
    expect(screen.queryByRole("navigation")).toBeNull(); expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
  });
});

describe("EmptyPageCanvas", () => {
  it("centered content with heading and actions", () => {
    const { container } = render(<EmptyPageCanvas title="Nothing yet" description="Add one" icon={<i>ic</i>} actions={<button>Add</button>} minHeight={300} />);
    expect(screen.getByRole("heading", { level: 2, name: "Nothing yet" })).toBeInTheDocument();
    expect(screen.getByText("ic").parentElement).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("button", { name: "Add" })).toBeInTheDocument();
    expect((container.firstChild as HTMLElement).style.minHeight).toBe("300px");
  });
});
