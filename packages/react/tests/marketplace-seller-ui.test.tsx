import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  ListingQualityMeter,
  PhotoGridUploader,
  PriceSuggestionChip,
  InventoryStockRow,
  ShippingLabelCard,
  ReturnRequestRow,
  OfferFromBuyerRow,
  SellerVacationCard,
  ListingRenewalCard,
  BulkPriceEditCard,
  DispatchReminderRow,
  DraftPublishCard,
} from "../src";

describe("ListingQualityMeter", () => {
  it("shows the score and fires fix for open tips", () => {
    const onFix = vi.fn();
    render(<ListingQualityMeter score={68} onFix={onFix} />);
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("68");
    fireEvent.click(screen.getAllByRole("button", { name: /pts/ })[0]);
    expect(onFix).toHaveBeenCalledWith("qt-2");
  });
});

describe("PhotoGridUploader", () => {
  it("reorders photos and moves the cover badge", () => {
    const onChange = vi.fn();
    render(<PhotoGridUploader onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /move detail earlier/i }));
    expect(onChange).toHaveBeenCalledWith(["ph-2", "ph-1", "ph-3"]);
  });
});

describe("PriceSuggestionChip", () => {
  it("applies the suggested price", () => {
    const onApply = vi.fn();
    render(<PriceSuggestionChip suggested={1249} onApply={onApply} />);
    fireEvent.click(screen.getByRole("button", { name: /use this price/i }));
    expect(onApply).toHaveBeenCalledWith(1249);
    expect(screen.getByText("Applied")).toBeTruthy();
  });
});

describe("InventoryStockRow", () => {
  it("flags low and out-of-stock rows and fires restock", () => {
    const onRestock = vi.fn();
    render(<InventoryStockRow onRestock={onRestock} />);
    expect(screen.getByText("Out of stock")).toBeTruthy();
    expect(screen.getByText("3 in stock")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("button", { name: "Restock" })[0]);
    expect(onRestock).toHaveBeenCalledWith("is-2");
  });
});

describe("ShippingLabelCard", () => {
  it("buys the label and then offers print", () => {
    const onBuy = vi.fn();
    render(<ShippingLabelCard onBuy={onBuy} />);
    fireEvent.click(screen.getByRole("button", { name: /buy label/i }));
    expect(onBuy).toHaveBeenCalled();
    expect(screen.getByText("DLV48291037IN")).toBeTruthy();
    expect(screen.getByRole("button", { name: /print label/i })).toBeTruthy();
  });
});

describe("ReturnRequestRow", () => {
  it("resolves with approve and confirms inline", () => {
    const onResolve = vi.fn();
    render(<ReturnRequestRow onResolve={onResolve} />);
    fireEvent.click(screen.getByRole("button", { name: /approve return/i }));
    expect(onResolve).toHaveBeenCalledWith("rr-1", true);
    expect(screen.getByText(/return approved/i)).toBeTruthy();
  });
});

describe("OfferFromBuyerRow", () => {
  it("shows the below-asking difference and accepts", () => {
    const onResolve = vi.fn();
    render(<OfferFromBuyerRow asking={1249} offer={1050} onResolve={onResolve} />);
    expect(screen.getByText(/199/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Accept" }));
    expect(onResolve).toHaveBeenCalledWith("accept");
  });
});

describe("SellerVacationCard", () => {
  it("toggles holiday mode", () => {
    const onChange = vi.fn();
    render(<SellerVacationCard onChange={onChange} />);
    fireEvent.click(screen.getByRole("switch", { name: /holiday mode/i }));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByText(/shop on hold/i)).toBeTruthy();
  });
});

describe("ListingRenewalCard", () => {
  it("totals the renewal fee from checked listings", () => {
    const onRenew = vi.fn();
    render(<ListingRenewalCard feeEach={20} onRenew={onRenew} />);
    fireEvent.click(screen.getByLabelText(/indigo cushion/i));
    fireEvent.click(screen.getByRole("button", { name: /renew 1 listing/i }));
    expect(onRenew).toHaveBeenCalledWith(["ex-2"], 20);
  });
});

describe("BulkPriceEditCard", () => {
  it("computes the new prices and applies them", () => {
    const onApply = vi.fn();
    render(<BulkPriceEditCard onApply={onApply} />);
    fireEvent.click(screen.getByRole("button", { name: /apply to all/i }));
    // default +10%: 999->1099, 899->989, 1249->1374
    expect(onApply).toHaveBeenCalledWith([
      { id: "bp-1", price: 1099 },
      { id: "bp-2", price: 989 },
      { id: "bp-3", price: 1374 },
    ]);
  });
});

describe("DispatchReminderRow", () => {
  it("marks an order shipped and empties the list", () => {
    const onDispatch = vi.fn();
    render(<DispatchReminderRow onDispatch={onDispatch} />);
    fireEvent.click(screen.getAllByRole("button", { name: "Mark shipped" })[0]);
    expect(onDispatch).toHaveBeenCalledWith("do-1");
    fireEvent.click(screen.getAllByRole("button", { name: "Mark shipped" })[0]);
    expect(screen.getByText(/all caught up/i)).toBeTruthy();
  });
});

describe("DraftPublishCard", () => {
  it("gates publishing on the checklist", () => {
    render(<DraftPublishCard />);
    const btn = screen.getByRole("button", { name: /2\/3 ready/i });
    expect((btn as HTMLButtonElement).disabled).toBe(true);
  });
});
