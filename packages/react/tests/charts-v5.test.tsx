import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SmallMultiplesGrid, BulletChart, WaterfallChart, SankeyLite, RadarChart, TreemapChart, CandlestickChart, CalendarHeatStrip } from "../src";

describe("SmallMultiplesGrid", () => {
  it("renders a panel per series with last value and selects", () => {
    const onSelect = vi.fn();
    render(<SmallMultiplesGrid series={[{ id: "a", title: "A", values: [1, 2, 3] }, { id: "b", title: "B", values: [4, 5] }]} onSelect={onSelect} selectedId="a" />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")[0]).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getAllByRole("listitem")[1]);
    expect(onSelect).toHaveBeenCalledWith("b");
  });
});

describe("BulletChart", () => {
  it("labels each row with value and target", () => {
    render(<BulletChart rows={[{ label: "Rev", value: 5, target: 8, ranges: [3, 6, 10] }]} />);
    expect(screen.getByRole("listitem", { name: "Rev: 5 of target 8" })).toBeInTheDocument();
    expect(screen.getByText("5 / 8")).toBeInTheDocument();
  });
});

describe("WaterfallChart", () => {
  it("describes steps and draws a bar per step", () => {
    const { container } = render(<WaterfallChart steps={[{ label: "Start", value: 10, total: true }, { label: "Up", value: 5 }, { label: "Down", value: -3 }, { label: "End", value: 0, total: true }]} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain("Down -3");
    expect(container.querySelectorAll("rect")).toHaveLength(4);
  });
});

describe("SankeyLite", () => {
  it("draws one ribbon per link and names the flows", () => {
    const { container } = render(<SankeyLite links={[{ from: "A", to: "X", value: 3 }, { from: "B", to: "X", value: 1 }]} />);
    expect(container.querySelectorAll("path")).toHaveLength(2);
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain("A to X 3");
  });
});

describe("RadarChart", () => {
  it("draws a polygon per series and a legend", () => {
    const { container } = render(<RadarChart axes={["a", "b", "c"]} series={[{ name: "S1", values: [1, 2, 3] }, { name: "S2", values: [3, 2, 1] }]} />);
    expect(screen.getByText("S1")).toBeInTheDocument();
    expect(container.querySelectorAll("polygon").length).toBe(4 + 2);
  });
});

describe("TreemapChart", () => {
  it("shows percentages, sorts by size and selects", () => {
    const onSelect = vi.fn();
    render(<TreemapChart items={[{ id: "s", label: "Small", value: 1 }, { id: "b", label: "Big", value: 3 }]} onSelect={onSelect} />);
    const cells = screen.getAllByRole("button");
    expect(cells[0]).toHaveAccessibleName("Big, 75%");
    fireEvent.click(cells[1]);
    expect(onSelect).toHaveBeenCalledWith("s");
  });
});

describe("CandlestickChart", () => {
  it("renders candles and shows a readout on hover", () => {
    const { container } = render(<CandlestickChart candles={[{ label: "D1", open: 1, high: 3, low: 0, close: 2 }, { label: "D2", open: 2, high: 3, low: 1, close: 1 }]} />);
    const groups = container.querySelectorAll("g");
    expect(groups).toHaveLength(2);
    fireEvent.mouseEnter(groups[0]);
    expect(screen.getByText(/D1\s+O 1\s+H 3\s+L 0\s+C 2/)).toBeInTheDocument();
  });
});

describe("CalendarHeatStrip", () => {
  it("labels cells with dates and fires onSelect", () => {
    const onSelect = vi.fn();
    render(<CalendarHeatStrip startDate="2026-01-04" values={[0, 2, 5]} onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: "2026-01-05: 2" }));
    expect(onSelect).toHaveBeenCalledWith("2026-01-05", 2);
    expect(screen.getAllByRole("button")).toHaveLength(3);
  });
});

describe("WaterfallChart totals", () => {
  it("uses the first total value as the starting level and carries running totals", () => {
    render(<WaterfallChart steps={[{ label: "S", value: 100, total: true }, { label: "U", value: 20 }, { label: "E", value: 0, total: true }]} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain("E 120");
  });
});
