import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BelltowerRopeLengthRow, BelltowerStayCheckRow, BelltowerMuffleRowHx as BelltowerMuffleRow, BelltowerMethodCardRow, BelltowerTouchCallRow, BelltowerConductorRow, BelltowerTowerKeyRow, BelltowerVisitorSignInRow, BelltowerSimulatorRow, BelltowerHandbellSetRow, BelltowerEarplugRow, BelltowerBellStateRow } from "../src";

describe("belltower rows", () => {
  it("BelltowerRopeLengthRow says Adjusted or Not adjusted", () => {
    const { rerender } = render(<BelltowerRopeLengthRow rope="Rope for bell 1" adjusted />);
    expect(screen.getByText("Rope for bell 1")).toBeInTheDocument();
    expect(screen.getByText("Adjusted")).toBeInTheDocument();
    rerender(<BelltowerRopeLengthRow rope="Rope for bell 4" adjusted={false} />);
    expect(screen.getByText("Rope for bell 4")).toBeInTheDocument();
    expect(screen.getByText("Not adjusted")).toBeInTheDocument();
  });
  it("BelltowerStayCheckRow says Checked or Not checked", () => {
    const { rerender } = render(<BelltowerStayCheckRow stay="Stay on bell 2" checked />);
    expect(screen.getByText("Stay on bell 2")).toBeInTheDocument();
    expect(screen.getByText("Checked")).toBeInTheDocument();
    rerender(<BelltowerStayCheckRow stay="Stay on bell 5" checked={false} />);
    expect(screen.getByText("Stay on bell 5")).toBeInTheDocument();
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
  it("BelltowerMuffleRow says Fitted or Not fitted", () => {
    const { rerender } = render(<BelltowerMuffleRow muffle="Half muffle" fitted />);
    expect(screen.getByText("Half muffle")).toBeInTheDocument();
    expect(screen.getByText("Fitted")).toBeInTheDocument();
    rerender(<BelltowerMuffleRow muffle="Full muffle" fitted={false} />);
    expect(screen.getByText("Full muffle")).toBeInTheDocument();
    expect(screen.getByText("Not fitted")).toBeInTheDocument();
  });
  it("BelltowerMethodCardRow says Learned or Not learned", () => {
    const { rerender } = render(<BelltowerMethodCardRow method="Plain Bob Doubles" learned />);
    expect(screen.getByText("Plain Bob Doubles")).toBeInTheDocument();
    expect(screen.getByText("Learned")).toBeInTheDocument();
    rerender(<BelltowerMethodCardRow method="Grandsire Doubles" learned={false} />);
    expect(screen.getByText("Grandsire Doubles")).toBeInTheDocument();
    expect(screen.getByText("Not learned")).toBeInTheDocument();
  });
  it("BelltowerTouchCallRow says Called or Not called", () => {
    const { rerender } = render(<BelltowerTouchCallRow touch="Touch of 120" called />);
    expect(screen.getByText("Touch of 120")).toBeInTheDocument();
    expect(screen.getByText("Called")).toBeInTheDocument();
    rerender(<BelltowerTouchCallRow touch="Touch of 240" called={false} />);
    expect(screen.getByText("Touch of 240")).toBeInTheDocument();
    expect(screen.getByText("Not called")).toBeInTheDocument();
  });
  it("BelltowerConductorRow says Named or Unnamed", () => {
    const { rerender } = render(<BelltowerConductorRow conductor="Conductor for first half" named />);
    expect(screen.getByText("Conductor for first half")).toBeInTheDocument();
    expect(screen.getByText("Named")).toBeInTheDocument();
    rerender(<BelltowerConductorRow conductor="Conductor for second half" named={false} />);
    expect(screen.getByText("Conductor for second half")).toBeInTheDocument();
    expect(screen.getByText("Unnamed")).toBeInTheDocument();
  });
  it("BelltowerTowerKeyRow says Collected or Not collected", () => {
    const { rerender } = render(<BelltowerTowerKeyRow towerKey="Key from vestry" collected />);
    expect(screen.getByText("Key from vestry")).toBeInTheDocument();
    expect(screen.getByText("Collected")).toBeInTheDocument();
    rerender(<BelltowerTowerKeyRow towerKey="Key from rectory" collected={false} />);
    expect(screen.getByText("Key from rectory")).toBeInTheDocument();
    expect(screen.getByText("Not collected")).toBeInTheDocument();
  });
  it("BelltowerVisitorSignInRow says Signed in or Not signed in", () => {
    const { rerender } = render(<BelltowerVisitorSignInRow visitor="Visitor from another tower" signedIn />);
    expect(screen.getByText("Visitor from another tower")).toBeInTheDocument();
    expect(screen.getByText("Signed in")).toBeInTheDocument();
    rerender(<BelltowerVisitorSignInRow visitor="Visitor from the village" signedIn={false} />);
    expect(screen.getByText("Visitor from the village")).toBeInTheDocument();
    expect(screen.getByText("Not signed in")).toBeInTheDocument();
  });
  it("BelltowerSimulatorRow says Linked or Not linked", () => {
    const { rerender } = render(<BelltowerSimulatorRow simulator="Simulator on laptop" linked />);
    expect(screen.getByText("Simulator on laptop")).toBeInTheDocument();
    expect(screen.getByText("Linked")).toBeInTheDocument();
    rerender(<BelltowerSimulatorRow simulator="Simulator on tablet" linked={false} />);
    expect(screen.getByText("Simulator on tablet")).toBeInTheDocument();
    expect(screen.getByText("Not linked")).toBeInTheDocument();
  });
  it("BelltowerHandbellSetRow says Out or Packed", () => {
    const { rerender } = render(<BelltowerHandbellSetRow handbells="Set of eight" out />);
    expect(screen.getByText("Set of eight")).toBeInTheDocument();
    expect(screen.getByText("Out")).toBeInTheDocument();
    rerender(<BelltowerHandbellSetRow handbells="Set of twelve" out={false} />);
    expect(screen.getByText("Set of twelve")).toBeInTheDocument();
    expect(screen.getByText("Packed")).toBeInTheDocument();
  });
  it("BelltowerEarplugRow says Offered or Not offered", () => {
    const { rerender } = render(<BelltowerEarplugRow earplugs="Foam earplugs" offered />);
    expect(screen.getByText("Foam earplugs")).toBeInTheDocument();
    expect(screen.getByText("Offered")).toBeInTheDocument();
    rerender(<BelltowerEarplugRow earplugs="Earmuffs" offered={false} />);
    expect(screen.getByText("Earmuffs")).toBeInTheDocument();
    expect(screen.getByText("Not offered")).toBeInTheDocument();
  });
  it("BelltowerBellStateRow says Up or Down", () => {
    const { rerender } = render(<BelltowerBellStateRow bell="Treble bell" up />);
    expect(screen.getByText("Treble bell")).toBeInTheDocument();
    expect(screen.getByText("Up")).toBeInTheDocument();
    rerender(<BelltowerBellStateRow bell="Tenor bell" up={false} />);
    expect(screen.getByText("Tenor bell")).toBeInTheDocument();
    expect(screen.getByText("Down")).toBeInTheDocument();
  });
});
