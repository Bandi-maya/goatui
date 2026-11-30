import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { TrendSparkline } from "../src/components/trend-sparkline";
import { BulletMeter } from "../src/components/bullet-meter";
import { ArcGauge } from "../src/components/arc-gauge";
import { WaterfallBars } from "../src/components/waterfall-bars";
import { RadialRingGroup } from "../src/components/radial-ring-group";
import { TreemapTiles, layoutTreemap } from "../src/components/treemap-tiles";
import { FunnelSteps } from "../src/components/funnel-steps";
import { FlowRows } from "../src/components/flow-rows";
import { HeatStrip } from "../src/components/heat-strip";
import { DeltaChip } from "../src/components/delta-chip";
import { CompareStatPair } from "../src/components/compare-stat-pair";
import { ToggleLegend } from "../src/components/toggle-legend";

describe("TrendSparkline", () => {
  it("draws a line and last dot with a summary label, optional area", () => {
    const { container, rerender } = render(<TrendSparkline data={[3, 5, 2, 8]} label="Visits" className="x" />);
    const svg = screen.getByRole("img", { name: "Visits: from 3 to 8, low 2, high 8" });
    expect(svg).toHaveClass("x");
    expect(container.querySelector("[data-line]")!.getAttribute("d")).toMatch(/^M.*L.*L.*L/);
    expect(container.querySelector("[data-last]")).not.toBeNull();
    expect(container.querySelector("[data-area]")).toBeNull();
    rerender(<TrendSparkline data={[3, 5, 2, 8]} area showLast={false} />);
    expect(container.querySelector("[data-area]")).not.toBeNull();
    expect(container.querySelector("[data-last]")).toBeNull();
  });
  it("handles empty and single-point data", () => {
    const { container, rerender } = render(<TrendSparkline data={[]} />);
    expect(container.querySelector("[data-line]")).toBeNull();
    rerender(<TrendSparkline data={[4]} />);
    expect(container.querySelector("[data-line]")!.getAttribute("d")).not.toContain("NaN");
  });
});

describe("BulletMeter", () => {
  it("exposes meter values, target and bar width", () => {
    const { container } = render(<BulletMeter label="Revenue" value={70} target={90} max={100} valueText="$70k" ranges={[{ to: 50 }, { to: 80 }, { to: 100 }]} />);
    const m = screen.getByRole("meter", { name: "Revenue" });
    expect(m).toHaveAttribute("aria-valuenow", "70");
    expect(m).toHaveAttribute("aria-valuetext", "$70k");
    expect((container.querySelector("[data-bar]") as HTMLElement).style.width).toBe("70%");
    expect((container.querySelector("[data-target]") as HTMLElement).style.left).toBe("90%");
    expect(container.querySelectorAll("[data-band]")).toHaveLength(3);
  });
  it("clamps overflow and describes the target by default", () => {
    const { container } = render(<BulletMeter value={150} target={80} />);
    expect((container.querySelector("[data-bar]") as HTMLElement).style.width).toBe("100%");
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", "150, target 80");
  });
});

describe("ArcGauge", () => {
  it("fills the arc by fraction and picks the tone by threshold", () => {
    const { container, rerender } = render(<ArcGauge value={50} label="Health" thresholds={[{ to: 40, tone: "destructive" }, { to: 100, tone: "success" }]} />);
    expect(screen.getByRole("meter", { name: "Health" })).toHaveAttribute("aria-valuenow", "50");
    const arc = container.querySelector("[data-arc]")!;
    const [fill, total] = arc.getAttribute("stroke-dasharray")!.split(" ").map(Number);
    expect(fill / total).toBeCloseTo(0.5, 2);
    expect(arc.getAttribute("stroke")).toContain("--goat-success");
    rerender(<ArcGauge value={20} thresholds={[{ to: 40, tone: "destructive" }, { to: 100, tone: "success" }]} />);
    expect(container.querySelector("[data-arc]")!.getAttribute("stroke")).toContain("--goat-destructive");
  });
  it("clamps out-of-range values and shows custom text", () => {
    const { container } = render(<ArcGauge value={500} valueText="Max" />);
    const [fill, total] = container.querySelector("[data-arc]")!.getAttribute("stroke-dasharray")!.split(" ").map(Number);
    expect(fill).toBeCloseTo(total, 3);
    expect(screen.getByText("Max")).toBeInTheDocument();
  });
});

describe("WaterfallBars", () => {
  const steps = [{ label: "Start", value: 100, total: true }, { label: "Sales", value: 40 }, { label: "Costs", value: -30 }, { label: "End", value: 110, total: true }];
  it("classifies steps and describes them", () => {
    const { container } = render(<WaterfallBars steps={steps} />);
    expect([...container.querySelectorAll("[data-step]")].map((n) => n.getAttribute("data-step"))).toEqual(["total", "up", "down", "total"]);
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain("Costs minus 30");
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain("Start total 100");
  });
  it("floats steps on the running total", () => {
    const { container } = render(<WaterfallBars steps={steps} />);
    const [, up, down] = [...container.querySelectorAll<HTMLElement>("[data-step]")];
    const topUp = parseFloat(up.style.top);
    const topDown = parseFloat(down.style.top);
    expect(topUp).toBeLessThan(topDown + parseFloat(down.style.height));
    expect(parseFloat(up.style.height)).toBeGreaterThan(parseFloat(down.style.height));
  });
});

describe("RadialRingGroup", () => {
  it("renders a ring and a progressbar per item with fractions", () => {
    const { container } = render(<RadialRingGroup rings={[{ id: "m", label: "Move", value: 75 }, { id: "e", label: "Exercise", value: 15, max: 30 }]} center="75%" />);
    expect(screen.getAllByRole("progressbar")).toHaveLength(2);
    expect(screen.getByRole("progressbar", { name: "Exercise" })).toHaveAttribute("aria-valuemax", "30");
    const ring = container.querySelector('[data-ring="e"]')!;
    const [f, t] = ring.getAttribute("stroke-dasharray")!.split(" ").map(Number);
    expect(f / t).toBeCloseTo(0.5, 2);
    expect(screen.getByText("75%", { selector: "div" })).toBeInTheDocument();
  });
  it("hides the legend visually but keeps it for screen readers", () => {
    render(<RadialRingGroup rings={[{ id: "a", label: "A", value: 10 }]} legend={false} />);
    expect(screen.getByRole("progressbar", { name: "A" }).parentElement).toHaveClass("sr-only");
  });
});

describe("TreemapTiles", () => {
  const items = [{ id: "a", label: "A", value: 50 }, { id: "b", label: "B", value: 30 }, { id: "c", label: "C", value: 20 }];
  it("lays out tiles proportional to value and inside the frame", () => {
    const r = layoutTreemap(items, { x: 0, y: 0, w: 100, h: 100 });
    const area = (id: string) => r[id].w * r[id].h;
    expect(area("a") + area("b") + area("c")).toBeCloseTo(10000, 0);
    expect(area("a") / area("b")).toBeCloseTo(50 / 30, 1);
    for (const id of ["a", "b", "c"]) { expect(r[id].x).toBeGreaterThanOrEqual(0); expect(r[id].x + r[id].w).toBeLessThanOrEqual(100.001); expect(r[id].y + r[id].h).toBeLessThanOrEqual(100.001); }
  });
  it("renders a labelled list item per tile and skips zero values", () => {
    render(<TreemapTiles items={[...items, { id: "z", label: "Zero", value: 0 }]} label="Spend" />);
    expect(screen.getByRole("list", { name: "Spend" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByLabelText("A: 50, 50%")).toBeInTheDocument();
  });
});

describe("FunnelSteps", () => {
  it("shows share of first step and step conversion", () => {
    const { container } = render(<FunnelSteps steps={[{ label: "Visit", value: 1000 }, { label: "Signup", value: 400 }, { label: "Paid", value: 100 }]} />);
    expect(screen.getByLabelText(/Signup: 400, 40% of the first step, 40% of the step before/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Paid: 100, 10% of the first step, 25% of the step before/)).toBeInTheDocument();
    const widths = [...container.querySelectorAll<HTMLElement>("[data-bar]")].map((b) => b.style.width);
    expect(widths).toEqual(["100%", "40%", "10%"]);
    expect(screen.getByText("25%")).toBeInTheDocument();
  });
  it("hides conversion on request and survives an empty list", () => {
    const { rerender } = render(<FunnelSteps showConversion={false} steps={[{ label: "A", value: 10 }, { label: "B", value: 5 }]} />);
    expect(screen.queryByText("50%")).toBeNull();
    rerender(<FunnelSteps steps={[]} />);
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });
});

describe("FlowRows", () => {
  const links = [{ from: "Ads", to: "Signup", value: 60 }, { from: "Ads", to: "Bounce", value: 140 }, { from: "Email", to: "Signup", value: 80 }];
  it("groups by source, sorts by size, and sizes bars to the max", () => {
    const { container } = render(<FlowRows links={links} />);
    const rows = screen.getAllByRole("listitem");
    expect(rows.map((r) => r.getAttribute("aria-label"))).toEqual(["Ads to Bounce: 140", "Ads to Signup: 60", "Email to Signup: 80"]);
    expect([...container.querySelectorAll<HTMLElement>("[data-bar]")].map((b) => Math.round(parseFloat(b.style.width)))).toEqual([100, 43, 57]);
    expect(screen.getByText("200")).toBeInTheDocument();
    expect(screen.getAllByText("Ads")).toHaveLength(1);
  });
  it("repeats the source on every row when not grouped", () => {
    render(<FlowRows links={links} groupBySource={false} />);
    expect(screen.getAllByText("Ads")).toHaveLength(2);
  });
});

describe("HeatStrip", () => {
  const days = Array.from({ length: 14 }, (_, i) => ({ date: `2026-03-${String(i + 1).padStart(2, "0")}`, value: i % 5 === 0 ? 0 : i }));
  it("shades cells by level and lays out in the requested rows", () => {
    const { container } = render(<HeatStrip days={days} rows={7} label="Commits" />);
    const list = screen.getByRole("list", { name: "Commits" });
    expect(list.style.gridTemplateRows).toContain("repeat(7");
    const cells = [...container.querySelectorAll("[data-level]")];
    expect(cells).toHaveLength(14);
    expect(cells[0].getAttribute("data-level")).toBe("0");
    expect(Math.max(...cells.map((c) => Number(c.getAttribute("data-level"))))).toBe(4);
    expect(screen.getByLabelText("2026-03-14: 13")).toBeInTheDocument();
  });
  it("shows legend labels", () => {
    render(<HeatStrip days={days} lessLabel="Few" moreLabel="Many" />);
    expect(screen.getByText(/Few/)).toBeInTheDocument();
    expect(screen.getByText(/Many/)).toBeInTheDocument();
  });
});

describe("DeltaChip", () => {
  it("colours by verdict, not direction", () => {
    const { rerender } = render(<DeltaChip value={12} />);
    expect(screen.getByRole("img")).toHaveAttribute("data-verdict", "good");
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "Up 12%");
    rerender(<DeltaChip value={12} good="down" />);
    expect(screen.getByRole("img")).toHaveAttribute("data-verdict", "bad");
    rerender(<DeltaChip value={-3} good="down" context="versus last week" />);
    expect(screen.getByRole("img")).toHaveAttribute("data-verdict", "good");
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "Down 3% versus last week");
  });
  it("scales chevrons with the size and goes neutral at zero", () => {
    const { container, rerender } = render(<DeltaChip value={2} />);
    expect(container.querySelectorAll("path")).toHaveLength(1);
    rerender(<DeltaChip value={8} />);
    expect(container.querySelectorAll("path")).toHaveLength(2);
    rerender(<DeltaChip value={-40} />);
    expect(container.querySelectorAll("path")).toHaveLength(3);
    rerender(<DeltaChip value={9} chevrons={1} />);
    expect(container.querySelectorAll("path")).toHaveLength(1);
    rerender(<DeltaChip value={0} />);
    expect(screen.getByRole("img")).toHaveAttribute("data-verdict", "neutral");
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "No change");
    expect(container.querySelectorAll("svg")).toHaveLength(0);
  });
});

describe("CompareStatPair", () => {
  it("shows both values and the percent change with context", () => {
    render(<CompareStatPair title="Revenue" current={1200} previous={1000} previousLabel="Last month" />);
    expect(screen.getByRole("heading", { name: "Revenue" })).toBeInTheDocument();
    expect(screen.getByText("1,200")).toBeInTheDocument();
    expect(screen.getByText("1,000")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "Up 20% versus last month");
  });
  it("handles a zero baseline and inverts good for costs", () => {
    const { rerender } = render(<CompareStatPair title="X" current={5} previous={0} />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "No change versus previous");
    rerender(<CompareStatPair title="Cost" current={80} previous={100} good="down" />);
    expect(screen.getByRole("img")).toHaveAttribute("data-verdict", "good");
  });
});

describe("ToggleLegend", () => {
  const items = [{ id: "a", label: "Alpha" }, { id: "b", label: "Beta", value: "12" }, { id: "c", label: "Gamma" }];
  it("toggles series and reports hidden ids", () => {
    const onHiddenIdsChange = vi.fn();
    render(<ToggleLegend items={items} onHiddenIdsChange={onHiddenIdsChange} />);
    const a = screen.getByRole("button", { name: "Alpha" });
    expect(a).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(a);
    expect(onHiddenIdsChange).toHaveBeenLastCalledWith(["a"]);
    expect(a).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(a);
    expect(onHiddenIdsChange).toHaveBeenLastCalledWith([]);
    expect(screen.getByRole("button", { name: /Beta/ })).toHaveTextContent("12");
  });
  it("keeps one series visible and supports controlled state", () => {
    const onHiddenIdsChange = vi.fn();
    const { rerender } = render(<ToggleLegend items={items} hiddenIds={["a", "b"]} onHiddenIdsChange={onHiddenIdsChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Gamma" }));
    expect(onHiddenIdsChange).not.toHaveBeenCalled();
    rerender(<ToggleLegend items={items} hiddenIds={["a", "b"]} keepOne={false} onHiddenIdsChange={onHiddenIdsChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Gamma" }));
    expect(onHiddenIdsChange).toHaveBeenCalledWith(["a", "b", "c"]);
    expect(screen.getByRole("button", { name: "Alpha" })).toHaveAttribute("aria-pressed", "false");
  });
});
