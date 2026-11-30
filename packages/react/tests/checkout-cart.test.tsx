import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CartLineItemRow, OrderSummaryPanel, ShippingMethodCard, GiftWrapToggleRow, AddressPickCard, PaymentMethodChipRow, FreeShippingProgress, SavedForLaterRow, OrderReviewStepList, CouponAppliedPill, DeliverySlotPicker, CartEmptyState } from "../src";

describe("CartLineItemRow", () => {
  const base = { name: "Shirt", src: "s.jpg", price: 20, quantity: 2, onQuantityChange: () => {}, onRemove: () => {}, onUndo: () => {} };
  it("shows the line total, steps quantity within limits", () => {
    const f = vi.fn();
    render(<CartLineItemRow {...base} onQuantityChange={f} maxQuantity={2} />);
    expect(screen.getByText("$40.00")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Increase quantity" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Decrease quantity" }));
    expect(f).toHaveBeenCalledWith(1);
  });
  it("removes then offers undo", () => {
    const rm = vi.fn(); const un = vi.fn();
    const { rerender } = render(<CartLineItemRow {...base} onRemove={rm} onUndo={un} />);
    fireEvent.click(screen.getByRole("button", { name: "Remove Shirt" }));
    expect(rm).toHaveBeenCalled();
    rerender(<CartLineItemRow {...base} removed onRemove={rm} onUndo={un} />);
    expect(screen.getByText("Shirt removed")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(un).toHaveBeenCalled();
  });
});

describe("OrderSummaryPanel", () => {
  const lines = [{ id: "s", label: "Subtotal", amount: 100 }, { id: "d", label: "Promo", amount: 10, discount: true }, { id: "sh", label: "Shipping", amount: 0, text: "Free" }];
  it("renders lines, applies a trimmed promo and shows an error", () => {
    const apply = vi.fn(); const change = vi.fn();
    const { rerender } = render(<OrderSummaryPanel lines={lines} total={90} promoCode=" save10 " onPromoCodeChange={change} onApplyPromo={apply} />);
    expect(screen.getByText("-$10.00")).toBeInTheDocument();
    expect(screen.getByText("Free")).toBeInTheDocument();
    expect(screen.getByText("$90.00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(apply).toHaveBeenCalledWith("save10");
    rerender(<OrderSummaryPanel lines={lines} total={90} promoCode="x" onPromoCodeChange={change} onApplyPromo={apply} promoError="Code expired" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Code expired");
  });
  it("disables Apply when empty", () => {
    render(<OrderSummaryPanel lines={lines} total={90} promoCode="" onPromoCodeChange={() => {}} onApplyPromo={() => {}} />);
    expect(screen.getByRole("button", { name: "Apply" })).toBeDisabled();
  });
});

describe("ShippingMethodCard", () => {
  it("shows Free, skips disabled on arrows", () => {
    const f = vi.fn();
    const m = [{ id: "a", name: "Standard", eta: "5 days", price: 0 }, { id: "b", name: "Locker", eta: "3 days", price: 2, disabled: true }, { id: "c", name: "Express", eta: "1 day", price: 12 }];
    render(<ShippingMethodCard methods={m} value="a" onValueChange={f} />);
    expect(screen.getByText("Free")).toBeInTheDocument();
    expect(screen.getByText("$12.00")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("radio", { name: /Standard/ }), { key: "ArrowDown" });
    expect(f).toHaveBeenCalledWith("c");
  });
});

describe("GiftWrapToggleRow", () => {
  it("toggles and shows price", () => {
    const f = vi.fn();
    render(<GiftWrapToggleRow checked={false} onCheckedChange={f} price={3} />);
    expect(screen.getByText("+$3.00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: /Gift wrap/ }));
    expect(f).toHaveBeenCalledWith(true);
  });
});

describe("AddressPickCard", () => {
  const a = [{ id: "1", name: "Home", lines: ["12 Main St"], isDefault: true }, { id: "2", name: "Work", lines: ["9 Park Rd"] }];
  it("selects, cycles with arrows, edits and adds", () => {
    const f = vi.fn(); const e = vi.fn(); const n = vi.fn();
    render(<AddressPickCard addresses={a} value="1" onValueChange={f} onEdit={e} onAddNew={n} />);
    expect(screen.getByText("Default")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("radio", { name: /Home/ }), { key: "ArrowDown" });
    expect(f).toHaveBeenCalledWith("2");
    fireEvent.click(screen.getByRole("button", { name: "Edit Work" }));
    expect(e).toHaveBeenCalledWith("2");
    fireEvent.click(screen.getByRole("button", { name: "Add a new address" }));
    expect(n).toHaveBeenCalled();
  });
});

describe("PaymentMethodChipRow", () => {
  it("selects and skips disabled chips", () => {
    const f = vi.fn();
    const m = [{ id: "c", label: "Card", detail: "4242" }, { id: "p", label: "PayPal", disabled: true }, { id: "u", label: "UPI" }];
    render(<PaymentMethodChipRow methods={m} value="c" onValueChange={f} />);
    expect(screen.getByRole("radio", { name: /PayPal/ })).toBeDisabled();
    fireEvent.keyDown(screen.getByRole("radio", { name: /Card/ }), { key: "ArrowRight" });
    expect(f).toHaveBeenCalledWith("u");
  });
});

describe("FreeShippingProgress", () => {
  it("shows remaining amount, then success at the threshold", () => {
    const { rerender } = render(<FreeShippingProgress subtotal={30} threshold={50} />);
    expect(screen.getByText("$20.00")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "60");
    rerender(<FreeShippingProgress subtotal={60} threshold={50} />);
    expect(screen.getByText("You get free shipping")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });
});

describe("SavedForLaterRow", () => {
  const p = { name: "Cap", src: "c.jpg", price: 20, onMoveToCart: () => {}, onDelete: () => {} };
  it("moves to cart, shows a price drop, disables when out of stock", () => {
    const mv = vi.fn();
    const { rerender } = render(<SavedForLaterRow {...p} onMoveToCart={mv} priceChangePct={-12.4} />);
    expect(screen.getByText("Price dropped 12%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Move to cart" }));
    expect(mv).toHaveBeenCalled();
    rerender(<SavedForLaterRow {...p} onMoveToCart={mv} outOfStock />);
    expect(screen.getByText("Out of stock")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Move to cart" })).toBeDisabled();
  });
});

describe("OrderReviewStepList", () => {
  it("lists steps, flags incomplete and edits", () => {
    const f = vi.fn();
    render(<OrderReviewStepList onEdit={f} steps={[{ id: "a", title: "Address", summary: ["12 Main St"] }, { id: "p", title: "Payment", summary: ["None chosen"], incomplete: true }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Needs attention")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Edit Payment" }));
    expect(f).toHaveBeenCalledWith("p");
  });
});

describe("CouponAppliedPill", () => {
  it("shows the code and savings and removes", () => {
    const f = vi.fn();
    render(<CouponAppliedPill code="save10" savings="-$10.00" onRemove={f} />);
    expect(screen.getByText("-$10.00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remove coupon save10" }));
    expect(f).toHaveBeenCalled();
  });
});

describe("DeliverySlotPicker", () => {
  const days = [{ id: "d1", day: "Tue", date: "Dec 3", slots: [{ id: "m", label: "9 to 12" }, { id: "n", label: "12 to 3", unavailable: true }] }, { id: "d2", day: "Wed", date: "Dec 4", slots: [{ id: "e", label: "3 to 6" }] }];
  it("shows slots of the chosen day, picks a slot, clears slot on day change", () => {
    const f = vi.fn();
    render(<DeliverySlotPicker days={days} dayId="d1" slotId={null} onChange={f} />);
    expect(screen.getByRole("button", { name: "12 to 3" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "9 to 12" }));
    expect(f).toHaveBeenCalledWith("d1", "m");
    fireEvent.click(screen.getByRole("radio", { name: /Wed/ }));
    expect(f).toHaveBeenCalledWith("d2", null);
  });
  it("shows no slots before a day is chosen", () => {
    render(<DeliverySlotPicker days={days} dayId={null} slotId={null} onChange={() => {}} />);
    expect(screen.queryByRole("button", { name: "9 to 12" })).toBeNull();
  });
});

describe("CartEmptyState", () => {
  it("fires primary and secondary actions", () => {
    const a = vi.fn(); const b = vi.fn();
    render(<CartEmptyState onContinue={a} secondaryLabel="View saved items" onSecondary={b} />);
    fireEvent.click(screen.getByRole("button", { name: "Continue shopping" }));
    fireEvent.click(screen.getByRole("button", { name: "View saved items" }));
    expect(a).toHaveBeenCalled(); expect(b).toHaveBeenCalled();
  });
});
