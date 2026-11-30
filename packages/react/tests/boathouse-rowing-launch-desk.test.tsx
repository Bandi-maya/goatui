import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BoathouseOarsLaidOutRow } from "../src/components/boathouse-oars-laid-out-row";
import { BoathouseRiggerNutsTightenedRow } from "../src/components/boathouse-rigger-nuts-tightened-row";
import { BoathouseFootplatesAdjustedRow } from "../src/components/boathouse-footplates-adjusted-row";
import { BoathouseTrestlesSetRow } from "../src/components/boathouse-trestles-set-row";
import { BoathouseCoxBoxChargedRow } from "../src/components/boathouse-cox-box-charged-row";
import { BoathouseBowNumberAttachedRow } from "../src/components/boathouse-bow-number-attached-row";
import { BoathouseOutingSheetFilledRow } from "../src/components/boathouse-outing-sheet-filled-row";
import { BoathouseRiverFlagCheckedRow } from "../src/components/boathouse-river-flag-checked-row";
import { BoathouseCrewListPostedRow } from "../src/components/boathouse-crew-list-posted-row";
import { BoathouseBowBallFittedRow } from "../src/components/boathouse-bow-ball-fitted-row";
import { BoathouseHullRinsedRow } from "../src/components/boathouse-hull-rinsed-row";
import { BoathouseBoatRackedRow } from "../src/components/boathouse-boat-racked-row";

describe("rowing club boathouse launch desk", () => {
  it("BoathouseOarsLaidOutRow", () => {
    const { rerender } = render(<BoathouseOarsLaidOutRow />);
    expect(screen.getByText("Not laid out")).toBeTruthy();
    rerender(<BoathouseOarsLaidOutRow laidOut />);
    expect(screen.getByText("Laid out")).toBeTruthy();
  });
  it("BoathouseRiggerNutsTightenedRow", () => {
    const { rerender } = render(<BoathouseRiggerNutsTightenedRow />);
    expect(screen.getByText("Not tightened")).toBeTruthy();
    rerender(<BoathouseRiggerNutsTightenedRow tightened />);
    expect(screen.getByText("Tightened")).toBeTruthy();
  });
  it("BoathouseFootplatesAdjustedRow", () => {
    const { rerender } = render(<BoathouseFootplatesAdjustedRow />);
    expect(screen.getByText("Not adjusted")).toBeTruthy();
    rerender(<BoathouseFootplatesAdjustedRow adjusted />);
    expect(screen.getByText("Adjusted")).toBeTruthy();
  });
  it("BoathouseTrestlesSetRow", () => {
    const { rerender } = render(<BoathouseTrestlesSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<BoathouseTrestlesSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("BoathouseCoxBoxChargedRow", () => {
    const { rerender } = render(<BoathouseCoxBoxChargedRow />);
    expect(screen.getByText("Not charged")).toBeTruthy();
    rerender(<BoathouseCoxBoxChargedRow charged />);
    expect(screen.getByText("Charged")).toBeTruthy();
  });
  it("BoathouseBowNumberAttachedRow", () => {
    const { rerender } = render(<BoathouseBowNumberAttachedRow />);
    expect(screen.getByText("Not attached")).toBeTruthy();
    rerender(<BoathouseBowNumberAttachedRow attached />);
    expect(screen.getByText("Attached")).toBeTruthy();
  });
  it("BoathouseOutingSheetFilledRow", () => {
    const { rerender } = render(<BoathouseOutingSheetFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<BoathouseOutingSheetFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("BoathouseRiverFlagCheckedRow", () => {
    const { rerender } = render(<BoathouseRiverFlagCheckedRow />);
    expect(screen.getByText("Flag not checked")).toBeTruthy();
    rerender(<BoathouseRiverFlagCheckedRow flagChecked />);
    expect(screen.getByText("Flag checked")).toBeTruthy();
  });
  it("BoathouseCrewListPostedRow", () => {
    const { rerender } = render(<BoathouseCrewListPostedRow />);
    expect(screen.getByText("Not posted")).toBeTruthy();
    rerender(<BoathouseCrewListPostedRow posted />);
    expect(screen.getByText("Posted")).toBeTruthy();
  });
  it("BoathouseBowBallFittedRow", () => {
    const { rerender } = render(<BoathouseBowBallFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<BoathouseBowBallFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("BoathouseHullRinsedRow", () => {
    const { rerender } = render(<BoathouseHullRinsedRow />);
    expect(screen.getByText("Not rinsed")).toBeTruthy();
    rerender(<BoathouseHullRinsedRow rinsed />);
    expect(screen.getByText("Rinsed")).toBeTruthy();
  });
  it("BoathouseBoatRackedRow", () => {
    const { rerender } = render(<BoathouseBoatRackedRow />);
    expect(screen.getByText("Not racked")).toBeTruthy();
    rerender(<BoathouseBoatRackedRow racked />);
    expect(screen.getByText("Racked")).toBeTruthy();
  });
});
