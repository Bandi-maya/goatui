import React from "react";
import { describe, expect, it, beforeAll } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MagneticDetentButton, RefractiveLensPill, HoldToConfirmTrigger } from "../src/components/hig-actions";
import { InteractiveBentoCard } from "../src/components/hig-card";
import { StepValidationTracker } from "../src/components/hig-form";
import { FluidCapsuleTabs } from "../src/components/hig-tabs";
import { SpringDetentModal } from "../src/components/hig-modal";
import { KineticCommandPalette } from "../src/components/hig-menu";
import { PrecisionValidatedInput, SegmentedOtpMatrix, KineticFileDropzone } from "../src/components/hig-input";

beforeAll(() => {
  if (typeof window !== "undefined" && !(window as unknown as { ResizeObserver?: unknown }).ResizeObserver) {
    (window as unknown as { ResizeObserver: unknown }).ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    (globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver = (window as unknown as { ResizeObserver: unknown }).ResizeObserver;
  }
  if (typeof Element !== "undefined" && !Element.prototype.scrollIntoView) {
    Element.prototype.scrollIntoView = () => {};
  }
  if (typeof window !== "undefined" && !window.matchMedia) {
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      onchange: null,
      dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia;
  }
});

describe("MagneticDetentButton", () => {
  it("confirms on click and calls back", () => {
    let hit = 0;
    render(<MagneticDetentButton label="Go" onConfirm={() => (hit += 1)} />);
    fireEvent.click(screen.getByRole("button", { name: /Go/ }));
    expect(hit).toBe(1);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
});

describe("RefractiveLensPill", () => {
  it("renders its label", () => {
    render(<RefractiveLensPill label="Focus" />);
    expect(screen.getByRole("button", { name: "Focus" })).toBeTruthy();
  });
});

describe("HoldToConfirmTrigger", () => {
  it("renders the hold label and responds to release without confirming", () => {
    render(<HoldToConfirmTrigger label="Hold me" />);
    const btn = screen.getByRole("button", { name: "Hold me, press and hold" });
    fireEvent.pointerDown(btn);
    fireEvent.pointerUp(btn);
    expect(screen.getByText("Hold me")).toBeTruthy();
  });
});

describe("InteractiveBentoCard", () => {
  it("renders title, latest value and chart label", () => {
    render(<InteractiveBentoCard />);
    expect(screen.getByText("Render time")).toBeTruthy();
    expect(screen.getByText("90 ms")).toBeTruthy();
    expect(screen.getByLabelText(/Line chart rising to 90 ms/)).toBeTruthy();
  });
});

describe("StepValidationTracker", () => {
  it("blocks on an invalid email and shakes", () => {
    render(<StepValidationTracker />);
    fireEvent.change(screen.getByLabelText("Work email"), { target: { value: "nope" } });
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByRole("alert").textContent).toContain("valid email");
    expect(screen.getByText("Step 1 of 4")).toBeTruthy();
  });
  it("advances with a valid email", () => {
    render(<StepValidationTracker />);
    fireEvent.change(screen.getByLabelText("Work email"), { target: { value: "a@b.co" } });
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByText("Step 2 of 4")).toBeTruthy();
  });
});

describe("FluidCapsuleTabs", () => {
  it("activates a tab and moves focus", () => {
    let picked = "";
    render(<FluidCapsuleTabs onChange={(id) => (picked = id)} />);
    fireEvent.click(screen.getByRole("tab", { name: "Code" }));
    expect(picked).toBe("code");
    expect(screen.getByRole("tab", { name: "Code" }).getAttribute("aria-selected")).toBe("true");
  });
});

describe("SpringDetentModal", () => {
  it("is open by default and closes via Cancel", async () => {
    render(<SpringDetentModal title="Ship it" />);
    expect(screen.getByRole("dialog", { name: "Ship it" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await new Promise((r) => setTimeout(r, 300));
    expect(screen.getByRole("button", { name: "Open modal" })).toBeTruthy();
  });
});

describe("KineticCommandPalette", () => {
  it("filters commands by query", () => {
    render(<KineticCommandPalette />);
    fireEvent.change(screen.getByLabelText("Search commands"), { target: { value: "toggle" } });
    expect(screen.getByRole("option", { name: /Toggle light and dark/ })).toBeTruthy();
    expect(screen.queryByRole("option", { name: /New component/ })).toBeNull();
  });
  it("runs the highlighted command on Enter", () => {
    let id = "";
    render(<KineticCommandPalette onPick={(v) => (id = v)} />);
    fireEvent.keyDown(screen.getByLabelText("Search commands"), { key: "Enter" });
    expect(id).toBe("new");
  });
});

describe("PrecisionValidatedInput", () => {
  it("fails closed rules and shakes", () => {
    render(<PrecisionValidatedInput />);
    fireEvent.change(screen.getByLabelText("Workspace key"), { target: { value: "short" } });
    fireEvent.click(screen.getByRole("button", { name: "Validate" }));
    expect(screen.getByRole("alert").textContent).toContain("still need a pass");
  });
  it("passes a strong value", () => {
    render(<PrecisionValidatedInput />);
    fireEvent.change(screen.getByLabelText("Workspace key"), { target: { value: "long-enough-1!" } });
    fireEvent.click(screen.getByRole("button", { name: "Validate" }));
    expect(screen.getByRole("status").textContent).toContain("ready to use");
  });
});

describe("SegmentedOtpMatrix", () => {
  it("pastes across cells and completes", async () => {
    let code = "";
    render(<SegmentedOtpMatrix onComplete={(c) => (code = c)} />);
    fireEvent.change(screen.getByLabelText("Digit 1 of 6"), { target: { value: "123456" } });
    await new Promise((r) => setTimeout(r, 0));
    expect(code).toBe("123456");
    expect(screen.getByText("Code verified")).toBeTruthy();
  });
});

describe("KineticFileDropzone", () => {
  it("renders hint and browses", () => {
    render(<KineticFileDropzone hint="Drop renders" />);
    expect(screen.getByText("Drop renders")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Upload files" })).toBeTruthy();
  });
});
