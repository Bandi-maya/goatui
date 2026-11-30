import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ImageLightboxOverlay } from "../src/components/image-lightbox-overlay";
import { ImageZoomModal } from "../src/components/image-zoom-modal";
import { SpotlightSearch } from "../src/components/spotlight-search";
import { TopDropBanner } from "../src/components/top-drop-banner";
import { CookieConsentBar } from "../src/components/cookie-consent-bar";
import { SpeedDialFAB } from "../src/components/speed-dial-fab";
import { MorphFabModal } from "../src/components/morph-fab-modal";

const imgs = [{ src: "/a.jpg", alt: "Harbour" }, { src: "/b.jpg", alt: "Market" }, { src: "/c.jpg", alt: "Temple" }];

describe("ImageLightboxOverlay", () => {
  it("opens, pages with wrap-around, zooms and closes", () => {
    render(<ImageLightboxOverlay images={imgs} />);
    fireEvent.click(screen.getByRole("button", { name: /Open image 1/ }));
    expect(screen.getByRole("dialog", { name: "Image viewer" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Previous image" }));
    expect(screen.getByText("3 / 3")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByRole("button", { name: "Zoom out" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("ImageZoomModal", () => {
  it("toggles zoom and closes on Escape", () => {
    const onOpenChange = vi.fn();
    render(<ImageZoomModal src="/a.jpg" alt="Harbour" onOpenChange={onOpenChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Enlarge image/ }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    const z = screen.getByRole("button", { name: "Zoom in" });
    fireEvent.click(z);
    expect(screen.getByRole("button", { name: "Zoom out" })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("SpotlightSearch", () => {
  const items = [{ id: "a", label: "Open settings" }, { id: "b", label: "New document" }];
  it("filters, navigates and selects with the keyboard", () => {
    const onSelect = vi.fn();
    render(<SpotlightSearch items={items} onSelect={onSelect} defaultOpen />);
    const input = screen.getByRole("combobox");
    fireEvent.change(input, { target: { value: "doc" } });
    expect(screen.getAllByRole("option")).toHaveLength(1);
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSelect).toHaveBeenCalledWith(items[1]);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("opens with the hotkey", () => {
    render(<SpotlightSearch items={items} />);
    fireEvent.keyDown(document, { key: "k", ctrlKey: true });
    expect(screen.getByRole("dialog", { name: "Search" })).toBeInTheDocument();
  });
  it("shows an empty state", () => {
    render(<SpotlightSearch items={items} defaultOpen />);
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "zzz" } });
    expect(screen.getByText("No results")).toBeInTheDocument();
  });
});

describe("TopDropBanner", () => {
  it("runs the action and dismisses", () => {
    const onAction = vi.fn();
    render(<TopDropBanner title="Update ready" actionLabel="Restart" onAction={onAction} />);
    expect(screen.getByRole("status")).toHaveTextContent("Update ready");
    fireEvent.click(screen.getByRole("button", { name: "Restart" }));
    expect(onAction).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByRole("status")).toBeNull();
  });
});

describe("CookieConsentBar", () => {
  it("reports the choice and closes", () => {
    const onAccept = vi.fn();
    const onReject = vi.fn();
    const { unmount } = render(<CookieConsentBar onAccept={onAccept} onReject={onReject} />);
    fireEvent.click(screen.getByRole("button", { name: "Accept all" }));
    expect(onAccept).toHaveBeenCalled();
    expect(screen.queryByRole("region", { name: "Cookie consent" })).toBeNull();
    unmount();
    render(<CookieConsentBar onReject={onReject} />);
    fireEvent.click(screen.getByRole("button", { name: "Reject" }));
    expect(onReject).toHaveBeenCalled();
  });
});

describe("SpeedDialFAB", () => {
  it("expands, fires an action and collapses", () => {
    const onAction = vi.fn();
    render(<SpeedDialFAB actions={[{ id: "photo", label: "Photo", icon: "P" }, { id: "note", label: "Note", icon: "N" }]} onAction={onAction} />);
    const main = screen.getByRole("button", { name: "Actions" });
    expect(main).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(main);
    expect(main).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("menuitem", { name: /Note/ }));
    expect(onAction).toHaveBeenCalledWith("note");
    expect(screen.queryByRole("menu")).toBeNull();
  });
  it("closes on Escape", () => {
    render(<SpeedDialFAB defaultOpen actions={[{ id: "a", label: "A", icon: "a" }]} />);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
  });
});

describe("MorphFabModal", () => {
  it("morphs into a labelled dialog and closes", () => {
    render(<MorphFabModal title="New note"><p>Body</p></MorphFabModal>);
    fireEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(screen.getByRole("dialog", { name: "New note" })).toHaveTextContent("Body");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
