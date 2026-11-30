import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CooperageStavesSelectedRow } from "../src/components/cooperage-staves-selected-row";
import { CooperageStaveEdgesJointedRow } from "../src/components/cooperage-stave-edges-jointed-row";
import { CooperageShellRaisedRow } from "../src/components/cooperage-shell-raised-row";
import { CooperageStavesSteamedRow } from "../src/components/cooperage-staves-steamed-row";
import { CooperageStavesBentRow } from "../src/components/cooperage-staves-bent-row";
import { CooperageHoopsFittedRow } from "../src/components/cooperage-hoops-fitted-row";
import { CooperageCrozeCutRow } from "../src/components/cooperage-croze-cut-row";
import { CooperageHeadsSeatedRow } from "../src/components/cooperage-heads-seated-row";
import { CooperageBungHoleBoredRow } from "../src/components/cooperage-bung-hole-bored-row";
import { CooperageLeakTestRecordedRow } from "../src/components/cooperage-leak-test-recorded-row";
import { CooperageMakerStampAppliedRow } from "../src/components/cooperage-maker-stamp-applied-row";
import { CooperageCaskRackedRow } from "../src/components/cooperage-cask-racked-row";

describe("cooperage barrel workshop", () => {
  it("CooperageStavesSelectedRow", () => {
    const { rerender } = render(<CooperageStavesSelectedRow />);
    expect(screen.getByText("Not selected")).toBeTruthy();
    rerender(<CooperageStavesSelectedRow selected />);
    expect(screen.getByText("Selected")).toBeTruthy();
  });
  it("CooperageStaveEdgesJointedRow", () => {
    const { rerender } = render(<CooperageStaveEdgesJointedRow />);
    expect(screen.getByText("Not jointed")).toBeTruthy();
    rerender(<CooperageStaveEdgesJointedRow jointed />);
    expect(screen.getByText("Jointed")).toBeTruthy();
  });
  it("CooperageShellRaisedRow", () => {
    const { rerender } = render(<CooperageShellRaisedRow />);
    expect(screen.getByText("Not raised")).toBeTruthy();
    rerender(<CooperageShellRaisedRow raised />);
    expect(screen.getByText("Raised")).toBeTruthy();
  });
  it("CooperageStavesSteamedRow", () => {
    const { rerender } = render(<CooperageStavesSteamedRow />);
    expect(screen.getByText("Not steamed")).toBeTruthy();
    rerender(<CooperageStavesSteamedRow steamed />);
    expect(screen.getByText("Steamed")).toBeTruthy();
  });
  it("CooperageStavesBentRow", () => {
    const { rerender } = render(<CooperageStavesBentRow />);
    expect(screen.getByText("Not bent")).toBeTruthy();
    rerender(<CooperageStavesBentRow bent />);
    expect(screen.getByText("Bent")).toBeTruthy();
  });
  it("CooperageHoopsFittedRow", () => {
    const { rerender } = render(<CooperageHoopsFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<CooperageHoopsFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("CooperageCrozeCutRow", () => {
    const { rerender } = render(<CooperageCrozeCutRow />);
    expect(screen.getByText("Not cut")).toBeTruthy();
    rerender(<CooperageCrozeCutRow cut />);
    expect(screen.getByText("Cut")).toBeTruthy();
  });
  it("CooperageHeadsSeatedRow", () => {
    const { rerender } = render(<CooperageHeadsSeatedRow />);
    expect(screen.getByText("Not seated")).toBeTruthy();
    rerender(<CooperageHeadsSeatedRow seated />);
    expect(screen.getByText("Seated")).toBeTruthy();
  });
  it("CooperageBungHoleBoredRow", () => {
    const { rerender } = render(<CooperageBungHoleBoredRow />);
    expect(screen.getByText("Not bored")).toBeTruthy();
    rerender(<CooperageBungHoleBoredRow bored />);
    expect(screen.getByText("Bored")).toBeTruthy();
  });
  it("CooperageLeakTestRecordedRow", () => {
    const { rerender } = render(<CooperageLeakTestRecordedRow />);
    expect(screen.getByText("Not recorded")).toBeTruthy();
    rerender(<CooperageLeakTestRecordedRow recorded />);
    expect(screen.getByText("Recorded")).toBeTruthy();
  });
  it("CooperageMakerStampAppliedRow", () => {
    const { rerender } = render(<CooperageMakerStampAppliedRow />);
    expect(screen.getByText("Not applied")).toBeTruthy();
    rerender(<CooperageMakerStampAppliedRow applied />);
    expect(screen.getByText("Applied")).toBeTruthy();
  });
  it("CooperageCaskRackedRow", () => {
    const { rerender } = render(<CooperageCaskRackedRow />);
    expect(screen.getByText("Not racked")).toBeTruthy();
    rerender(<CooperageCaskRackedRow racked />);
    expect(screen.getByText("Racked")).toBeTruthy();
  });
});
