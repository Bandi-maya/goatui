import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GateBagDropCutoffRow, GateLiquidsRuleRow, GateBoardingGroupRow, GateLoungeAccessRow, GateQueueTimeRow, GateFastTrackRow, GateDutyFreeLimitRow, GateConnectionTimeRow, GateBaggageBeltRow, GateDelayCompensationRow, GateTerminalWalkTimeRow, GateCheckInStatusRow } from "../src";

describe("airport rows", () => {
  it("GateBagDropCutoffRow says Open or Closed", () => {
    const { rerender } = render(<GateBagDropCutoffRow cutoff="10:30 am" closed={false} />);
    expect(screen.getByText("Open")).toBeInTheDocument();
    expect(screen.getByText("10:30 am")).toBeInTheDocument();
    rerender(<GateBagDropCutoffRow cutoff="10:30 am" closed />);
    expect(screen.getByText("Closed")).toBeInTheDocument();
  });
  it("GateLiquidsRuleRow shows the rule", () => {
    render(<GateLiquidsRuleRow rule="100 ml per container" />);
    expect(screen.getByText("100 ml per container")).toBeInTheDocument();
  });
  it("GateBoardingGroupRow says the state", () => {
    const { rerender } = render(<GateBoardingGroupRow group="B" boarding="notYet" />);
    expect(screen.getByText("Group B")).toBeInTheDocument();
    expect(screen.getByText("Not yet")).toBeInTheDocument();
    rerender(<GateBoardingGroupRow group="B" boarding="boarding" />);
    expect(screen.getByText("Boarding")).toBeInTheDocument();
    rerender(<GateBoardingGroupRow group="B" boarding="closed" />);
    expect(screen.getByText("Closed")).toBeInTheDocument();
  });
  it("GateLoungeAccessRow says Access or No access", () => {
    const { rerender } = render(<GateLoungeAccessRow access lounge="Skyline Lounge" />);
    expect(screen.getByText("Access")).toBeInTheDocument();
    rerender(<GateLoungeAccessRow access={false} />);
    expect(screen.getByText("No access")).toBeInTheDocument();
  });
  it("GateQueueTimeRow shows minutes", () => {
    render(<GateQueueTimeRow minutes={12} />);
    expect(screen.getByText("12 min")).toBeInTheDocument();
  });
  it("GateFastTrackRow says Eligible or Not eligible", () => {
    const { rerender } = render(<GateFastTrackRow eligible note="Lane 2" />);
    expect(screen.getByText("Eligible")).toBeInTheDocument();
    rerender(<GateFastTrackRow eligible={false} />);
    expect(screen.getByText("Not eligible")).toBeInTheDocument();
  });
  it("GateDutyFreeLimitRow shows the limit", () => {
    render(<GateDutyFreeLimitRow limit="1 litre of spirits" />);
    expect(screen.getByText("1 litre of spirits")).toBeInTheDocument();
  });
  it("GateConnectionTimeRow says Short connection or Standard", () => {
    const { rerender } = render(<GateConnectionTimeRow time="55 min" short />);
    expect(screen.getByText("Short connection")).toBeInTheDocument();
    rerender(<GateConnectionTimeRow time="2 h" short={false} />);
    expect(screen.getByText("Standard")).toBeInTheDocument();
  });
  it("GateBaggageBeltRow says On belt or Not yet on belt", () => {
    const { rerender } = render(<GateBaggageBeltRow belt="5" onBelt={false} />);
    expect(screen.getByText("Belt 5")).toBeInTheDocument();
    expect(screen.getByText("Not yet on belt")).toBeInTheDocument();
    rerender(<GateBaggageBeltRow belt="5" onBelt />);
    expect(screen.getByText("On belt")).toBeInTheDocument();
  });
  it("GateDelayCompensationRow says the status", () => {
    const { rerender } = render(<GateDelayCompensationRow delay="3 h late" status="checking" />);
    expect(screen.getByText("Checking")).toBeInTheDocument();
    rerender(<GateDelayCompensationRow delay="3 h late" status="eligible" />);
    expect(screen.getByText("Eligible")).toBeInTheDocument();
    rerender(<GateDelayCompensationRow delay="40 min late" status="notEligible" />);
    expect(screen.getByText("Not eligible")).toBeInTheDocument();
  });
  it("GateTerminalWalkTimeRow shows walk and terminal", () => {
    render(<GateTerminalWalkTimeRow walk="14 min" terminal="Terminal 2" />);
    expect(screen.getByText("14 min")).toBeInTheDocument();
    expect(screen.getByText("Terminal 2")).toBeInTheDocument();
  });
  it("GateCheckInStatusRow says Checked in or Not checked in", () => {
    const { rerender } = render(<GateCheckInStatusRow checkedIn channel="Online" />);
    expect(screen.getByText("Checked in")).toBeInTheDocument();
    expect(screen.getByText("Online")).toBeInTheDocument();
    rerender(<GateCheckInStatusRow checkedIn={false} />);
    expect(screen.getByText("Not checked in")).toBeInTheDocument();
  });
});
