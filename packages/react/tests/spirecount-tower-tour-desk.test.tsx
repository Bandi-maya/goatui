import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SpirecountEarDefendersIssuedRow } from "../src/components/spirecount-ear-defenders-issued-row";
import { SpirecountBellSchedulePostedRow } from "../src/components/spirecount-bell-schedule-posted-row";
import { SpirecountAudioGuideHandedRow } from "../src/components/spirecount-audio-guide-handed-row";
import { SpirecountDressCodeRemindedRow } from "../src/components/spirecount-dress-code-reminded-row";
import { SpirecountServiceTimesCheckedRow } from "../src/components/spirecount-service-times-checked-row";
import { SpirecountLadderSectionWarnedRow } from "../src/components/spirecount-ladder-section-warned-row";
import { SpirecountGroupLinedUpRow } from "../src/components/spirecount-group-lined-up-row";
import { SpirecountCordBarrierOpenedRow } from "../src/components/spirecount-cord-barrier-opened-row";
import { SpirecountDonationBoxPointedRow } from "../src/components/spirecount-donation-box-pointed-row";
import { SpirecountTourLeaderNamedRow } from "../src/components/spirecount-tour-leader-named-row";
import { SpirecountStepsLimitAnnouncedRow } from "../src/components/spirecount-steps-limit-announced-row";
import { SpirecountStairCounterResetRow } from "../src/components/spirecount-stair-counter-reset-row";

describe("cathedral tower tour desk", () => {
  it("SpirecountEarDefendersIssuedRow", () => {
    const { rerender } = render(<SpirecountEarDefendersIssuedRow />);
    expect(screen.getByText("Not issued")).toBeTruthy();
    rerender(<SpirecountEarDefendersIssuedRow issued />);
    expect(screen.getByText("Issued")).toBeTruthy();
  });
  it("SpirecountBellSchedulePostedRow", () => {
    const { rerender } = render(<SpirecountBellSchedulePostedRow />);
    expect(screen.getByText("Not posted")).toBeTruthy();
    rerender(<SpirecountBellSchedulePostedRow posted />);
    expect(screen.getByText("Posted")).toBeTruthy();
  });
  it("SpirecountAudioGuideHandedRow", () => {
    const { rerender } = render(<SpirecountAudioGuideHandedRow />);
    expect(screen.getByText("Not handed over")).toBeTruthy();
    rerender(<SpirecountAudioGuideHandedRow handed />);
    expect(screen.getByText("Handed over")).toBeTruthy();
  });
  it("SpirecountDressCodeRemindedRow", () => {
    const { rerender } = render(<SpirecountDressCodeRemindedRow />);
    expect(screen.getByText("Not reminded")).toBeTruthy();
    rerender(<SpirecountDressCodeRemindedRow reminded />);
    expect(screen.getByText("Reminded")).toBeTruthy();
  });
  it("SpirecountServiceTimesCheckedRow", () => {
    const { rerender } = render(<SpirecountServiceTimesCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<SpirecountServiceTimesCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("SpirecountLadderSectionWarnedRow", () => {
    const { rerender } = render(<SpirecountLadderSectionWarnedRow />);
    expect(screen.getByText("Not warned")).toBeTruthy();
    rerender(<SpirecountLadderSectionWarnedRow warned />);
    expect(screen.getByText("Warned")).toBeTruthy();
  });
  it("SpirecountGroupLinedUpRow", () => {
    const { rerender } = render(<SpirecountGroupLinedUpRow />);
    expect(screen.getByText("Not lined up")).toBeTruthy();
    rerender(<SpirecountGroupLinedUpRow linedUp />);
    expect(screen.getByText("Lined up")).toBeTruthy();
  });
  it("SpirecountCordBarrierOpenedRow", () => {
    const { rerender } = render(<SpirecountCordBarrierOpenedRow />);
    expect(screen.getByText("Not opened")).toBeTruthy();
    rerender(<SpirecountCordBarrierOpenedRow opened />);
    expect(screen.getByText("Opened")).toBeTruthy();
  });
  it("SpirecountDonationBoxPointedRow", () => {
    const { rerender } = render(<SpirecountDonationBoxPointedRow />);
    expect(screen.getByText("Not pointed out")).toBeTruthy();
    rerender(<SpirecountDonationBoxPointedRow pointed />);
    expect(screen.getByText("Pointed out")).toBeTruthy();
  });
  it("SpirecountTourLeaderNamedRow", () => {
    const { rerender } = render(<SpirecountTourLeaderNamedRow />);
    expect(screen.getByText("Not named")).toBeTruthy();
    rerender(<SpirecountTourLeaderNamedRow named />);
    expect(screen.getByText("Named")).toBeTruthy();
  });
  it("SpirecountStepsLimitAnnouncedRow", () => {
    const { rerender } = render(<SpirecountStepsLimitAnnouncedRow />);
    expect(screen.getByText("Not announced")).toBeTruthy();
    rerender(<SpirecountStepsLimitAnnouncedRow announced />);
    expect(screen.getByText("Announced")).toBeTruthy();
  });
  it("SpirecountStairCounterResetRow", () => {
    const { rerender } = render(<SpirecountStairCounterResetRow />);
    expect(screen.getByText("Not reset")).toBeTruthy();
    rerender(<SpirecountStairCounterResetRow reset />);
    expect(screen.getByText("Reset")).toBeTruthy();
  });
});
