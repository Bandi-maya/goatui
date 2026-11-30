import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SeedlibraryPacketCountedRow } from "../src/components/seedlibrary-packet-counted-row";
import { SeedlibraryVarietyLabelledRow } from "../src/components/seedlibrary-variety-labelled-row";
import { SeedlibrarySavedDateWrittenRow } from "../src/components/seedlibrary-saved-date-written-row";
import { SeedlibraryGerminationTestedRow } from "../src/components/seedlibrary-germination-tested-row";
import { SeedlibrarySeedsDriedRow } from "../src/components/seedlibrary-seeds-dried-row";
import { SeedlibraryEnvelopeSealedRow } from "../src/components/seedlibrary-envelope-sealed-row";
import { SeedlibraryDrawerFiledRow } from "../src/components/seedlibrary-drawer-filed-row";
import { SeedlibraryBorrowerCardStampedRow } from "../src/components/seedlibrary-borrower-card-stamped-row";
import { SeedlibraryGrowingNoteAttachedRow } from "../src/components/seedlibrary-growing-note-attached-row";
import { SeedlibraryReturnSeedsPromisedRow } from "../src/components/seedlibrary-return-seeds-promised-row";
import { SeedlibrarySilicaPackAddedRow } from "../src/components/seedlibrary-silica-pack-added-row";
import { SeedlibraryCatalogueEntryUpdatedRow } from "../src/components/seedlibrary-catalogue-entry-updated-row";

describe("seedlibrary lending desk", () => {
  it("SeedlibraryPacketCountedRow", () => {
    const { rerender } = render(<SeedlibraryPacketCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<SeedlibraryPacketCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("SeedlibraryVarietyLabelledRow", () => {
    const { rerender } = render(<SeedlibraryVarietyLabelledRow />);
    expect(screen.getByText("Not labelled")).toBeTruthy();
    rerender(<SeedlibraryVarietyLabelledRow labelled />);
    expect(screen.getByText("Labelled")).toBeTruthy();
  });
  it("SeedlibrarySavedDateWrittenRow", () => {
    const { rerender } = render(<SeedlibrarySavedDateWrittenRow />);
    expect(screen.getByText("Not written")).toBeTruthy();
    rerender(<SeedlibrarySavedDateWrittenRow written />);
    expect(screen.getByText("Written")).toBeTruthy();
  });
  it("SeedlibraryGerminationTestedRow", () => {
    const { rerender } = render(<SeedlibraryGerminationTestedRow />);
    expect(screen.getByText("Not tested")).toBeTruthy();
    rerender(<SeedlibraryGerminationTestedRow tested />);
    expect(screen.getByText("Tested")).toBeTruthy();
  });
  it("SeedlibrarySeedsDriedRow", () => {
    const { rerender } = render(<SeedlibrarySeedsDriedRow />);
    expect(screen.getByText("Not dried")).toBeTruthy();
    rerender(<SeedlibrarySeedsDriedRow dried />);
    expect(screen.getByText("Dried")).toBeTruthy();
  });
  it("SeedlibraryEnvelopeSealedRow", () => {
    const { rerender } = render(<SeedlibraryEnvelopeSealedRow />);
    expect(screen.getByText("Not sealed")).toBeTruthy();
    rerender(<SeedlibraryEnvelopeSealedRow sealed />);
    expect(screen.getByText("Sealed")).toBeTruthy();
  });
  it("SeedlibraryDrawerFiledRow", () => {
    const { rerender } = render(<SeedlibraryDrawerFiledRow />);
    expect(screen.getByText("Not filed")).toBeTruthy();
    rerender(<SeedlibraryDrawerFiledRow filed />);
    expect(screen.getByText("Filed")).toBeTruthy();
  });
  it("SeedlibraryBorrowerCardStampedRow", () => {
    const { rerender } = render(<SeedlibraryBorrowerCardStampedRow />);
    expect(screen.getByText("Not stamped")).toBeTruthy();
    rerender(<SeedlibraryBorrowerCardStampedRow stamped />);
    expect(screen.getByText("Stamped")).toBeTruthy();
  });
  it("SeedlibraryGrowingNoteAttachedRow", () => {
    const { rerender } = render(<SeedlibraryGrowingNoteAttachedRow />);
    expect(screen.getByText("Not attached")).toBeTruthy();
    rerender(<SeedlibraryGrowingNoteAttachedRow attached />);
    expect(screen.getByText("Attached")).toBeTruthy();
  });
  it("SeedlibraryReturnSeedsPromisedRow", () => {
    const { rerender } = render(<SeedlibraryReturnSeedsPromisedRow />);
    expect(screen.getByText("Not promised")).toBeTruthy();
    rerender(<SeedlibraryReturnSeedsPromisedRow promised />);
    expect(screen.getByText("Promised")).toBeTruthy();
  });
  it("SeedlibrarySilicaPackAddedRow", () => {
    const { rerender } = render(<SeedlibrarySilicaPackAddedRow />);
    expect(screen.getByText("Not added")).toBeTruthy();
    rerender(<SeedlibrarySilicaPackAddedRow added />);
    expect(screen.getByText("Added")).toBeTruthy();
  });
  it("SeedlibraryCatalogueEntryUpdatedRow", () => {
    const { rerender } = render(<SeedlibraryCatalogueEntryUpdatedRow />);
    expect(screen.getByText("Not updated")).toBeTruthy();
    rerender(<SeedlibraryCatalogueEntryUpdatedRow updated />);
    expect(screen.getByText("Updated")).toBeTruthy();
  });
});
