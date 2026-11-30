import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GlassNavBar, GlassTabs, GlassModal } from "../src";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} unobserve() {} });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null as never);
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,");
});

describe("GlassNavBar", () => {
  const items = [{ id: "c", label: "Components" }, { id: "t", label: "Themes" }];
  it("marks the current page and reports selection", async () => {
    const onValueChange = vi.fn();
    render(<GlassNavBar items={items} brand="GOAT" ctaLabel="Get started" onValueChange={onValueChange} />);
    expect(screen.getByRole("button", { name: "Components" })).toHaveAttribute("aria-current", "page");
    await userEvent.click(screen.getByRole("button", { name: "Themes" }));
    expect(onValueChange).toHaveBeenCalledWith("t");
    expect(screen.getByRole("button", { name: "Themes" })).toHaveAttribute("aria-current", "page");
  });
  it("toggles the small-screen menu with aria-expanded", async () => {
    render(<GlassNavBar items={items} />);
    const menu = screen.getByRole("button", { name: "Menu" });
    expect(menu).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(menu);
    expect(menu).toHaveAttribute("aria-expanded", "true");
  });
});

describe("GlassTabs", () => {
  const tabs = [{ id: "a", label: "Preview", content: "Live render" }, { id: "b", label: "Code", content: "One TSX file" }, { id: "c", label: "Usage", content: "Drop in" }];
  it("switches panels by click and arrow keys", async () => {
    render(<GlassTabs tabs={tabs} />);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Live render");
    await userEvent.click(screen.getByRole("tab", { name: "Code" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("One TSX file");
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Usage" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: "Preview" })).toHaveAttribute("aria-selected", "true");
  });
});

describe("GlassModal", () => {
  it("opens, confirms and closes", async () => {
    const onConfirm = vi.fn();
    render(<GlassModal title="Publish changes" description="Goes live now." confirmLabel="Publish" onConfirm={onConfirm}><button>Open modal</button></GlassModal>);
    await userEvent.click(screen.getByRole("button", { name: "Open modal" }));
    expect(screen.getByRole("dialog", { name: "Publish changes" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Publish" }));
    expect(onConfirm).toHaveBeenCalled();
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("closes on Escape", async () => {
    render(<GlassModal title="T"><button>Open</button></GlassModal>);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
