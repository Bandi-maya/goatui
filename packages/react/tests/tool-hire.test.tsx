import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HireItemDayRateRow, HalfDayFullDayRow, DepositIdCheckRow, FuelConsumablesRow, DamageCleaningFeeRow, HirePeriodCalendarRow, LateReturnChargeRow, DepotAvailabilityRow, OperatorGuideNoteRow, HireTransportFitRow, DamageWaiverCoverRow, AttachmentIncludedRow } from "../src";

describe("HireItemDayRateRow", () => {
  it("shows day and week rates", () => {
    render(<HireItemDayRateRow item="Hedge trimmer" dayRate="$38" weekRate="$150" />);
    expect(screen.getByText("$38 per day")).toBeInTheDocument();
    expect(screen.getByText("Week $150")).toBeInTheDocument();
  });
});
describe("HalfDayFullDayRow", () => {
  it("is a radio group", () => {
    const f = vi.fn();
    render(<HalfDayFullDayRow value="half" halfPrice="$24" fullPrice="$38" onValueChange={f} />);
    expect(screen.getByRole("radio", { name: /Half day/ })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: /Full day/ }));
    expect(f).toHaveBeenCalledWith("full");
  });
});
describe("DepositIdCheckRow", () => {
  it("says ID checked or ID needed", () => {
    const { rerender } = render(<DepositIdCheckRow deposit="$100" idChecked={false} />);
    expect(screen.getByText("ID needed")).toBeInTheDocument();
    expect(screen.getByText("$100")).toBeInTheDocument();
    rerender(<DepositIdCheckRow deposit="$100" idChecked />);
    expect(screen.getByText("ID checked")).toBeInTheDocument();
  });
});
describe("FuelConsumablesRow", () => {
  it("writes each term", () => {
    const { rerender } = render(<FuelConsumablesRow item="Chainsaw" detail="Fuel mix, 1 litre" terms="supplied" />);
    expect(screen.getByText("Supplied")).toBeInTheDocument();
    rerender(<FuelConsumablesRow item="x" detail="y" terms="returnFull" />);
    expect(screen.getByText("Return full")).toBeInTheDocument();
    rerender(<FuelConsumablesRow item="x" detail="y" terms="charged" />);
    expect(screen.getByText("Charged on return")).toBeInTheDocument();
  });
});
describe("DamageCleaningFeeRow", () => {
  it("says Fees applied or No fees", () => {
    const { rerender } = render(<DamageCleaningFeeRow damage="$0.00" cleaning="$15.00" applied />);
    expect(screen.getByText("Fees applied")).toBeInTheDocument();
    expect(screen.getByText("Damage $0.00 · cleaning $15.00")).toBeInTheDocument();
    rerender(<DamageCleaningFeeRow damage="$0.00" cleaning="$0.00" applied={false} />);
    expect(screen.getByText("No fees")).toBeInTheDocument();
  });
});
describe("HirePeriodCalendarRow", () => {
  it("shows the range and days", () => {
    const { rerender } = render(<HirePeriodCalendarRow from="Sat, Mar 8" to="Mon, Mar 10" days={3} />);
    expect(screen.getByText("Sat, Mar 8 to Mon, Mar 10")).toBeInTheDocument();
    expect(screen.getByText("3 days")).toBeInTheDocument();
    rerender(<HirePeriodCalendarRow from="a" to="b" days={1} />);
    expect(screen.getByText("1 day")).toBeInTheDocument();
  });
});
describe("LateReturnChargeRow", () => {
  it("says on time or hours late", () => {
    const { rerender } = render(<LateReturnChargeRow hoursLate={0} />);
    expect(screen.getByText("Returned on time")).toBeInTheDocument();
    rerender(<LateReturnChargeRow hoursLate={3} charge="$19" />);
    expect(screen.getByText("3 hours late")).toBeInTheDocument();
    expect(screen.getByText("Late charge $19")).toBeInTheDocument();
    rerender(<LateReturnChargeRow hoursLate={1} />);
    expect(screen.getByText("1 hour late")).toBeInTheDocument();
  });
});
describe("DepotAvailabilityRow", () => {
  it("says stock level in words", () => {
    const { rerender } = render(<DepotAvailabilityRow depot="North depot" inStock={5} />);
    expect(screen.getByText("In stock")).toBeInTheDocument();
    expect(screen.getByText("5 units")).toBeInTheDocument();
    rerender(<DepotAvailabilityRow depot="x" inStock={1} />);
    expect(screen.getByText("Low stock")).toBeInTheDocument();
    rerender(<DepotAvailabilityRow depot="x" inStock={0} />);
    expect(screen.getByText("Out of stock")).toBeInTheDocument();
  });
});
describe("OperatorGuideNoteRow", () => {
  it("opens the guide", () => {
    const f = vi.fn();
    render(<OperatorGuideNoteRow guide="Hedge trimmer guide" note="Two pages" onOpen={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Open guide: Hedge trimmer guide" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("HireTransportFitRow", () => {
  it("says car or trailer", () => {
    const { rerender } = render(<HireTransportFitRow item="Strimmer" fit="Fits in a hatchback" />);
    expect(screen.getByText("Fits in a car")).toBeInTheDocument();
    rerender(<HireTransportFitRow item="Turf cutter" fit="Needs a van" needsTrailer />);
    expect(screen.getByText("Trailer or van needed")).toBeInTheDocument();
  });
});
describe("DamageWaiverCoverRow", () => {
  it("says Included or Not included", () => {
    const { rerender } = render(<DamageWaiverCoverRow included excess="$75 excess" />);
    expect(screen.getByText("Included")).toBeInTheDocument();
    expect(screen.getByText("$75 excess")).toBeInTheDocument();
    rerender(<DamageWaiverCoverRow included={false} />);
    expect(screen.getByText("Not included")).toBeInTheDocument();
  });
});
describe("AttachmentIncludedRow", () => {
  it("says Included or the extra price", () => {
    const { rerender } = render(<AttachmentIncludedRow attachment="Collection bag" />);
    expect(screen.getByText("Included")).toBeInTheDocument();
    rerender(<AttachmentIncludedRow attachment="Extension pole" extraPrice="$6" />);
    expect(screen.getByText("Extra $6")).toBeInTheDocument();
  });
});
