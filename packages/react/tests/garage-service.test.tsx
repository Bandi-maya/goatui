import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ServiceTypePriceRow, MotDueDateRow, DropOffPickUpTimeRow, AdvisoryItemsRow, PartsLabourBreakdownRow, VehicleRegistrationRow, MileageAtServiceRow, MotPassRecordRow, ServiceIntervalReminderRow, WorkshopBayStatusRow, QuoteValidUntilRow, ServiceReminderChannelRow } from "../src";

describe("ServiceTypePriceRow", () => {
  it("shows service, price and detail", () => {
    render(<ServiceTypePriceRow service="Full service" price="$189" detail="Oil included" />);
    expect(screen.getByText("Full service")).toBeInTheDocument();
    expect(screen.getByText("$189")).toBeInTheDocument();
    expect(screen.getByText("Oil included")).toBeInTheDocument();
  });
});
describe("MotDueDateRow", () => {
  it("names each state", () => {
    const { rerender } = render(<MotDueDateRow date="Aug 20" state="valid" />);
    expect(screen.getByText("Valid")).toBeInTheDocument();
    rerender(<MotDueDateRow date="Aug 20" state="dueSoon" />);
    expect(screen.getByText("Due soon")).toBeInTheDocument();
    rerender(<MotDueDateRow date="Aug 20" state="overdue" />);
    expect(screen.getByText("Overdue")).toBeInTheDocument();
  });
});
describe("DropOffPickUpTimeRow", () => {
  it("shows both times", () => {
    render(<DropOffPickUpTimeRow dropOff="8:30 am" pickUp="4:00 pm" />);
    expect(screen.getByText("8:30 am")).toBeInTheDocument();
    expect(screen.getByText("4:00 pm")).toBeInTheDocument();
  });
});
describe("AdvisoryItemsRow", () => {
  it("lists items with a count", () => {
    render(<AdvisoryItemsRow items={[{ name: "Tyre", note: "3 mm" }, { name: "Wipers" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText(/· 2/)).toBeInTheDocument();
    expect(screen.getByText("3 mm")).toBeInTheDocument();
  });
});
describe("PartsLabourBreakdownRow", () => {
  it("shows parts, labour and total", () => {
    render(<PartsLabourBreakdownRow parts="$120" labour="$80" total="$200" />);
    expect(screen.getByText("$120")).toBeInTheDocument();
    expect(screen.getByText("$80")).toBeInTheDocument();
    expect(screen.getByText("$200")).toBeInTheDocument();
  });
});
describe("VehicleRegistrationRow", () => {
  it("shows registration as given", () => {
    render(<VehicleRegistrationRow registration="AB12 CDE" vehicle="Hatchback" />);
    expect(screen.getByText("AB12 CDE")).toBeInTheDocument();
    expect(screen.getByText("Hatchback")).toBeInTheDocument();
  });
});
describe("MileageAtServiceRow", () => {
  it("shows last mileage or First record", () => {
    const { rerender } = render(<MileageAtServiceRow mileage="42,310 miles" previous="30,200 miles" />);
    expect(screen.getByText("Last 30,200 miles")).toBeInTheDocument();
    rerender(<MileageAtServiceRow mileage="12,040 miles" />);
    expect(screen.getByText("First record")).toBeInTheDocument();
  });
});
describe("MotPassRecordRow", () => {
  it("names each result", () => {
    const { rerender } = render(<MotPassRecordRow result="pass" date="Mar 14" />);
    expect(screen.getByText("Pass")).toBeInTheDocument();
    rerender(<MotPassRecordRow result="passAdvisory" date="Mar 14" />);
    expect(screen.getByText("Pass with advisories")).toBeInTheDocument();
    rerender(<MotPassRecordRow result="fail" date="Mar 14" />);
    expect(screen.getByText("Fail")).toBeInTheDocument();
  });
});
describe("ServiceIntervalReminderRow", () => {
  it("says Reminder on or off", () => {
    const { rerender } = render(<ServiceIntervalReminderRow nextDue="Sep 2026" interval="Every 12 months" reminderOn />);
    expect(screen.getByText("Reminder on")).toBeInTheDocument();
    rerender(<ServiceIntervalReminderRow nextDue="Sep 2026" interval="Every 12 months" reminderOn={false} />);
    expect(screen.getByText("Reminder off")).toBeInTheDocument();
  });
});
describe("WorkshopBayStatusRow", () => {
  it("names each stage", () => {
    const { rerender } = render(<WorkshopBayStatusRow stage="waiting" />);
    expect(screen.getByText("Waiting")).toBeInTheDocument();
    rerender(<WorkshopBayStatusRow stage="inBay" job="Brakes" />);
    expect(screen.getByText("In the bay")).toBeInTheDocument();
    expect(screen.getByText("Brakes")).toBeInTheDocument();
    rerender(<WorkshopBayStatusRow stage="finished" />);
    expect(screen.getByText("Work finished")).toBeInTheDocument();
  });
});
describe("QuoteValidUntilRow", () => {
  it("says Quote valid or Quote expired", () => {
    const { rerender } = render(<QuoteValidUntilRow total="$420" validUntil="Mar 31" expired={false} />);
    expect(screen.getByText("Quote valid")).toBeInTheDocument();
    expect(screen.getByText("Valid until Mar 31")).toBeInTheDocument();
    rerender(<QuoteValidUntilRow total="$420" validUntil="Mar 31" expired />);
    expect(screen.getByText("Quote expired")).toBeInTheDocument();
  });
});
describe("ServiceReminderChannelRow", () => {
  it("is a radio group", () => {
    const f = vi.fn();
    render(<ServiceReminderChannelRow value="sms" onValueChange={f} />);
    expect(screen.getByRole("radiogroup")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Text" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: "Email" }));
    expect(f).toHaveBeenCalledWith("email");
  });
});
