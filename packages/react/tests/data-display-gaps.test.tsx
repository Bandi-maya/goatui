import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RangeCompareStat, StatusList, NotificationIconRow, TiltMedal } from "../src";

describe("RangeCompareStat", () => {
  const ranges = [
    { key: "7d", label: "7d", now: 200, then: 100 },
    { key: "30d", label: "30d", now: 50, then: 100 },
  ];
  it("is a radiogroup and reports range changes", () => {
    const onRangeChange = vi.fn();
    render(<RangeCompareStat label="Sessions" ranges={ranges} range="7d" onRangeChange={onRangeChange} />);
    expect(screen.getByRole("radio", { name: "7d" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: "30d" }));
    expect(onRangeChange).toHaveBeenCalledWith("30d");
  });
});

describe("StatusList", () => {
  it("lists every service with its status word", () => {
    render(<StatusList title="Status" items={[{ name: "API", status: "operational" }, { name: "Exports", status: "outage", detail: "investigating" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Outage")).toBeInTheDocument();
    expect(screen.getByText("investigating")).toBeInTheDocument();
  });
});

describe("NotificationIconRow", () => {
  it("labels counts, caps them, and reports clicks", () => {
    const onItemClick = vi.fn();
    render(<NotificationIconRow items={[{ key: "m", label: "Mail", icon: <i />, count: 120 }, { key: "c", label: "Chat", icon: <i />, count: 0 }]} onItemClick={onItemClick} />);
    fireEvent.click(screen.getByRole("button", { name: "Mail, 120 new" }));
    expect(onItemClick).toHaveBeenCalledWith("m");
    expect(screen.getByText("99+")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Chat" })).toBeInTheDocument();
  });
});

describe("TiltMedal", () => {
  it("renders title and subtitle", () => {
    render(<TiltMedal title="Top contributor" subtitle="Q4" />);
    expect(screen.getByText("Top contributor")).toBeInTheDocument();
    expect(screen.getByText("Q4")).toBeInTheDocument();
  });
});
