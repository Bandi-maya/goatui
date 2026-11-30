import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SkihireShoeSizeRecordedRow } from "../src/components/skihire-shoe-size-recorded-row";
import { SkihireFootLengthMeasuredRow } from "../src/components/skihire-foot-length-measured-row";
import { SkihireShellFitCheckedRow } from "../src/components/skihire-shell-fit-checked-row";
import { SkihireLinerMoldedRow } from "../src/components/skihire-liner-molded-row";
import { SkihireBucklesAdjustedRow } from "../src/components/skihire-buckles-adjusted-row";
import { SkihireFlexSettingSetRow } from "../src/components/skihire-flex-setting-set-row";
import { SkihireSoleLengthMatchedRow } from "../src/components/skihire-sole-length-matched-row";
import { SkihireReleaseSettingEnteredRow } from "../src/components/skihire-release-setting-entered-row";
import { SkihireSkierWeightEnteredRow } from "../src/components/skihire-skier-weight-entered-row";
import { SkihireAbilityLevelNotedRow } from "../src/components/skihire-ability-level-noted-row";
import { SkihireBootBagHandedRow } from "../src/components/skihire-boot-bag-handed-row";
import { SkihireRentalTagAttachedRow } from "../src/components/skihire-rental-tag-attached-row";

describe("ski rental shop boot fitting desk", () => {
  it("SkihireShoeSizeRecordedRow", () => {
    const { rerender } = render(<SkihireShoeSizeRecordedRow />);
    expect(screen.getByText("Not recorded")).toBeTruthy();
    rerender(<SkihireShoeSizeRecordedRow recorded />);
    expect(screen.getByText("Recorded")).toBeTruthy();
  });
  it("SkihireFootLengthMeasuredRow", () => {
    const { rerender } = render(<SkihireFootLengthMeasuredRow />);
    expect(screen.getByText("Not measured")).toBeTruthy();
    rerender(<SkihireFootLengthMeasuredRow measured />);
    expect(screen.getByText("Measured")).toBeTruthy();
  });
  it("SkihireShellFitCheckedRow", () => {
    const { rerender } = render(<SkihireShellFitCheckedRow />);
    expect(screen.getByText("Shell not checked")).toBeTruthy();
    rerender(<SkihireShellFitCheckedRow shellChecked />);
    expect(screen.getByText("Shell checked")).toBeTruthy();
  });
  it("SkihireLinerMoldedRow", () => {
    const { rerender } = render(<SkihireLinerMoldedRow />);
    expect(screen.getByText("Not molded")).toBeTruthy();
    rerender(<SkihireLinerMoldedRow molded />);
    expect(screen.getByText("Molded")).toBeTruthy();
  });
  it("SkihireBucklesAdjustedRow", () => {
    const { rerender } = render(<SkihireBucklesAdjustedRow />);
    expect(screen.getByText("Not adjusted")).toBeTruthy();
    rerender(<SkihireBucklesAdjustedRow adjusted />);
    expect(screen.getByText("Adjusted")).toBeTruthy();
  });
  it("SkihireFlexSettingSetRow", () => {
    const { rerender } = render(<SkihireFlexSettingSetRow />);
    expect(screen.getByText("Flex not set")).toBeTruthy();
    rerender(<SkihireFlexSettingSetRow flexSet />);
    expect(screen.getByText("Flex set")).toBeTruthy();
  });
  it("SkihireSoleLengthMatchedRow", () => {
    const { rerender } = render(<SkihireSoleLengthMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<SkihireSoleLengthMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("SkihireReleaseSettingEnteredRow", () => {
    const { rerender } = render(<SkihireReleaseSettingEnteredRow />);
    expect(screen.getByText("Not entered")).toBeTruthy();
    rerender(<SkihireReleaseSettingEnteredRow entered />);
    expect(screen.getByText("Entered")).toBeTruthy();
  });
  it("SkihireSkierWeightEnteredRow", () => {
    const { rerender } = render(<SkihireSkierWeightEnteredRow />);
    expect(screen.getByText("Weight not entered")).toBeTruthy();
    rerender(<SkihireSkierWeightEnteredRow weightEntered />);
    expect(screen.getByText("Weight entered")).toBeTruthy();
  });
  it("SkihireAbilityLevelNotedRow", () => {
    const { rerender } = render(<SkihireAbilityLevelNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<SkihireAbilityLevelNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("SkihireBootBagHandedRow", () => {
    const { rerender } = render(<SkihireBootBagHandedRow />);
    expect(screen.getByText("Not handed over")).toBeTruthy();
    rerender(<SkihireBootBagHandedRow handed />);
    expect(screen.getByText("Handed over")).toBeTruthy();
  });
  it("SkihireRentalTagAttachedRow", () => {
    const { rerender } = render(<SkihireRentalTagAttachedRow />);
    expect(screen.getByText("Not tagged")).toBeTruthy();
    rerender(<SkihireRentalTagAttachedRow tagged />);
    expect(screen.getByText("Tagged")).toBeTruthy();
  });
});
