import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CampPitchTypeRow, CampFirePitRuleRow, CampElectricHookupRow, CampFirewoodBundleRow, CampQuietHoursRow, CampDogPolicyRow, CampShowerTokenRow, CampPodBeddingRow, CampTentSizeLimitRow, CampWaterPointRow, CampGroundSurfaceRow, CampGlampingExtrasRow } from "../src";

describe("camping rows", () => {
  it("CampPitchTypeRow says the pitch type", () => {
    const { rerender } = render(<CampPitchTypeRow pitchType="tent" pitchNumber="14" />);
    expect(screen.getByText("Tent")).toBeInTheDocument();
    expect(screen.getByText("Pitch 14")).toBeInTheDocument();
    rerender(<CampPitchTypeRow pitchType="pod" />);
    expect(screen.getByText("Pod")).toBeInTheDocument();
  });
  it("CampFirePitRuleRow says Fires allowed or No fires", () => {
    const { rerender } = render(<CampFirePitRuleRow allowed />);
    expect(screen.getByText("Fires allowed")).toBeInTheDocument();
    rerender(<CampFirePitRuleRow allowed={false} />);
    expect(screen.getByText("No fires")).toBeInTheDocument();
  });
  it("CampElectricHookupRow says Hookup or No hookup", () => {
    const { rerender } = render(<CampElectricHookupRow available amps="10 amp" />);
    expect(screen.getByText("Hookup")).toBeInTheDocument();
    rerender(<CampElectricHookupRow available={false} />);
    expect(screen.getByText("No hookup")).toBeInTheDocument();
  });
  it("CampFirewoodBundleRow shows bundles", () => {
    const { rerender } = render(<CampFirewoodBundleRow bundles={2} price="$8 each" />);
    expect(screen.getByText("2 bundles")).toBeInTheDocument();
    expect(screen.getByText("$8 each")).toBeInTheDocument();
    rerender(<CampFirewoodBundleRow bundles={1} />);
    expect(screen.getByText("1 bundle")).toBeInTheDocument();
  });
  it("CampQuietHoursRow shows hours", () => {
    render(<CampQuietHoursRow from="10 pm" to="7 am" />);
    expect(screen.getByText("10 pm to 7 am")).toBeInTheDocument();
  });
  it("CampDogPolicyRow says Dogs welcome or No dogs", () => {
    const { rerender } = render(<CampDogPolicyRow allowed note="On a lead" />);
    expect(screen.getByText("Dogs welcome")).toBeInTheDocument();
    expect(screen.getByText("On a lead")).toBeInTheDocument();
    rerender(<CampDogPolicyRow allowed={false} />);
    expect(screen.getByText("No dogs")).toBeInTheDocument();
  });
  it("CampShowerTokenRow shows tokens", () => {
    const { rerender } = render(<CampShowerTokenRow tokens={4} />);
    expect(screen.getByText("4 tokens")).toBeInTheDocument();
    rerender(<CampShowerTokenRow tokens={1} />);
    expect(screen.getByText("1 token")).toBeInTheDocument();
  });
  it("CampPodBeddingRow says Bedding provided or Bring your own", () => {
    const { rerender } = render(<CampPodBeddingRow provided />);
    expect(screen.getByText("Bedding provided")).toBeInTheDocument();
    rerender(<CampPodBeddingRow provided={false} />);
    expect(screen.getByText("Bring your own")).toBeInTheDocument();
  });
  it("CampTentSizeLimitRow shows size", () => {
    render(<CampTentSizeLimitRow size="6 person" />);
    expect(screen.getByText("6 person")).toBeInTheDocument();
  });
  it("CampWaterPointRow says Working or Out of order", () => {
    const { rerender } = render(<CampWaterPointRow where="Shower block" working />);
    expect(screen.getByText("Working")).toBeInTheDocument();
    rerender(<CampWaterPointRow where="Top field" working={false} />);
    expect(screen.getByText("Out of order")).toBeInTheDocument();
  });
  it("CampGroundSurfaceRow shows surface", () => {
    render(<CampGroundSurfaceRow surface="Level grass" />);
    expect(screen.getByText("Level grass")).toBeInTheDocument();
  });
  it("CampGlampingExtrasRow says Included or Extra", () => {
    render(<CampGlampingExtrasRow extras={[{ name: "Wood burner", included: true }, { name: "Hot tub", included: false }]} />);
    expect(screen.getByText("Extras · 2")).toBeInTheDocument();
    expect(screen.getByText("Included")).toBeInTheDocument();
    expect(screen.getByText("Extra")).toBeInTheDocument();
  });
});
