import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RadialProgress, NeedleGauge, ProgressList } from "../src";

describe("RadialProgress", () => {
  it("exposes progressbar semantics, clamps and forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<RadialProgress ref={ref} value={140} label="Storage" className="zz" />);
    const el = screen.getByRole("progressbar", { name: "Storage" });
    expect(el).toHaveAttribute("aria-valuenow", "100");
    expect(el).toHaveClass("zz");
    expect(ref.current).toBe(el);
  });
});

describe("NeedleGauge", () => {
  it("is a meter with the clamped value", () => {
    render(<NeedleGauge value={-5} label="Score" />);
    expect(screen.getByRole("meter", { name: "Score" })).toHaveAttribute("aria-valuenow", "0");
  });
});

describe("ProgressList", () => {
  it("renders one progressbar per item", () => {
    render(<ProgressList items={[{ label: "A", value: 92 }, { label: "B", value: 31, tone: "warning" }]} />);
    expect(screen.getAllByRole("progressbar")).toHaveLength(2);
    expect(screen.getByRole("progressbar", { name: "B" })).toHaveAttribute("aria-valuenow", "31");
    expect(screen.getByText("92%")).toBeInTheDocument();
  });
});
