import { describe, expect, it, afterEach, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { TaskList } from "../src/components/task-list";
import { ChoreRota } from "../src/components/chore-rota";
import { HabitStrip } from "../src/components/habit-strip";
import { PackList } from "../src/components/pack-list";
import { ReadingList } from "../src/components/reading-list";
import { MealPlan } from "../src/components/meal-plan";
import { GiftList } from "../src/components/gift-list";
import { AisleList } from "../src/components/aisle-list";
import { ExpiryList } from "../src/components/expiry-list";
import { DueList } from "../src/components/due-list";
import { DeadlineList } from "../src/components/deadline-list";
import { WaitQueue } from "../src/components/wait-queue";
import { SplitBill } from "../src/components/split-bill";
import { TripBudget } from "../src/components/trip-budget";
import { StampCard } from "../src/components/stamp-card";
import { TallyList } from "../src/components/tally-list";
import { VoteTally } from "../src/components/vote-tally";
import { RsvpList } from "../src/components/rsvp-list";
import { Shortlist } from "../src/components/shortlist";
import { Roster } from "../src/components/roster";

afterEach(cleanup);

// JSX splits "{n} / {total}" into separate text nodes; match the joined text.
const joined = (txt: string) => (_: string, el: Element | null) =>
  el?.textContent === txt && el.children.length === 0;

describe("TaskList", () => {
  it("completes a task and reports the change", () => {
    const onChange = vi.fn();
    render(<TaskList onChange={onChange} />);
    expect(screen.getByText("Sprint tasks")).toBeTruthy();
    expect(screen.getByText("4 open")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Complete Audit table padding at 360px" }));
    expect(onChange).toHaveBeenCalledTimes(1);
    const next = onChange.mock.calls[0][0];
    expect(next.find((t: { id: number }) => t.id === 1).done).toBe(true);
  });
});

describe("ChoreRota", () => {
  it("swaps two days when tapped in turn", () => {
    const onChange = vi.fn();
    render(<ChoreRota onChange={onChange} />);
    const buttons = screen.getAllByRole("button");
    fireEvent.click(buttons[0]);
    fireEvent.click(buttons[1]);
    expect(onChange).toHaveBeenCalledTimes(1);
    const next = onChange.mock.calls[0][0];
    expect(next[0].person).toBe("Ben");
    expect(next[1].person).toBe("Asha");
  });
});

describe("HabitStrip", () => {
  it("toggles a day cell", () => {
    const onChange = vi.fn();
    render(<HabitStrip onChange={onChange} />);
    const cell = screen.getByRole("button", { name: "Read, Wednesday" });
    expect(cell.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(cell);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0][0].days[2]).toBe(true);
  });
});

describe("PackList", () => {
  it("checks an item and updates the counter", () => {
    render(<PackList />);
    expect(screen.getByText(joined("0 / 7"))).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: "Passport" }));
    expect(screen.getByText(joined("1 / 7"))).toBeTruthy();
  });
});

describe("ReadingList", () => {
  it("moves a book to Done", () => {
    render(<ReadingList />);
    fireEvent.click(screen.getByRole("button", { name: "Mark Quiet Rooms as read" }));
    fireEvent.click(screen.getByRole("tab", { name: "Done" }));
    expect(screen.getByText("Quiet Rooms")).toBeTruthy();
    expect(screen.getByText("2 of 4 read")).toBeTruthy();
  });
});

describe("MealPlan", () => {
  it("marks a meal cooked", () => {
    render(<MealPlan />);
    fireEvent.click(screen.getByRole("button", { name: "lunch Dal" }));
    expect(screen.getByText("1/10")).toBeTruthy();
  });
});

describe("GiftList", () => {
  it("advances a gift stage and updates the spend", () => {
    render(<GiftList />);
    expect(screen.getByText("$40")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Dev gift, Idea" }));
    expect(screen.getByRole("button", { name: "Dev gift, Bought" })).toBeTruthy();
    expect(screen.getByText("$58")).toBeTruthy();
  });
});

describe("AisleList", () => {
  it("checks items and hides done ones", () => {
    render(<AisleList />);
    expect(screen.getByText("5 left")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: "Spinach" }));
    expect(screen.getByText("4 left")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Hide" }));
    expect(screen.queryByText("Lemons")).toBeNull();
  });
});

describe("ExpiryList", () => {
  it("marks an item used and removes it", () => {
    const onChange = vi.fn();
    render(<ExpiryList onChange={onChange} />);
    expect(screen.getByText("4 items")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark Milk used" }));
    expect(screen.getByText("3 items")).toBeTruthy();
    expect(onChange.mock.calls[0][0]).toHaveLength(3);
  });
});

describe("DueList", () => {
  it("pays a bill and lowers the total owed", () => {
    render(<DueList />);
    expect(screen.getByText("$1,536")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: /Rent/ }));
    expect(screen.getByText("$336")).toBeTruthy();
  });
});

describe("DeadlineList", () => {
  it("nudges a deadline later", () => {
    render(<DeadlineList />);
    expect(screen.getByText("Today")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Later Tax return" }));
    expect(screen.getByText("Tomorrow")).toBeTruthy();
  });
});

describe("WaitQueue", () => {
  it("joins the line and shows the spot", () => {
    render(<WaitQueue />);
    expect(screen.getByText("3 waiting")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Join the line" }));
    expect(screen.getByText("4 waiting")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Leave \(spot 4\)/ })).toBeTruthy();
  });
});

describe("SplitBill", () => {
  it("settles a share and lowers what is left", () => {
    render(<SplitBill />);
    expect(screen.getByText("$85.50")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark Ravi as paid" }));
    expect(screen.getByText("$57.50")).toBeTruthy();
  });
});

describe("TripBudget", () => {
  it("switches between spent and left views", () => {
    render(<TripBudget />);
    expect(screen.getByText("$1,193")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Left" }));
    expect(screen.getByText("$167")).toBeTruthy();
  });
});

describe("StampCard", () => {
  it("collects a stamp and offers the reward when full", () => {
    render(<StampCard />);
    expect(screen.getByText("3 / 8")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Stamp" }));
    expect(screen.getByText("4 / 8")).toBeTruthy();
    render(<StampCard total={2} initial={2} reward="Free coffee" />);
    expect(screen.getByText("Free coffee")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Reset" })).toBeTruthy();
  });
});

describe("TallyList", () => {
  it("counts a tap and undoes it", () => {
    render(<TallyList />);
    fireEvent.click(screen.getByRole("button", { name: "Add one Coffee" }));
    expect(screen.getByText("9 in total")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(screen.getByText("8 in total")).toBeTruthy();
  });
});

describe("VoteTally", () => {
  it("adds your vote to the count", () => {
    const onChange = vi.fn();
    render(<VoteTally onChange={onChange} />);
    expect(screen.getByText("45 votes")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: /Friday/ }));
    expect(screen.getByText("46 votes")).toBeTruthy();
    expect(onChange).toHaveBeenCalledWith("a");
  });
});

describe("RsvpList", () => {
  it("cycles a guest through the states", () => {
    render(<RsvpList />);
    expect(screen.getByText("1")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Chloe: Ask. Tap to change" }));
    expect(screen.getByRole("button", { name: "Chloe: Yes. Tap to change" })).toBeTruthy();
    expect(screen.getByText("2")).toBeTruthy();
  });
});

describe("Shortlist", () => {
  it("moves an item down the ranking", () => {
    const onChange = vi.fn();
    render(<Shortlist onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Move Kyoto down" }));
    const next = onChange.mock.calls[0][0];
    expect(next.slice(0, 3)).toEqual(["Lisbon", "Oaxaca", "Kyoto"]);
  });
});

describe("Roster", () => {
  it("cycles a shift and updates weekly hours", () => {
    render(<Roster />);
    expect(screen.getAllByText(joined("32h"))).toHaveLength(4);
    fireEvent.click(screen.getByRole("button", { name: "Asha, day 3: Off" }));
    expect(screen.getByText(joined("40h"))).toBeTruthy();
    expect(screen.getAllByText(joined("32h"))).toHaveLength(3);
  });
});
