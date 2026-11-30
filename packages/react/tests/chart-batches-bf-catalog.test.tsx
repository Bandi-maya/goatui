import { describe, expect, it, afterEach } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { LineCrosshairChart } from "../src/components/line-crosshair-chart";
import { TrackerUptime } from "../src/components/tracker-uptime";
import { ComboBarsLine } from "../src/components/combo-bars-line";
import { SunburstChart } from "../src/components/sunburst-chart";
import { DivergingBars } from "../src/components/diverging-bars";
import { BubbleChart } from "../src/components/bubble-chart";
import { LollipopChart } from "../src/components/lollipop-chart";
import { ComparePeriodChart } from "../src/components/compare-period-chart";
import { SparkMatrixGrid } from "../src/components/spark-matrix-grid";
import { SlopeChart } from "../src/components/slope-chart";
import { DotPlotChart } from "../src/components/dot-plot-chart";
import { RangeAreaChart } from "../src/components/range-area-chart";
import { TreemapChartCatalog as TreemapChart} from "../src/components/treemap-chart-catalog";
import { BoxPlotChart } from "../src/components/box-plot-chart";
import { RoseChart } from "../src/components/rose-chart";
import { BumpChart } from "../src/components/bump-chart";

afterEach(cleanup);

describe("LineCrosshairChart", () => {
  it("renders series lines and legend toggles", () => {
    render(<LineCrosshairChart aria-label="Revenue" />);
    const svg = screen.getByRole("img");
    expect(svg.querySelectorAll("path")).toHaveLength(2);
    const toggle = screen.getByRole("button", { name: /This year/ });
    fireEvent.click(toggle);
    expect(svg.querySelectorAll("path")).toHaveLength(1);
  });

  it("forwards the ref", () => {
    const ref = { current: null as HTMLDivElement | null };
    render(<LineCrosshairChart ref={ref} aria-label="Revenue" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe("TrackerUptime", () => {
  it("renders one cell per day with status classes", () => {
    render(<TrackerUptime aria-label="Uptime" days={["up", "down", "degraded"]} />);
    expect(screen.getByRole("img", { name: "1 of 3 days fully up" })).toBeInTheDocument();
    expect(screen.getByText("33.3%")).toBeInTheDocument();
  });
});

describe("ComboBarsLine", () => {
  it("renders bars and line points", () => {
    render(<ComboBarsLine aria-label="Revenue vs margin" data={[{ label: "Jan", bar: 10, line: 5 }]} />);
    const svg = screen.getByRole("img");
    expect(svg.querySelectorAll("rect")).toHaveLength(1);
    expect(svg.querySelectorAll("circle")).toHaveLength(1);
  });
});

describe("SunburstChart", () => {
  it("focuses a segment on click and clears on second click", () => {
    render(<SunburstChart aria-label="Mix" data={[{ name: "A", value: 60, children: [{ name: "A1", value: 20 }] }, { name: "B", value: 40 }]} />);
    const paths = screen.getByRole("img").querySelectorAll("path");
    expect(paths).toHaveLength(3);
    fireEvent.click(paths[0]);
    expect(screen.getByText("60%")).toBeInTheDocument();
    fireEvent.click(paths[0]);
    expect(screen.getByText("100%")).toBeInTheDocument();
  });
});

describe("DivergingBars", () => {
  it("tones positive and negative bars", () => {
    const { container } = render(<DivergingBars aria-label="Flow" data={[{ label: "A", value: 5 }, { label: "B", value: -5 }]} />);
    expect(container.querySelectorAll(".bg-success")).toHaveLength(1);
    expect(container.querySelectorAll(".bg-destructive")).toHaveLength(1);
  });
});

describe("BubbleChart", () => {
  it("selects a bubble", () => {
    render(<BubbleChart aria-label="Reach" data={[{ name: "Solo", x: 50, y: 50, r: 20 }]} />);
    const b = screen.getByRole("button", { name: "Solo" });
    fireEvent.click(b);
    expect(b).toHaveAttribute("aria-pressed", "true");
    expect(b.className).toContain("scale-110");
  });
});

describe("LollipopChart", () => {
  it("pins a column", () => {
    render(<LollipopChart aria-label="Orders" data={[{ label: "Mon", value: 10 }]} />);
    const b = screen.getByRole("button", { name: "Mon: 10" });
    fireEvent.click(b);
    expect(screen.getByText("Mon: 10")).toBeInTheDocument();
  });
});

describe("ComparePeriodChart", () => {
  it("switches ranges", () => {
    render(<ComparePeriodChart aria-label="Sessions" />);
    expect(screen.getByRole("button", { name: "7d" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "30d" }));
    expect(screen.getByRole("button", { name: "30d" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/Current/)).toBeInTheDocument();
  });
});

describe("SparkMatrixGrid", () => {
  it("renders tiles with deltas and pins one", () => {
    render(<SparkMatrixGrid aria-label="Health" items={[{ name: "MRR", value: "10", delta: 2, spark: [1, 2, 3] }]} />);
    expect(screen.getByText("+2%")).toHaveClass("text-success");
    fireEvent.click(screen.getByRole("button", { name: /MRR/ }));
    expect(screen.getByText("MRR pinned. Tap again to clear.")).toBeInTheDocument();
  });
});

describe("SlopeChart", () => {
  it("tones risers and fallers and reads back a selection", () => {
    render(<SlopeChart aria-label="Shift" data={[{ name: "Up", a: 1, b: 2 }, { name: "Down", a: 2, b: 1 }]} />);
    const groups = screen.getByRole("img").querySelectorAll("g");
    fireEvent.click(groups[0]);
    expect(screen.getByText("Up: 1 to 2 (+1 pts)")).toBeInTheDocument();
  });
});

describe("DotPlotChart", () => {
  it("reads a dot value", () => {
    render(<DotPlotChart aria-label="Mix" rows={[{ label: "R", values: [10] }]} cols={["C1"]} />);
    fireEvent.click(screen.getByRole("gridcell", { name: "R C1: 10%" }));
    expect(screen.getByText("R in C1: 10%")).toBeInTheDocument();
  });
});

describe("RangeAreaChart", () => {
  it("reads a month range", () => {
    render(<RangeAreaChart aria-label="Band" labels={["Jan"]} low={[2]} high={[8]} />);
    fireEvent.click(screen.getByRole("button", { name: "Jan: low 2, high 8" }));
    expect(screen.getByText("Jan: 2 to 8, spread 6.")).toBeInTheDocument();
  });
});

describe("TreemapChart", () => {
  it("sizes tiles by value and reads a share", () => {
    render(<TreemapChart aria-label="Storage" data={[{ name: "A", value: 3 }, { name: "B", value: 1 }]} />);
    fireEvent.click(screen.getByRole("button", { name: /A: 3 GB/ }));
    expect(screen.getByText("A: 3 GB - 75% of total.")).toBeInTheDocument();
  });
});

describe("BoxPlotChart", () => {
  it("reads a cohort spread", () => {
    render(<BoxPlotChart aria-label="Spread" data={[{ label: "A", min: 1, q1: 2, med: 3, q3: 4, max: 5 }]} />);
    fireEvent.click(screen.getByRole("button", { name: "A: min 1, median 3, max 5" }));
    expect(screen.getByText("A: 1-5, median 3, middle half 2-4.")).toBeInTheDocument();
  });
});

describe("RoseChart", () => {
  it("focuses a petal by click and keyboard", () => {
    render(<RoseChart aria-label="Regions" data={[{ name: "N", value: 4 }, { name: "E", value: 8 }]} />);
    const petal = screen.getByRole("button", { name: "E: 8" });
    fireEvent.click(petal);
    expect(screen.getByText("E: 8 - 100% of the best.")).toBeInTheDocument();
    fireEvent.keyDown(petal, { key: "Enter" });
    expect(screen.getByText("Tap a petal.")).toBeInTheDocument();
  });
});

describe("BumpChart", () => {
  it("traces a team", () => {
    render(<BumpChart aria-label="Ranks" teams={[{ name: "MI", ranks: [2, 1] }]} />);
    fireEvent.click(screen.getByRole("button", { name: /MI/ }));
    expect(screen.getByText("MI: R1 rank 2, now rank 1.")).toBeInTheDocument();
  });

  it("forwards the ref", () => {
    const ref = { current: null as HTMLDivElement | null };
    render(<BumpChart ref={ref} aria-label="Ranks" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
