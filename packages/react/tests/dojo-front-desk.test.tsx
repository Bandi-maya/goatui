import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { DojoShoesRemovedRow } from "../src/components/dojo-shoes-removed-row";
import { DojoUniformSizeCheckedRow } from "../src/components/dojo-uniform-size-checked-row";
import { DojoParentConsentSeenRow } from "../src/components/dojo-parent-consent-seen-row";
import { DojoGradingFormHandedRow } from "../src/components/dojo-grading-form-handed-row";
import { DojoStripeAwardedRow } from "../src/components/dojo-stripe-awarded-row";
import { DojoSparringGearIssuedRow } from "../src/components/dojo-sparring-gear-issued-row";
import { DojoMouthguardBoxedRow } from "../src/components/dojo-mouthguard-boxed-row";
import { DojoMatsMoppedRow } from "../src/components/dojo-mats-mopped-row";
import { DojoFirstAidKitCheckedRow } from "../src/components/dojo-first-aid-kit-checked-row";
import { DojoCertificateFramedRow } from "../src/components/dojo-certificate-framed-row";
import { DojoBreakingBoardsSetRow } from "../src/components/dojo-breaking-boards-set-row";
import { DojoWaterRefilledRow } from "../src/components/dojo-water-refilled-row";

describe("windscreen repair workshop desk", () => {
  it("DojoShoesRemovedRow", () => {
    const { rerender } = render(<DojoShoesRemovedRow />);
    expect(screen.getByText("Not removed")).toBeTruthy();
    rerender(<DojoShoesRemovedRow removed />);
    expect(screen.getByText("Removed")).toBeTruthy();
  });
  it("DojoUniformSizeCheckedRow", () => {
    const { rerender } = render(<DojoUniformSizeCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<DojoUniformSizeCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("DojoParentConsentSeenRow", () => {
    const { rerender } = render(<DojoParentConsentSeenRow />);
    expect(screen.getByText("Not seen")).toBeTruthy();
    rerender(<DojoParentConsentSeenRow seen />);
    expect(screen.getByText("Seen")).toBeTruthy();
  });
  it("DojoGradingFormHandedRow", () => {
    const { rerender } = render(<DojoGradingFormHandedRow />);
    expect(screen.getByText("Not handed")).toBeTruthy();
    rerender(<DojoGradingFormHandedRow handed />);
    expect(screen.getByText("Handed")).toBeTruthy();
  });
  it("DojoStripeAwardedRow", () => {
    const { rerender } = render(<DojoStripeAwardedRow />);
    expect(screen.getByText("Not awarded")).toBeTruthy();
    rerender(<DojoStripeAwardedRow awarded />);
    expect(screen.getByText("Awarded")).toBeTruthy();
  });
  it("DojoSparringGearIssuedRow", () => {
    const { rerender } = render(<DojoSparringGearIssuedRow />);
    expect(screen.getByText("Not issued")).toBeTruthy();
    rerender(<DojoSparringGearIssuedRow issued />);
    expect(screen.getByText("Issued")).toBeTruthy();
  });
  it("DojoMouthguardBoxedRow", () => {
    const { rerender } = render(<DojoMouthguardBoxedRow />);
    expect(screen.getByText("Not boxed")).toBeTruthy();
    rerender(<DojoMouthguardBoxedRow boxed />);
    expect(screen.getByText("Boxed")).toBeTruthy();
  });
  it("DojoMatsMoppedRow", () => {
    const { rerender } = render(<DojoMatsMoppedRow />);
    expect(screen.getByText("Not mopped")).toBeTruthy();
    rerender(<DojoMatsMoppedRow mopped />);
    expect(screen.getByText("Mopped")).toBeTruthy();
  });
  it("DojoFirstAidKitCheckedRow", () => {
    const { rerender } = render(<DojoFirstAidKitCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<DojoFirstAidKitCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("DojoCertificateFramedRow", () => {
    const { rerender } = render(<DojoCertificateFramedRow />);
    expect(screen.getByText("Not framed")).toBeTruthy();
    rerender(<DojoCertificateFramedRow framed />);
    expect(screen.getByText("Framed")).toBeTruthy();
  });
  it("DojoBreakingBoardsSetRow", () => {
    const { rerender } = render(<DojoBreakingBoardsSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<DojoBreakingBoardsSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("DojoWaterRefilledRow", () => {
    const { rerender } = render(<DojoWaterRefilledRow />);
    expect(screen.getByText("Not refilled")).toBeTruthy();
    rerender(<DojoWaterRefilledRow refilled />);
    expect(screen.getByText("Refilled")).toBeTruthy();
  });
});
