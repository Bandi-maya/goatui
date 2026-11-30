import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { GlassCard, GlassLiveBadge, GlassProgress, GlassThemePicker, GlassSparkline, GlassCarousel } from "../src";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} unobserve() {} });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null as never);
});

describe("kit glass", () => {
  it("card renders its parts and heading level", () => {
    render(<GlassCard title="Pro" headingLevel={2} description="Everything" media={<span>icon</span>} footer={<button>Buy</button>}><p>body</p></GlassCard>);
    expect(screen.getByRole("heading", { level: 2, name: "Pro" })).toBeInTheDocument();
    expect(screen.getByText("Everything")).toBeInTheDocument();
    expect(screen.getByText("icon")).toBeInTheDocument();
    expect(screen.getByText("body")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Buy" })).toBeInTheDocument();
    expect(screen.getByRole("article")).toBeInTheDocument();
  });
  it("card without title has no heading", () => {
    render(<GlassCard>x</GlassCard>);
    expect(screen.queryByRole("heading")).toBeNull();
  });
  it("live badge pulses only while live", () => {
    const { container, rerender } = render(<GlassLiveBadge />);
    expect(screen.getByText("Live")).toBeInTheDocument();
    const dot = () => container.querySelector("[aria-hidden=true].rounded-full.size-2")!;
    expect(dot().className).toContain("animate-pulse");
    expect(dot().className).toContain("motion-reduce:animate-none");
    rerender(<GlassLiveBadge live={false} label="Paused" />);
    expect(screen.getByText("Paused")).toBeInTheDocument();
    expect(dot().className).not.toContain("animate-pulse");
  });
  it("progress exposes value, clamps and handles indeterminate", () => {
    const { rerender } = render(<GlassProgress label="Upload" value={40} showValue />);
    const bar = screen.getByRole("progressbar", { name: "Upload" });
    expect(bar).toHaveAttribute("aria-valuenow", "40");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
    expect(screen.getByText("40%")).toBeInTheDocument();
    rerender(<GlassProgress label="Upload" value={250} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByRole("progressbar").firstElementChild).toHaveStyle({ width: "100%" });
    rerender(<GlassProgress label="Upload" value={-5} max={10} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
    rerender(<GlassProgress label="Working" />);
    expect(screen.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
  });
  it("progress respects a custom max", () => {
    render(<GlassProgress label="Steps" value={3} max={6} showValue />);
    expect(screen.getByText("50%")).toBeInTheDocument();
  });
});

describe("pick glass", () => {
  const themes = [{ id: "default", label: "Default", color: "#38bdf8" }, { id: "mono", label: "Mono", color: "#fff" }];
  it("theme picker changes theme and mode", () => {
    const t = vi.fn(), m = vi.fn();
    render(<GlassThemePicker themes={themes} onThemeChange={t} onModeChange={m} />);
    expect(screen.getByRole("radio", { name: "Default" })).toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: "Mono" }));
    expect(t).toHaveBeenCalledWith("mono");
    expect(screen.getByRole("button", { name: "Dark" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Light" }));
    expect(m).toHaveBeenCalledWith("light");
    expect(screen.getByRole("button", { name: "Light" })).toHaveAttribute("aria-pressed", "true");
  });
  it("theme picker hides the mode toggle without a handler", () => {
    render(<GlassThemePicker themes={themes} />);
    expect(screen.queryByRole("button", { name: "Dark" })).toBeNull();
  });
  it("sparkline summarises in one label and draws a path", () => {
    const { container } = render(<GlassSparkline label="Views" value="12,408" delta="+18%" points={[4, 6, 5, 8]} />);
    expect(screen.getByRole("img", { name: "Views 12,408, +18%" })).toBeInTheDocument();
    expect(container.querySelectorAll("svg path")).toHaveLength(2);
    expect(container.querySelector("svg path")!.getAttribute("d")).toMatch(/^M/);
  });
  it("sparkline skips the chart for fewer than two points and handles flat data", () => {
    const { container, rerender } = render(<GlassSparkline label="V" value="1" points={[3]} />);
    expect(container.querySelector("svg")).toBeNull();
    rerender(<GlassSparkline label="V" value="1" points={[5, 5, 5]} />);
    expect(container.querySelector("svg path")!.getAttribute("d")).not.toContain("NaN");
  });
});

describe("seq glass", () => {
  const slides = [{ id: "a", label: "One", content: "A" }, { id: "b", label: "Two", content: "B" }, { id: "c", label: "Three", content: "C" }];
  it("carousel moves, wraps and exposes one slide", () => {
    const fn = vi.fn();
    render(<GlassCarousel label="Showcase" slides={slides} onIndexChange={fn} />);
    const region = screen.getByRole("group", { name: "Showcase" });
    expect(region).toHaveAttribute("aria-roledescription", "carousel");
    expect(screen.getByText("A")).toBeVisible();
    expect(screen.getByText("B", { selector: "div" })).not.toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(fn).toHaveBeenLastCalledWith(1);
    fireEvent.keyDown(region, { key: "ArrowRight" });
    fireEvent.keyDown(region, { key: "ArrowRight" });
    expect(fn).toHaveBeenLastCalledWith(0);
    fireEvent.keyDown(region, { key: "ArrowLeft" });
    expect(fn).toHaveBeenLastCalledWith(2);
  });
  it("carousel dots jump and mark current", () => {
    render(<GlassCarousel label="S" slides={slides} />);
    fireEvent.click(screen.getByRole("button", { name: "Go to slide 3: Three" }));
    expect(screen.getByRole("button", { name: "Go to slide 3: Three" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("button", { name: "Go to slide 1: One" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("group", { name: "3 of 3: Three" })).toBeVisible();
  });
  it("carousel without loop disables the edges", () => {
    render(<GlassCarousel label="S" slides={slides} loop={false} />);
    expect(screen.getByRole("button", { name: "Previous slide" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(screen.getByRole("button", { name: "Next slide" })).toBeDisabled();
  });
});
