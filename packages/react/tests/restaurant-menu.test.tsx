import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  MenuItemRow,
  MenuCategoryTabs,
  TableReservationCard,
  OrderTrackerSteps,
  TipSelector,
  SplitBillRow,
  KitchenTicketCard,
  WinePairingChip,
  AllergenFilterBar,
  LoyaltyStampCard,
  WaitTimeEstimate,
  DeliveryDriverCard,
} from "../src";
import { TableReservationCardWorker } from "../src/components/table-reservation-card-worker";

describe("MenuItemRow", () => {
  it("renders name, price and dietary tags, and fires onAdd", () => {
    const onAdd = vi.fn();
    render(<MenuItemRow name="Buddha Bowl" description="Grains and greens" price="$14.50" dietaryTags={["Vegan", "GF"]} onAdd={onAdd} />);
    expect(screen.getByText("Buddha Bowl")).toBeInTheDocument();
    expect(screen.getByText("$14.50")).toBeInTheDocument();
    expect(screen.getByText("Vegan")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Add Buddha Bowl" }));
    expect(onAdd).toHaveBeenCalledOnce();
  });
});

describe("MenuCategoryTabs", () => {
  it("switches tabs with counts", () => {
    const onValueChange = vi.fn();
    render(
      <MenuCategoryTabs
        categories={[{ id: "mains", name: "Mains", count: 12 }, { id: "sides", name: "Sides", count: 6 }]}
        defaultValue="mains"
        onValueChange={onValueChange}
      />
    );
    expect(screen.getByRole("tab", { name: /Mains/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("12")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /Sides/ }));
    expect(onValueChange).toHaveBeenCalledWith("sides");
  });
});


describe("OrderTrackerSteps", () => {
  it("marks done and current steps with timestamps", () => {
    render(
      <OrderTrackerSteps
        steps={[
          { id: "r", label: "Received", at: "7:02 PM" },
          { id: "p", label: "Preparing", at: "7:10 PM" },
          { id: "w", label: "On the way" },
          { id: "d", label: "Delivered" },
        ]}
        currentIndex={1}
      />
    );
    expect(screen.getByText("Preparing").closest("li")).toHaveAttribute("aria-current", "step");
    expect(screen.getByText("7:02 PM")).toBeInTheDocument();
    expect(screen.queryByText("Delivered")?.closest("li")?.textContent).not.toMatch(/\d+:\d+/);
  });
});

describe("TipSelector", () => {
  it("selects presets and reveals the custom input", () => {
    const onValueChange = vi.fn();
    const onCustomAmountChange = vi.fn();
    render(<TipSelector defaultValue="15" onValueChange={onValueChange} customAmount="" onCustomAmountChange={onCustomAmountChange} />);
    expect(screen.getByRole("radio", { name: "15%" })).toHaveAttribute("aria-checked", "true");
    expect(screen.queryByLabelText("Custom tip amount")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Custom" }));
    expect(onValueChange).toHaveBeenCalledWith("custom");
    expect(screen.getByLabelText("Custom tip amount")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Custom tip amount"), { target: { value: "4.50" } });
    expect(onCustomAmountChange).toHaveBeenCalledWith("4.50");
  });
});

describe("SplitBillRow", () => {
  it("toggles paid and strikes through the name", () => {
    const onTogglePaid = vi.fn();
    render(<SplitBillRow name="Ana" amount="$23.40" items={["Pizza", "Soda"]} onTogglePaid={onTogglePaid} />);
    const box = screen.getByRole("checkbox", { name: /Ana/ });
    expect(box).toHaveAttribute("aria-checked", "false");
    expect(screen.getByText("Ana").className).not.toContain("line-through");
    fireEvent.click(box);
    expect(onTogglePaid).toHaveBeenCalledWith(true);
  });
});

describe("KitchenTicketCard", () => {
  it("lists items with notes and bumps the order", () => {
    const onBump = vi.fn();
    render(
      <KitchenTicketCard
        orderNumber="1042"
        table="Table 12"
        elapsedMinutes={9}
        urgent
        items={[{ id: "a", qty: 2, name: "Margherita", notes: "no basil" }]}
        onBump={onBump}
      />
    );
    expect(screen.getByText(/1042/)).toBeInTheDocument();
    expect(screen.getByText("9 min")).toBeInTheDocument();
    expect(screen.getByText("no basil")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Bump" }));
    expect(onBump).toHaveBeenCalledOnce();
  });
});

describe("WinePairingChip", () => {
  it("toggles the pairing suggestion", () => {
    const onSelect = vi.fn();
    render(<WinePairingChip wine="Pinot Noir" note="cuts the richness" onSelect={onSelect} />);
    const chip = screen.getByRole("button", { name: /Pinot Noir/ });
    expect(chip).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(chip);
    expect(onSelect).toHaveBeenCalledWith(true);
  });
});

describe("AllergenFilterBar", () => {
  it("toggles excluded allergens", () => {
    const onExcludedChange = vi.fn();
    render(<AllergenFilterBar allergens={["Nuts", "Dairy", "Gluten"]} defaultExcluded={[]} onExcludedChange={onExcludedChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Nuts" }));
    expect(onExcludedChange).toHaveBeenCalledWith(["Nuts"]);
  });
});

describe("LoyaltyStampCard", () => {
  it("shows progress and remaining stamps", () => {
    render(<LoyaltyStampCard title="Coffee club" totalStamps={10} earnedStamps={6} rewardLabel="a free coffee" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "6");
    expect(screen.getByText("6 of 10")).toBeInTheDocument();
    expect(screen.getByText(/4 more for a free coffee/)).toBeInTheDocument();
  });
  it("shows reward-ready when full", () => {
    render(<LoyaltyStampCard title="Coffee club" totalStamps={8} earnedStamps={8} rewardLabel="a free coffee" />);
    expect(screen.getByText(/Reward ready/)).toBeInTheDocument();
  });
});

describe("WaitTimeEstimate", () => {
  it("shows quoted wait, parties ahead and joins the list", () => {
    const onJoinWaitlist = vi.fn();
    render(<WaitTimeEstimate restaurant="Olive & Vine" waitMinutes={25} partiesAhead={3} partySize={2} onJoinWaitlist={onJoinWaitlist} />);
    expect(screen.getByText(/~25/)).toBeInTheDocument();
    expect(screen.getByText(/3 parties ahead/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Join waitlist" }));
    expect(onJoinWaitlist).toHaveBeenCalledOnce();
  });
});

describe("DeliveryDriverCard", () => {
  it("shows status, ETA and contact actions", () => {
    const onMessage = vi.fn();
    render(<DeliveryDriverCard name="Ravi Kumar" orderId="88213" etaMinutes={12} status="picked-up" phone="+919800000000" onMessage={onMessage} />);
    expect(screen.getByText(/Order picked up/)).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Call Ravi Kumar/ })).toHaveAttribute("href", "tel:+919800000000");
    fireEvent.click(screen.getByRole("button", { name: "Message" }));
    expect(onMessage).toHaveBeenCalledOnce();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const TableReservationCard = TableReservationCardWorker;
  it("shows slot, party and status with actions", () => {
    const onCancel = vi.fn();
    render(<TableReservationCard restaurant="Olive & Vine" when="Sat 6 Dec · 7:30 PM" partySize={4} status="confirmed" onCancel={onCancel} />);
    expect(screen.getByText("Olive & Vine")).toBeInTheDocument();
    expect(screen.getByText(/4 guests/)).toBeInTheDocument();
    expect(screen.getByText("confirmed")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenCalledOnce();
  });
});
