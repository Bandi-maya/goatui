import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { GuestRsvpRow } from "../src/components/guest-rsvp-row";
import { SeatingTableTile } from "../src/components/seating-table-tile";
import { VendorBookingRow } from "../src/components/vendor-booking-row";
import { BudgetCategoryRow } from "../src/components/budget-category-row";
import { RunOfDayRow } from "../src/components/run-of-day-row";
import { FittingAppointmentRow } from "../src/components/fitting-appointment-row";
import { TastingChoiceRow } from "../src/components/tasting-choice-row";
import { HoneymoonCountdownTile } from "../src/components/honeymoon-countdown-tile";
import { RegistryItemRow } from "../src/components/registry-item-row";
import { PlaylistRequestRow } from "../src/components/playlist-request-row";
import { InviteStatusChip } from "../src/components/invite-status-chip";
import { ChecklistMonthRow } from "../src/components/checklist-month-row";

describe("wedding family", () => {
  it("GuestRsvpRow records an answer and says how many seats it holds", () => {
    const fn = vi.fn();
    render(<GuestRsvpRow guest="Okafor family" party={4} onValueChange={fn} />);
    expect(screen.getByText("No answer yet")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Coming" }));
    expect(screen.getByText("4 seats held")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Can't come" }));
    expect(screen.getByText("No seats held")).toBeTruthy();
    expect(fn).toHaveBeenLastCalledWith("no");
  });
  it("SeatingTableTile counts seated guests and says Full", () => {
    const { rerender } = render(<SeatingTableTile table="Table 4" seats={4} guests={["A", "B"]} />);
    expect(screen.getByText("2 of 4 seated")).toBeTruthy();
    expect(screen.getByRole("img", { name: "Table 4: 2 of 4 seats taken" })).toBeTruthy();
    rerender(<SeatingTableTile table="Table 4" seats={2} guests={["A", "B"]} />);
    expect(screen.getByText("Full")).toBeTruthy();
  });
  it("VendorBookingRow shows the status word and the action that fits it", () => {
    const fn = vi.fn();
    const { rerender } = render(<VendorBookingRow vendor="Fernhill" role="Florist" status="quoted" price="$1,800" deposit="Deposit due 3 Mar" onAction={fn} />);
    expect(screen.getByText("Quote in")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Book" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<VendorBookingRow vendor="Fernhill" role="Florist" status="booked" price="$1,800" />);
    expect(screen.getByRole("button", { name: "View contract" })).toBeTruthy();
    rerender(<VendorBookingRow vendor="Fernhill" role="Florist" status="contacted" price="$1,800" />);
    expect(screen.getByRole("button", { name: "Ask for quote" })).toBeTruthy();
  });
  it("BudgetCategoryRow says amount left, on budget or over by", () => {
    const { rerender } = render(<BudgetCategoryRow category="Venue" planned={6000} spent={4500} />);
    expect(screen.getByText("$1,500 left")).toBeTruthy();
    rerender(<BudgetCategoryRow category="Venue" planned={1500} spent={1800} />);
    expect(screen.getByText("Over by $300")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("1500");
    rerender(<BudgetCategoryRow category="Venue" planned={1200} spent={1200} />);
    expect(screen.getByText("On budget")).toBeTruthy();
  });
  it("RunOfDayRow words its stage and marks the current step", () => {
    const { container } = render(<ol><RunOfDayRow time="1:30 pm" event="Ceremony" owner="Officiant" length="25 min" stage="now" /><RunOfDayRow time="2:00 pm" event="Photos" owner="Photographer" length="40 min" stage="later" last /></ol>);
    expect(screen.getByText("Happening now")).toBeTruthy();
    expect(screen.getByText("Later")).toBeTruthy();
    expect(container.querySelector("[aria-current='step']")).toBeTruthy();
  });
  it("FittingAppointmentRow toggles confirmation", () => {
    const fn = vi.fn();
    render(<FittingAppointmentRow item="Dress" fitting={2} of={3} when="Sat 9 Mar, 11:00 am" shop="Willow Bridal" onConfirmedChange={fn} />);
    expect(screen.getByText("Dress, fitting 2 of 3")).toBeTruthy();
    const b = screen.getByRole("button", { name: "Confirm" });
    expect(b.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(b);
    expect(screen.getByRole("button", { name: "Confirmed" }).getAttribute("aria-pressed")).toBe("true");
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("TastingChoiceRow picks a dish, moves with arrow keys and updates its heading", () => {
    const fn = vi.fn();
    const o = [{ id: "a", name: "Lamb" }, { id: "b", name: "Salmon", note: "Gluten free" }];
    render(<TastingChoiceRow course="Main course" options={o} onValueChange={fn} />);
    expect(screen.getByText("Not chosen yet")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: /Salmon/ }));
    expect(screen.getByText("Chosen")).toBeTruthy();
    fireEvent.keyDown(screen.getByRole("radio", { name: /Salmon/ }), { key: "ArrowDown" });
    expect(fn).toHaveBeenLastCalledWith("a");
  });
  it("HoneymoonCountdownTile splits days into weeks and words close dates", () => {
    const { rerender } = render(<HoneymoonCountdownTile destination="Lisbon" daysLeft={93} departs="Sun 16 Jun" />);
    expect(screen.getByText("13 weeks and 2 days")).toBeTruthy();
    expect(screen.getByText("Leaving Sun 16 Jun")).toBeTruthy();
    rerender(<HoneymoonCountdownTile destination="Lisbon" daysLeft={1} departs="x" />);
    expect(screen.getByText("Leaving tomorrow")).toBeTruthy();
    expect(screen.getByText("day to go")).toBeTruthy();
    rerender(<HoneymoonCountdownTile destination="Lisbon" daysLeft={0} departs="x" />);
    expect(screen.getByText("Leaving today")).toBeTruthy();
  });
  it("RegistryItemRow counts gifts and switches the button off when all are gifted", () => {
    const fn = vi.fn();
    const { rerender } = render(<RegistryItemRow item="Plates" price="$24" wanted={4} gifted={2} onGift={fn} />);
    expect(screen.getByText("2 of 4 gifted")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark as gifted" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<RegistryItemRow item="Plates" price="$24" wanted={4} gifted={4} onGift={fn} />);
    expect(screen.getByText("All gifted")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Mark as gifted" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("PlaylistRequestRow sets a DJ rule and strikes the song when never", () => {
    const fn = vi.fn();
    render(<PlaylistRequestRow song="Macarena" artist="Los del Rio" requestedBy="Ray" onValueChange={fn} />);
    expect(screen.getByRole("radio", { name: "If time" }).getAttribute("aria-checked")).toBe("true");
    fireEvent.click(screen.getByRole("radio", { name: "Do not play" }));
    expect(fn).toHaveBeenCalledWith("never");
    expect(screen.getByText("Macarena").className).toContain("line-through");
  });
  it("InviteStatusChip words each status", () => {
    const { rerender } = render(<InviteStatusChip status="draft" />);
    expect(screen.getByText("Draft")).toBeTruthy();
    for (const [s, t] of [["sent", "Sent"], ["opened", "Opened"], ["replied", "Replied"]] as const) {
      rerender(<InviteStatusChip status={s} />);
      expect(screen.getByText(t)).toBeTruthy();
    }
  });
  it("ChecklistMonthRow opens, ticks a task and updates the count", () => {
    const fn = vi.fn();
    render(<ChecklistMonthRow month="6 months out" defaultTasks={[{ id: "a", label: "Book venue", done: true }, { id: "b", label: "Save the dates", done: false }]} onTasksChange={fn} />);
    expect(screen.getByText("1 of 2 done")).toBeTruthy();
    expect(screen.queryByRole("checkbox")).toBeNull();
    const h = screen.getByRole("button", { name: /6 months out/ });
    fireEvent.click(h);
    expect(h.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(screen.getByRole("checkbox", { name: "Save the dates" }));
    expect(screen.getByText("All done")).toBeTruthy();
    expect(fn).toHaveBeenCalled();
  });
  it("forwards refs and className", () => {
    const r = React.createRef<HTMLDivElement>();
    render(<ChecklistMonthRow ref={r} month="x" className="zz" />);
    expect(r.current?.className).toContain("zz");
  });
});
