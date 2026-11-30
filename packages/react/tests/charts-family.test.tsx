import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BarChart, LineChart, Sparkline, DonutChart, Gauge, Heatmap } from "../src";

describe("BarChart", () => {
  const data = [
    { label: "Mon", value: 10 },
    { label: "Tue", value: 20, tone: "success" as const },
  ];
  it("scales bars to the largest value and uses token tones", () => {
    const { container } = render(<BarChart aria-label="Visits" data={data} />);
    const bars = container.querySelectorAll("[data-bar]");
    expect(bars).toHaveLength(2);
    expect((bars[1] as HTMLElement).style.height).toBe("100%");
    expect((bars[0] as HTMLElement).style.height).toBe("50%");
    expect(bars[0]).toHaveClass("bg-primary");
    expect(bars[1]).toHaveClass("bg-success");
    expect(screen.getByRole("img", { name: "Visits" })).toBeInTheDocument();
  });
  it("supports horizontal layout, values and className last", () => {
    render(<BarChart aria-label="h" data={data} orientation="horizontal" showValues className="custom" />);
    expect(screen.getByText("20")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveClass("custom");
  });
  it("forwards refs and handles empty data", () => {
    const ref = createRef<HTMLDivElement>();
    render(<BarChart aria-label="e" data={[]} ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe("LineChart", () => {
  it("draws a line, optional area and points", () => {
    const { container, rerender } = render(<LineChart aria-label="Trend" data={[1, 3, 2]} />);
    expect(container.querySelector("[data-line]")?.getAttribute("d")).toMatch(/^M/);
    expect(container.querySelector("[data-area]")).toBeNull();
    rerender(<LineChart aria-label="Trend" data={[1, 3, 2]} area showPoints labels={["a", "b", "c"]} tone="warning" />);
    expect(container.querySelector("[data-area]")).toBeInTheDocument();
    expect(container.querySelectorAll("[data-point]")).toHaveLength(3);
    expect(container.querySelector("[data-line]")).toHaveClass("stroke-warning");
  });
  it("survives a single point and flat data", () => {
    const { container } = render(<LineChart aria-label="x" data={[5]} />);
    expect(container.querySelector("[data-line]")?.getAttribute("d")).not.toContain("NaN");
    const flat = render(<Sparkline aria-label="f" data={[2, 2, 2]} />);
    expect(flat.container.innerHTML).not.toContain("NaN");
  });
});

describe("DonutChart", () => {
  it("renders one arc per slice, a legend and the total", () => {
    const { container } = render(<DonutChart aria-label="Split" data={[{ label: "A", value: 30 }, { label: "B", value: 70 }]} />);
    expect(container.querySelectorAll("[data-slice]")).toHaveLength(2);
    expect(screen.getByText("100")).toBeInTheDocument();
    expect(screen.getByText("B")).toBeInTheDocument();
  });
  it("hides the legend and accepts custom centre", () => {
    render(<DonutChart aria-label="s" data={[{ label: "A", value: 0 }]} showLegend={false} center="Empty" />);
    expect(screen.getByText("Empty")).toBeInTheDocument();
    expect(screen.queryByRole("list")).toBeNull();
  });
});

describe("Gauge", () => {
  it("exposes meter semantics and clamps the arc", () => {
    const { container } = render(<Gauge aria-label="CPU" value={150} />);
    const m = screen.getByRole("meter", { name: "CPU" });
    expect(m).toHaveAttribute("aria-valuenow", "150");
    const dash = container.querySelector("[data-arc]")!.getAttribute("stroke-dasharray")!.split(" ");
    expect(parseFloat(dash[0])).toBeCloseTo(parseFloat(dash[1]), 3);
  });
});

describe("Heatmap", () => {
  it("buckets values into levels", () => {
    const { container } = render(<Heatmap aria-label="Activity" data={[[0, 1, 4], [2, 3, 4]]} rowLabels={["A", "B"]} colLabels={["x", "y", "z"]} />);
    const levels = [...container.querySelectorAll("[data-level]")].map((n) => n.getAttribute("data-level"));
    expect(levels).toEqual(["0", "1", "4", "2", "3", "4"]);
    expect(screen.getByText("B")).toBeInTheDocument();
  });
});
