import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RailPlatformChangeRow, RailRailcardDiscountRow, RailCarriagePositionRow, RailCancelledServiceRow, RailBikeSpaceRow, RailLuggageRackRow, RailQuietCoachRow, RailFirstClassUpgradeRow, RailCallingPointsRow, RailServiceFormationRow, RailStepFreeAccessRow, RailJourneyChangesRow } from "../src";

describe("rail rows", () => {
  it("RailPlatformChangeRow says Changed or No change", () => {
    const { rerender } = render(<RailPlatformChangeRow platform="4" changed />);
    expect(screen.getByText("Platform 4")).toBeInTheDocument();
    expect(screen.getByText("Changed")).toBeInTheDocument();
    rerender(<RailPlatformChangeRow platform="2" changed={false} />);
    expect(screen.getByText("No change")).toBeInTheDocument();
  });
  it("RailRailcardDiscountRow says Applied or Not applied", () => {
    const { rerender } = render(<RailRailcardDiscountRow card="Two Together" applied />);
    expect(screen.getByText("Applied")).toBeInTheDocument();
    rerender(<RailRailcardDiscountRow card="Two Together" applied={false} />);
    expect(screen.getByText("Not applied")).toBeInTheDocument();
  });
  it("RailCarriagePositionRow shows coach and position", () => {
    render(<RailCarriagePositionRow coach="C" position="Front of train" />);
    expect(screen.getByText("Front of train")).toBeInTheDocument();
    expect(screen.getByText("Coach C")).toBeInTheDocument();
  });
  it("RailCancelledServiceRow says Cancelled or Running", () => {
    const { rerender } = render(<RailCancelledServiceRow service="09:15 to Harbour" cancelled />);
    expect(screen.getByText("Cancelled")).toBeInTheDocument();
    rerender(<RailCancelledServiceRow service="09:45 to Harbour" cancelled={false} />);
    expect(screen.getByText("Running")).toBeInTheDocument();
  });
  it("RailBikeSpaceRow says Reserved or Not reserved", () => {
    const { rerender } = render(<RailBikeSpaceRow reserved spaces="1 space" />);
    expect(screen.getByText("Reserved")).toBeInTheDocument();
    rerender(<RailBikeSpaceRow reserved={false} />);
    expect(screen.getByText("Not reserved")).toBeInTheDocument();
  });
  it("RailLuggageRackRow shows location", () => {
    render(<RailLuggageRackRow where="End of coach C" />);
    expect(screen.getByText("End of coach C")).toBeInTheDocument();
  });
  it("RailQuietCoachRow says Quiet coach or Standard", () => {
    const { rerender } = render(<RailQuietCoachRow coach="D" quiet />);
    expect(screen.getByText("Quiet coach")).toBeInTheDocument();
    rerender(<RailQuietCoachRow coach="E" quiet={false} />);
    expect(screen.getByText("Standard")).toBeInTheDocument();
  });
  it("RailFirstClassUpgradeRow says the status", () => {
    const { rerender } = render(<RailFirstClassUpgradeRow status="none" />);
    expect(screen.getAllByText("Not offered").length).toBeGreaterThan(0);
    rerender(<RailFirstClassUpgradeRow status="available" />);
    expect(screen.getAllByText("Available").length).toBeGreaterThan(0);
    rerender(<RailFirstClassUpgradeRow status="requested" />);
    expect(screen.getAllByText("Requested").length).toBeGreaterThan(0);
    rerender(<RailFirstClassUpgradeRow status="confirmed" />);
    expect(screen.getAllByText("Confirmed").length).toBeGreaterThan(0);
  });
  it("RailCallingPointsRow lists stops", () => {
    render(<RailCallingPointsRow stops={[{ station: "Midford", time: "09:32" }]} />);
    expect(screen.getByText("Calling at · 1")).toBeInTheDocument();
    expect(screen.getByText("09:32")).toBeInTheDocument();
  });
  it("RailServiceFormationRow shows coaches", () => {
    const { rerender } = render(<RailServiceFormationRow coaches={8} />);
    expect(screen.getByText("8 coaches")).toBeInTheDocument();
    rerender(<RailServiceFormationRow coaches={1} />);
    expect(screen.getByText("1 coach")).toBeInTheDocument();
  });
  it("RailStepFreeAccessRow says Step-free or Not step-free", () => {
    const { rerender } = render(<RailStepFreeAccessRow stepFree note="Lift" />);
    expect(screen.getByText("Step-free")).toBeInTheDocument();
    rerender(<RailStepFreeAccessRow stepFree={false} />);
    expect(screen.getByText("Not step-free")).toBeInTheDocument();
  });
  it("RailJourneyChangesRow says Direct or Change", () => {
    const { rerender } = render(<RailJourneyChangesRow changes={0} />);
    expect(screen.getByText("Direct")).toBeInTheDocument();
    rerender(<RailJourneyChangesRow changes={2} />);
    expect(screen.getByText("2 changes")).toBeInTheDocument();
    expect(screen.getByText("Change")).toBeInTheDocument();
  });
});
