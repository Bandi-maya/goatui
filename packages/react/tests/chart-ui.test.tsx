import "./pointer-polyfill";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import * as React from "react";
import { formatAxisValue, makeAxisFormatter, niceTicks, formatChange, clampRange, SERIES_COLORS } from "../src/lib/chart-utils";
import { ChartTooltipCard } from "../src/components/chart-tooltip-card";
import { ChartLegendToggle } from "../src/components/chart-legend-toggle";
import { ChartCrosshair } from "../src/components/chart-crosshair";
import { BrushRangeSelector } from "../src/components/brush-range-selector";
import { ZoomResetChip } from "../src/components/zoom-reset-chip";
import { ChartAnnotationFlag } from "../src/components/chart-annotation-flag";
import { ThresholdLineLabel } from "../src/components/threshold-line-label";
import { ComparisonPeriodToggle } from "../src/components/comparison-period-toggle";
import { SeriesColorPicker } from "../src/components/series-color-picker";
import { ChartEmptyState } from "../src/components/chart-empty-state";
import { ChartExportMenu } from "../src/components/chart-export-menu";

describe("chart utils", () => {
  it("formatAxisValue styles and bad input", () => {
    expect(formatAxisValue(1234, { locale: "en-US" })).toBe("1,234");
    expect(formatAxisValue(1500000, { style: "compact", locale: "en-US" })).toBe("1.5M");
    expect(formatAxisValue(0.256, { style: "percent", locale: "en-US" })).toBe("26%");
    expect(formatAxisValue(25, { style: "percent", percentIsWhole: true, locale: "en-US" })).toBe("25%");
    expect(formatAxisValue(1200, { style: "currency", locale: "en-US" })).toBe("$1,200");
    expect(formatAxisValue(25000, { style: "currency", locale: "en-US" })).toBe("$25K");
    expect(formatAxisValue(45, { style: "duration" })).toBe("45s");
    expect(formatAxisValue(125, { style: "duration" })).toBe("2m 5s");
    expect(formatAxisValue(3900, { style: "duration" })).toBe("1h 5m");
    expect(formatAxisValue(-90, { style: "duration" })).toBe("-1m 30s");
    expect(formatAxisValue(512, { style: "bytes" })).toBe("512 B");
    expect(formatAxisValue(1536, { style: "bytes" })).toBe("1.5 KB");
    expect(formatAxisValue(5 * 1024 ** 3, { style: "bytes" })).toBe("5.0 GB");
    for (const bad of [NaN, Infinity, null, undefined]) expect(formatAxisValue(bad as number)).toBe("\u2013");
    expect(formatAxisValue(NaN, { fallback: "n/a" })).toBe("n/a");
    expect(makeAxisFormatter({ style: "compact", locale: "en-US" })(2000)).toBe("2K");
  });
  it("niceTicks", () => {
    expect(niceTicks(0, 100, 5)).toEqual([0, 25, 50, 75, 100]);
    expect(niceTicks(3, 97, 5)).toEqual([0, 25, 50, 75, 100]);
    expect(niceTicks(0, 1, 3)).toEqual([0, 0.5, 1]);
    expect(niceTicks(10, 0, 3)).toEqual([0, 5, 10]);
    expect(niceTicks(5, 5)).toEqual([5]);
    expect(niceTicks(NaN, 1)).toEqual([]);
    expect(niceTicks(0, 1, 1)).toEqual([]);
  });
  it("formatChange and clampRange", () => {
    expect(formatChange(112.5, 100)).toBe("+12.5%");
    expect(formatChange(80, 100)).toBe("-20.0%");
    expect(formatChange(100, 100)).toBe("0.0%");
    expect(formatChange(5, 0)).toBe("n/a");
    expect(formatChange(NaN, 1)).toBe("n/a");
    expect(clampRange([8, 2], 0, 10)).toEqual([2, 8]);
    expect(clampRange([-5, 20], 0, 10)).toEqual([0, 10]);
    expect(clampRange([9, 9], 0, 10, 2)).toEqual([8, 10]);
    expect(clampRange([1, 1], 0, 10, 99)).toEqual([0, 10]);
  });
  it("palette has no purple and unique values", () => {
    expect(new Set(SERIES_COLORS.map((c) => c.value)).size).toBe(SERIES_COLORS.length);
    expect(SERIES_COLORS.map((c) => c.name.toLowerCase())).not.toContain("purple");
  });
});

describe("ChartTooltipCard", () => {
  it("shows rows, active, muted and total", () => {
    render(<ChartTooltipCard title="Mar 4" activeId="b" rows={[{ id: "a", label: "Sales", value: "10", color: "#16a34a" }, { id: "b", label: "Costs", value: "4", muted: true }]} total={{ label: "Net", value: "6" }} />);
    expect(screen.getByRole("group", { name: "Values for Mar 4" })).toBeInTheDocument();
    expect(screen.getByText("Costs").className).toContain("font-semibold");
    expect(screen.getByText("Sales").className).not.toContain("font-semibold");
    expect(screen.getByText("Net")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")[1].className).toContain("opacity-50");
  });
  it("generic name without a string title", () => {
    render(<ChartTooltipCard rows={[]} title={<b>x</b>} />);
    expect(screen.getByRole("group", { name: "Chart values" })).toBeInTheDocument();
  });
});

describe("ChartLegendToggle", () => {
  const series = [{ id: "a", label: "Sales", color: "#16a34a" }, { id: "b", label: "Costs", color: "#e11d48" }];
  it("toggles and reflects state", () => {
    const t = vi.fn(), all = vi.fn();
    render(<ChartLegendToggle series={series} hiddenIds={["b"]} onToggle={t} onShowAll={all} />);
    expect(screen.getByRole("button", { name: "Sales" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Costs" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("Costs").className).toContain("line-through");
    fireEvent.click(screen.getByRole("button", { name: "Costs" })); expect(t).toHaveBeenCalledWith("b");
    fireEvent.click(screen.getByRole("button", { name: "Show all" })); expect(all).toHaveBeenCalled();
  });
  it("no Show all when nothing hidden", () => {
    render(<ChartLegendToggle series={series} hiddenIds={[]} onToggle={() => {}} onShowAll={() => {}} />);
    expect(screen.queryByRole("button", { name: "Show all" })).toBeNull();
  });
});

describe("ChartCrosshair", () => {
  it("draws lines and labels, only when asked", () => {
    const { container, rerender } = render(<ChartCrosshair x={40} y={20} xLabel="Mar 4" yLabel="1.2k" />);
    expect((container.querySelector("[data-crosshair=x]") as HTMLElement).style.left).toBe("40px");
    expect((container.querySelector("[data-crosshair=y]") as HTMLElement).style.top).toBe("20px");
    expect(screen.getByText("Mar 4")).toBeInTheDocument();
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    rerender(<ChartCrosshair x={5} />);
    expect(container.querySelector("[data-crosshair=y]")).toBeNull();
    rerender(<ChartCrosshair x={5} active={false} />);
    expect(container.firstChild).toBeNull();
  });
});

describe("BrushRangeSelector", () => {
  function Host(p: Partial<React.ComponentProps<typeof BrushRangeSelector>>) {
    return <BrushRangeSelector min={0} max={100} defaultValue={[20, 60]} {...p} />;
  }
  const s = (n: string) => screen.getByRole("slider", { name: `Range ${n}` });
  it("exposes slider values and limits", () => {
    render(<Host formatValue={(v) => `${v}d`} />);
    expect(s("start")).toHaveAttribute("aria-valuenow", "20"); expect(s("start")).toHaveAttribute("aria-valuemax", "59");
    expect(s("end")).toHaveAttribute("aria-valuenow", "60"); expect(s("end")).toHaveAttribute("aria-valuemin", "21");
    expect(s("end")).toHaveAttribute("aria-valuetext", "60d");
  });
  it("keys move, shift jumps, home and end go to limits, minSpan holds", () => {
    const on = vi.fn();
    render(<Host onValueChange={on} minSpan={10} />);
    fireEvent.keyDown(s("start"), { key: "ArrowRight" }); expect(s("start")).toHaveAttribute("aria-valuenow", "21");
    fireEvent.keyDown(s("start"), { key: "ArrowRight", shiftKey: true }); expect(s("start")).toHaveAttribute("aria-valuenow", "31");
    fireEvent.keyDown(s("start"), { key: "End" }); expect(s("start")).toHaveAttribute("aria-valuenow", "50");
    fireEvent.keyDown(s("start"), { key: "ArrowRight" }); expect(s("start")).toHaveAttribute("aria-valuenow", "50");
    fireEvent.keyDown(s("start"), { key: "Home" }); expect(s("start")).toHaveAttribute("aria-valuenow", "0");
    fireEvent.keyDown(s("end"), { key: "End" }); expect(s("end")).toHaveAttribute("aria-valuenow", "100");
    fireEvent.keyDown(s("end"), { key: "Home" }); expect(s("end")).toHaveAttribute("aria-valuenow", "10");
    fireEvent.keyDown(s("end"), { key: "ArrowLeft" }); expect(s("end")).toHaveAttribute("aria-valuenow", "10");
    fireEvent.keyDown(s("end"), { key: "q" });
    expect(on).toHaveBeenLastCalledWith([0, 10]);
  });
  it("pointer drags edges and the window", () => {
    const { container } = render(<Host />);
    const track = container.querySelector("[data-brush-window]")!.parentElement as HTMLElement;
    track.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 56, right: 200, bottom: 56, x: 0, y: 0, toJSON() {} });
    fireEvent.pointerDown(s("end"), { pointerId: 1, button: 0, clientX: 120 });
    fireEvent.pointerMove(s("end"), { pointerId: 1, clientX: 160 });
    expect(s("end")).toHaveAttribute("aria-valuenow", "80");
    fireEvent.pointerMove(s("end"), { pointerId: 1, clientX: 900 });
    expect(s("end")).toHaveAttribute("aria-valuenow", "100");
    fireEvent.pointerUp(s("end"), { pointerId: 1 });
    fireEvent.pointerMove(s("end"), { pointerId: 1, clientX: 0 });
    expect(s("end")).toHaveAttribute("aria-valuenow", "100");
    const w = container.querySelector("[data-brush-window]") as HTMLElement;
    fireEvent.pointerDown(w, { pointerId: 2, button: 0, clientX: 80 });
    fireEvent.pointerMove(w, { pointerId: 2, clientX: 0 });
    expect(s("start")).toHaveAttribute("aria-valuenow", "0");
    expect(s("end")).toHaveAttribute("aria-valuenow", "80");
    fireEvent.pointerUp(w, { pointerId: 2 });
    fireEvent.pointerDown(s("start"), { pointerId: 3, button: 0, clientX: 0 });
    fireEvent.pointerMove(s("start"), { pointerId: 3, clientX: 500 });
    expect(s("start")).toHaveAttribute("aria-valuenow", "79");
  });
  it("controlled value and out-of-range values are clamped for display", () => {
    render(<Host value={[-10, 500]} />);
    expect(s("start")).toHaveAttribute("aria-valuenow", "0"); expect(s("end")).toHaveAttribute("aria-valuenow", "100");
    fireEvent.keyDown(s("start"), { key: "ArrowRight" });
    expect(s("start")).toHaveAttribute("aria-valuenow", "0");
  });
});

describe("ZoomResetChip", () => {
  it("renders only while zoomed and resets", () => {
    const reset = vi.fn();
    const { rerender } = render(<ZoomResetChip zoomed rangeLabel="Mar 3 to Mar 9" onReset={reset} />);
    expect(screen.getByRole("status")).toHaveTextContent("Zoomed: Mar 3 to Mar 9");
    fireEvent.click(screen.getByRole("button", { name: "Reset zoom" })); expect(reset).toHaveBeenCalled();
    rerender(<ZoomResetChip zoomed={false} onReset={reset} />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("Zoom reset");
    rerender(<ZoomResetChip zoomed onReset={reset} />);
    expect(screen.getByRole("status")).toHaveTextContent("Zoomed in");
  });
});

describe("ChartAnnotationFlag", () => {
  it("static flag with spoken detail", () => {
    render(<ChartAnnotationFlag label="Launch" detail="v2 released" />);
    expect(screen.getByText("v2 released")).toHaveClass("sr-only");
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("button flag", () => {
    const on = vi.fn();
    render(<ChartAnnotationFlag label="Outage" detail="2 hours" tone="danger" selected onSelect={on} poleHeight={40} />);
    const b = screen.getByRole("button", { name: "Outage: 2 hours" });
    expect(b).toHaveAttribute("aria-pressed", "true"); fireEvent.click(b); expect(on).toHaveBeenCalled();
  });
});

describe("ThresholdLineLabel", () => {
  it("positions, labels and speaks status", () => {
    const { container, rerender } = render(<ThresholdLineLabel label="Target" value="95%" y={40} status="breached" />);
    expect((container.firstChild as HTMLElement).style.top).toBe("40px");
    expect(screen.getByText("Target").parentElement).toHaveTextContent("Target95%, breached!");
    expect(container.querySelector("[data-line]")!.className).toContain("border-dashed");
    rerender(<ThresholdLineLabel label="SLA" kind="limit" y="25%" align="left" status="met" />);
    expect((container.firstChild as HTMLElement).style.top).toBe("25%");
    expect(container.querySelector("[data-line]")!.className).toContain("border-dotted");
    expect(container.textContent).toContain(", met");
  });
});

describe("ComparisonPeriodToggle", () => {
  it("shows options only when on and reports choices", () => {
    const en = vi.fn(), val = vi.fn();
    render(<ComparisonPeriodToggle onEnabledChange={en} onValueChange={val} />);
    const sw = screen.getByRole("switch", { name: "Compare" });
    expect(sw).toHaveAttribute("aria-checked", "false");
    expect(screen.queryByRole("radiogroup")).toBeNull();
    fireEvent.click(sw); expect(en).toHaveBeenCalledWith(true);
    expect(screen.getByRole("radio", { name: "Previous period" })).toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: "Previous year" })); expect(val).toHaveBeenCalledWith("previous-year");
    expect(screen.getByRole("radio", { name: "Previous year" })).toBeChecked();
    fireEvent.click(sw); expect(screen.queryByRole("radiogroup")).toBeNull();
  });
  it("controlled", () => {
    render(<ComparisonPeriodToggle enabled value="previous-year" options={[{ id: "previous-period", label: "A" }, { id: "previous-year", label: "B" }]} />);
    expect(screen.getByRole("radio", { name: "B" })).toBeChecked();
    fireEvent.click(screen.getByRole("switch")); expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });
});

describe("SeriesColorPicker", () => {
  it("named radios, selection and in-use marks", () => {
    const on = vi.fn();
    render(<SeriesColorPicker defaultValue="#16a34a" usedColors={["#ea580c", "#16a34a"]} onValueChange={on} />);
    expect(screen.getByRole("radiogroup", { name: "Series color" })).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(SERIES_COLORS.length);
    expect(screen.getByRole("radio", { name: "Green" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Orange, in use" })).not.toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: "Teal" })); expect(on).toHaveBeenCalledWith("#0d9488");
    expect(screen.getByRole("radio", { name: "Teal" })).toBeChecked();
  });
  it("custom colors and controlled", () => {
    render(<SeriesColorPicker colors={[{ value: "#111111", name: "Jet" }, { value: "#222222", name: "Leather" }]} value="#222222" />);
    expect(screen.getByRole("radio", { name: "Leather" })).toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: "Jet" }));
    expect(screen.getByRole("radio", { name: "Leather" })).toBeChecked();
  });
});

describe("ChartEmptyState", () => {
  it("empty, loading, error roles and copy", () => {
    const { rerender } = render(<ChartEmptyState action={<button>Change filters</button>} />);
    expect(screen.getByRole("status")).toHaveTextContent("No data for this range");
    expect(screen.getByRole("button", { name: "Change filters" })).toBeInTheDocument();
    rerender(<ChartEmptyState state="loading" />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("status")).toHaveTextContent("Loading chart");
    rerender(<ChartEmptyState state="error" title="Boom" description="Try later" height={300} />);
    const a = screen.getByRole("alert"); expect(a).toHaveTextContent("BoomTry later"); expect(a.style.minHeight).toBe("300px");
  });
});

describe("ChartExportMenu", () => {
  it("opens, picks by click, closes and returns focus", () => {
    const on = vi.fn();
    render(<ChartExportMenu onExport={on} />);
    const b = screen.getByRole("button", { name: "Export" });
    expect(b).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(b);
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "Image (PNG)" })).toHaveFocus();
    fireEvent.click(screen.getByRole("menuitem", { name: "Data (CSV)" }));
    expect(on).toHaveBeenCalledWith("csv");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(b).toHaveFocus();
  });
  it("keyboard: arrows wrap and skip disabled, Home, End, Escape", () => {
    render(<ChartExportMenu onExport={() => {}} formats={[{ id: "a", label: "A" }, { id: "b", label: "B", disabled: true }, { id: "c", label: "C" }]} />);
    const b = screen.getByRole("button", { name: "Export" });
    fireEvent.keyDown(b, { key: "ArrowDown" });
    const menu = screen.getByRole("menu");
    expect(screen.getByRole("menuitem", { name: "A" })).toHaveFocus();
    fireEvent.keyDown(menu, { key: "ArrowDown" }); expect(screen.getByRole("menuitem", { name: "C" })).toHaveFocus();
    fireEvent.keyDown(menu, { key: "ArrowDown" }); expect(screen.getByRole("menuitem", { name: "A" })).toHaveFocus();
    fireEvent.keyDown(menu, { key: "ArrowUp" }); expect(screen.getByRole("menuitem", { name: "C" })).toHaveFocus();
    fireEvent.keyDown(menu, { key: "Home" }); expect(screen.getByRole("menuitem", { name: "A" })).toHaveFocus();
    fireEvent.keyDown(menu, { key: "End" }); expect(screen.getByRole("menuitem", { name: "C" })).toHaveFocus();
    fireEvent.keyDown(menu, { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull(); expect(b).toHaveFocus();
  });
  it("outside press closes", () => {
    render(<div><ChartExportMenu onExport={() => {}} /><p>outside</p></div>);
    fireEvent.click(screen.getByRole("button", { name: "Export" }));
    fireEvent.pointerDown(screen.getByText("outside"));
    expect(screen.queryByRole("menu")).toBeNull();
  });
});
