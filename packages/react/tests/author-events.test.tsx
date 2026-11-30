import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { AuthorEventTimeRow } from "../src/components/author-event-time-row";
import { PreOrderSignedCopyRow } from "../src/components/pre-order-signed-copy-row";
import { BookBundlePriceRow } from "../src/components/book-bundle-price-row";
import { ReadingExcerptPreviewRow } from "../src/components/reading-excerpt-preview-row";
import { QAndAQuestionSubmitRow } from "../src/components/q-and-a-question-submit-row";
import { BookLimitPerPersonRow } from "../src/components/book-limit-per-person-row";
import { PostEventShippingRow } from "../src/components/post-event-shipping-row";
import { AuthorBioIntroRow } from "../src/components/author-bio-intro-row";
import { SigningPenColourOptionRow } from "../src/components/signing-pen-colour-option-row";
import { PhotoWithAuthorSlotRow } from "../src/components/photo-with-author-slot-row";
import { BookmarkGiftAddOnRow } from "../src/components/bookmark-gift-add-on-row";
import { EventDoorsOpenNoteRow } from "../src/components/event-doors-open-note-row";

describe("author events", () => {
  it("event time open or sold out", () => {
    const { rerender } = render(<AuthorEventTimeRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<AuthorEventTimeRow soldOut />);
    expect(screen.getByText("Sold out")).toBeTruthy();
  });
  it("pre order toggles", () => {
    const fn = vi.fn();
    render(<PreOrderSignedCopyRow onAddedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Added" })).toBeTruthy();
  });
  it("bundle select", () => {
    const fn = vi.fn();
    render(<BookBundlePriceRow onSelectedChange={fn} />);
    expect(screen.getByText("$42")).toBeTruthy();
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("excerpt reading time", () => {
    render(<ReadingExcerptPreviewRow minutes={5} />);
    expect(screen.getByText("5 min read")).toBeTruthy();
  });
  it("question submit", () => {
    const fn = vi.fn();
    render(<QAndAQuestionSubmitRow onSubmitQuestion={fn} maxLength={50} />);
    const btn = screen.getByRole("button", { name: "Submit" }) as HTMLButtonElement;
    expect(btn.disabled).toBe(true);
    fireEvent.change(screen.getByLabelText("Ask the author"), { target: { value: " Why a lighthouse? " } });
    expect(screen.getByText("19 of 50")).toBeTruthy();
    fireEvent.click(btn);
    expect(fn).toHaveBeenCalledWith("Why a lighthouse?");
    expect(screen.getByText("Question sent")).toBeTruthy();
  });
  it("limit stepper stops at cap", () => {
    const fn = vi.fn();
    render(<BookLimitPerPersonRow limit={2} count={1} onCountChange={fn} />);
    fireEvent.click(screen.getByLabelText("More copies"));
    expect(fn).toHaveBeenCalledWith(2);
    expect((screen.getByLabelText("More copies") as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Limit of 2 reached")).toBeTruthy();
  });
  it("shipping select", () => {
    const fn = vi.fn();
    render(<PostEventShippingRow onSelectedChange={fn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("bio badge", () => {
    render(<AuthorBioIntroRow badge="Bestseller" />);
    expect(screen.getByText("Bestseller")).toBeTruthy();
  });
  it("pen select", () => {
    const fn = vi.fn();
    render(<SigningPenColourOptionRow onSelectedChange={fn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("photo slot open or full", () => {
    const fn = vi.fn();
    const { rerender } = render(<PhotoWithAuthorSlotRow onChoose={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Choose" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<PhotoWithAuthorSlotRow full />);
    expect(screen.getByText("Full")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("bookmark add on", () => {
    const fn = vi.fn();
    render(<BookmarkGiftAddOnRow onAddedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("doors open state", () => {
    const { rerender } = render(<EventDoorsOpenNoteRow />);
    expect(screen.getByText("Not yet open")).toBeTruthy();
    rerender(<EventDoorsOpenNoteRow open />);
    expect(screen.getByText("Doors open")).toBeTruthy();
  });
});
