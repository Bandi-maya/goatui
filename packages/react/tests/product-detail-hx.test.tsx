import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ProductImageGallery, VariantSwatchPicker, SizeGuideTableHx as SizeGuideTable, PincodeDeliveryRow, PriceBlock, BundleOfferCard, FrequentlyBoughtRow, ProductSpecList, StickyCartBarHx as StickyCartBar, CartQuantityControl, RatingDistributionSummary, RecentlyViewedRail } from "../src";

const imgs = [{ id: "a", src: "a.jpg", alt: "Front" }, { id: "b", src: "b.jpg", alt: "Back" }, { id: "c", src: "c.jpg", alt: "Side" }];

describe("ProductImageGallery", () => {
  it("selects by click and wraps with arrow keys, shows hint and counter", () => {
    const f = vi.fn();
    render(<ProductImageGallery images={imgs} index={2} onIndexChange={f} />);
    expect(screen.getByText("Hover or pinch to zoom")).toBeInTheDocument();
    expect(screen.getByText("3 / 3")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Front" }));
    expect(f).toHaveBeenCalledWith(0);
    fireEvent.keyDown(screen.getByRole("radio", { name: "Side" }), { key: "ArrowRight" });
    expect(f).toHaveBeenCalledWith(0);
  });
});

describe("VariantSwatchPicker", () => {
  const v = [{ id: "r", label: "Red", color: "#c00", stock: 3 }, { id: "g", label: "Green", color: "#0a0", stock: 0 }, { id: "b", label: "Blue", color: "#00c", stock: 20 }];
  it("disables sold out, shows low stock and skips sold out on arrows", () => {
    const f = vi.fn();
    render(<VariantSwatchPicker variants={v} value="r" onValueChange={f} />);
    expect(screen.getByText("Only 3 left")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Green, sold out" })).toBeDisabled();
    fireEvent.keyDown(screen.getByRole("radio", { name: "Red" }), { key: "ArrowRight" });
    expect(f).toHaveBeenCalledWith("b");
  });
});

describe("SizeGuideTable", () => {
  it("renders rows and marks the highlighted size", () => {
    render(<SizeGuideTable columns={["Chest", "Waist"]} unit="cm" highlight="M" rows={[{ size: "S", values: ["90", "76"] }, { size: "M", values: ["96", "82"] }]} />);
    expect(screen.getByText("Chest")).toBeInTheDocument();
    expect(screen.getByRole("row", { name: /M 96 82/ })).toHaveAttribute("aria-current", "true");
  });
});

describe("PincodeDeliveryRow", () => {
  it("keeps digits only, enables Check at full length and submits on Enter", () => {
    const onChange = vi.fn(); const onCheck = vi.fn();
    const { rerender } = render(<PincodeDeliveryRow pincode="" onPincodeChange={onChange} onCheck={onCheck} />);
    fireEvent.change(screen.getByPlaceholderText("6 digit pincode"), { target: { value: "56a0001x" } });
    expect(onChange).toHaveBeenCalledWith("560001");
    expect(screen.getByRole("button", { name: "Check" })).toBeDisabled();
    rerender(<PincodeDeliveryRow pincode="560001" onPincodeChange={onChange} onCheck={onCheck} result="Delivery by Tue, Dec 3" />);
    fireEvent.keyDown(screen.getByPlaceholderText("6 digit pincode"), { key: "Enter" });
    expect(onCheck).toHaveBeenCalledWith("560001");
    expect(screen.getByRole("status")).toHaveTextContent("Delivery by Tue, Dec 3");
    rerender(<PincodeDeliveryRow pincode="560001" onPincodeChange={onChange} onCheck={onCheck} result="x" error="Not deliverable" />);
    expect(screen.getByRole("status")).toHaveTextContent("Not deliverable");
  });
});

describe("PriceBlock", () => {
  it("shows discount percent and savings only when list price is higher", () => {
    const { rerender } = render(<PriceBlock price={75} listPrice={100} />);
    expect(screen.getByText("25% off")).toBeInTheDocument();
    expect(screen.getByText("You save $25.00")).toBeInTheDocument();
    rerender(<PriceBlock price={75} listPrice={70} />);
    expect(screen.queryByText(/off/)).toBeNull();
    expect(screen.queryByText(/save/)).toBeNull();
  });
});

describe("BundleOfferCard", () => {
  it("shows the saving and adds", () => {
    const f = vi.fn();
    render(<BundleOfferCard title="Starter kit" items={[{ id: "1", name: "Cam", src: "1.jpg" }, { id: "2", name: "Bag", src: "2.jpg" }]} bundlePrice={90} separatePrice={110} onAdd={f} />);
    expect(screen.getByText("Save $20.00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Add bundle" }));
    expect(f).toHaveBeenCalled();
  });
});

describe("FrequentlyBoughtRow", () => {
  const items = [{ id: "1", name: "Cam", src: "1.jpg", price: 50 }, { id: "2", name: "Bag", src: "2.jpg", price: 30 }];
  it("totals only checked items and toggles", () => {
    const f = vi.fn(); const add = vi.fn();
    render(<FrequentlyBoughtRow items={items} selected={["1"]} onSelectedChange={f} onAddSelected={add} />);
    expect(screen.getByText("$50.00", { selector: "strong" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: /Bag/ }));
    expect(f).toHaveBeenCalledWith(["1", "2"]);
    fireEvent.click(screen.getByRole("button", { name: "Add selected" }));
    expect(add).toHaveBeenCalledWith(["1"]);
  });
});

describe("ProductSpecList", () => {
  it("groups specs under headings", () => {
    render(<ProductSpecList groups={[{ heading: "Battery", items: [{ name: "Life", value: "20 h" }] }, { heading: "Size", items: [{ name: "Weight", value: "250 g" }] }]} />);
    expect(screen.getByRole("heading", { name: "Battery" })).toBeInTheDocument();
    expect(screen.getByText("Weight").nextSibling).toHaveTextContent("250 g");
  });
});

describe("StickyCartBar", () => {
  it("adds, shows the reason when disabled and hides from assistive tech", () => {
    const f = vi.fn();
    const { rerender } = render(<StickyCartBar title="Shirt" priceText="$40" optionsText="Sand, M" onAddToCart={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Add to cart" }));
    expect(f).toHaveBeenCalledTimes(1);
    rerender(<StickyCartBar title="Shirt" priceText="$40" optionsText="Sand, M" disabled disabledReason="Pick a size" onAddToCart={f} />);
    expect(screen.getByText("Pick a size")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add to cart" })).toBeDisabled();
    rerender(<StickyCartBar title="Shirt" priceText="$40" visible={false} onAddToCart={f} />);
    expect(screen.getByRole("region", { hidden: true })).toHaveAttribute("aria-hidden", "true");
  });
});

describe("CartQuantityControl", () => {
  it("steps within limits and shows the max note", () => {
    const f = vi.fn();
    const { rerender } = render(<CartQuantityControl value={1} min={1} max={3} onValueChange={f} />);
    expect(screen.getByRole("button", { name: "Decrease quantity" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Increase quantity" }));
    expect(f).toHaveBeenCalledWith(2);
    rerender(<CartQuantityControl value={3} min={1} max={3} onValueChange={f} />);
    expect(screen.getByRole("button", { name: "Increase quantity" })).toBeDisabled();
    expect(screen.getByText("Max 3 per order")).toBeInTheDocument();
  });
  it("clamps typed values on blur", () => {
    const f = vi.fn();
    render(<CartQuantityControl value={1} max={5} onValueChange={f} />);
    const input = screen.getByRole("textbox", { name: "Quantity" });
    fireEvent.change(input, { target: { value: "99" } });
    fireEvent.blur(input);
    expect(f).toHaveBeenCalledWith(5);
  });
});

describe("RatingDistributionSummary", () => {
  it("computes the average and filters by star level", () => {
    const f = vi.fn();
    render(<RatingDistributionSummary counts={[6, 2, 1, 1, 0]} onFilter={f} />);
    expect(screen.getByText("4.3")).toBeInTheDocument();
    expect(screen.getByText("10 ratings")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^5 stars, 60%/ }));
    expect(f).toHaveBeenCalledWith(5);
  });
  it("handles zero ratings", () => {
    render(<RatingDistributionSummary counts={[0, 0, 0, 0, 0]} />);
    expect(screen.getByText("0.0")).toBeInTheDocument();
  });
});

describe("RecentlyViewedRail", () => {
  const items = [{ id: "1", name: "Cam", src: "1.jpg", priceText: "$50" }];
  it("selects, clears and renders nothing when empty", () => {
    const sel = vi.fn(); const clr = vi.fn();
    const { container, rerender } = render(<RecentlyViewedRail items={items} onItemSelect={sel} onClear={clr} />);
    fireEvent.click(screen.getByText("Cam"));
    expect(sel).toHaveBeenCalledWith(items[0]);
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(clr).toHaveBeenCalled();
    rerender(<RecentlyViewedRail items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
