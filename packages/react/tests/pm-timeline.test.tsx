import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { WorkloadCapacityBar } from "../src/components/workload-capacity-bar";
import { RiskRegisterRow } from "../src/components/risk-register-row";
import { ReleaseChecklistRow } from "../src/components/release-checklist-row";
import { RoadmapQuarterHeader } from "../src/components/roadmap-quarter-header";
import { StatusUpdateCard } from "../src/components/status-update-card";
import { EstimateVsActualTile } from "../src/components/estimate-vs-actual-tile";
import { EpicProgressCard } from "../src/components/epic-progress-card";
import { TimelineZoomStrip } from "../src/components/timeline-zoom-strip";
import { PhaseGateRow } from "../src/components/phase-gate-row";
import { VelocityTrendTile } from "../src/components/velocity-trend-tile";
import { BlockerAgeChip } from "../src/components/blocker-age-chip";
import { RefinementReadinessRow } from "../src/components/refinement-readiness-row";

describe("PM timeline UI", () => {
  it("WorkloadCapacityBar: pct and over-capacity tone", () => {
    render(<WorkloadCapacityBar name="Priya Rao" allocated={44} capacity={40} />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "44");
    expect(bar).toHaveAttribute("aria-label", expect.stringContaining("110%"));
    expect(screen.getByText("110%")).toHaveClass("text-destructive");
  });
  it("RiskRegisterRow: severity chip and likelihood label", () => {
    render(<RiskRegisterRow title="Provider deprecation" severity="critical" likelihood={4} owner="Bandi" mitigation="Migrate" />);
    expect(screen.getByText("critical")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Likelihood 4 of 5" })).toBeInTheDocument();
    expect(screen.getByText(/Migrate/)).toBeInTheDocument();
  });
  it("ReleaseChecklistRow: toggles done", () => {
    const onStateChange = vi.fn();
    render(<ReleaseChecklistRow title="Update changelog" state="todo" onStateChange={onStateChange} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(onStateChange).toHaveBeenCalledWith("done");
  });
  it("RoadmapQuarterHeader: collapse toggle fires", () => {
    const onToggle = vi.fn();
    render(<RoadmapQuarterHeader quarter="Q1 2027" progress={35} onToggle={onToggle} />);
    fireEvent.click(screen.getByRole("button", { name: "Toggle Q1 2027 column" }));
    expect(onToggle).toHaveBeenCalledWith(true);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "35");
  });
  it("StatusUpdateCard: health badge and summary", () => {
    render(<StatusUpdateCard health="off-track" summary="Payments is behind." />);
    expect(screen.getByText("Off track")).toBeInTheDocument();
    expect(screen.getByText("Payments is behind.")).toBeInTheDocument();
  });
  it("EstimateVsActualTile: variance sign and tone", () => {
    render(<EstimateVsActualTile estimated={40} actual={30} />);
    expect(screen.getByText("-25%")).toHaveClass("text-success");
  });
  it("EpicProgressCard: progress and breakdown", () => {
    render(<EpicProgressCard title="Guest checkout" done={18} total={24} breakdown={{ inProgress: 4, blocked: 2 }} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-label", expect.stringContaining("75%"));
    expect(screen.getByText(/2 blocked/)).toBeInTheDocument();
  });
  it("TimelineZoomStrip: keyboard moves viewport", () => {
    const onChange = vi.fn();
    render(<TimelineZoomStrip defaultValue={20} onChange={onChange} />);
    const slider = screen.getByRole("slider");
    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledWith(25);
    expect(screen.getByText(/Viewport/)).toBeInTheDocument();
  });
  it("PhaseGateRow: status chip and meta", () => {
    render(<PhaseGateRow gate="Gate 2: Build complete" status="approved" approver="Steering committee" />);
    expect(screen.getByText("Approved")).toBeInTheDocument();
    expect(screen.getByText(/Steering committee/)).toBeInTheDocument();
  });
  it("VelocityTrendTile: average and legend", () => {
    render(<VelocityTrendTile sprints={[{ sprint: "S1", committed: 30, completed: 28 }, { sprint: "S2", committed: 34, completed: 34 }]} />);
    expect(screen.getByText("avg 31 pts")).toBeInTheDocument();
    expect(screen.getByText("Completed")).toBeInTheDocument();
  });
  it("BlockerAgeChip: aging tone and unblock", () => {
    const onUnblock = vi.fn();
    render(<BlockerAgeChip reason="Waiting on API keys" days={8} onUnblock={onUnblock} />);
    expect(screen.getByText("8d")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Unblock: Waiting on API keys" }));
    expect(onUnblock).toHaveBeenCalled();
  });
  it("RefinementReadinessRow: ready badge when all checks pass", () => {
    render(<RefinementReadinessRow title="Saved cards" checks={{ story: true, estimate: true, acceptance: true, design: true }} />);
    expect(screen.getByText("Ready")).toBeInTheDocument();
  });
});
