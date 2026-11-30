import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { UpholsteryFrameInspectedRow } from "../src/components/upholstery-frame-inspected-row";
import { UpholsteryOldFabricStrippedRow } from "../src/components/upholstery-old-fabric-stripped-row";
import { UpholsteryWebbingRefittedRow } from "../src/components/upholstery-webbing-refitted-row";
import { UpholsterySpringsRetiedRow } from "../src/components/upholstery-springs-retied-row";
import { UpholsteryFoamCutRow } from "../src/components/upholstery-foam-cut-row";
import { UpholsteryFabricCutRow } from "../src/components/upholstery-fabric-cut-row";
import { UpholsteryPatternMatchedRow } from "../src/components/upholstery-pattern-matched-row";
import { UpholsterySeamsSewnRow } from "../src/components/upholstery-seams-sewn-row";
import { UpholsteryCoverStapledRow } from "../src/components/upholstery-cover-stapled-row";
import { UpholsteryDustCoverAttachedRow } from "../src/components/upholstery-dust-cover-attached-row";
import { UpholsteryBeforePhotosTakenRow } from "../src/components/upholstery-before-photos-taken-row";
import { UpholsteryCollectionDayBookedRow } from "../src/components/upholstery-collection-day-booked-row";

describe("upholstery workshop counter desk", () => {
  it("UpholsteryFrameInspectedRow", () => {
    const { rerender } = render(<UpholsteryFrameInspectedRow />);
    expect(screen.getByText("Not inspected")).toBeTruthy();
    rerender(<UpholsteryFrameInspectedRow inspected />);
    expect(screen.getByText("Inspected")).toBeTruthy();
  });
  it("UpholsteryOldFabricStrippedRow", () => {
    const { rerender } = render(<UpholsteryOldFabricStrippedRow />);
    expect(screen.getByText("Not stripped")).toBeTruthy();
    rerender(<UpholsteryOldFabricStrippedRow stripped />);
    expect(screen.getByText("Stripped")).toBeTruthy();
  });
  it("UpholsteryWebbingRefittedRow", () => {
    const { rerender } = render(<UpholsteryWebbingRefittedRow />);
    expect(screen.getByText("Not refitted")).toBeTruthy();
    rerender(<UpholsteryWebbingRefittedRow refitted />);
    expect(screen.getByText("Refitted")).toBeTruthy();
  });
  it("UpholsterySpringsRetiedRow", () => {
    const { rerender } = render(<UpholsterySpringsRetiedRow />);
    expect(screen.getByText("Not retied")).toBeTruthy();
    rerender(<UpholsterySpringsRetiedRow retied />);
    expect(screen.getByText("Retied")).toBeTruthy();
  });
  it("UpholsteryFoamCutRow", () => {
    const { rerender } = render(<UpholsteryFoamCutRow />);
    expect(screen.getByText("Not cut")).toBeTruthy();
    rerender(<UpholsteryFoamCutRow cut />);
    expect(screen.getByText("Cut")).toBeTruthy();
  });
  it("UpholsteryFabricCutRow", () => {
    const { rerender } = render(<UpholsteryFabricCutRow />);
    expect(screen.getByText("Fabric not cut")).toBeTruthy();
    rerender(<UpholsteryFabricCutRow fabricCut />);
    expect(screen.getByText("Fabric cut")).toBeTruthy();
  });
  it("UpholsteryPatternMatchedRow", () => {
    const { rerender } = render(<UpholsteryPatternMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<UpholsteryPatternMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("UpholsterySeamsSewnRow", () => {
    const { rerender } = render(<UpholsterySeamsSewnRow />);
    expect(screen.getByText("Not sewn")).toBeTruthy();
    rerender(<UpholsterySeamsSewnRow sewn />);
    expect(screen.getByText("Sewn")).toBeTruthy();
  });
  it("UpholsteryCoverStapledRow", () => {
    const { rerender } = render(<UpholsteryCoverStapledRow />);
    expect(screen.getByText("Not stapled")).toBeTruthy();
    rerender(<UpholsteryCoverStapledRow stapled />);
    expect(screen.getByText("Stapled")).toBeTruthy();
  });
  it("UpholsteryDustCoverAttachedRow", () => {
    const { rerender } = render(<UpholsteryDustCoverAttachedRow />);
    expect(screen.getByText("Not attached")).toBeTruthy();
    rerender(<UpholsteryDustCoverAttachedRow attached />);
    expect(screen.getByText("Attached")).toBeTruthy();
  });
  it("UpholsteryBeforePhotosTakenRow", () => {
    const { rerender } = render(<UpholsteryBeforePhotosTakenRow />);
    expect(screen.getByText("Photos not taken")).toBeTruthy();
    rerender(<UpholsteryBeforePhotosTakenRow photosTaken />);
    expect(screen.getByText("Photos taken")).toBeTruthy();
  });
  it("UpholsteryCollectionDayBookedRow", () => {
    const { rerender } = render(<UpholsteryCollectionDayBookedRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<UpholsteryCollectionDayBookedRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
});
