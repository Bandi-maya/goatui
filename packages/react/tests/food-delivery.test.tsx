import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CartLineItem } from "../src/components/cart-line-item";
import { PromoCodeRow } from "../src/components/promo-code-row";
import { ReorderCard } from "../src/components/reorder-card";
import { OrderRatingPrompt } from "../src/components/order-rating-prompt";
import { MinOrderProgress } from "../src/components/min-order-progress";

describe("CartLineItem", () => {
  it("steps quantity with bounds and removes", () => {
    const onQuantityChange = vi.fn();
    const onRemove = vi.fn();
    render(<CartLineItem name="Margherita" modifiers={["Extra cheese", "No onion"]} price="$12.50" quantity={1} onQuantityChange={onQuantityChange} onRemove={onRemove} />);
    expect(screen.getByText("Extra cheese, No onion")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Decrease Margherita quantity" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Increase Margherita quantity" }));
    expect(onQuantityChange).toHaveBeenCalledWith(2);
    fireEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(onRemove).toHaveBeenCalledOnce();
  });
});

describe("PromoCodeRow", () => {
  it("applies a code and shows the applied state", () => {
    const onApply = vi.fn();
    const onCodeChange = vi.fn();
    const { rerender } = render(<PromoCodeRow code="" onCodeChange={onCodeChange} onApply={onApply} />);
    expect(screen.getByRole("button", { name: "Apply" })).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Promo code"), { target: { value: "FEAST20" } });
    expect(onCodeChange).toHaveBeenCalledWith("FEAST20");
    rerender(<PromoCodeRow code="FEAST20" onCodeChange={onCodeChange} onApply={onApply} />);
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(onApply).toHaveBeenCalledOnce();
    rerender(<PromoCodeRow appliedLabel="20% off applied" onRemoveApplied={() => {}} />);
    expect(screen.getByText("20% off applied")).toBeInTheDocument();
    expect(screen.queryByLabelText("Promo code")).not.toBeInTheDocument();
  });
});

describe("ReorderCard", () => {
  it("shows the past order and reorders", () => {
    const onReorder = vi.fn();
    render(<ReorderCard restaurant="Olive & Vine" date="Nov 21" items={["Pizza", "Soda"]} total="$24.80" onReorder={onReorder} />);
    expect(screen.getByText("Pizza, Soda")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reorder" }));
    expect(onReorder).toHaveBeenCalledOnce();
  });
});

describe("OrderRatingPrompt", () => {
  it("rates, reveals tags and submits", () => {
    const onRatingChange = vi.fn();
    const onTagsChange = vi.fn();
    const onSubmit = vi.fn();
    render(<OrderRatingPrompt title="How was your Olive & Vine order?" tags={["Tasty", "Late"]} selectedTags={[]} onRatingChange={onRatingChange} onTagsChange={onTagsChange} onSubmit={onSubmit} />);
    expect(screen.getByRole("button", { name: "Submit rating" })).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "4 stars" }));
    expect(onRatingChange).toHaveBeenCalledWith(4);
    expect(screen.getByRole("button", { name: "Tasty" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Tasty" }));
    expect(onTagsChange).toHaveBeenCalledWith(["Tasty"]);
    expect(screen.getByRole("button", { name: "Submit rating" })).toBeEnabled();
    fireEvent.click(screen.getByRole("button", { name: "Submit rating" }));
    expect(onSubmit).toHaveBeenCalledOnce();
  });
});

describe("MinOrderProgress", () => {
  it("shows the remaining amount and progress", () => {
    render(<MinOrderProgress current={8} minimum={20} goalLabel="free delivery" />);
    expect(screen.getByText(/12\.00/)).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "40");
  });
  it("shows the reached state", () => {
    render(<MinOrderProgress current={25} minimum={20} goalLabel="free delivery" />);
    expect(screen.getByText(/Minimum reached/)).toBeInTheDocument();
  });
});
