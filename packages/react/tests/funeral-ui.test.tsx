import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  IntoCareStatusRow,
  DirectCremationOptionRow,
  AshesCollectionRow,
  CoronerCaseRow,
  FaithCustomsRow,
  BearerArrangementRow,
  HearseChoiceRow,
  FuneralLivestreamAccessRow,
  DressWishesRow,
  CoffinSigningRow,
  ChildAttendanceGuideRow,
  BereavementSupportRow,
} from "../src";

describe("funeral home and cremation arrangements UI", () => {
  it("IntoCareStatusRow confirms the care plainly", () => {
    render(<IntoCareStatusRow />);
    expect(screen.getByText(/arthur bell was brought into our care/i)).toBeInTheDocument();
    expect(screen.getByText(/resting at our chapel of rest/i)).toBeInTheDocument();
    expect(screen.getByText(/answered day and night/i)).toBeInTheDocument();
  });

  it("DirectCremationOptionRow chooses the option", () => {
    const onChoose = vi.fn();
    render(<DirectCremationOptionRow onChoose={onChoose} />);
    expect(screen.getByText(/£1,295/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /choose this option/i }));
    expect(onChoose).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/arranger will confirm the paperwork/i)).toBeInTheDocument();
  });

  it("AshesCollectionRow plans the visit", () => {
    render(<AshesCollectionRow />);
    expect(screen.getByText(/bring photo id/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /let us know when you'll come/i }));
    expect(screen.getByText(/ready for you at the desk/i)).toBeInTheDocument();
  });

  it("CoronerCaseRow expands the explainer", () => {
    render(<CoronerCaseRow />);
    fireEvent.click(screen.getByRole("button", { name: /what does this mean/i }));
    expect(screen.getByText(/routine and nobody is in trouble/i)).toBeInTheDocument();
  });

  it("FaithCustomsRow notes the selected customs", () => {
    const onSave = vi.fn();
    render(<FaithCustomsRow onSave={onSave} />);
    fireEvent.click(screen.getByRole("button", { name: /a faith leader present/i }));
    fireEvent.click(screen.getByRole("button", { name: /no embalming/i }));
    fireEvent.click(screen.getByRole("button", { name: /note these for the arranger/i }));
    expect(onSave).toHaveBeenCalledWith(["A faith leader present", "No embalming"]);
    expect(screen.getByText(/make sure each of these is honoured/i)).toBeInTheDocument();
  });

  it("BearerArrangementRow records the choice", () => {
    const onChoose = vi.fn();
    render(<BearerArrangementRow onChoose={onChoose} />);
    fireEvent.click(screen.getByRole("button", { name: /family and friends/i }));
    expect(onChoose).toHaveBeenCalledWith("family");
    expect(screen.getByText(/guide the bearers on the day/i)).toBeInTheDocument();
  });

  it("HearseChoiceRow notes the hearse", () => {
    render(<HearseChoiceRow />);
    fireEvent.click(screen.getByRole("button", { name: /horse-drawn/i }));
    expect(screen.getByText(/horse-drawn noted for the day/i)).toBeInTheDocument();
  });

  it("FuneralLivestreamAccessRow copies the link", () => {
    render(<FuneralLivestreamAccessRow />);
    fireEvent.click(screen.getByRole("button", { name: /copy link/i }));
    expect(screen.getByText(/opens ten minutes before/i)).toBeInTheDocument();
  });

  it("DressWishesRow notes the wish", () => {
    render(<DressWishesRow />);
    fireEvent.click(screen.getByRole("button", { name: /note this for me/i }));
    expect(screen.getByText(/sit with your service details/i)).toBeInTheDocument();
  });

  it("CoffinSigningRow counts the joining guest", () => {
    render(<CoffinSigningRow />);
    expect(screen.getByText(/12 messages/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /i'd like to write a message/i }));
    expect(screen.getByText(/13 messages/i)).toBeInTheDocument();
    expect(screen.getByText(/pens are on the table/i)).toBeInTheDocument();
  });

  it("ChildAttendanceGuideRow shows the tips", () => {
    render(<ChildAttendanceGuideRow />);
    fireEvent.click(screen.getByRole("button", { name: /guidance for parents/i }));
    expect(screen.getByText(/placing a drawing/i)).toBeInTheDocument();
  });

  it("BereavementSupportRow saves the details", () => {
    render(<BereavementSupportRow />);
    expect(screen.getByText(/0808 808 1677/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /save these details/i }));
    expect(screen.getByText(/with your other documents/i)).toBeInTheDocument();
  });
});
