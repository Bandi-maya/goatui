import { describe, expect, it, afterEach, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { UploadProgressList } from "../src/components/upload-progress-list";
import { BirthdayList } from "../src/components/birthday-list";
import { BookingList } from "../src/components/booking-list";
import { Bookmarks } from "../src/components/bookmarks";
import { Departures } from "../src/components/departures";
import { DayPlanner } from "../src/components/day-planner";
import { DoseSchedule } from "../src/components/dose-schedule";
import { ExamDays } from "../src/components/exam-days";
import { FilterableList } from "../src/components/filterable-list";
import { GateCheck } from "../src/components/gate-check";
import { Glossary } from "../src/components/glossary";
import { GradeSheet } from "../src/components/grade-sheet";
import { HoldShelf } from "../src/components/hold-shelf";
import { Holidays } from "../src/components/holidays";
import { Ingredients } from "../src/components/ingredients";
import { Itinerary } from "../src/components/itinerary";
import { Ledger } from "../src/components/ledger";
import { Lineup } from "../src/components/lineup";
import { MoonStripCatalog as MoonStrip} from "../src/components/moon-strip-catalog";
import { Podium } from "../src/components/podium";

afterEach(cleanup);

const joined = (txt: string) => (_: string, el: Element | null) =>
  el?.textContent === txt && el.children.length === 0;

describe("UploadProgressList", () => {
  it("cancels an upload and retries a failed one", () => {
    const onCancel = vi.fn();
    const onRetry = vi.fn();
    render(<UploadProgressList onCancel={onCancel} onRetry={onRetry} />);
    expect(screen.getByText("brand-guidelines.pdf")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Cancel hero-mockup.png" }));
    expect(onCancel).toHaveBeenCalledWith(2);
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledWith(3);
  });
});

describe("BirthdayList", () => {
  it("toggles a reminder and updates the count", () => {
    render(<BirthdayList />);
    expect(screen.getByText("1 reminder")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remind me about Dev" }));
    expect(screen.getByText("2 reminders")).toBeTruthy();
  });
});

describe("BookingList", () => {
  it("confirms a pending booking", () => {
    const onChange = vi.fn();
    render(<BookingList onChange={onChange} />);
    expect(screen.getByText("1 to confirm")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Confirm booking for Okafor" }));
    expect(screen.getByText("0 to confirm")).toBeTruthy();
    expect(onChange.mock.calls[0][0][0].status).toBe("confirmed");
  });
});

describe("Bookmarks", () => {
  it("removes a link and filters by tag", async () => {
    render(<Bookmarks />);
    expect(screen.getByText("5 items")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remove Slow cooker ragu" }));
    expect(screen.getByText("4 items")).toBeTruthy();
    fireEvent.click(screen.getByRole("tab", { name: "Food" }));
    await waitFor(() => expect(screen.queryByText("Tide tables")).toBeNull());
    expect(screen.getByText("Sourdough basics")).toBeTruthy();
  });
});

describe("Departures", () => {
  it("filters to delayed flights", async () => {
    render(<Departures />);
    fireEvent.click(screen.getByRole("tab", { name: "Delayed" }));
    await waitFor(() => expect(screen.queryByText("Lisbon")).toBeNull());
    expect(screen.getByText("Oslo")).toBeTruthy();
    expect(screen.getByText("Lima")).toBeTruthy();
  });
});

describe("DayPlanner", () => {
  it("pages days and reports the date", () => {
    const onChange = vi.fn();
    render(<DayPlanner onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Next day" }));
    expect(onChange).toHaveBeenCalledTimes(1);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    expect(onChange.mock.calls[0][0].toDateString()).toBe(tomorrow.toDateString());
  });
});

describe("DoseSchedule", () => {
  it("marks a dose taken and updates the count", () => {
    render(<DoseSchedule />);
    expect(screen.getByText("1 of 4 taken")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark Iron as taken" }));
    expect(screen.getByText("2 of 4 taken")).toBeTruthy();
  });
});

describe("ExamDays", () => {
  it("switches the sort order", () => {
    const onChange = vi.fn();
    render(<ExamDays onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Sorted by soonest, tap to change" }));
    expect(screen.getByRole("button", { name: "Sorted by name, tap to change" })).toBeTruthy();
    expect(onChange).toHaveBeenCalledWith("name");
  });
});

describe("FilterableList", () => {
  it("filters by category chip", async () => {
    render(<FilterableList />);
    fireEvent.click(screen.getByRole("button", { name: "Tables" }));
    await waitFor(() => expect(screen.queryByText("RangeCal")).toBeNull());
    expect(screen.getByText("Pricing")).toBeTruthy();
  });
});

describe("GateCheck", () => {
  it("completes and undoes steps", () => {
    const onChange = vi.fn();
    render(<GateCheck onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Complete step" }));
    expect(onChange).toHaveBeenCalledWith(2);
    fireEvent.click(screen.getByRole("button", { name: "Undo step" }));
    expect(onChange).toHaveBeenCalledWith(1);
  });
});

describe("Glossary", () => {
  it("searches terms", () => {
    render(<Glossary />);
    fireEvent.change(screen.getByLabelText("Find a term"), { target: { value: "bleed" } });
    expect(screen.getByText("Bleed")).toBeTruthy();
  });
});

describe("GradeSheet", () => {
  it("renders rows and the average", () => {
    render(<GradeSheet />);
    expect(screen.getByText("Maths")).toBeTruthy();
    expect(screen.getByText("83")).toBeTruthy();
  });
});

describe("HoldShelf", () => {
  it("collects a held book", () => {
    const onChange = vi.fn();
    render(<HoldShelf onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Collect Emma" }));
    expect(onChange).toHaveBeenCalledWith(["a"]);
  });
});

describe("Holidays", () => {
  it("stops at the allowance", () => {
    render(<Holidays />);
    expect(screen.getByText("3")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Republic Day/ }));
    fireEvent.click(screen.getByRole("button", { name: /Holi/ }));
    fireEvent.click(screen.getByRole("button", { name: /Freedom Day/ }));
    expect(screen.getByText("0")).toBeTruthy();
    expect((screen.getByRole("button", { name: /Gandhi Day/ }) as HTMLButtonElement).disabled).toBe(true);
  });
});

describe("Ingredients", () => {
  it("scales amounts with servings", () => {
    const onChange = vi.fn();
    render(<Ingredients onChange={onChange} />);
    expect(screen.getByText(joined("200 g"))).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "More servings" }));
    expect(onChange).toHaveBeenCalledWith(5);
    expect(screen.getByText(joined("250 g"))).toBeTruthy();
  });
});

describe("Itinerary", () => {
  it("expands a leg to show the layover", () => {
    render(<Itinerary />);
    const leg = screen.getByRole("button", { name: /DEL/ });
    expect(leg.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(leg);
    expect(leg.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText(/2h 40m in Mumbai/)).toBeTruthy();
  });
});

describe("Ledger", () => {
  it("renders entries and the running balance", () => {
    render(<Ledger />);
    expect(screen.getByText("Ledger")).toBeTruthy();
    expect(screen.getByText("Studio rent")).toBeTruthy();
    expect(screen.getByText("Northwind")).toBeTruthy();
  });
});

describe("Lineup", () => {
  it("saves an act", () => {
    const onChange = vi.fn();
    render(<Lineup onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Save Naya Roy" }));
    expect(onChange).toHaveBeenCalled();
  });
});

describe("MoonStrip", () => {
  it("selects a day and reports its phase", () => {
    const onChange = vi.fn();
    render(<MoonStrip onChange={onChange} />);
    const days = screen.getAllByRole("radio");
    expect(days.length).toBeGreaterThan(3);
    fireEvent.click(days[2]);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(typeof onChange.mock.calls[0][1]).toBe("string");
  });
});

describe("Podium", () => {
  it("expands from top 3 to all entries", () => {
    const onChange = vi.fn();
    render(<Podium onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(onChange).toHaveBeenCalledWith({ event: "100 m", showAll: true });
    expect(screen.getByRole("button", { name: "Top 3" })).toBeTruthy();
  });
});
