import { describe, expect, it, vi, afterEach } from "vitest";
import "./pointer-polyfill";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { createRef } from "react";
import { Kbd } from "../src/components/kbd";
import { LabeledDivider } from "../src/components/labeled-divider";
import { SkeletonText } from "../src/components/skeleton-text";
import { LoadingSpinner } from "../src/components/loading-spinner";
import { ArrowTooltip } from "../src/components/arrow-tooltip";
import { VisuallyHidden } from "../src/components/visually-hidden";
import { ScrollArea } from "../src/components/scroll-area";
import { ResizablePanels } from "../src/components/resizable-panels";
import { Portal, useIsClient } from "../src/components/portal";
import { TruncateText } from "../src/components/truncate-text";
import { HighlightText } from "../src/components/highlight-text";
import { RelativeTime, formatRelativeTime } from "../src/components/relative-time";
import { FormattedNumber } from "../src/components/formatted-number";

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("kbd and divider", () => {
  it("kbd renders one key or a combo with hidden separators", () => {
    const { container, rerender } = render(<Kbd>Esc</Kbd>);
    expect(container.querySelector("kbd")).toHaveTextContent("Esc");
    rerender(<Kbd keys={["Ctrl", "K"]} />);
    expect(container.querySelectorAll("kbd")).toHaveLength(2);
    expect(container.querySelector("[aria-hidden=true]")).toHaveTextContent("+");
  });
  it("labeled divider is a named separator", () => {
    render(<LabeledDivider label="or" align="start" />);
    const s = screen.getByRole("separator", { name: "or" });
    expect(s).toHaveAttribute("aria-orientation", "horizontal");
    expect(s.firstElementChild!.className).toContain("w-4");
  });
});

describe("loading", () => {
  it("skeleton text has n bars, a status label and a shorter last line", () => {
    const { container } = render(<SkeletonText lines={4} lastLineWidth="30%" showTitle label="Loading article" />);
    expect(screen.getByRole("status")).toHaveTextContent("Loading article");
    const bars = container.querySelectorAll("[aria-hidden=true]");
    expect(bars).toHaveLength(5);
    expect((bars[4] as HTMLElement).style.width).toBe("30%");
    expect((bars[1] as HTMLElement).style.width).toBe("100%");
  });
  it("skeleton text single line is full width and lines clamp to 1", () => {
    const { container } = render(<SkeletonText lines={0} />);
    const bars = container.querySelectorAll("[aria-hidden=true]");
    expect(bars).toHaveLength(1);
    expect((bars[0] as HTMLElement).style.width).toBe("100%");
  });
  it.each(["ring", "dots", "bars", "pulse"] as const)("spinner %s is a status with motion-reduce", (v) => {
    const { container } = render(<LoadingSpinner variant={v} label="Saving" />);
    expect(screen.getByRole("status")).toHaveTextContent("Saving");
    expect(container.innerHTML).toContain("motion-reduce:animate-none");
    expect(screen.getByRole("status")).toHaveAttribute("data-variant", v);
  });
});

describe("tooltip, hidden, scroll", () => {
  it("arrow tooltip opens on focus, links by describedby, closes on Escape", () => {
    render(<ArrowTooltip content="Save" side="bottom" arrow="rounded"><button>Go</button></ArrowTooltip>);
    const btn = screen.getByRole("button");
    expect(screen.queryByRole("tooltip")).toBeNull();
    fireEvent.focus(btn);
    const tip = screen.getByRole("tooltip");
    expect(btn.getAttribute("aria-describedby")).toBe(tip.id);
    expect(tip.className).toContain("top-full");
    expect(tip.querySelector("span")!.className).toContain("rounded-[2px]");
    fireEvent.keyDown(btn, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(btn).not.toHaveAttribute("aria-describedby");
  });
  it("arrow tooltip none variant has no arrow and honours hover delay", () => {
    vi.useFakeTimers();
    render(<ArrowTooltip content="Tip" arrow="none" delay={300}><button>x</button></ArrowTooltip>);
    fireEvent.mouseEnter(screen.getByRole("button").parentElement!);
    expect(screen.queryByRole("tooltip")).toBeNull();
    act(() => { vi.advanceTimersByTime(300); });
    expect(screen.getByRole("tooltip").querySelector("span")).toBeNull();
    fireEvent.mouseLeave(screen.getByRole("button").parentElement!);
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
  it("visually hidden is sr-only, focusable shows on focus", () => {
    const { rerender } = render(<VisuallyHidden>secret</VisuallyHidden>);
    expect(screen.getByText("secret").className).toBe("sr-only");
    rerender(<VisuallyHidden focusable><a href="#m">Skip</a></VisuallyHidden>);
    expect(screen.getByRole("link").parentElement!.className).toContain("focus-within:not-sr-only");
  });
  it("scroll area is a focusable named region and fires onReachEnd once", () => {
    const end = vi.fn();
    render(<ScrollArea label="Log" maxHeight={100} onReachEnd={end}><p>x</p></ScrollArea>);
    const r = screen.getByRole("region", { name: "Log" });
    expect(r).toHaveAttribute("tabindex", "0");
    expect(r.style.maxHeight).toBe("100px");
    Object.defineProperty(r, "clientHeight", { value: 100, configurable: true });
    Object.defineProperty(r, "scrollHeight", { value: 300, configurable: true });
    r.scrollTop = 50; fireEvent.scroll(r);
    expect(end).not.toHaveBeenCalled();
    r.scrollTop = 200; fireEvent.scroll(r); fireEvent.scroll(r);
    expect(end).toHaveBeenCalledTimes(1);
    r.scrollTop = 0; fireEvent.scroll(r); r.scrollTop = 200; fireEvent.scroll(r);
    expect(end).toHaveBeenCalledTimes(2);
  });
  it("horizontal scroll area ignores maxHeight", () => {
    render(<ScrollArea label="Row" orientation="horizontal" maxHeight={50} maxWidth={200}>x</ScrollArea>);
    const r = screen.getByRole("region");
    expect(r.style.maxHeight).toBe("");
    expect(r.style.maxWidth).toBe("200px");
  });
});

describe("resizable panels", () => {
  it("exposes separator values and moves with arrows, clamped", () => {
    const onSize = vi.fn();
    render(<ResizablePanels first="A" second="B" defaultSize={50} minSize={20} maxSize={60} onSizeChange={onSize} />);
    const h = screen.getByRole("separator", { name: "Resize panels" });
    expect(h).toHaveAttribute("aria-valuenow", "50");
    expect(h).toHaveAttribute("aria-orientation", "vertical");
    fireEvent.keyDown(h, { key: "ArrowRight" });
    expect(h).toHaveAttribute("aria-valuenow", "55");
    fireEvent.keyDown(h, { key: "ArrowRight", shiftKey: true });
    expect(h).toHaveAttribute("aria-valuenow", "60");
    fireEvent.keyDown(h, { key: "Home" });
    expect(h).toHaveAttribute("aria-valuenow", "20");
    fireEvent.keyDown(h, { key: "ArrowLeft" });
    expect(h).toHaveAttribute("aria-valuenow", "20");
    expect(onSize).toHaveBeenLastCalledWith(20);
  });
  it("vertical direction uses up and down", () => {
    render(<ResizablePanels first="A" second="B" direction="vertical" />);
    const h = screen.getByRole("separator");
    expect(h).toHaveAttribute("aria-orientation", "horizontal");
    fireEvent.keyDown(h, { key: "ArrowDown" });
    expect(h).toHaveAttribute("aria-valuenow", "55");
    fireEvent.keyDown(h, { key: "ArrowRight" });
    expect(h).toHaveAttribute("aria-valuenow", "55");
  });
  it("drags with pointer capture using the container rect", () => {
    const { container } = render(<ResizablePanels first="A" second="B" />);
    const root = container.firstElementChild as HTMLElement;
    root.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0, toJSON() {} });
    const h = screen.getByRole("separator");
    h.setPointerCapture = vi.fn(); h.hasPointerCapture = () => true;
    fireEvent.pointerDown(h, { pointerId: 1 });
    fireEvent.pointerMove(h, { pointerId: 1, clientX: 100 });
    expect(h).toHaveAttribute("aria-valuenow", "50");
    fireEvent.pointerMove(h, { pointerId: 1, clientX: 140 });
    expect(h).toHaveAttribute("aria-valuenow", "70");
  });
  it("controlled size wins, handle has a 44px hit area", () => {
    render(<ResizablePanels first="A" second="B" size={30} />);
    const h = screen.getByRole("separator");
    expect(h).toHaveAttribute("aria-valuenow", "30");
    fireEvent.keyDown(h, { key: "ArrowRight" });
    expect(h).toHaveAttribute("aria-valuenow", "30");
    expect(h.className).toContain("after:-inset-x-[22px]");
  });
});

describe("portal", () => {
  it("renders into body by default and into a given container", () => {
    const { baseElement, rerender } = render(<div id="host"><Portal><span>out</span></Portal></div>);
    expect(document.getElementById("host")!.textContent).toBe("");
    expect(baseElement.querySelector("body > span")).toHaveTextContent("out");
    const target = document.createElement("div"); document.body.appendChild(target);
    rerender(<div id="host"><Portal container={() => target}><span>in</span></Portal></div>);
    expect(target).toHaveTextContent("in");
  });
  it("portal with null container renders nothing", () => {
    render(<Portal container={null}><span>x</span></Portal>);
    expect(screen.queryByText("x")).toBeNull();
  });
  it("useIsClient is true on the client", () => {
    function T() { return <>{String(useIsClient())}</>; }
    render(<T />);
    expect(screen.getByText("true")).toBeInTheDocument();
  });
});

describe("truncate, highlight", () => {
  it("truncate shows no toggle when text fits", () => {
    render(<TruncateText>short</TruncateText>);
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("truncate shows a toggle when cut off and expands", () => {
    vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} unobserve() {} });
    const proto = HTMLElement.prototype;
    const sh = vi.spyOn(proto, "scrollHeight", "get").mockReturnValue(120);
    const ch = vi.spyOn(proto, "clientHeight", "get").mockReturnValue(60);
    const onChange = vi.fn();
    const { container } = render(<TruncateText lines={2} onExpandedChange={onChange}>long text</TruncateText>);
    const btn = screen.getByRole("button", { name: "Show more" });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    expect((container.querySelector("[data-expanded]") as HTMLElement).style.webkitLineClamp || (container.querySelector("[data-expanded]") as HTMLElement).getAttribute("style")).toBeTruthy();
    fireEvent.click(btn);
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Show less" })).toHaveAttribute("aria-controls", container.querySelector("[data-expanded]")!.id);
    expect(container.querySelector("[data-expanded]")!.getAttribute("style") ?? "").not.toContain("clamp");
    sh.mockRestore(); ch.mockRestore();
  });
  it("highlight marks all matches, case-insensitive, escapes regex", () => {
    const { container, rerender } = render(<HighlightText text="Goat goat GOAT. a+b" query="goat" />);
    expect(container.querySelectorAll("mark")).toHaveLength(3);
    rerender(<HighlightText text="Goat goat" query="goat" caseSensitive />);
    expect(container.querySelectorAll("mark")).toHaveLength(1);
    rerender(<HighlightText text="a+b a+b" query="a+b" />);
    expect(container.querySelectorAll("mark")).toHaveLength(2);
    rerender(<HighlightText text="x(y" query={["(", ""]} />);
    expect(container.querySelectorAll("mark")).toHaveLength(1);
  });
  it("highlight with no query or no match is plain text", () => {
    const { container, rerender } = render(<HighlightText text="hello" />);
    expect(container.querySelector("mark")).toBeNull();
    rerender(<HighlightText text="hello" query="zzz" />);
    expect(container.textContent).toBe("hello");
  });
  it("highlight prefers the longest term", () => {
    const { container } = render(<HighlightText text="foobar" query={["foo", "foobar"]} />);
    expect(container.querySelector("mark")).toHaveTextContent("foobar");
  });
});

describe("relative time, number", () => {
  const now = Date.parse("2026-03-05T12:00:00Z");
  it("formats past and future with Intl", () => {
    expect(formatRelativeTime(now - 3 * 3600e3, now, "en")).toBe("3 hours ago");
    expect(formatRelativeTime(now + 2 * 86400e3, now, "en")).toBe("in 2 days");
    expect(formatRelativeTime(now - 86400e3, now, "en")).toBe("yesterday");
    expect(formatRelativeTime(now - 86400e3, now, "en", "always")).toBe("1 day ago");
    expect(formatRelativeTime(now - 1000, now, "en")).toBe("now");
    expect(formatRelativeTime("garbage", now)).toBe("");
  });
  it("renders a time element with datetime and title, null for bad dates", () => {
    const { container, rerender } = render(<RelativeTime value={now - 60e3 * 5} now={now} locale="en" />);
    const t = container.querySelector("time")!;
    expect(t).toHaveTextContent("5 minutes ago");
    expect(t).toHaveAttribute("datetime", "2026-03-05T11:55:00.000Z");
    expect(t.getAttribute("title")).toBeTruthy();
    rerender(<RelativeTime value="bad" />);
    expect(container.firstChild).toBeNull();
  });
  it("updates on its interval", () => {
    vi.useFakeTimers();
    vi.setSystemTime(now);
    render(<RelativeTime value={now} locale="en" updateInterval={60000} />);
    expect(screen.getByText("now")).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(120000); });
    expect(screen.getByText("2 minutes ago")).toBeInTheDocument();
  });
  it("formatted number handles formats and bad values", () => {
    const { container, rerender } = render(<FormattedNumber value={1234.5} locale="en-US" />);
    expect(container).toHaveTextContent("1,234.5");
    rerender(<FormattedNumber value={1234.5} format="currency" currency="EUR" locale="en-US" />);
    expect(container).toHaveTextContent("€1,234.50");
    rerender(<FormattedNumber value={0.25} format="percent" locale="en-US" />);
    expect(container).toHaveTextContent("25%");
    rerender(<FormattedNumber value={1500000} format="compact" locale="en-US" />);
    expect(container).toHaveTextContent("1.5M");
    rerender(<FormattedNumber value={12} format="unit" unit="kilometer" locale="en-US" />);
    expect(container.textContent).toMatch(/12\s?km/);
    rerender(<FormattedNumber value={NaN} />);
    expect(container).toHaveTextContent("-");
    rerender(<FormattedNumber value={1} format="currency" currency="??" />);
    expect(container).toHaveTextContent("-");
  });
  it("forwards refs", () => {
    const r = createRef<HTMLSpanElement>();
    render(<FormattedNumber ref={r} value={1} />);
    expect(r.current).not.toBeNull();
  });
});
