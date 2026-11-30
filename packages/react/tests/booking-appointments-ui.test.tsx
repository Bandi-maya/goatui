import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  ServicePickerCard,
  StaffPickerRow,
  BookingConfirmedCard,
  RescheduleCancelRow,
  WaitlistOfferBanner,
  SessionPackTile,
  DepositDueCard,
  IntakeStepHeader,
  NoShowFeeNotice,
  RebookChip,
  VisitReviewPrompt,
  ArrivalCheckinCard,
} from "../src";

describe("ServicePickerCard", () => {
  it("preselects the popular service and reports changes", () => {
    const onSelect = vi.fn();
    render(<ServicePickerCard onSelect={onSelect} />);
    expect((screen.getByLabelText(/signature haircut/i) as HTMLInputElement).checked).toBe(true);
    fireEvent.click(screen.getByLabelText(/cut \+ beard combo/i));
    expect(onSelect).toHaveBeenCalledWith("sv-3");
  });
});

describe("StaffPickerRow", () => {
  it("defaults to anyone free and picks a person", () => {
    const onSelect = vi.fn();
    render(<StaffPickerRow onSelect={onSelect} />);
    expect(screen.getByRole("radio", { name: /anyone free/i }).getAttribute("aria-checked")).toBe("true");
    fireEvent.click(screen.getByRole("radio", { name: /meena/i }));
    expect(onSelect).toHaveBeenCalledWith("st-2");
  });
});

describe("BookingConfirmedCard", () => {
  it("offers both calendar actions", () => {
    const onAdd = vi.fn();
    render(<BookingConfirmedCard onAdd={onAdd} />);
    fireEvent.click(screen.getByRole("button", { name: /add to google calendar/i }));
    fireEvent.click(screen.getByRole("button", { name: /download .ics/i }));
    expect(onAdd).toHaveBeenCalledWith("google");
    expect(onAdd).toHaveBeenCalledWith("ics");
  });
});

describe("RescheduleCancelRow", () => {
  it("fires reschedule and cancel actions", () => {
    const onAction = vi.fn();
    render(<RescheduleCancelRow onAction={onAction} />);
    fireEvent.click(screen.getByRole("button", { name: /reschedule/i }));
    fireEvent.click(screen.getByRole("button", { name: /cancel free/i }));
    expect(onAction).toHaveBeenCalledWith("reschedule");
    expect(onAction).toHaveBeenCalledWith("cancel");
  });
});

describe("WaitlistOfferBanner", () => {
  it("claims the opened slot and confirms inline", () => {
    const onClaim = vi.fn();
    render(<WaitlistOfferBanner onClaim={onClaim} />);
    fireEvent.click(screen.getByRole("button", { name: /claim it/i }));
    expect(onClaim).toHaveBeenCalled();
    expect(screen.getByText(/the slot is yours/i)).toBeTruthy();
  });
});

describe("SessionPackTile", () => {
  it("shows sessions left and the progress value", () => {
    render(<SessionPackTile used={3} total={10} />);
    expect(screen.getByText("7 left")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("3");
  });
});

describe("DepositDueCard", () => {
  it("fires the pay action", () => {
    const onPay = vi.fn();
    render(<DepositDueCard amount={300} onPay={onPay} />);
    fireEvent.click(screen.getByRole("button", { name: /pay rs 300/i }));
    expect(onPay).toHaveBeenCalled();
  });
});

describe("IntakeStepHeader", () => {
  it("fills the step bar up to the current step and goes back", () => {
    const onBack = vi.fn();
    const { container } = render(<IntakeStepHeader step={2} totalSteps={4} onBack={onBack} />);
    expect(container.querySelectorAll(".bg-primary").length).toBeGreaterThanOrEqual(1);
    fireEvent.click(screen.getByRole("button", { name: /previous step/i }));
    expect(onBack).toHaveBeenCalled();
  });
});

describe("NoShowFeeNotice", () => {
  it("reports acknowledgement", () => {
    const onAcknowledge = vi.fn();
    render(<NoShowFeeNotice onAcknowledge={onAcknowledge} />);
    fireEvent.click(screen.getByRole("checkbox", { name: /understand the no-show policy/i }));
    expect(onAcknowledge).toHaveBeenCalledWith(true);
  });
});

describe("RebookChip", () => {
  it("fires onSelect", () => {
    const onSelect = vi.fn();
    render(<RebookChip onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: /book again/i }));
    expect(onSelect).toHaveBeenCalled();
  });
});

describe("VisitReviewPrompt", () => {
  it("rates with stars and confirms inline", () => {
    const onRate = vi.fn();
    render(<VisitReviewPrompt onRate={onRate} />);
    fireEvent.click(screen.getByRole("radio", { name: "5 stars" }));
    expect(onRate).toHaveBeenCalledWith(5);
    expect(screen.getByText(/thanks for the 5-star rating/i)).toBeTruthy();
  });
});

describe("ArrivalCheckinCard", () => {
  it("checks in and swaps to the confirmed state", () => {
    const onCheckin = vi.fn();
    render(<ArrivalCheckinCard onCheckin={onCheckin} />);
    fireEvent.click(screen.getByRole("button", { name: /i'm here/i }));
    expect(onCheckin).toHaveBeenCalled();
    expect(screen.getByText(/you're checked in/i)).toBeTruthy();
  });
});
