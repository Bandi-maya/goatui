import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PoolLaneTypeRow } from "../src/components/pool-lane-type-row";
import { PoolLifeguardOnDutyRow } from "../src/components/pool-lifeguard-on-duty-row";
import { PoolLessonLevelRow } from "../src/components/pool-lesson-level-row";
import { PoolFamilySessionRow } from "../src/components/pool-family-session-row";
import { PoolChangingVillageRow } from "../src/components/pool-changing-village-row";
import { PoolSwimCapRuleRow } from "../src/components/pool-swim-cap-rule-row";
import { PoolShowerBeforeEntryRow } from "../src/components/pool-shower-before-entry-row";
import { PoolTowelHireRow } from "../src/components/pool-towel-hire-row";
import { PoolAccessLiftRow } from "../src/components/pool-access-lift-row";
import { PoolFloatsAndAidsRow } from "../src/components/pool-floats-and-aids-row";
import { PoolCoachRatioRow } from "../src/components/pool-coach-ratio-row";
import { PoolBuddyPolicyRow } from "../src/components/pool-buddy-policy-row";

describe("swimming pool", () => {
  it("PoolLaneTypeRow", () => {
    const { rerender } = render(<PoolLaneTypeRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<PoolLaneTypeRow open={false} />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("PoolLifeguardOnDutyRow", () => {
    const { rerender } = render(<PoolLifeguardOnDutyRow />);
    expect(screen.getByText("On duty")).toBeTruthy();
    rerender(<PoolLifeguardOnDutyRow onDuty={false} />);
    expect(screen.getByText("Off duty")).toBeTruthy();
  });
  it("PoolLessonLevelRow", () => {
    const { rerender } = render(<PoolLessonLevelRow />);
    expect(screen.getByText("Waiting list")).toBeTruthy();
    rerender(<PoolLessonLevelRow enrolled />);
    expect(screen.getByText("Enrolled")).toBeTruthy();
  });
  it("PoolFamilySessionRow", () => {
    const { rerender } = render(<PoolFamilySessionRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<PoolFamilySessionRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("PoolChangingVillageRow", () => {
    const { rerender } = render(<PoolChangingVillageRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<PoolChangingVillageRow open={false} />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("PoolSwimCapRuleRow", () => {
    const { rerender } = render(<PoolSwimCapRuleRow />);
    expect(screen.getByText("Optional")).toBeTruthy();
    rerender(<PoolSwimCapRuleRow required />);
    expect(screen.getByText("Required")).toBeTruthy();
  });
  it("PoolShowerBeforeEntryRow", () => {
    const { rerender } = render(<PoolShowerBeforeEntryRow />);
    expect(screen.getByText("Not in force")).toBeTruthy();
    rerender(<PoolShowerBeforeEntryRow inForce />);
    expect(screen.getByText("In force")).toBeTruthy();
  });
  it("PoolTowelHireRow", () => {
    const { rerender } = render(<PoolTowelHireRow />);
    expect(screen.getByText("Unavailable")).toBeTruthy();
    rerender(<PoolTowelHireRow available />);
    expect(screen.getByText("Available")).toBeTruthy();
  });
  it("PoolAccessLiftRow", () => {
    const { rerender } = render(<PoolAccessLiftRow />);
    expect(screen.getByText("Out of service")).toBeTruthy();
    rerender(<PoolAccessLiftRow working />);
    expect(screen.getByText("Working")).toBeTruthy();
  });
  it("PoolFloatsAndAidsRow", () => {
    const { rerender } = render(<PoolFloatsAndAidsRow />);
    expect(screen.getByText("Stored")).toBeTruthy();
    rerender(<PoolFloatsAndAidsRow out />);
    expect(screen.getByText("Out")).toBeTruthy();
  });
  it("PoolCoachRatioRow", () => {
    const { rerender } = render(<PoolCoachRatioRow />);
    expect(screen.getByText("Not met")).toBeTruthy();
    rerender(<PoolCoachRatioRow met />);
    expect(screen.getByText("Met")).toBeTruthy();
  });
  it("PoolBuddyPolicyRow", () => {
    const { rerender } = render(<PoolBuddyPolicyRow />);
    expect(screen.getByText("Not applied")).toBeTruthy();
    rerender(<PoolBuddyPolicyRow applied />);
    expect(screen.getByText("Applied")).toBeTruthy();
  });
});
