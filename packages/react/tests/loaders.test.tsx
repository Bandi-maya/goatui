import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  OrbitLoader, BlobMorphLoader, SonarLoader, CubeFlipLoader, EqualizerLoader, ChaseDotsLoader,
  SlideBarLoader, CountUpLoader, CradleLoader, GridWaveLoader, TypingLoader, StackLoader,
  LiquidFillLoader, InfinityLoader, SunburstLoader, HeartbeatLoader, CoinLoader, HourglassLoader,
  ConveyorLoader, SignalLoader, BounceBallLoader, SpiralLoader,
  SkeletonCard, SkeletonList, SkeletonArticle, SkeletonProfile, SkeletonChart, SkeletonMediaPlayer,
  SkeletonDashboard, LoadingButton,
} from "../src";

type Cmp = React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & { label?: string } & React.RefAttributes<HTMLDivElement>>;

const roleCases: [string, Cmp, string, string][] = [
  ["OrbitLoader", OrbitLoader as Cmp, "status", "Loading"],
  ["BlobMorphLoader", BlobMorphLoader as Cmp, "status", "Loading"],
  ["SonarLoader", SonarLoader as Cmp, "status", "Loading"],
  ["CubeFlipLoader", CubeFlipLoader as Cmp, "status", "Loading"],
  ["EqualizerLoader", EqualizerLoader as Cmp, "status", "Loading"],
  ["ChaseDotsLoader", ChaseDotsLoader as Cmp, "status", "Loading"],
  ["SlideBarLoader", SlideBarLoader as Cmp, "progressbar", "Loading"],
  ["CradleLoader", CradleLoader as Cmp, "status", "Loading"],
  ["GridWaveLoader", GridWaveLoader as Cmp, "status", "Loading"],
  ["TypingLoader", TypingLoader as Cmp, "status", "Someone is typing"],
  ["StackLoader", StackLoader as Cmp, "status", "Loading"],
  ["LiquidFillLoader", LiquidFillLoader as Cmp, "progressbar", "Loading"],
  ["InfinityLoader", InfinityLoader as Cmp, "status", "Loading"],
  ["SunburstLoader", SunburstLoader as Cmp, "status", "Loading"],
  ["HeartbeatLoader", HeartbeatLoader as Cmp, "status", "Loading"],
  ["CoinLoader", CoinLoader as Cmp, "status", "Loading"],
  ["HourglassLoader", HourglassLoader as Cmp, "status", "Loading"],
  ["ConveyorLoader", ConveyorLoader as Cmp, "status", "Loading"],
  ["SignalLoader", SignalLoader as Cmp, "status", "Loading"],
  ["BounceBallLoader", BounceBallLoader as Cmp, "status", "Loading"],
  ["SpiralLoader", SpiralLoader as Cmp, "status", "Loading"],
  ["SkeletonCard", SkeletonCard as Cmp, "status", "Loading card content"],
  ["SkeletonList", SkeletonList as Cmp, "status", "Loading list"],
  ["SkeletonArticle", SkeletonArticle as Cmp, "status", "Loading article"],
  ["SkeletonProfile", SkeletonProfile as Cmp, "status", "Loading profile"],
  ["SkeletonChart", SkeletonChart as Cmp, "status", "Loading chart"],
  ["SkeletonMediaPlayer", SkeletonMediaPlayer as Cmp, "status", "Loading media"],
  ["SkeletonDashboard", SkeletonDashboard as Cmp, "status", "Loading dashboard"],
];

describe.each(roleCases)("%s", (_name, Component, role, defaultLabel) => {
  it("exposes its role and default accessible name", () => {
    render(<Component />);
    expect(screen.getByRole(role)).toHaveAttribute("aria-label", defaultLabel);
  });
  it("accepts a custom label", () => {
    render(<Component label="Fetching" />);
    expect(screen.getByRole(role)).toHaveAttribute("aria-label", "Fetching");
  });
  it("merges className last and forwards native attributes", () => {
    render(<Component className="custom-x" data-testid="root" />);
    expect(screen.getByTestId("root")).toHaveClass("custom-x");
  });
  it("forwards its ref to the root div", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Component ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
  it("hides decorative content from the name via sr-only text", () => {
    render(<Component />);
    const root = screen.getByRole(role);
    // Progress bars are named by aria-label alone; the rest also carry sr-only text.
    if (root.getAttribute("role") === "status") expect(root.querySelector(".sr-only")).not.toBeNull();
    else expect(root).toHaveAttribute("aria-label");
  });
});

describe("loader props", () => {
  it("OrbitLoader renders the requested number of satellites at the requested size", () => {
    render(<OrbitLoader dots={5} size={80} data-testid="o" />);
    const el = screen.getByTestId("o");
    expect(el).toHaveStyle({ width: "80px", height: "80px" });
    expect(el.querySelectorAll("span.absolute.inset-0").length).toBe(5);
  });
  it("EqualizerLoader renders N bars", () => {
    render(<EqualizerLoader bars={7} data-testid="e" />);
    expect(screen.getByTestId("e").querySelectorAll("span.rounded-full").length).toBe(7);
  });
  it("SonarLoader renders N rings", () => {
    render(<SonarLoader rings={4} data-testid="s" />);
    expect(screen.getByTestId("s").querySelectorAll("span.border-2").length).toBe(4);
  });
  it("GridWaveLoader renders a 3x3 grid with the cell size", () => {
    render(<GridWaveLoader cell={12} data-testid="g" />);
    const el = screen.getByTestId("g");
    expect(el.style.gridTemplateColumns).toBe("repeat(3, 12px)");
    expect(el.querySelectorAll("span.bg-primary").length).toBe(9);
  });
  it("StackLoader and SpiralLoader render their counts", () => {
    render(<StackLoader tiles={4} data-testid="st" />);
    expect(screen.getByTestId("st").querySelectorAll("span.rounded").length).toBe(4);
    render(<SpiralLoader dots={10} data-testid="sp" />);
    expect(screen.getByTestId("sp").querySelectorAll("span.rounded-full").length).toBe(10);
  });
  it("SunburstLoader renders N rays", () => {
    render(<SunburstLoader rays={8} data-testid="sb" />);
    expect(screen.getByTestId("sb").querySelectorAll("span.absolute.inset-0").length).toBe(8);
  });
  it("SkeletonList renders N rows; SkeletonChart renders N bars; SkeletonDashboard N KPIs", () => {
    render(<SkeletonList rows={5} data-testid="l" />);
    expect(screen.getByTestId("l").querySelectorAll(".rounded-full.size-8").length).toBe(5);
    render(<SkeletonChart bars={4} data-testid="c" />);
    expect(screen.getByTestId("c").querySelectorAll("span.origin-bottom").length).toBe(4);
    render(<SkeletonDashboard kpis={2} data-testid="d" />);
    expect(screen.getByTestId("d").querySelectorAll("div.grid.p-2").length).toBe(2);
  });
  it("HeartbeatLoader shows the bpm; CoinLoader the symbol", () => {
    render(<HeartbeatLoader bpm={88} />);
    expect(screen.getByText("88")).toHaveClass("tabular-nums");
    render(<CoinLoader symbol="$" />);
    expect(screen.getByText("$")).toBeInTheDocument();
  });
  it("sizes apply to svg loaders", () => {
    render(<InfinityLoader width={100} data-testid="i" />);
    expect(screen.getByTestId("i").querySelector("svg")).toHaveAttribute("height", "50");
    render(<HourglassLoader size={50} data-testid="h" />);
    expect(screen.getByTestId("h").querySelector("svg")).toHaveAttribute("height", "60");
  });
  it("uses token classes, not palette colors", () => {
    render(<SlideBarLoader data-testid="b" />);
    expect(screen.getByTestId("b")).toHaveClass("bg-muted");
    render(<SkeletonCard data-testid="k" />);
    expect(screen.getByTestId("k")).toHaveClass("bg-card", "border-border");
  });
});

describe("CountUpLoader", () => {
  it("shows a controlled value and clamps it", () => {
    const { rerender } = render(<CountUpLoader value={42} />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "42");
    expect(screen.getByText("42")).toBeInTheDocument();
    rerender(<CountUpLoader value={250} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    rerender(<CountUpLoader value={-4} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });
  it("fills the ring from the token colors", () => {
    render(<CountUpLoader value={50} size={80} />);
    const ring = screen.getByRole("progressbar").firstElementChild as HTMLElement;
    expect(ring.style.background).toContain("conic-gradient");
    expect(ring).toHaveStyle({ width: "80px" });
  });
  it("starts at an aria-valuenow number when uncontrolled", () => {
    render(<CountUpLoader />);
    expect(Number(screen.getByRole("progressbar").getAttribute("aria-valuenow"))).toBeGreaterThanOrEqual(0);
  });
});

describe("LoadingButton", () => {
  it("renders the label and fires onClick when idle", () => {
    const onClick = vi.fn();
    render(<LoadingButton onClick={onClick}>Save</LoadingButton>);
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn).toHaveAttribute("aria-busy", "false");
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
  it("swaps the label, sets aria-busy and blocks clicks while loading", () => {
    const onClick = vi.fn();
    render(<LoadingButton loading onClick={onClick}>Save</LoadingButton>);
    const btn = screen.getByRole("button", { name: "Saving…" });
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(btn).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });
  it("accepts a custom loadingLabel, className and ref", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<LoadingButton ref={ref} loading loadingLabel="Working" className="extra">Go</LoadingButton>);
    expect(screen.getByRole("button", { name: "Working" })).toHaveClass("extra", "bg-primary");
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
  it("defaults to type=button and stays focusable", () => {
    render(<LoadingButton />);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("type", "button");
    btn.focus();
    expect(btn).toHaveFocus();
  });
});
