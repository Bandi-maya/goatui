import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatCard, Timeline, DescriptionList, EmptyState, AvatarGroup } from "../src";

describe("StatCard", () => {
  it("colours the delta by direction and invertDelta", () => {
    const { rerender } = render(<StatCard label="Revenue" value="$4k" delta={12} deltaLabel="vs last week" />);
    expect(screen.getByText("+12%")).toHaveClass("text-success");
    expect(screen.getByText("vs last week")).toBeInTheDocument();
    rerender(<StatCard label="Churn" value="2%" delta={-3} invertDelta />);
    expect(screen.getByText("-3%")).toHaveClass("text-success");
    rerender(<StatCard label="Churn" value="2%" delta={4} invertDelta />);
    expect(screen.getByText("+4%")).toHaveClass("text-destructive");
  });
  it("omits the delta when absent and renders trend slot", () => {
    const { container } = render(<StatCard label="A" value={1} trend={<i data-testid="t" />} />);
    expect(container.querySelector("[data-delta]")).toBeNull();
    expect(screen.getByTestId("t")).toBeInTheDocument();
  });
});

describe("Timeline", () => {
  it("marks the current step and renders statuses", () => {
    const { container } = render(
      <Timeline
        items={[
          { id: "1", title: "Ordered", status: "done", time: "9:00" },
          { id: "2", title: "Shipped", status: "current", description: "On its way" },
          { id: "3", title: "Delivered", status: "upcoming" },
        ]}
      />
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("Shipped").closest("li")).toHaveAttribute("aria-current", "step");
    expect(container.querySelector('[data-status="upcoming"]')).toHaveClass("border-border");
    expect(screen.getByText("On its way")).toBeInTheDocument();
  });
});

describe("DescriptionList", () => {
  it("renders terms and details and forwards ref", () => {
    const ref = createRef<HTMLDListElement>();
    render(<DescriptionList ref={ref} items={[{ term: "Plan", detail: "Pro" }, { term: "Seats", detail: 5 }]} layout="stacked" />);
    expect(ref.current?.tagName).toBe("DL");
    expect(screen.getByText("Plan").tagName).toBe("DT");
    expect(screen.getByText("Pro").tagName).toBe("DD");
  });
});

describe("EmptyState", () => {
  it("shows title, description and action", () => {
    render(<EmptyState title="No projects" description="Create one" action={<button>New</button>} icon={<span>i</span>} />);
    expect(screen.getByRole("heading", { name: "No projects" })).toBeInTheDocument();
    expect(screen.getByText("Create one")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "New" })).toBeInTheDocument();
  });
});

describe("AvatarGroup", () => {
  it("collapses overflow into +N and gives fallbacks initials", () => {
    render(<AvatarGroup max={2} people={[{ name: "Asha Rao" }, { name: "Sam" }, { name: "Lee Kim" }, { name: "Zed" }]} />);
    expect(screen.getByText("AR")).toBeInTheDocument();
    expect(screen.getByText("S")).toBeInTheDocument();
    expect(screen.getByText("+2")).toBeInTheDocument();
    expect(screen.queryByText("LK")).toBeNull();
  });
});
