import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ReleaseTrackStatusRow, RolloutPercentStepperTile, CrashFreeUsersTile, ListingChecklistRow, ScreenshotSlotTile, VersionNotesRow, PolicyFlagRow, RolloutHaltToggleRow, CountryAvailabilityChips, UpdatePriorityChips, PrelaunchReportChip, ReviewReplyQueueRow } from "../src";

describe("ReleaseTrackStatusRow", () => {
  it("names the track and status", () => {
    const f = vi.fn();
    render(<ReleaseTrackStatusRow track="production" status="rolling-out" version="2.4.0 (118)" onOpen={f} />);
    expect(screen.getByText("Production")).toBeInTheDocument();
    expect(screen.getByText("Rolling out")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open Production release" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("RolloutPercentStepperTile", () => {
  it("steps by 10 and clamps", () => {
    const f = vi.fn();
    const { rerender } = render(<RolloutPercentStepperTile percent={20} onPercentChange={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Raise rollout" }));
    expect(f).toHaveBeenCalledWith(30);
    fireEvent.click(screen.getByRole("button", { name: "Lower rollout" }));
    expect(f).toHaveBeenCalledWith(10);
    rerender(<RolloutPercentStepperTile percent={100} onPercentChange={f} />);
    expect(screen.getByRole("button", { name: "Raise rollout" })).toBeDisabled();
    rerender(<RolloutPercentStepperTile percent={1} onPercentChange={f} />);
    expect(screen.getByRole("button", { name: "Lower rollout" })).toBeDisabled();
  });
  it("disables both when disabled", () => {
    render(<RolloutPercentStepperTile percent={50} onPercentChange={() => {}} disabled />);
    expect(screen.getByRole("button", { name: "Raise rollout" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Lower rollout" })).toBeDisabled();
  });
});
describe("CrashFreeUsersTile", () => {
  it("says above or below in words", () => {
    const { rerender } = render(<CrashFreeUsersTile percent={99.4} delta={0.2} />);
    expect(screen.getByText(/Above target 99%/)).toBeInTheDocument();
    rerender(<CrashFreeUsersTile percent={97.8} delta={-1.1} />);
    expect(screen.getByText(/Below target 99%/)).toBeInTheDocument();
  });
});
describe("ListingChecklistRow", () => {
  it("toggles and writes the state", () => {
    const f = vi.fn();
    const { rerender } = render(<ListingChecklistRow item="Short description" done={false} onDoneChange={f} />);
    expect(screen.getByText("To do")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "Short description, done" }));
    expect(f).toHaveBeenCalledWith(true);
    rerender(<ListingChecklistRow item="Short description" done />);
    expect(screen.getByText("Done")).toBeInTheDocument();
    expect(screen.queryByRole("checkbox")).toBeNull();
  });
});
describe("ScreenshotSlotTile", () => {
  it("adds when empty and removes when filled", () => {
    const a = vi.fn(); const r = vi.fn();
    const { rerender } = render(<ScreenshotSlotTile slot="Phone 1" size="1080 x 1920" onAdd={a} onRemove={r} />);
    expect(screen.getByText("Empty")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Add screenshot to Phone 1" }));
    expect(a).toHaveBeenCalled();
    rerender(<ScreenshotSlotTile slot="Phone 1" src="x.png" onAdd={a} onRemove={r} />);
    fireEvent.click(screen.getByRole("button", { name: "Remove Phone 1 screenshot" }));
    expect(r).toHaveBeenCalled();
    expect(screen.getByAltText("Phone 1 screenshot")).toBeInTheDocument();
  });
});
describe("VersionNotesRow", () => {
  it("shows build code and notes", () => {
    render(<VersionNotesRow version="2.4.0" code={118} notes="Faster sync." date="Mar 3" />);
    expect(screen.getByText("build 118")).toBeInTheDocument();
    expect(screen.getByText("Faster sync.")).toBeInTheDocument();
  });
});
describe("PolicyFlagRow", () => {
  it("writes severity and fixes", () => {
    const f = vi.fn();
    const { rerender } = render(<PolicyFlagRow title="Missing data safety form" severity="blocking" area="Data safety" onFix={f} />);
    expect(screen.getByText("Blocks release")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Fix: Missing data safety form" }));
    expect(f).toHaveBeenCalled();
    rerender(<PolicyFlagRow title="x" severity="warning" />);
    expect(screen.getByText("Warning")).toBeInTheDocument();
  });
});
describe("RolloutHaltToggleRow", () => {
  it("is a switch with a written state", () => {
    const f = vi.fn();
    const { rerender } = render(<RolloutHaltToggleRow halted={false} onHaltedChange={f} hint="Stops new installs" />);
    expect(screen.getByText("Rollout running \u00b7 Stops new installs")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: "Halt rollout" }));
    expect(f).toHaveBeenCalledWith(true);
    rerender(<RolloutHaltToggleRow halted onHaltedChange={f} />);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText("Rollout halted")).toBeInTheDocument();
  });
});
describe("CountryAvailabilityChips", () => {
  it("toggles countries", () => {
    const f = vi.fn();
    render(<CountryAvailabilityChips countries={[{ id: "us", name: "United States" }, { id: "in", name: "India" }]} value={["us"]} onValueChange={f} />);
    expect(screen.getByRole("button", { name: /United States/ })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "India" }));
    expect(f).toHaveBeenCalledWith(["us", "in"]);
    fireEvent.click(screen.getByRole("button", { name: /United States/ }));
    expect(f).toHaveBeenCalledWith([]);
  });
});
describe("UpdatePriorityChips", () => {
  it("picks by click and arrow keys", () => {
    const f = vi.fn();
    render(<UpdatePriorityChips value="medium" onValueChange={f} />);
    expect(screen.getByRole("radio", { name: /Medium/ })).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(screen.getByRole("radio", { name: /Medium/ }), { key: "ArrowRight" });
    expect(f).toHaveBeenCalledWith("high");
    fireEvent.keyDown(screen.getByRole("radio", { name: /Medium/ }), { key: "ArrowLeft" });
    expect(f).toHaveBeenCalledWith("low");
    fireEvent.click(screen.getByRole("radio", { name: /High/ }));
    expect(f).toHaveBeenCalledWith("high");
  });
  it("wraps around the ends", () => {
    const f = vi.fn();
    render(<UpdatePriorityChips value="high" onValueChange={f} />);
    fireEvent.keyDown(screen.getByRole("radio", { name: /High/ }), { key: "ArrowRight" });
    expect(f).toHaveBeenCalledWith("low");
  });
});
describe("PrelaunchReportChip", () => {
  it("writes the status and issues", () => {
    const f = vi.fn();
    const { rerender } = render(<PrelaunchReportChip state="passed" />);
    expect(screen.getByRole("status")).toHaveTextContent("Pre-launch report passed");
    rerender(<PrelaunchReportChip state="warnings" issues={3} onOpen={f} />);
    expect(screen.getByRole("button")).toHaveTextContent("Pre-launch report has warnings3 issues");
    fireEvent.click(screen.getByRole("button"));
    expect(f).toHaveBeenCalled();
  });
});
describe("ReviewReplyQueueRow", () => {
  it("writes stars and replies", () => {
    const f = vi.fn();
    render(<ReviewReplyQueueRow reviewer="Dana" stars={2} text="Crashes on launch." age="2d" onReply={f} />);
    expect(screen.getByText("2 of 5 stars \u00b7 2d")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reply to Dana" }));
    expect(f).toHaveBeenCalled();
  });
});
