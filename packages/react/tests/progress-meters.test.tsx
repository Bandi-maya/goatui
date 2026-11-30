import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { StepRailProgress, DialProgress, WaveMeter, MilestoneRail, TransferList } from "../src";

const STEPS = ["Details", "Shipping", "Payment", "Review", "Done"];
const MILES = [
  { label: "Ordered", date: "Nov 18" },
  { label: "Packed", date: "Nov 20" },
  { label: "Shipped", date: "Nov 22" },
  { label: "Delivered", date: "Nov 25" },
];
const LANES = [
  { file: "goat-icons-v2.zip", size: "18.2 MB", pct: 100, state: "done" as const },
  { file: "brand-film-4k.mp4", size: "812 MB", pct: 61, state: "run" as const },
  { file: "invoice-batch.pdf", size: "2.4 MB", pct: 34, state: "pause" as const },
];

describe("StepRailProgress", () => {
  it("renders a progressbar with the computed value", () => {
    render(<StepRailProgress steps={STEPS} step={2} title="Order ORD-2291" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "50");
    expect(screen.getByText("Order ORD-2291")).toBeInTheDocument();
  });
  it("marks the current step and reports state in step labels", () => {
    render(<StepRailProgress steps={STEPS} step={2} />);
    expect(screen.getByRole("button", { name: "Payment (now)" })).toHaveAttribute("aria-current", "step");
    expect(screen.getByRole("button", { name: "Shipping (done)" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Done (todo)" })).toBeInTheDocument();
  });
  it("calls onStepChange with the clicked index", () => {
    const onStepChange = vi.fn();
    render(<StepRailProgress steps={STEPS} step={2} onStepChange={onStepChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Done (todo)" }));
    expect(onStepChange).toHaveBeenCalledWith(4);
  });
  it("merges className and forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<StepRailProgress ref={ref} steps={STEPS} step={1} className="x1" data-testid="s" />);
    expect(screen.getByTestId("s")).toHaveClass("x1");
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe("DialProgress", () => {
  it("shows the value clamped and the caption", () => {
    render(<DialProgress value={140} caption="of 100 uploads" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByText("of 100 uploads")).toBeInTheDocument();
  });
  it("renders presets and reports clicks", () => {
    const onValueChange = vi.fn();
    render(<DialProgress value={50} presets={[25, 50, 75, 100]} onValueChange={onValueChange} />);
    const active = screen.getByRole("button", { name: "50" });
    expect(active).toHaveClass("bg-primary");
    fireEvent.click(screen.getByRole("button", { name: "75" }));
    expect(onValueChange).toHaveBeenCalledWith(75);
  });
  it("hides presets when omitted", () => {
    render(<DialProgress value={20} />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("WaveMeter", () => {
  it("exposes value as a progressbar and shows the percent", () => {
    render(<WaveMeter value={64} caption="Rainwater cistern" unit="tank level" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "64");
    expect(screen.getByText("Rainwater cistern")).toBeInTheDocument();
    expect(screen.getByText("tank level")).toBeInTheDocument();
  });
  it("clamps out of range values", () => {
    render(<WaveMeter value={-5} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });
});

describe("MilestoneRail", () => {
  it("shows reached state and advances", () => {
    const onAdvance = vi.fn();
    render(<MilestoneRail milestones={MILES} reached={2} title="Package 8842-11" onAdvance={onAdvance} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "67");
    expect(screen.getByText("Delivered")).toHaveClass("text-muted-foreground");
    fireEvent.click(screen.getByRole("button", { name: "Advance" }));
    expect(onAdvance).toHaveBeenCalledWith(3);
  });
  it("disables the button with the done label at the end", () => {
    render(<MilestoneRail milestones={MILES} reached={3} doneLabel="Delivered" />);
    expect(screen.getByRole("button", { name: "Delivered" })).toBeDisabled();
  });
});

describe("TransferList", () => {
  it("renders lanes with per-lane progressbars and states", () => {
    render(<TransferList items={LANES} />);
    expect(screen.getByText("3 files")).toBeInTheDocument();
    const bars = screen.getAllByRole("progressbar");
    expect(bars).toHaveLength(3);
    expect(bars[1]).toHaveAttribute("aria-valuenow", "61");
    expect(screen.getByText("goat-icons-v2.zip")).toBeInTheDocument();
  });
  it("done lanes show size only; running lanes show pct", () => {
    render(<TransferList items={LANES} />);
    expect(screen.getByText("18.2 MB")).toBeInTheDocument();
    expect(screen.getByText("61% · 812 MB")).toBeInTheDocument();
  });
  it("reports pause/resume and disables done lanes", () => {
    const onStateChange = vi.fn();
    render(<TransferList items={LANES} onStateChange={onStateChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Pause brand-film-4k.mp4" }));
    expect(onStateChange).toHaveBeenCalledWith("brand-film-4k.mp4", "pause");
    fireEvent.click(screen.getByRole("button", { name: "Resume invoice-batch.pdf" }));
    expect(onStateChange).toHaveBeenCalledWith("invoice-batch.pdf", "run");
    expect(screen.getByRole("button", { name: "Download goat-icons-v2.zip" })).toBeDisabled();
  });
});
