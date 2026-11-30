import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CloakroomCoatHungRow } from "../src/components/cloakroom-coat-hung-row";
import { CloakroomUmbrellaSleevedRow } from "../src/components/cloakroom-umbrella-sleeved-row";
import { CloakroomBackpackSizeCheckedRow } from "../src/components/cloakroom-backpack-size-checked-row";
import { CloakroomHelmetShelvedRow } from "../src/components/cloakroom-helmet-shelved-row";
import { CloakroomPushchairFoldedRow } from "../src/components/cloakroom-pushchair-folded-row";
import { CloakroomFragileFlaggedRow } from "../src/components/cloakroom-fragile-flagged-row";
import { CloakroomStubTornRow } from "../src/components/cloakroom-stub-torn-row";
import { CloakroomFeeCollectedRow } from "../src/components/cloakroom-fee-collected-row";
import { CloakroomItemCountConfirmedRow } from "../src/components/cloakroom-item-count-confirmed-row";
import { CloakroomClosingTimePostedRow } from "../src/components/cloakroom-closing-time-posted-row";
import { CloakroomLostStubRecordedRow } from "../src/components/cloakroom-lost-stub-recorded-row";
import { CloakroomCollectionHandedBackRow } from "../src/components/cloakroom-collection-handed-back-row";

describe("museum cloakroom counter", () => {
  it("CloakroomCoatHungRow", () => {
    const { rerender } = render(<CloakroomCoatHungRow />);
    expect(screen.getByText("Not hung")).toBeTruthy();
    rerender(<CloakroomCoatHungRow hung />);
    expect(screen.getByText("Hung")).toBeTruthy();
  });
  it("CloakroomUmbrellaSleevedRow", () => {
    const { rerender } = render(<CloakroomUmbrellaSleevedRow />);
    expect(screen.getByText("Not sleeved")).toBeTruthy();
    rerender(<CloakroomUmbrellaSleevedRow sleeved />);
    expect(screen.getByText("Sleeved")).toBeTruthy();
  });
  it("CloakroomBackpackSizeCheckedRow", () => {
    const { rerender } = render(<CloakroomBackpackSizeCheckedRow />);
    expect(screen.getByText("Size not checked")).toBeTruthy();
    rerender(<CloakroomBackpackSizeCheckedRow sizeChecked />);
    expect(screen.getByText("Size checked")).toBeTruthy();
  });
  it("CloakroomHelmetShelvedRow", () => {
    const { rerender } = render(<CloakroomHelmetShelvedRow />);
    expect(screen.getByText("Not shelved")).toBeTruthy();
    rerender(<CloakroomHelmetShelvedRow shelved />);
    expect(screen.getByText("Shelved")).toBeTruthy();
  });
  it("CloakroomPushchairFoldedRow", () => {
    const { rerender } = render(<CloakroomPushchairFoldedRow />);
    expect(screen.getByText("Not folded")).toBeTruthy();
    rerender(<CloakroomPushchairFoldedRow folded />);
    expect(screen.getByText("Folded")).toBeTruthy();
  });
  it("CloakroomFragileFlaggedRow", () => {
    const { rerender } = render(<CloakroomFragileFlaggedRow />);
    expect(screen.getByText("Not flagged")).toBeTruthy();
    rerender(<CloakroomFragileFlaggedRow flagged />);
    expect(screen.getByText("Flagged")).toBeTruthy();
  });
  it("CloakroomStubTornRow", () => {
    const { rerender } = render(<CloakroomStubTornRow />);
    expect(screen.getByText("Not torn")).toBeTruthy();
    rerender(<CloakroomStubTornRow torn />);
    expect(screen.getByText("Torn")).toBeTruthy();
  });
  it("CloakroomFeeCollectedRow", () => {
    const { rerender } = render(<CloakroomFeeCollectedRow />);
    expect(screen.getByText("Not collected")).toBeTruthy();
    rerender(<CloakroomFeeCollectedRow collected />);
    expect(screen.getByText("Collected")).toBeTruthy();
  });
  it("CloakroomItemCountConfirmedRow", () => {
    const { rerender } = render(<CloakroomItemCountConfirmedRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<CloakroomItemCountConfirmedRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("CloakroomClosingTimePostedRow", () => {
    const { rerender } = render(<CloakroomClosingTimePostedRow />);
    expect(screen.getByText("Not posted")).toBeTruthy();
    rerender(<CloakroomClosingTimePostedRow posted />);
    expect(screen.getByText("Posted")).toBeTruthy();
  });
  it("CloakroomLostStubRecordedRow", () => {
    const { rerender } = render(<CloakroomLostStubRecordedRow />);
    expect(screen.getByText("Not recorded")).toBeTruthy();
    rerender(<CloakroomLostStubRecordedRow recorded />);
    expect(screen.getByText("Recorded")).toBeTruthy();
  });
  it("CloakroomCollectionHandedBackRow", () => {
    const { rerender } = render(<CloakroomCollectionHandedBackRow />);
    expect(screen.getByText("Not handed back")).toBeTruthy();
    rerender(<CloakroomCollectionHandedBackRow handedBack />);
    expect(screen.getByText("Handed back")).toBeTruthy();
  });
});
