import * as React from "react";
import { describe, expect, it, vi, beforeAll, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";
import {
  TradingCard,
  InvoiceCard,
  MembershipCard,
  InboxNotificationCard,
  SocialPostCard,
  MusicPlayerCard,
  CartSummaryCard,
  EventRsvpCard,
  ReviewRatingCard,
  SettingsListCard,
  CodeSnippetCard,
  TestimonialQuoteCard,
  VideoPlayerCard,
  FileAttachmentCard,
  QRShareCard,
  ChatThreadCard,
  StockQuoteCard,
  PropertyListingCard,
  SubscriptionManagerCard,
  EventAgendaCard,
  ReferralCard,
  SavingsGoalCard,
  ExpenseSplitCard,
  MultiTimerCard,
  InteractiveBentoCard,
} from "../src";

beforeAll(() => {
  class RO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (globalThis as unknown as { ResizeObserver: typeof RO }).ResizeObserver = RO;
});
afterEach(cleanup);

const clips = [{ title: "Clip one", length: 90 }, { title: "Clip two", length: 120 }];

describe("cards", () => {
  it("TradingCard toggles binder and fires callback", () => {
    const onBinderChange = vi.fn();
    render(<TradingCard name="Kai Tanaka" series="Harbour" number={24} onBinderChange={onBinderChange} />);
    expect(screen.getByText("Kai Tanaka")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add to binder" }));
    expect(onBinderChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "In binder" })).toBeTruthy();
  });

  it("InvoiceCard expands items and marks paid", () => {
    const onPaidChange = vi.fn();
    render(<InvoiceCard number="INV-1" total="$10" items={[{ label: "Design", amount: "$10" }]} onPaidChange={onPaidChange} />);
    expect(screen.queryByText("Design")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /line items/ }));
    expect(screen.getByText("Design")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark as paid" }));
    expect(onPaidChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("Paid")).toBeTruthy();
  });

  it("MembershipCard flips to the code", () => {
    const onFlippedChange = vi.fn();
    render(<MembershipCard club="Club" memberName="Jamie" memberNumber="841" onFlippedChange={onFlippedChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Check in" }));
    expect(onFlippedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Show card" })).toBeTruthy();
  });

  it("InboxNotificationCard marks all read and dismisses", () => {
    render(
      <InboxNotificationCard
        defaultItems={[
          { id: 1, title: "One", body: "b", time: "1m", unread: true },
          { id: 2, title: "Two", body: "b", time: "2m", unread: true },
        ]}
      />
    );
    expect(screen.getByText("2 unread")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Dismiss One" }));
    expect(screen.queryByText("One")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Mark all read" }));
    expect(screen.getByText("All caught up")).toBeTruthy();
  });


  it("MusicPlayerCard steps tracks and seeks by keyboard", () => {
    const onTrackIndexChange = vi.fn();
    render(<MusicPlayerCard tracks={[{ title: "A", artist: "x", length: 100 }, { title: "B", artist: "y", length: 200 }]} onTrackIndexChange={onTrackIndexChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Next track" }));
    expect(onTrackIndexChange).toHaveBeenCalledWith(1);
    const slider = screen.getByRole("slider", { name: "Seek" });
    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(slider.getAttribute("aria-valuenow")).toBe("5");
  });

  it("CartSummaryCard steps quantity, removes and totals", () => {
    render(<CartSummaryCard defaultItems={[{ id: "a", name: "Shirt", price: 100, qty: 1 }]} shippingFee={10} freeShippingAbove={1000} formatPrice={(n) => "#" + n} />);
    fireEvent.click(screen.getByRole("button", { name: "More Shirt" }));
    expect(screen.getAllByText("#210").length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "Remove Shirt" }));
    expect(screen.getByText("Cart is empty.")).toBeTruthy();
  });

  it("EventRsvpCard picks and unpicks an option", () => {
    const onValueChange = vi.fn();
    render(<EventRsvpCard title="Meetup" when="6 PM" day="14" month="Dec" attendees={["AK"]} goingCount={18} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Going" }));
    expect(onValueChange).toHaveBeenLastCalledWith("Going");
    expect(screen.getByText("19 going")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Going" }));
    expect(onValueChange).toHaveBeenLastCalledWith(null);
  });

  it("ReviewRatingCard rates via radiogroup", () => {
    const onValueChange = vi.fn();
    render(<ReviewRatingCard score={4.6} reviewCount={10} distribution={[60, 20, 10, 6, 4]} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "4 star" }));
    expect(onValueChange).toHaveBeenCalledWith(4);
    expect(screen.getByText(/You rated 4 stars/)).toBeTruthy();
  });

  it("SettingsListCard flips a switch", () => {
    const onRowsChange = vi.fn();
    render(<SettingsListCard defaultRows={[{ id: "push", title: "Push", on: true }]} onRowsChange={onRowsChange} />);
    const sw = screen.getByRole("switch", { name: "Push" });
    expect(sw.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(sw);
    expect(onRowsChange).toHaveBeenCalledWith([{ id: "push", title: "Push", on: false }]);
  });

  it("CodeSnippetCard switches tabs and copies", () => {
    const onIndexChange = vi.fn();
    render(<CodeSnippetCard snippets={[{ label: "TSX", code: "const a = 1" }, { label: "JSX", code: "const b = 2" }]} onIndexChange={onIndexChange} />);
    expect(screen.getByText("const a = 1")).toBeTruthy();
    fireEvent.click(screen.getByRole("tab", { name: "JSX" }));
    expect(onIndexChange).toHaveBeenCalledWith(1);
    expect(screen.getByText("const b = 2")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Copy/ }));
    expect(screen.getByText("Copied")).toBeTruthy();
  });

  it("TestimonialQuoteCard steps quotes with chevrons", () => {
    const onIndexChange = vi.fn();
    render(<TestimonialQuoteCard quotes={[{ text: "One", name: "A B", stars: 5 }, { text: "Two", name: "C D" }]} onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Next testimonial" }));
    expect(onIndexChange).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Previous testimonial" }));
    expect(onIndexChange).toHaveBeenCalledWith(0);
  });

  it("VideoPlayerCard plays, mutes and switches clips", () => {
    const onIndexChange = vi.fn();
    render(<VideoPlayerCard clips={clips} onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(screen.getByRole("button", { name: "Pause" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mute" }));
    expect(screen.getByRole("button", { name: "Unmute" })).toBeTruthy();
    fireEvent.click(screen.getByRole("tab", { name: "Clip two" }));
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });

  it("FileAttachmentCard removes finished files", () => {
    render(<FileAttachmentCard defaultFiles={[{ id: 1, name: "a.pdf", size: "1 MB" }, { id: 2, name: "b.m4a", size: "2 MB", progress: 40 }]} />);
    expect(screen.getByText(/uploading/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remove a.pdf" }));
    expect(screen.queryByText("a.pdf")).toBeNull();
  });

  it("QRShareCard renders the code and copies", () => {
    render(<QRShareCard title="Invite" link="example.app/x" />);
    expect(screen.getByRole("img", { name: "QR code for example.app/x" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Copy/ }));
    expect(screen.getByText("Copied")).toBeTruthy();
  });

  it("ChatThreadCard sends a message and simulates a reply", () => {
    vi.useFakeTimers();
    render(<ChatThreadCard peerName="Sana" replyText="Got it!" replyDelay={100} />);
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hi" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.getByText("Hi")).toBeTruthy();
    expect(screen.getByText("typing…")).toBeTruthy();
    act(() => {
      vi.advanceTimersByTime(200);
    });
    vi.useRealTimers();
    expect(screen.getByText("Got it!")).toBeTruthy();
  });

  it("StockQuoteCard switches period and toggles watch", () => {
    const onPeriodChange = vi.fn();
    render(
      <StockQuoteCard
        symbol="ACME"
        periods={[
          { label: "1D", values: [1, 2, 3], changePct: 1.5, low: 1, high: 3 },
          { label: "1W", values: [2, 3, 5], changePct: -0.5, low: 2, high: 5 },
        ]}
        onPeriodChange={onPeriodChange}
      />
    );
    fireEvent.click(screen.getByRole("tab", { name: "1W" }));
    expect(onPeriodChange).toHaveBeenCalledWith("1W");
    fireEvent.click(screen.getByRole("button", { name: "Add to watchlist" }));
    expect(screen.getByText(/On your watchlist/)).toBeTruthy();
  });


  it("SubscriptionManagerCard pauses and retotals", () => {
    render(<SubscriptionManagerCard defaultSubs={[{ id: "m", name: "Music", price: 120, cycle: "month", on: true }]} />);
    expect(screen.getAllByText("120/mo").length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("switch", { name: "Pause Music" }));
    expect(screen.getByText("0 of 1 active. Paused ones renew nothing.")).toBeTruthy();
  });

  it("EventAgendaCard switches day and marks done", () => {
    render(
      <EventAgendaCard
        days={[
          { label: "Mon", items: [{ time: "09:00", title: "Standup" }] },
          { label: "Tue", items: [{ time: "10:00", title: "Demo" }] },
        ]}
      />
    );
    fireEvent.click(screen.getByRole("tab", { name: "Tue" }));
    expect(screen.getByText("Demo")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(screen.getByText("1 item(s) marked done.")).toBeTruthy();
  });

  it("ReferralCard copies and sends", () => {
    render(<ReferralCard title="Give" link="x.app/r/1" note="3 joined." />);
    fireEvent.click(screen.getByRole("button", { name: "Copy referral link" }));
    expect(screen.getByText("Link copied.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Send invite" }));
    expect(screen.getByText("Your invite is on its way.")).toBeTruthy();
  });

  it("SavingsGoalCard adds increments up to the goal", () => {
    const onSavedChange = vi.fn();
    render(<SavingsGoalCard title="Bike" goal={1000} defaultSaved={400} increments={[500]} formatPrice={(n) => "#" + n} onSavedChange={onSavedChange} />);
    fireEvent.click(screen.getByRole("button", { name: /#500/ }));
    expect(onSavedChange).toHaveBeenCalledWith(900);
    fireEvent.click(screen.getByRole("button", { name: /#500/ }));
    expect(onSavedChange).toHaveBeenLastCalledWith(1000);
    expect(screen.getByText("Goal reached.")).toBeTruthy();
  });

  it("ExpenseSplitCard settles shares", () => {
    render(<ExpenseSplitCard title="Dinner" defaultMates={[{ id: "a", name: "Dev", share: 10, paid: true }, { id: "b", name: "Sana", share: 10, paid: false }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Settle up" }));
    expect(screen.getByText("Everyone has settled. All square.")).toBeTruthy();
  });

  it("MultiTimerCard starts, pauses and removes timers", () => {
    vi.useFakeTimers();
    render(<MultiTimerCard presets={[{ name: "Chai", seconds: 60 }]} />);
    fireEvent.click(screen.getByRole("button", { name: /Chai/ }));
    expect(screen.getByText("1 running")).toBeTruthy();
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(screen.getByText("0:57")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Pause Chai" }));
    expect(screen.getByText("all paused")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remove Chai" }));
    expect(screen.getByText(/No timers yet/)).toBeTruthy();
    vi.useRealTimers();
  });

  it("InteractiveBentoCard renders the stat and chart", () => {
    render(<InteractiveBentoCard title="Render time" series={[1, 2, 9]} unit="ms" deltaLabel="-12%" />);
    expect(screen.getByText("9")).toBeTruthy();
    expect(screen.getByRole("img", { name: /Line chart ending at 9 ms/ })).toBeTruthy();
  });
});
