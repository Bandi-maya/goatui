import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GroomBathedRow } from "../src/components/groom-bathed-row";
import { GroomDemattedRow } from "../src/components/groom-dematted-row";
import { GroomBladeLengthRow } from "../src/components/groom-blade-length-row";
import { GroomBlowDriedRow } from "../src/components/groom-blow-dried-row";
import { GroomBandanaRow } from "../src/components/groom-bandana-row";
import { GroomTeethBrushedRow } from "../src/components/groom-teeth-brushed-row";
import { GroomTemperamentNoteRow } from "../src/components/groom-temperament-note-row";
import { GroomCollarReturnedRow } from "../src/components/groom-collar-returned-row";
import { GroomPawBalmRow } from "../src/components/groom-paw-balm-row";
import { GroomFleaCombRow } from "../src/components/groom-flea-comb-row";
import { GroomDeshedRow } from "../src/components/groom-deshed-row";
import { GroomPickupPhotoRow } from "../src/components/groom-pickup-photo-row";

describe("vet clinic visit", () => {
  it("GroomBathedRow", () => {
    const { rerender } = render(<GroomBathedRow />);
    expect(screen.getByText("Not bathed")).toBeTruthy();
    rerender(<GroomBathedRow bathed />);
    expect(screen.getByText("Bathed")).toBeTruthy();
  });
  it("GroomDemattedRow", () => {
    const { rerender } = render(<GroomDemattedRow />);
    expect(screen.getByText("Not dematted")).toBeTruthy();
    rerender(<GroomDemattedRow dematted />);
    expect(screen.getByText("Dematted")).toBeTruthy();
  });
  it("GroomBladeLengthRow", () => {
    const { rerender } = render(<GroomBladeLengthRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<GroomBladeLengthRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("GroomBlowDriedRow", () => {
    const { rerender } = render(<GroomBlowDriedRow />);
    expect(screen.getByText("Damp")).toBeTruthy();
    rerender(<GroomBlowDriedRow dried />);
    expect(screen.getByText("Dried")).toBeTruthy();
  });
  it("GroomBandanaRow", () => {
    const { rerender } = render(<GroomBandanaRow />);
    expect(screen.getByText("Not tied")).toBeTruthy();
    rerender(<GroomBandanaRow tied />);
    expect(screen.getByText("Tied")).toBeTruthy();
  });
  it("GroomTeethBrushedRow", () => {
    const { rerender } = render(<GroomTeethBrushedRow />);
    expect(screen.getByText("Not brushed")).toBeTruthy();
    rerender(<GroomTeethBrushedRow brushed />);
    expect(screen.getByText("Brushed")).toBeTruthy();
  });
  it("GroomTemperamentNoteRow", () => {
    const { rerender } = render(<GroomTemperamentNoteRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<GroomTemperamentNoteRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("GroomCollarReturnedRow", () => {
    const { rerender } = render(<GroomCollarReturnedRow />);
    expect(screen.getByText("Held")).toBeTruthy();
    rerender(<GroomCollarReturnedRow returned />);
    expect(screen.getByText("Returned")).toBeTruthy();
  });
  it("GroomPawBalmRow", () => {
    const { rerender } = render(<GroomPawBalmRow />);
    expect(screen.getByText("Not applied")).toBeTruthy();
    rerender(<GroomPawBalmRow applied />);
    expect(screen.getByText("Applied")).toBeTruthy();
  });
  it("GroomFleaCombRow", () => {
    const { rerender } = render(<GroomFleaCombRow />);
    expect(screen.getByText("Not combed")).toBeTruthy();
    rerender(<GroomFleaCombRow combed />);
    expect(screen.getByText("Combed")).toBeTruthy();
  });
  it("GroomDeshedRow", () => {
    const { rerender } = render(<GroomDeshedRow />);
    expect(screen.getByText("Not done")).toBeTruthy();
    rerender(<GroomDeshedRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("GroomPickupPhotoRow", () => {
    const { rerender } = render(<GroomPickupPhotoRow />);
    expect(screen.getByText("Not sent")).toBeTruthy();
    rerender(<GroomPickupPhotoRow sent />);
    expect(screen.getByText("Sent")).toBeTruthy();
  });
});
