import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TunnelboothAerialLoweredRow } from "../src/components/tunnelbooth-aerial-lowered-row";
import { TunnelboothMirrorsFoldedRow } from "../src/components/tunnelbooth-mirrors-folded-row";
import { TunnelboothWipersSwitchedOffRow } from "../src/components/tunnelbooth-wipers-switched-off-row";
import { TunnelboothWindowsClosedRow } from "../src/components/tunnelbooth-windows-closed-row";
import { TunnelboothSunroofShutRow } from "../src/components/tunnelbooth-sunroof-shut-row";
import { TunnelboothGearNeutralRow } from "../src/components/tunnelbooth-gear-neutral-row";
import { TunnelboothHandbrakeReleasedRow } from "../src/components/tunnelbooth-handbrake-released-row";
import { TunnelboothWashCodeAcceptedRow } from "../src/components/tunnelbooth-wash-code-accepted-row";
import { TunnelboothWheelsOnTrackRow } from "../src/components/tunnelbooth-wheels-on-track-row";
import { TunnelboothRoofRackDeclaredRow } from "../src/components/tunnelbooth-roof-rack-declared-row";
import { TunnelboothBarrierRaisedRow } from "../src/components/tunnelbooth-barrier-raised-row";
import { TunnelboothTunnelClearSignalledRow } from "../src/components/tunnelbooth-tunnel-clear-signalled-row";

describe("car wash entry booth", () => {
  it("TunnelboothAerialLoweredRow", () => {
    const { rerender } = render(<TunnelboothAerialLoweredRow />);
    expect(screen.getByText("Not lowered")).toBeTruthy();
    rerender(<TunnelboothAerialLoweredRow lowered />);
    expect(screen.getByText("Lowered")).toBeTruthy();
  });
  it("TunnelboothMirrorsFoldedRow", () => {
    const { rerender } = render(<TunnelboothMirrorsFoldedRow />);
    expect(screen.getByText("Not folded")).toBeTruthy();
    rerender(<TunnelboothMirrorsFoldedRow folded />);
    expect(screen.getByText("Folded")).toBeTruthy();
  });
  it("TunnelboothWipersSwitchedOffRow", () => {
    const { rerender } = render(<TunnelboothWipersSwitchedOffRow />);
    expect(screen.getByText("Not switched off")).toBeTruthy();
    rerender(<TunnelboothWipersSwitchedOffRow switchedOff />);
    expect(screen.getByText("Switched off")).toBeTruthy();
  });
  it("TunnelboothWindowsClosedRow", () => {
    const { rerender } = render(<TunnelboothWindowsClosedRow />);
    expect(screen.getByText("Not closed")).toBeTruthy();
    rerender(<TunnelboothWindowsClosedRow closed />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("TunnelboothSunroofShutRow", () => {
    const { rerender } = render(<TunnelboothSunroofShutRow />);
    expect(screen.getByText("Not shut")).toBeTruthy();
    rerender(<TunnelboothSunroofShutRow shut />);
    expect(screen.getByText("Shut")).toBeTruthy();
  });
  it("TunnelboothGearNeutralRow", () => {
    const { rerender } = render(<TunnelboothGearNeutralRow />);
    expect(screen.getByText("Not in neutral")).toBeTruthy();
    rerender(<TunnelboothGearNeutralRow neutral />);
    expect(screen.getByText("In neutral")).toBeTruthy();
  });
  it("TunnelboothHandbrakeReleasedRow", () => {
    const { rerender } = render(<TunnelboothHandbrakeReleasedRow />);
    expect(screen.getByText("Not released")).toBeTruthy();
    rerender(<TunnelboothHandbrakeReleasedRow released />);
    expect(screen.getByText("Released")).toBeTruthy();
  });
  it("TunnelboothWashCodeAcceptedRow", () => {
    const { rerender } = render(<TunnelboothWashCodeAcceptedRow />);
    expect(screen.getByText("Not accepted")).toBeTruthy();
    rerender(<TunnelboothWashCodeAcceptedRow accepted />);
    expect(screen.getByText("Accepted")).toBeTruthy();
  });
  it("TunnelboothWheelsOnTrackRow", () => {
    const { rerender } = render(<TunnelboothWheelsOnTrackRow />);
    expect(screen.getByText("Not lined up")).toBeTruthy();
    rerender(<TunnelboothWheelsOnTrackRow aligned />);
    expect(screen.getByText("Lined up")).toBeTruthy();
  });
  it("TunnelboothRoofRackDeclaredRow", () => {
    const { rerender } = render(<TunnelboothRoofRackDeclaredRow />);
    expect(screen.getByText("Not declared")).toBeTruthy();
    rerender(<TunnelboothRoofRackDeclaredRow declared />);
    expect(screen.getByText("Declared")).toBeTruthy();
  });
  it("TunnelboothBarrierRaisedRow", () => {
    const { rerender } = render(<TunnelboothBarrierRaisedRow />);
    expect(screen.getByText("Not raised")).toBeTruthy();
    rerender(<TunnelboothBarrierRaisedRow raised />);
    expect(screen.getByText("Raised")).toBeTruthy();
  });
  it("TunnelboothTunnelClearSignalledRow", () => {
    const { rerender } = render(<TunnelboothTunnelClearSignalledRow />);
    expect(screen.getByText("Not signalled")).toBeTruthy();
    rerender(<TunnelboothTunnelClearSignalledRow signalled />);
    expect(screen.getByText("Signalled")).toBeTruthy();
  });
});
