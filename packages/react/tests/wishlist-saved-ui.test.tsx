import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  ShareListCard,
  MoveToCartBar,
  CompareTray,
  StockAlertToggle,
  CollectionBoardTile,
  GiftRegistryProgress,
  BackInStockNotice,
  SavedFitProfile,
  PriceDropAlertCard,
  PriceHistoryCard,
  BundleSaveCard,
  RegistryThankYouTracker,
} from "../src";

describe("ShareListCard", () => {
  it("changes privacy and copies the link", () => {
    const onPrivacyChange = vi.fn();
    const onCopyLink = vi.fn();
    render(<ShareListCard onPrivacyChange={onPrivacyChange} onCopyLink={onCopyLink} />);
    fireEvent.click(screen.getByRole("radio", { name: "Keep private" }));
    expect(onPrivacyChange).toHaveBeenCalledWith("private");
    fireEvent.click(screen.getByRole("button", { name: "Copy link" }));
    expect(onCopyLink).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Copied")).toBeTruthy();
  });
});

describe("MoveToCartBar", () => {
  it("renders nothing with no selection and moves the selection", () => {
    const { rerender } = render(<MoveToCartBar selectedCount={0} />);
    expect(screen.queryByRole("region")).toBeNull();
    const onMoveAll = vi.fn();
    const onClear = vi.fn();
    rerender(<MoveToCartBar selectedCount={3} onMoveAll={onMoveAll} onClear={onClear} />);
    expect(screen.getByRole("region", { name: "Selected saved items" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Move to cart/ }));
    expect(onMoveAll).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: /Clear/ }));
    expect(onClear).toHaveBeenCalledTimes(1);
  });
});

describe("CompareTray", () => {
  it("removes items, gates compare under two and reports the ids", () => {
    const onRemove = vi.fn();
    const onCompare = vi.fn();
    render(<CompareTray onRemove={onRemove} onCompare={onCompare} />);
    fireEvent.click(screen.getByLabelText("Remove Poplin shirt - sand from compare"));
    expect(onRemove).toHaveBeenCalledWith("cp-3");
    fireEvent.click(screen.getByRole("button", { name: /Compare 3/ }));
    expect(onCompare).toHaveBeenCalledWith(["cp-1", "cp-2", "cp-3"]);
  });

  it("disables compare with one item and hides when empty", () => {
    render(<CompareTray items={[{ id: "cp-1", name: "Solo", price: "Rs 1" }]} />);
    expect((screen.getByRole("button", { name: /Compare 1/ }) as HTMLButtonElement).disabled).toBe(true);
    render(<CompareTray items={[]} />);
    expect(screen.queryAllByRole("region", { name: "Compare tray" }).length).toBe(1);
  });
});

describe("StockAlertToggle", () => {
  it("toggles the watch and reports it", () => {
    const onChange = vi.fn();
    render(<StockAlertToggle onChange={onChange} />);
    const toggle = screen.getByRole("switch", { name: "Stock alert for Linen shirt - ivory, M" });
    expect(toggle.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(toggle);
    expect(onChange).toHaveBeenCalledWith("sa-1", false);
  });
});

describe("CollectionBoardTile", () => {
  it("opens the board and shows count", () => {
    const onOpen = vi.fn();
    render(<CollectionBoardTile onOpen={onOpen} />);
    expect(screen.getByText("Monsoon layers")).toBeTruthy();
    expect(screen.getByText(/12/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Open Monsoon layers" }));
    expect(onOpen).toHaveBeenCalledWith("cb-1");
  });
});

describe("GiftRegistryProgress", () => {
  it("shows progress with contributors and view action", () => {
    const onViewRegistry = vi.fn();
    render(<GiftRegistryProgress onViewRegistry={onViewRegistry} />);
    expect(screen.getByText("2/5 gifts")).toBeTruthy();
    expect(screen.getByText("from Asha")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "View registry" }));
    expect(onViewRegistry).toHaveBeenCalledTimes(1);
  });
});

describe("BackInStockNotice", () => {
  it("fires buy and dismisses", () => {
    const onBuyNow = vi.fn();
    const onDismiss = vi.fn();
    render(<BackInStockNotice onBuyNow={onBuyNow} onDismiss={onDismiss} />);
    expect(screen.getByRole("status").textContent).toMatch(/Back in stock: Linen shirt/);
    fireEvent.click(screen.getByRole("button", { name: /Buy now/ }));
    expect(onBuyNow).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByLabelText("Dismiss restock notice"));
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("status")).toBeNull();
  });
});

describe("SavedFitProfile", () => {
  it("edits a size inline and saves", () => {
    const onEditSize = vi.fn();
    render(<SavedFitProfile onEditSize={onEditSize} />);
    const edits = screen.getAllByRole("button", { name: "Edit" });
    fireEvent.click(edits[1]);
    fireEvent.change(screen.getByLabelText("Size for Trousers"), { target: { value: "34" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onEditSize).toHaveBeenCalledWith("ft-2", "34");
  });
});

describe("PriceDropAlertCard", () => {
  it("computes the drop and fires both actions", () => {
    const onBuyNow = vi.fn();
    const onSnooze = vi.fn();
    render(<PriceDropAlertCard onBuyNow={onBuyNow} onSnooze={onSnooze} />);
    expect(screen.getByText("26%")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Buy at this price/ }));
    expect(onBuyNow).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Remind me later" }));
    expect(onSnooze).toHaveBeenCalledTimes(1);
  });
});

describe("PriceHistoryCard", () => {
  it("renders the sparkline with an accessible summary and verdict", () => {
    render(<PriceHistoryCard />);
    expect(screen.getByRole("img", { name: /Price history for Canvas tote/ })).toBeTruthy();
    expect(screen.getByText(/Lowest price this month/)).toBeTruthy();
  });
});

describe("BundleSaveCard", () => {
  it("shows separate vs bundle math and adds", () => {
    const onAddBundle = vi.fn();
    render(<BundleSaveCard onAddBundle={onAddBundle} />);
    expect(screen.getByText("Rs 5,797")).toBeTruthy();
    expect(screen.getByText("Rs 798")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add bundle to cart" }));
    expect(onAddBundle).toHaveBeenCalledTimes(1);
  });
});

describe("RegistryThankYouTracker", () => {
  it("marks notes sent and updates the count", () => {
    const onMarkSent = vi.fn();
    render(<RegistryThankYouTracker onMarkSent={onMarkSent} />);
    expect(screen.getByText("2/4 sent")).toBeTruthy();
    const boxes = screen.getAllByRole("checkbox");
    fireEvent.click(boxes[2]);
    expect(onMarkSent).toHaveBeenCalledWith("ty-3", true);
    expect(screen.getByText("3/4 sent")).toBeTruthy();
  });
});
